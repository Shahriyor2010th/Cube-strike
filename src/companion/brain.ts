/**
 * The mind of Miss Seconds while she keeps a new player company (until level 5). It watches the menus and the match,
 * remembers the player in this browser, and chooses what to say. A line comes back only after most others of its topic.
 */
import { useSyncExternalStore } from "react";
import type { Mood } from "../components/MissSeconds";
import { language } from "../i18n";
import { standing } from "../progress/levels";
import { getProgress } from "../progress/progress";
import { LINES, MAP_LINES, type Line, type Topic } from "./lines";

/** She leaves when the player reaches this level. */
const LAST_LEVEL = 5;
const KEY = "mix-strike-companion";
const SNIPERS = [3, 6];
const SHOTGUN = 4;
const KATANA = 2;
const CLASSIC = 2;
const GUN_GAME = 3;
const ONE_SHOT = 4;
const INVASION = 5;
const TEAM_MODES = [0, CLASSIC, INVASION];

/** 0: only when it is quiet, 1: reactions, 2: important, replaces what she is saying */
type Weight = 0 | 1 | 2;
type Args = readonly (string | number)[];

interface GameState {
  on: boolean;
  mode: number;
  map: number;
  spectator: boolean;
  alive: boolean;
  hp: number;
  kills: number;
  deaths: number;
  level: number;
  time: number;
  resting: boolean;
  friends: number;
  enemies: number;
  first: boolean;
  leader: string;
  leaderKills: number;
  bomb: "" | "planted" | "mine";
  terrorist: boolean;
}
interface GameEvents {
  /** clock: a copy of Miss Seconds, see Invasion */
  kill: { name: string; head: boolean; katana: boolean; clock: boolean };
  death: { name: string; weapon: number; clock: boolean };
  round: { result: "win" | "lose" | "draw" };
  wave: { number: number; boss: boolean; clocks: boolean };
  /** kind: see BOSS_LINES; again: it was here before */
  boss: { kind: number; again: boolean };
  bossDown: { kind: number };
  end: { result: "win" | "lose" | "draw"; kills: number; deaths: number };
}

declare global {
  interface Window {
    mixMate?: <E extends keyof GameEvents>(event: E, data: GameEvents[E]) => void;
    /** Set by the engine: what is going on in the match */
    mixGame?: () => GameState;
  }
}

/* ---------- memory ---------- */
interface Memory {
  /** the player can switch her off in the settings */
  on: boolean;
  /** she was with this player, and has said goodbye */
  met: boolean;
  bye: boolean;
  lastVisit: number;
  /** most kills in one match */
  record: number;
  /** matches won (above 0) or lost (below 0) in a row */
  row: number;
  /** the lines she has said in every topic, the latest at the end */
  heard: Partial<Record<string, number[]>>;
}
const memory: Memory = { on: true, met: false, bye: false, lastVisit: 0, record: 0, row: 0, heard: {} };
try {
  const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "{}");
  if (saved && typeof saved === "object") Object.assign(memory, saved);
  if (!memory.heard || typeof memory.heard !== "object") memory.heard = {};
} catch {
  // damaged or blocked: she meets the player for the first time
}
function save(): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(memory));
  } catch {
    // storage is blocked: she forgets when the page is closed
  }
}

