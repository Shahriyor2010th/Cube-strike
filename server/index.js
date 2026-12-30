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
import {
  Counter, MAX_BYTES_PER_DAY, MAX_CONNECTIONS, MAX_CONNECTS_PER_MINUTE, MAX_PER_IP, MAX_ROOMS_PER_IP, MAX_WRONG_CODES,
  WRONG_CODE_TIME, addressOf, playerBudget,
} from "./limits.js";

const PORT = process.env.PORT ?? 8787;
const MAX_PLAYERS = 10;
const MAX_ROOMS = 100;
const MAX_LISTED = 50;
const MAX_MOVES = 2048; // bytes in one movement message
const MAX_QUEUE = 64 * 1024; // a slow player skips movement updates above this
const MAX_BACKLOG = 1024 * 1024; // and is disconnected above this
const LOBBY_TIME = 15 * 60_000; // without a running match
const AWAY_TIME = 10 * 60_000; // a room waits this long for a host who lost the connection
const HOST_SILENCE = 8_000;
const PLAYER_SILENCE = 120_000;
const IDLE = 4000; // close code: the browser does not connect again by itself

const players = new Set();
const rooms = new Map(); // id -> room
const wrongCodes = new Counter(WRONG_CODE_TIME);
const connects = new Counter(60_000);
let nextPlayer = 1;
let bytesToday = 0;

