/**
 * Connection to the room server (server/index.js). The menu reads the state with useSession(),
 * the engine sends and receives the match through window.mixNet.
 */
import { useSyncExternalStore } from "react";

const SERVER = import.meta.env.VITE_SERVER_URL ?? `ws://${location.hostname}:8787`;
const NAME_KEY = "mix-strike-player";
/** A free Render server sleeps when nobody plays and needs about a minute to start. */
const WAKE_UP_TIME = 100_000;
const RETRY = 2_000;
const PING = 5_000;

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
  | { a: "created"; me: number }
  | { a: "joined"; me: number; map: number; mode: number }
  | { a: "left"; id: number }
  | { a: "host"; id: number; players: number[] }
  | { a: "closed"; reason: string };

let state: Session = { status: "offline", rooms: [], error: "" };
let socket: WebSocket | null = null;
let isHost = false;
let inRoom = false;
const listeners = new Set<() => void>();

function set(change: Partial<Session>) {
  state = { ...state, ...change };
  listeners.forEach((listener) => listener());
}

const command = (message: object) => socket?.readyState === WebSocket.OPEN && socket.send(JSON.stringify(message));

/** What the engine uses. */
const mixNet = {
  me: 0,
  name: "",
  game: null as Game | null,
  /** The host sends to one player or to all (0), everybody else sends to the host. */
  send(to: number, text: string) {
    if (inRoom && socket?.readyState === WebSocket.OPEN) socket.send(isHost ? `${to}|${text}` : text);
  },
  /** Positions: a late message is useless, so skip it on a slow connection. */
  move(bodies: Int16Array<ArrayBuffer>) {
    if (inRoom && socket?.readyState === WebSocket.OPEN && socket.bufferedAmount < 16_384) socket.send(bodies);
  },
  started: (map: number, mode: number) => command({ a: "started", map, mode }),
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
      return set({ error: message.error });
    case "created":
    case "joined":
      inRoom = true;
      isHost = message.a === "created";
      mixNet.me = message.me;
      set({ error: "" });
      return message.a === "created" ? mixNet.game?.host() : mixNet.game?.join(message.map, message.mode);
    case "left":
      return mixNet.game?.left(message.id);
    case "host":
      isHost = message.id === mixNet.me;
      return mixNet.game?.newHost(message.id, message.players);
    case "closed":
      return roomClosed(message.reason);
  }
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

/** Connects with this username and tries again while the server wakes up. */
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
  const giveUp = Date.now() + WAKE_UP_TIME;

  const open = () => {
    const ws = new WebSocket(SERVER);
    let ping = 0;
    ws.binaryType = "arraybuffer";
    socket = ws;
    ws.onopen = () => {
      command({ a: "name", name: mixNet.name });
      ping = window.setInterval(() => command({ a: "ping" }), PING);
      set({ status: "online" });
    };
    ws.onmessage = ({ data }: MessageEvent<string | ArrayBuffer>) => {
      if (typeof data !== "string") receiveMoves(data);
      else if (data[0] === "{") receiveCommand(JSON.parse(data) as ServerMessage);
      else receiveMatch(data);
    };
    ws.onclose = () => {
      clearInterval(ping);
      if (socket !== ws) return;
      if (state.status === "connecting" && Date.now() < giveUp) {
        window.setTimeout(() => socket === ws && open(), RETRY);
        return;
      }
      const error = state.status === "online" ? "The connection was lost" : "The server does not answer, try again later";
      socket = null;
      set({ status: "offline", rooms: [] });
      roomClosed(error);
    };
  };
  open();
}

export function disconnect(): void {
  const ws = socket;
  socket = null;
  inRoom = isHost = false;
  ws?.close();
  set({ status: "offline", rooms: [], error: "" });
}

export const createRoom = (isPublic: boolean, code: string) => {
  set({ error: "" });
  command({ a: "create", public: isPublic, code: isPublic ? undefined : code });
};

export const joinRoom = (room: { id: string } | { code: string }) => {
  set({ error: "" });
  command({ a: "join", ...room });
};

export const clearError = () => state.error && set({ error: "" });

export const useSession = (): Session =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
  );