/* ---------- what the page shows ---------- */
export interface Companion {
  /** is she on the screen? */
  here: boolean;
  enabled: boolean;
  line: { id: number; text: string } | null;
  mood: Mood;
  /** where she stands in the main menu, 0 to 1 */
  spot: number;
}
let state: Companion = { here: false, enabled: memory.on, line: null, mood: "idle", spot: 0.5 };
const listeners = new Set<() => void>();
const set = (change: Partial<Companion>) => {
  state = { ...state, ...change };
  listeners.forEach((listener) => listener());
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
export const useCompanion = () => useSyncExternalStore(subscribe, () => state);

/* ---------- talking ---------- */
const random = (n: number) => Math.floor(Math.random() * n);
const chance = (part: number) => Math.random() < part;
const now = () => performance.now();
const level = () => standing(getProgress().xp).level;

const MOODS: Partial<Record<Topic, Mood>> = {
  morning: "wave", day: "wave", evening: "wave", night: "wave", longAway: "wave", bye: "wave", multiplayer: "wave",
  win: "dance", winStreak: "dance", roundWin: "dance", record: "cheer", levelUp: "cheer", streak: "cheer", firstKill: "cheer", katana: "cheer", revenge: "cheer", headshot: "cheer", leading: "cheer", gunLevel: "cheer",
  lose: "sad", death: "sad", loseStreak: "sad", hurt: "scared", lastOne: "scared", bossWarning: "scared", bossCrawler: "scared", bossFurnace: "scared", bossWorm: "scared", bossAirship: "scared", bossAlarm: "scared", bossAgain: "scared", bossDown: "dance", clocks: "scared", clockDeath: "sad", clockKill: "cheer", bestWave: "cheer", waveStopped: "dance", bombBad: "scared", dizzy: "dizzy", away: "sleep",
};

interface Speech {
  topic: string;
  text: string;
  mood: Mood;
  time: number;
}
let queue: Speech[] = [];
let current: { weight: Weight; topic: string; until: number } | null = null;
let count = 0;
/** After a line she is quiet for a moment. */
let quietUntil = 0;
let lastSaid = now();
let screen = "";
/** The tour of Guide.tsx is talking now. */
let touring = false;

/** Takes one of the lines that were not heard for the longest time, so a line comes back as late as possible. */
function pick(topic: string, lines: readonly Line[]): Line {
  const known = (memory.heard[topic] ?? []).filter((i) => i < lines.length);
  const order = [...lines.keys()].filter((i) => !known.includes(i)).concat(known); // oldest first
  const fresh = lines.length - known.length;
  const i = order[random(Math.max(fresh, Math.ceil(lines.length / 3)))];
  memory.heard[topic] = [...known.filter((k) => k !== i), i];
  save();
  return lines[i];
}

function speech(topic: string, lines: readonly Line[], args: Args): Speech {
  const text = pick(topic, lines)[language === "ru" ? 1 : 0].replace(/\{(\d)\}/g, (_, i: string) => String(args[+i] ?? ""));
  return { topic, text, mood: MOODS[topic as Topic] ?? "talk", time: 1800 + text.length * 60 };
}

function speak(next: Speech, weight: Weight): void {
  current = { weight, topic: next.topic, until: now() + next.time };
  lastSaid = now();
  set({ line: { id: ++count, text: next.text }, mood: next.mood });
}

/** Says a line of the topic, if this is a good moment. `then` follows after it. */
function say(topic: Topic, weight: Weight, args: Args = [], then: readonly [Topic, Args][] = []): boolean {
  return sayLines(topic, LINES[topic], weight, args, then);
}
function sayLines(topic: string, lines: readonly Line[], weight: Weight, args: Args = [], then: readonly [Topic, Args][] = []): boolean {
  if (!state.here || touring) return false;
  if (current ? weight <= current.weight && weight < 2 : weight === 0 && now() < quietUntil) return false;
  queue = then.map(([next, values]) => speech(next, LINES[next], values));
  speak(speech(topic, lines, args), weight);
  return true;
}

function stopTalking(): void {
  const topic = current?.topic;
  current = null;
  quietUntil = now() + 6000;
  if (topic === "bye") {
    memory.bye = true;
    save();
  }
  const next = queue.shift();
  if (next) speak(next, 2);
  else set({ line: null, mood: "idle" });
  update();
}

/** She is here until level 5, and a little longer to say goodbye. */
function update(): void {
  const young = level() < LAST_LEVEL;
  if (young && memory.on && !memory.met) {
    memory.met = true;
    save();
  }
  const here = memory.on && (young || (memory.met && !memory.bye));
  if (here !== state.here) set({ here });
}

/* ---------- menus ---------- */
const started = now();
let greeted = false;
let rested = 0;
let idleAt = now() + 20_000;
let moveAt = now() + 25_000;
let touchedAt = now();
let asleep = false;
let pokes: number[] = [];

function greet(): void {
  greeted = true;
  const days = memory.lastVisit ? Math.floor((Date.now() - memory.lastVisit) / 86_400_000) : 0;
  memory.lastVisit = Date.now();
  save();
  const date = new Date();
  const hour = date.getHours();
  const clock = `${hour}:${String(date.getMinutes()).padStart(2, "0")}`;
  if (level() >= LAST_LEVEL) say("bye", 2);
  else if (days >= 2) say("longAway", 1, [days]);
  else if (hour < 5 || hour >= 23) say("night", 1, [clock]);
  else say(chance(0.35) ? "day" : hour < 11 ? "morning" : hour < 18 ? "day" : "evening", 1);
}

function chat(): void {
  const minutes = Math.floor((now() - started) / 60_000);
  if (minutes >= 45 && minutes - rested >= 45 && say("rest", 1, [minutes])) {
    rested = minutes;
    return;
  }
  const { xp } = getProgress();
  const { level: l, into, need } = standing(xp);
  const roll = Math.random();
  if (roll < 0.15) say("toGoal", 0, [l, need - into]);
  else if (roll < 0.25) say("tasks", 0);
  else sayLines("idle", memory.record ? LINES.idle : LINES.idle.slice(0, -1), 0, [memory.record, memory.record + 3]);
}

/** The player clicks on her. */
export function poke(): void {
  pokes = [...pokes.filter((time) => now() - time < 4000), now()];
  if (pokes.length >= 4) {
    pokes = [];
    say("dizzy", 2);
  } else if (current?.topic !== "dizzy" && current?.topic !== "bye") say("poke", 2);
}

function menuTick(): void {
  if (screen === "s-main" && !greeted) return greet();
  if (now() - touchedAt > 60_000) {
    if (!asleep && say("away", 0)) asleep = true;
    if (asleep && !current && state.mood !== "sleep") set({ mood: "sleep" });
    return;
  }
  if (screen !== "s-main" || current) return;
  if (now() > idleAt) {
    idleAt = now() + 22_000 + random(20_000);
    chat();
  } else if (now() > moveAt) {
    moveAt = now() + 14_000 + random(18_000);
    if (chance(0.5)) set({ spot: Math.random() });
    else {
      set({ mood: (["look", "dance", "look", "stretch"] as const)[random(4)] });
      setTimeout(() => current || asleep || set({ mood: "idle" }), 3200);
    }
  }
}

/* ---------- the match ---------- */
const fresh = () => ({
  kills: 0, row: 0, deathsInRow: 0, lastKiller: "", killers: new Map<string, number>(), level: 1,
  bomb: "", gunLevel: 0, hurt: false, lastOne: false, hurry: false, leading: false, behind: false, quietAt: now() + 30_000,
});
let match = fresh();
let playing = false;

function begin(game: GameState): void {
  match = { ...fresh(), level: level(), gunLevel: game.level };
  const own = { [CLASSIC]: "startClassic", [GUN_GAME]: "startGunGame", [ONE_SHOT]: "startOneShot", [INVASION]: "startInvasion" } as const;
  const special = own[game.mode as keyof typeof own];
  if (special && (game.mode === INVASION || chance(0.5))) say(special, 1);
  else if (memory.row <= -1 && chance(0.6)) say("startAfterLoss", 1);
  else if (memory.row >= 1 && chance(0.6)) say("startAfterWin", 1);
  else say("start", 1);
}

function matchTick(game: GameState): void {
  const { mode } = game;
  const alone = mode === 1 || mode === GUN_GAME || mode === ONE_SHOT;
  if (game.alive) {
    if (game.hp > 60) match.hurt = false;
    else if (game.hp <= 30 && game.hp > 0 && !match.hurt) match.hurt = say("hurt", 1, [Math.ceil(game.hp)]);
  }
  if (!alone) {
    if (game.friends > 0 || !game.alive) match.lastOne = false;
    else if (game.enemies > 0 && !game.resting && !match.lastOne) match.lastOne = say("lastOne", 2, [game.enemies]);
  } else if (!match.leading && game.first && game.kills >= 3) match.leading = say("leading", 1);
  else if (!match.behind && !game.first && game.time < 100 && game.leaderKills >= game.kills + 3 && mode !== GUN_GAME) match.behind = say("behind", 0, [game.leader, game.leaderKills]);
  if (game.bomb !== match.bomb) {
    match.bomb = game.bomb;
    if (game.bomb === "mine") say("bombMine", 1);
    else if (game.bomb === "planted") say(game.terrorist ? "bombGood" : "bombBad", 2);
  }
  if (game.level > match.gunLevel) {
    match.gunLevel = game.level;
    say("gunLevel", 2, [game.level + 1]);
  }
  if (!match.hurry && game.time <= 30 && game.time > 20 && game.bomb !== "planted") match.hurry = say("hurry", 1);
  if (now() > match.quietAt && now() - lastSaid > 25_000 && game.alive && !game.resting) {
    match.quietAt = now() + 30_000 + random(25_000);
    // nothing to reload with one bullet
    sayLines("quiet", mode === ONE_SHOT ? LINES.quiet.filter(([en]) => !en.includes("reload")) : LINES.quiet, 0);
  }
}

/** In the order in which the bosses come */
const BOSS_LINES: Topic[] = ["bossCrawler", "bossFurnace", "bossWorm", "bossAirship", "bossAlarm"];

const EVENTS: { [E in keyof GameEvents]: (data: GameEvents[E]) => void } = {
  kill({ name, head, katana, clock }) {
    match.kills++;
    match.row++;
    match.deathsInRow = 0;
    if (clock) {
      if (chance(0.5)) say("clockKill", 1);
      return;
    }
    const args = [name, match.row];
    if (name === match.lastKiller) {
      match.lastKiller = "";
      if (say("revenge", 2, args)) return;
    }
    if (match.row >= 3 && match.row % 2 === 1) say("streak", 2, args);
    else if (match.kills === 1) say("firstKill", 1, args);
    else if (katana && chance(0.7)) say("katana", 1, args);
    else if (head && chance(0.7)) say("headshot", 1, args);
    else if (chance(0.5)) say("kill", 1, [name, match.kills]);
  },
  death({ name, weapon, clock }) {
    match.row = 0;
    match.deathsInRow++;
    if (clock) return void say("clockDeath", 2);
    if (!name) return;
    match.lastKiller = name;
    const times = (match.killers.get(name) ?? 0) + 1;
    match.killers.set(name, times);
    const team = TEAM_MODES.includes(window.mixGame?.().mode ?? 0);
    if (times >= 3) say("nemesis", 2, [name, times]);
    else if (match.deathsInRow % 3 === 0) say(team ? "rough" : "roughAlone", 2);
    else if (SNIPERS.includes(weapon) && chance(0.6)) say("deathSniper", 2, [name]);
    else if (weapon === SHOTGUN && chance(0.6)) say("deathShotgun", 2, [name]);
    else if (weapon === KATANA && chance(0.6)) say("deathKatana", 2, [name]);
    else say("death", 2, [name]);
  },
  round({ result }) {
    if (result === "draw") return;
    if (window.mixGame?.().mode === INVASION) say("waveStopped", 2);
    else say(result === "win" ? "roundWin" : "roundLose", 2);
  },
  wave({ number, boss, clocks }) {
    if (boss) say("bossWarning", 2);
    else if (clocks) say("clocks", 2);
    else if (number > 1) say("wave", 1, [number]);
  },
  boss({ kind, again }) {
    say(again && chance(0.5) ? "bossAgain" : BOSS_LINES[kind], 2);
  },
  bossDown() {
    say("bossDown", 2);
  },
  end({ result, kills }) {
    playing = false;
    if (result !== "draw") memory.row = result === "win" ? Math.max(0, memory.row) + 1 : Math.min(0, memory.row) - 1;
    const record = kills >= 5 && kills > memory.record;
    memory.record = Math.max(memory.record, kills);
    save();
    const then: [Topic, Args][] = [];
    if (record) then.push(["record", [kills]]);
    if (level() >= LAST_LEVEL) then.push(["bye", []]);
    else if (level() > match.level) then.push(["levelUp", [level()]]);
    const team = TEAM_MODES.includes(window.mixGame?.().mode ?? 0);
    if (result === "draw") say("draw", 2, [], then);
    else if (result === "win" && window.mixGame?.().mode === INVASION) say("bestWave", 2, [], then);
    else if (result === "win") memory.row >= 2 && chance(0.6) ? say("winStreak", 2, [memory.row], then) : say("win", 2, [], then);
    else if (memory.row <= -3) say("loseStreak", 2, [], then);
    else if (team && kills >= 8) say("loseGood", 2, [kills], then);
    else say("lose", 2, [], then);
  },
};

/* ---------- life ---------- */
function tick(): void {
  update();
  if (!state.here || touring || document.hidden) return;
  if (current && now() > current.until) stopTalking();
  const game = window.mixGame?.();
  if (!game?.on) playing = false;
  if (screen === "match" || screen === "dead") {
    if (!game?.on || game.spectator) return;
    if (!playing) {
      playing = true;
      begin(game);
    }
    matchTick(game);
  } else menuTick();
}

/** Guide.tsx tells which page is open and whether the tour is running. */
export function watch(page: string, tour: boolean): void {
  const changed = page !== screen;
  screen = page;
  if (tour && !touring) {
    greeted = true; // the tour says hello
    queue = [];
    current = null;
    set({ line: null, mood: "idle" });
  }
  if (touring && !tour) idleAt = now() + 15_000;
  touring = tour;
  if (!changed || tour) return;
  if (page === "s-shop" && chance(0.6)) say("shop", 1);
  if (page === "s-multi" && chance(0.5)) say("multiplayer", 1);
}

const CHARACTERS = ["soldier", "hazmat", "robot"] as const;

export function wakeUp(): () => void {
  const touched = () => {
    touchedAt = now();
    if (!asleep) return;
    asleep = false;
    if (!current) set({ mood: "idle" });
  };
  const chosen = (e: Event) => {
    const card = (e.target as Element).closest<HTMLElement>("#maps .card, #s-side .chars .card");
    if (!card) return;
    const map = MAP_LINES[Number(card.dataset.v)];
    if (card.dataset.ch) say(CHARACTERS[Number(card.dataset.ch)] ?? "soldier", 2);
    else if (map) sayLines(`map${card.dataset.v}`, [map], 2);
  };
  const timer = setInterval(tick, 400);
  window.mixMate = (event, data) => EVENTS[event](data);
  const moves = ["pointermove", "pointerdown", "keydown"];
  moves.forEach((name) => addEventListener(name, touched));
  addEventListener("click", chosen);
  update();
  return () => {
    clearInterval(timer);
    window.mixMate = undefined;
    moves.forEach((name) => removeEventListener(name, touched));
    removeEventListener("click", chosen);
  };
}

export function setCompanion(on: boolean): void {
  memory.on = on;
  save();
  if (!on) {
    queue = [];
    current = null;
    set({ line: null, mood: "idle" });
  }
  set({ enabled: on });
  update();
}
