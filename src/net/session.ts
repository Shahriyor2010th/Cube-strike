/**
 * Connection to the room server (server/index.js). The menu reads the state with useSession(),
 * the engine sends and receives the match through window.mixNet.
 */
import { useSyncExternalStore } from "react";
import { INVASION } from "../data/menuData";
import { invasionOpen } from "../progress/progress";

const SERVER = import.meta.env.VITE_SERVER_URL ?? `ws://${location.hostname}:8787`;
const NAME_KEY = "mix-strike-player";
/** A free Render server sleeps when nobody plays and needs about a minute to start. */
const WAKE_UP_TIME = 100_000;
const RETRY = 2_000;
const PING = 5_000;
const LOST_PINGS = 3;
/** The server closed an unused connection. */
const IDLE = 4000;
const LOCKED = "This room plays Invasion. It opens at level 5.";
const CHOOSING = "The host is still choosing a map, you will join automatically";

export interface Room {
  id: string;
  name: string;
  map: number;
  mode: number;
  players: number;
  max: number;
}

export interface Session {
  status: "offline" | "connecting" | "online";
  rooms: Room[];
  /** English key of the last problem, "" if there is none */
  error: string;
}

/** Handlers of the engine. */
interface Game {
  host(): void;
  join(map: number, mode: number): void;
  message(from: number, text: string): void;
  move(from: number, bodies: Int16Array): void;
  left(player: number): void;
  newHost(player: number, players: number[]): void;
  closed(): void;
  /** Shows the main menu. */
  menu(): void;
}

type ServerMessage =
  | { a: "rooms"; rooms: Room[] }
  | { a: "error"; error: string }
  | { a: "created" | "resumed"; me: number; id: string; key: string }
  | { a: "joined"; me: number; id: string; map: number; mode: number }
  | { a: "left"; id: number }
  | { a: "host"; id: number; players: number[]; key?: string }
  | { a: "closed"; reason: string };

let state: Session = { status: "offline", rooms: [], error: "" };
let socket: WebSocket | null = null;
let isHost = false;
let inRoom = false;
/** Our room: what the server needs to let us back in after a lost connection. */
let seat: { id?: string; key?: string; public?: boolean; code?: string; map?: number; mode?: number } = {};
/** "create" or "join" until the server has answered, so that a lost connection does not lose it. */
let request: object | null = null;
let retry = 0;
/** Until then we try to connect again. The time while a phone sleeps does not count. */
let giveUp = 0;
const keepTrying = () => (giveUp = Date.now() + WAKE_UP_TIME);
document.addEventListener("visibilitychange", keepTrying);
const listeners = new Set<() => void>();

function set(change: Partial<Session>) {
  state = { ...state, ...change };
  listeners.forEach((listener) => listener());
}

function ask(message: object | null) {
  clearTimeout(retry);
  request = message;
  set({ error: "" });
  if (message) command(message);
}

const command = (message: object) => socket?.readyState === WebSocket.OPEN && socket.send(JSON.stringify(message));

/** What the engine uses. */
const mixNet = {
  me: 0,
  name: "",
  /** Code of our private room, for the pause menu. */
  code: "",
  game: null as Game | null,
  /** The host sends to one player or to all (0), everybody else sends to the host. */
  send(to: number, text: string) {
    if (inRoom && socket?.readyState === WebSocket.OPEN) socket.send(isHost ? `${to}|${text}` : text);
  },
  /** Positions: a late message is useless, so skip it on a slow connection. */
  move(bodies: Int16Array<ArrayBuffer>) {
    if (inRoom && socket?.readyState === WebSocket.OPEN && socket.bufferedAmount < 16_384) socket.send(bodies);
  },
  started(map: number, mode: number) {
    Object.assign(seat, { map, mode });
    command({ a: "started", map, mode });
  },
  /** The host of our room starts this mode: a player who has not unlocked it leaves. */
  allows(mode: number): boolean {
    if (!locked(mode)) return true;
    command({ a: "leave" });
    roomClosed(LOCKED);
    return false;
  },
  playing: () => command({ a: "playing" }),
  leave() {
    if (inRoom) command({ a: "leave" });
    inRoom = isHost = false;
  },
  /** Back to the main menu. */
  quit: () => disconnect(),
};

declare global {
  interface Window {
    mixNet?: typeof mixNet;
  }
}
window.mixNet = mixNet;

const locked = (mode: number) => mode === INVASION.value && !invasionOpen();

function receiveMatch(data: string) {
  if (!inRoom) return;
  const cut = isHost ? data.indexOf("|") : -1;
  mixNet.game?.message(+data.slice(0, Math.max(0, cut)), data.slice(cut + 1));
}