/** Everything that leaves the server goes through here. */
function deliver({ ws }, data) {
  if (ws.readyState !== 1) return;
  if (ws.bufferedAmount > MAX_BACKLOG) return ws.terminate();
  bytesToday += data.length;
  ws.send(data);
}
const send = (player, message) => deliver(player, JSON.stringify(message));
const fail = (player, error) => send(player, { a: "error", error });
const cleanName = (name) =>
  (typeof name === "string" ? name : "").slice(0, 100).replace(/[^\p{L}\p{N} _.\-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 14);

/* ---------- list of public rooms ---------- */

const publicRooms = () =>
  [...rooms.values()]
    .filter((r) => r.public && r.started && !r.awaySince)
    .slice(-MAX_LISTED)
    .map((r) => ({ id: r.id, name: r.host.name, map: r.map, mode: r.mode, players: r.players.size, max: MAX_PLAYERS }));

let listTimer = null;
function listChanged() {
  listTimer ??= setTimeout(() => {
    listTimer = null;
    const message = { a: "rooms", rooms: publicRooms() };
    for (const p of players) if (!p.room) send(p, message);
  }, 1000);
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

/** With `lost` the connection broke: phones do that whenever the player looks into another app. */
function leave(player, lost = false) {
  const { room } = player;
  if (!room) return;
  const next = room.host === player && [...room.players].find((p) => p !== player && p.playing);
  if (room.host === player && !next && lost) room.awaySince = Date.now();
  else {
    player.room = null;
    room.players.delete(player);
    if (next) newHost(room, next);
    else if (room.host === player) closeRoom(room, "The host left the room");
    else send(room.host, { a: "left", id: player.id });
  }
  listChanged();
}

function newHost(room, player) {
  Object.assign(room, { host: player, key: newKey(), awaySince: 0 });
  player.heard = Date.now();
  for (const p of room.players)
    send(p, { a: "host", id: player.id, players: [...room.players].map((q) => q.id), key: p === player ? room.key : undefined });
}

/** Proves after a lost connection who the host was. */
const newKey = () => randomBytes(12).toString("hex");
const byCode = (code) => [...rooms.values()].find((r) => r.code && r.code === code);

/** Returns the new room, or nothing after telling the player why not. */
function openRoom(player, isPublic, code) {
  const own = [...rooms.values()].filter((r) => r.host.ip === player.ip);
  if (own.length >= MAX_ROOMS_PER_IP) {
    const old = own.find((r) => r.awaySince);
    if (!old) return fail(player, "The server is full, try again later");
    closeRoom(old, "The host left the room");
  }
  if (!isPublic) {
    if (typeof code !== "string" || !/^\d{7,12}$/.test(code)) return fail(player, "The code needs 7 to 12 digits");
    const same = byCode(code);
    if (same && !same.awaySince) return fail(player, "This code is already used, choose another one");
    if (same) closeRoom(same, "The host left the room"); // the host reloaded the page and opens it again
  }
  if (rooms.size >= MAX_ROOMS) return fail(player, "The server is full, try again later");
  const room = {
    id: randomBytes(12).toString("hex"),
    key: newKey(),
    public: !!isPublic,
    code: isPublic ? null : code,
    host: player,
    players: new Set(),
    awaySince: 0,
    started: false,
    map: 0,
    mode: 0,
  };
  rooms.set(room.id, room);
  enter(player, room);
  return room;
}

function admit(player, room) {
  if (room.players.size >= MAX_PLAYERS) return fail(player, "This room is full");
  enter(player, room);
  send(player, { a: "joined", me: player.id, id: room.id, map: room.map, mode: room.mode });
}

/** A host with a new connection replaces the old one. */
function takeSeat(player, room) {
  const old = room.host;
  room.players.delete(old);
  old.room = null;
  old.ws.terminate();
  enter(player, room);
  Object.assign(player, { id: old.id, playing: old.playing });
  Object.assign(room, { host: player, awaySince: 0 });
}

function wrongCode(player) {
  wrongCodes.add(player.ip);
  fail(player, "No room with this code");
}

const COMMANDS = {
  name(player, { name }) {
    player.name = cleanName(name) || `Player ${player.id}`;
  },

  create(player, { public: isPublic, code }) {
    leave(player);
    const room = openRoom(player, isPublic, code);
    if (room) send(player, { a: "created", me: player.id, id: room.id, key: room.key });
  },

  join(player, { id, code }) {
    leave(player);
    if (wrongCodes.get(player.ip) >= MAX_WRONG_CODES) return fail(player, "Too many wrong codes, try again later");
    const room = code === undefined ? rooms.get(id) : byCode(code);
    if (!room && code !== undefined) return wrongCode(player);
    if (!room || (code === undefined && !room.public)) return fail(player, "This room is closed");
    if (!room.started) return fail(player, "The host is still choosing a map, you will join automatically");
    admit(player, room);
  },

  /** Back after a lost connection. Without the room (this server was restarted) the host opens it again. */
  resume(player, { id, key, public: isPublic, code, map, mode }) {
    leave(player);
    let room = rooms.get(id);
    if (room && (!key || room.key !== key)) return admit(player, room);
    if (room) takeSeat(player, room);
    else {
      room = key && openRoom(player, isPublic, code);
      if (!room) return send(player, { a: "closed", reason: "The connection was lost" });
      COMMANDS.started(player, { map, mode });
    }
    send(player, { a: "resumed", me: player.id, id: room.id, key: room.key });
  },

  ping(player) {
    send(player, { a: "pong" });
  },

  /** The host started a match. */
  started(player, { map, mode }) {
    const { room } = player;
    if (room?.host !== player || !Number.isInteger(map) || !Number.isInteger(mode)) return;
    Object.assign(room, { started: true, map, mode });
    player.playing = true;
    listChanged();
  },

  /** A player is in the match and could take over as the host. */
  playing(player) {
    const { room } = player;
    if (!room) return;
    player.playing = true;
    if (room.awaySince) leave(room.host);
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
  if (room.host !== player) return deliver(room.host, `${player.id}|${text}`);
  const cut = text.indexOf("|");
  const to = +text.slice(0, cut);
  const data = text.slice(cut + 1);
  for (const p of room.players) if (p !== player && p.playing && (to === 0 || p.id === to)) deliver(p, data);
}

function passBinary(player, data) {
  const { room } = player;
  if (!room || data.length > MAX_MOVES) return;
  if (room.host !== player) {
    const id = Buffer.alloc(2);
    id.writeUInt16LE(player.id);
    if (room.host.ws.bufferedAmount < MAX_QUEUE) deliver(room.host, Buffer.concat([id, data]));
    return;
  }
  for (const p of room.players) if (p !== player && p.playing && p.ws.bufferedAmount < MAX_QUEUE) deliver(p, data);
}

function receive(player, data, isBinary) {
  if (isBinary) return passBinary(player, data);
  const text = data.toString();
  if (text[0] !== "{") return passText(player, text);
  if (player.budget.commands.take()) command(player, text);
}

/* ---------- connections ---------- */

const http = createServer((_, res) => res.writeHead(200, { "content-type": "text/plain" }).end("Mix-Strike server is running"));
Object.assign(http, { headersTimeout: 10_000, requestTimeout: 10_000, connectionsCheckingInterval: 5_000 });
const wss = new WebSocketServer({ noServer: true, maxPayload: 32 * 1024 });

/** Refuses a flood before a connection costs anything. */
function mayConnect(ip) {
  connects.add(ip);
  return (
    connects.get(ip) <= MAX_CONNECTS_PER_MINUTE &&
    players.size < MAX_CONNECTIONS &&
    bytesToday < MAX_BYTES_PER_DAY &&
    [...players].filter((p) => p.ip === ip).length < MAX_PER_IP
  );
}

http.on("upgrade", (req, socket, head) => {
  socket.on("error", () => socket.destroy());
  const ip = addressOf(req);
  if (!mayConnect(ip)) return socket.end("HTTP/1.1 429 Too Many Requests\r\nConnection: close\r\n\r\n");
  wss.handleUpgrade(req, socket, head, (ws) => connected(ws, ip));
});

function connected(ws, ip) {
  while ([...players].some((p) => p.id === nextPlayer)) nextPlayer = (nextPlayer % 60_000) + 1;
  const now = Date.now();
  const player = { id: nextPlayer, ws, ip, name: "", room: null, playing: false, heard: now, idleSince: now, budget: playerBudget() };
  nextPlayer = (nextPlayer % 60_000) + 1;
  players.add(player);
  send(player, { a: "rooms", rooms: publicRooms() });

  ws.on("message", (data, isBinary) => {
    player.heard = Date.now();
    const { messages, bytes } = player.budget;
    if (!messages.take() || !bytes.take(data.length)) return ws.terminate();
    try {
      receive(player, data, isBinary);
    } catch (e) {
      // one broken message must never stop the server for everybody
      console.error("bad message:", e.name);
      ws.terminate();
    }
  });
  ws.on("error", () => ws.terminate());
  ws.on("close", () => {
    leave(player, true);
    players.delete(player);
  });
}

/* ---------- timers ---------- */

setInterval(() => {
  const now = Date.now();
  for (const p of players) {
    if (p.playing) p.idleSince = now;
    const { room } = p;
    const others = room?.started && room.host === p && [...room.players].some((q) => q !== p && q.playing);
    // the host's phone fell asleep: somebody else runs the match, the old host may join it again
    if (others && now - p.heard > HOST_SILENCE) {
      leave(p);
      admit(p, room);
    } else if (now - p.idleSince > LOBBY_TIME) {
      leave(p);
      p.ws.close(IDLE);
    } else if (now - p.heard > PLAYER_SILENCE) p.ws.terminate();
  }
  for (const r of rooms.values()) if (r.awaySince && now - r.awaySince > AWAY_TIME) closeRoom(r, "The host left the room");
}, 1000);
setInterval(() => (bytesToday = 0), 24 * 60 * 60_000);

http.listen(PORT, () => console.log(`Mix-Strike server on port ${PORT}`));
