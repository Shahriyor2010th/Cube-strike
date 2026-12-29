/**
 * Mix-Strike room server. It keeps the rooms in memory and passes messages between the players.
 * The browser of the host runs the match (bots, damage, rounds); if the host leaves, another player takes over.
 *
 * Text frames that start with "{" are commands for this server, see COMMANDS.
 * Everything else belongs to the match and is only passed on:
 *   player -> host    text "data"           arrives as "<player id>|data"
 *   host   -> player  text "<id>|data"      arrives as "data" (id 0 = everyone)
 *   player -> host    binary                arrives with the player id in the first 2 bytes
 *   host   -> all     binary                arrives unchanged
 */
import { randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { WebSocketServer } from "ws";

const PORT = process.env.PORT ?? 8787;
const MAX_PLAYERS = 10;
const MAX_ROOMS = 200;
const MAX_PER_IP = 40;
const MAX_WRONG_CODES = 30; // per address in WRONG_CODE_TIME
const WRONG_CODE_TIME = 10 * 60_000;
const MAX_MESSAGES = 200; // per second
const MAX_QUEUE = 64 * 1024; // a slow player skips movement updates above this
const HOST_SILENCE = 8_000;
const PLAYER_SILENCE = 120_000;

const players = new Set();
const rooms = new Map(); // id -> room
const wrongCodes = new Map(); // address -> number of wrong codes
let nextPlayer = 1;

const send = (player, message) => player.ws.readyState === 1 && player.ws.send(JSON.stringify(message));
const fail = (player, error) => send(player, { a: "error", error });
const cleanName = (name) =>
  String(name ?? "").replace(/[^\p{L}\p{N} _.\-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 14);

/* ---------- list of public rooms ---------- */

const publicRooms = () =>
  [...rooms.values()]
    .filter((r) => r.public && r.started)
    .map((r) => ({ id: r.id, name: r.host.name, map: r.map, mode: r.mode, players: r.players.size, max: MAX_PLAYERS }));

let listTimer = null;
function listChanged() {
  listTimer ??= setTimeout(() => {
    listTimer = null;
    const message = { a: "rooms", rooms: publicRooms() };
    for (const p of players) if (!p.room) send(p, message);
  }, 300);
}

/* ---------- rooms ---------- */

function enter(player, room) {
  player.room = room;
  player.playing = false;
  room.players.add(player);
  listChanged();
}

function closeRoom(room, reason) {
  rooms.delete(room.id);
  for (const p of room.players) {
    p.room = null;
    send(p, { a: "closed", reason });
  }
  listChanged();
}

function leave(player) {
  const { room } = player;
  if (!room) return;
  player.room = null;
  room.players.delete(player);
  if (room.host !== player) send(room.host, { a: "left", id: player.id });
  else {
    const next = [...room.players].find((p) => p.playing);
    if (!next) return closeRoom(room, "The host left the room");
    room.host = next;
    next.heard = Date.now();
    for (const p of room.players) send(p, { a: "host", id: next.id, players: [...room.players].map((q) => q.id) });
  }
  listChanged();
}

function wrongCode(player) {
  wrongCodes.set(player.ip, (wrongCodes.get(player.ip) ?? 0) + 1);
  fail(player, "No room with this code");
}

const COMMANDS = {
  name(player, { name }) {
    player.name = cleanName(name) || `Player ${player.id}`;
  },

  create(player, { public: isPublic, code }) {
    leave(player);
    if (rooms.size >= MAX_ROOMS) return fail(player, "The server is full, try again later");
    if (!isPublic) {
      if (typeof code !== "string" || !/^\d{7,12}$/.test(code)) return fail(player, "The code needs 7 to 12 digits");
      if ([...rooms.values()].some((r) => r.code === code)) return fail(player, "This code is already used, choose another one");
    }
    const room = {
      id: randomBytes(6).toString("hex"),
      public: !!isPublic,
      code: isPublic ? null : code,
      host: player,
      players: new Set(),
      started: false,
      map: 0,
      mode: 0,
    };
    rooms.set(room.id, room);
    enter(player, room);
    send(player, { a: "created", me: player.id });
  },

  join(player, { id, code }) {
    leave(player);
    if ((wrongCodes.get(player.ip) ?? 0) >= MAX_WRONG_CODES) return fail(player, "Too many wrong codes, try again later");
    const room = code === undefined ? rooms.get(id) : [...rooms.values()].find((r) => r.code && r.code === code);
    if (!room && code !== undefined) return wrongCode(player);
    if (!room || (code === undefined && !room.public)) return fail(player, "This room is closed");
    if (!room.started) return fail(player, "The host is still choosing a map, try again in a moment");
    if (room.players.size >= MAX_PLAYERS) return fail(player, "This room is full");
    enter(player, room);
    send(player, { a: "joined", me: player.id, map: room.map, mode: room.mode });
  },

  /** The host started a match. */
  started(player, { map, mode }) {
    const { room } = player;
    if (room?.host !== player) return;
    Object.assign(room, { started: true, map: map | 0, mode: mode | 0 });
    player.playing = true;
    listChanged();
  },

  /** A player is in the match and could take over as the host. */
  playing(player) {
    if (player.room) player.playing = true;
  },

  leave(player) {
    leave(player);
    send(player, { a: "rooms", rooms: publicRooms() });
  },
};

/* ---------- messages ---------- */

function command(player, text) {
  let message;
  try {
    message = JSON.parse(text);
  } catch {
    return;
  }
  if (Object.hasOwn(COMMANDS, message.a)) COMMANDS[message.a](player, message);
}

function passText(player, text) {
  const { room } = player;
  if (!room) return;
  if (room.host !== player) return room.host.ws.send(`${player.id}|${text}`);
  const cut = text.indexOf("|");
  const to = +text.slice(0, cut);
  const data = text.slice(cut + 1);
  for (const p of room.players) if (p !== player && p.playing && (to === 0 || p.id === to)) p.ws.send(data);
}

function passBinary(player, data) {
  const { room } = player;
  if (!room) return;
  if (room.host !== player) {
    const id = Buffer.alloc(2);
    id.writeUInt16LE(player.id);
    if (room.host.ws.bufferedAmount < MAX_QUEUE) room.host.ws.send(Buffer.concat([id, data]));
    return;
  }
  for (const p of room.players) if (p !== player && p.playing && p.ws.bufferedAmount < MAX_QUEUE) p.ws.send(data);
}

const http = createServer((_, res) => res.writeHead(200, { "content-type": "text/plain" }).end("Mix-Strike server is running"));
const wss = new WebSocketServer({ server: http, maxPayload: 32 * 1024 });

wss.on("connection", (ws, req) => {
  const ip = req.headers["cf-connecting-ip"] ?? req.socket.remoteAddress; // Render sits behind Cloudflare
  if ([...players].filter((p) => p.ip === ip).length >= MAX_PER_IP) return ws.close(1013);

  while ([...players].some((p) => p.id === nextPlayer)) nextPlayer = (nextPlayer % 60_000) + 1;
  const player = { id: nextPlayer, ws, ip, name: "", room: null, playing: false, heard: Date.now(), count: 0 };
  nextPlayer = (nextPlayer % 60_000) + 1;
  players.add(player);
  send(player, { a: "rooms", rooms: publicRooms() });

  ws.on("message", (data, isBinary) => {
    player.heard = Date.now();
    if (++player.count > MAX_MESSAGES) return ws.close(1008);
    if (isBinary) return passBinary(player, data);
    const text = data.toString();
    if (text[0] === "{") command(player, text);
    else passText(player, text);
  });
  ws.on("error", () => ws.terminate());
  ws.on("close", () => {
    leave(player);
    players.delete(player);
  });
});

/* ---------- timers ---------- */

setInterval(() => {
  const now = Date.now();
  for (const p of players) {
    p.count = 0;
    const { room } = p;
    const others = room?.started && room.host === p && [...room.players].some((q) => q !== p && q.playing);
    // the host's phone fell asleep: somebody else runs the match
    if (others && now - p.heard > HOST_SILENCE) {
      leave(p);
      send(p, { a: "closed", reason: "You were away for too long" });
    } else if (now - p.heard > PLAYER_SILENCE) p.ws.terminate();
  }
}, 1000);
setInterval(() => wrongCodes.clear(), WRONG_CODE_TIME);

http.listen(PORT, () => console.log(`Mix-Strike server on port ${PORT}`));