function receiveMoves(data: ArrayBuffer) {
  if (!inRoom || data.byteLength % 2) return;
  const numbers = new Int16Array(data);
  if (isHost) mixNet.game?.move(numbers[0] & 0xffff, numbers.subarray(1));
  else mixNet.game?.move(0, numbers);
}

function receiveCommand(message: ServerMessage) {
  switch (message.a) {
    case "rooms":
      return set({ rooms: message.rooms });
    case "error":
      if (inRoom) return roomClosed(message.error); // no way back into our room
      set({ error: message.error });
      if (message.error === CHOOSING) retry = window.setTimeout(() => request && command(request), RETRY);
      else request = null;
      return;
    case "created":
      seat = { ...request, id: message.id, key: message.key };
      enter(message.me, true);
      return mixNet.game?.host();
    case "joined":
      if (!mixNet.allows(message.mode)) return;
      if (inRoom) mixNet.game?.closed(); // somebody else runs our match now
      seat = { ...(inRoom ? seat : request), id: message.id, key: undefined, map: message.map, mode: message.mode };
      enter(message.me, false);
      return mixNet.game?.join(message.map, message.mode);
    case "resumed":
      mixNet.me = message.me;
      Object.assign(seat, { id: message.id, key: message.key });
      return;
    case "left":
      return mixNet.game?.left(message.id);
    case "host":
      isHost = message.id === mixNet.me;
      Object.assign(seat, { key: message.key, public: !seat.code });
      return mixNet.game?.newHost(message.id, message.players);
    case "closed":
      return roomClosed(message.reason);
  }
}

function enter(me: number, asHost: boolean) {
  inRoom = true;
  isHost = asHost;
  mixNet.me = me;
  mixNet.code = seat.code ?? "";
  ask(null);
}

function roomClosed(error: string) {
  const wasIn = inRoom;
  inRoom = isHost = false;
  set({ error });
  if (wasIn) mixNet.game?.closed();
}

export function savedName(): string {
  try {
    return localStorage.getItem(NAME_KEY) ?? "";
  } catch {
    return "";
  }
}

/** Connects with this username, waits while the server wakes up and comes back after a lost connection. */
export function connect(name: string): void {
  try {
    localStorage.setItem(NAME_KEY, name);
  } catch {
    // storage is blocked: ask again next time
  }
  mixNet.name = name;
  if (socket) {
    command({ a: "name", name });
    return set({ error: "" });
  }
  set({ status: "connecting", error: "", rooms: [] });
  keepTrying();

  const open = () => {
    const ws = new WebSocket(SERVER);
    let ping = 0;
    let lostPings = NaN; // counts after the first answer
    ws.binaryType = "arraybuffer";
    socket = ws;
    ws.onopen = () => {
      command({ a: "name", name: mixNet.name });
      if (inRoom) command({ ...seat, a: "resume" });
      else if (request) command(request);
      ping = window.setInterval(() => {
        if (++lostPings > LOST_PINGS) return lost(); // e.g. the phone changed from Wi-Fi to mobile data
        command({ a: "ping" });
      }, PING);
      set({ status: "online" });
    };
    ws.onmessage = ({ data }: MessageEvent<string | ArrayBuffer>) => {
      if (socket !== ws) return;
      if (data === '{"a":"pong"}') lostPings = 0;
      else if (typeof data !== "string") receiveMoves(data);
      else if (data[0] === "{") receiveCommand(JSON.parse(data) as ServerMessage);
      else receiveMatch(data);
    };
    const lost = (idle = false) => {
      clearInterval(ping);
      if (socket !== ws) return;
      ws.onclose = null;
      ws.close();
      if (ping) keepTrying(); // it was online
      if (!idle && Date.now() < giveUp) {
        window.setTimeout(() => socket === ws && open(), ping ? 0 : RETRY);
        return;
      }
      const error = state.status === "online" ? "The connection was lost" : "The server does not answer, try again later";
      socket = null;
      set({ status: "offline", rooms: [] });
      ask(null);
      roomClosed(error);
    };
    ws.onclose = ({ code }) => lost(code === IDLE);
  };
  open();
}

export function disconnect(): void {
  const ws = socket;
  mixNet.leave();
  ask(null);
  socket = null;
  ws?.close();
  set({ status: "offline", rooms: [] });
}

/** Leaves the room, if any, and opens the main menu. */
export function toMainMenu(): void {
  disconnect();
  mixNet.game?.menu();
}

/** Closing the page leaves the room for good, switching to another app does not. */
window.addEventListener("pagehide", ({ persisted }) => persisted || mixNet.leave());

export const createRoom = (isPublic: boolean, code: string) =>
  ask({ a: "create", public: isPublic, code: isPublic ? undefined : code });

export const joinRoom = (room: { id: string } | { code: string }) => ask({ a: "join", ...room });

/** The player opened or closed a form: forget the last request. */
export const cancelRequest = () => ask(null);

export const useSession = (): Session =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
  );
