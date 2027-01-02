/**
 * The player's XP and daily tasks. They are kept only in this browser. The engine reports to `window.mixProgress`,
 * and the menu components read the state with `useProgress`.
 */
import { useSyncExternalStore } from "react";
import { INVASION_LEVEL, standing } from "./levels";
import { TASK_XP, tasksOf, today, type Task, type TaskEvent } from "./daily";

const KEY = "mix-strike-progress";
const BOT_KILL = [5, 10, 15]; // easy, medium, hard
const PLAYER_KILL = 20;
const PLANT = 30;
const WAVE = 30;
const FINISH = 100;
const WIN = 100;
/** Kills and bombs give at most this much in one match, so a match gives 500 at most. */
const ACTION_LIMIT = 300;
/** Every wave stopped in Invasion raises that limit: these matches are long. */
const WAVE_LIMIT = 60;
/** A shorter match gives no XP for finishing and winning. */
const MIN_SECONDS = 60;

/** What the last finished match gave, shown on the end page */
export interface MatchReward {
  total: number;
  finish: number;
  win: number;
  actions: number;
  limit: boolean;
  tasks: number;
}

interface Saved {
  xp: number;
  /** most waves stopped in one Invasion match */
  best: number;
  /** the day of the tasks, and how far each of them is */
  day: number;
  counts: number[];
}

export interface Progress extends Saved {
  /** a task that was just completed, shown during the match */
  done: Task | null;
  reward: MatchReward | null;
}

const whole = (n: unknown) => (typeof n === "number" && n >= 0 && n < 1e9 ? Math.floor(n) : 0);

function load(): Saved {
  let saved: Partial<Record<keyof Saved, unknown>> = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {};
  } catch {
    // damaged or blocked: start from zero
  }
  const day = today();
  const counts = saved.day === day && Array.isArray(saved.counts) ? saved.counts : [];
  return { xp: whole(saved.xp), best: whole(saved.best), day, counts: tasksOf(day).map((_, i) => whole(counts[i])) };
}

let state: Progress = { ...load(), done: null, reward: null };
const listeners = new Set<() => void>();
const set = (change: Partial<Progress>) => {
  state = { ...state, ...change };
  listeners.forEach((listener) => listener());
};

/** Takes over a new day and what another tab has saved. */
function refresh(): void {
  const saved = load();
  const counts = saved.counts.map((n, i) => (state.day === saved.day ? Math.max(n, state.counts[i]) : n));
  set({ xp: Math.max(state.xp, saved.xp), best: Math.max(state.best, saved.best), day: saved.day, counts });
}
setInterval(refresh, 60_000);

let match = { mode: 0, limit: ACTION_LIMIT, actions: 0, tasks: 0, startedAt: 0 };

/** Adds XP and counts the events for the tasks. Saved at once, so nothing is lost when the page is closed. */
function add(amount: number, ...events: TaskEvent[]): void {
  refresh();
  const { day, best } = state;
  let { xp, done } = state;
  xp += amount;
  const counts = tasksOf(day).map((task, i) => {
    const n = state.counts[i];
    if (n >= task.goal || !events.includes(task.event) || (task.mode ?? match.mode) !== match.mode) return n;
    if (n + 1 === task.goal) {
      done = task;
      xp += TASK_XP;
      match.tasks += TASK_XP;
    }
    return n + 1;
  });
  set({ xp, counts, done });
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: 1, xp, best, day, counts }));
  } catch {
    // storage is blocked: the progress lasts until the page is closed
  }
}

function action(amount: number, ...events: TaskEvent[]): void {
  const xp = Math.min(amount, match.limit - match.actions);
  match.actions += xp;
  add(xp, ...events);
}

const mixProgress = {
  start(mode: number): void {
    match = { mode, limit: ACTION_LIMIT, actions: 0, tasks: 0, startedAt: performance.now() };
    set({ done: null, reward: null });
  },
  kill(isPlayer: boolean, difficulty: number, headshot: boolean): void {
    const xp = isPlayer ? PLAYER_KILL : BOT_KILL[difficulty] ?? BOT_KILL[1];
    if (headshot) action(xp, "kill", "headshot");
    else action(xp, "kill");
  },
  plant(): void {
    action(PLANT, "plant");
  },
  /** A wave of Invasion was stopped. */
  wave(number: number): void {
    match.limit += WAVE_LIMIT;
    set({ best: Math.max(state.best, number) });
    action(WAVE);
  },
  best: () => state.best,
  /** The match is over. Without enemies there is nothing to win. */
  end(won: boolean, hadEnemies: boolean): void {
    const counts = hadEnemies && performance.now() - match.startedAt >= MIN_SECONDS * 1000;
    const finish = counts ? FINISH : 0;
    const win = counts && won ? WIN : 0;
    if (win) add(finish + win, "finish", "win");
    else if (finish) add(finish, "finish");
    const { actions, tasks } = match;
    const total = finish + win + actions + tasks;
    set({ done: null, reward: { total, finish, win, actions, limit: actions >= match.limit, tasks } });
  },
};

declare global {
  interface Window {
    mixProgress?: typeof mixProgress;
  }
}
window.mixProgress = mixProgress;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
export const getProgress = () => state;
export const useProgress = () => useSyncExternalStore(subscribe, () => state);

export const invasionOpen = () => standing(state.xp).level >= INVASION_LEVEL;
export const useInvasionOpen = () => useSyncExternalStore(subscribe, invasionOpen);
