/** The daily tasks. Every text also needs a Russian one in src/i18n/ru.ts. */
export const TASK_XP = 100;

/** What the engine reports; the modes are 0 team fight, 1 deadly fight, 2 classic, 3 gun game, 4 one shot, 5 invasion */
export type TaskEvent = "kill" | "headshot" | "plant" | "finish" | "win";

export interface Task {
  text: string;
  event: TaskEvent;
  goal: number;
  /** counts only in this mode */
  mode?: number;
}

/** Each day has one task of every row, always another one than the day before. */
const TASKS: readonly (readonly Task[])[] = [
  [
    { text: "Get {0} kills", event: "kill", goal: 15 },
    { text: "Get {0} headshot kills", event: "headshot", goal: 5 },
    { text: "Get {0} kills", event: "kill", goal: 25 },
    { text: "Get {0} headshot kills", event: "headshot", goal: 10 },
  ],
  [
    { text: "Finish {0} matches", event: "finish", goal: 2 },
    { text: "Win a match", event: "win", goal: 1 },
    { text: "Finish {0} matches", event: "finish", goal: 3 },
    { text: "Win {0} matches", event: "win", goal: 2 },
  ],
  [
    { text: "Get {0} kills in Deadly Fight", event: "kill", goal: 10, mode: 1 },
    { text: "Get {0} kills in Classic", event: "kill", goal: 5, mode: 2 },
    { text: "Get {0} kills in Gun Game", event: "kill", goal: 10, mode: 3 },
    { text: "Get {0} kills in One Shot", event: "kill", goal: 10, mode: 4 },
    { text: "Plant the bomb in Classic", event: "plant", goal: 1, mode: 2 },
    { text: "Get {0} kills in Team Fight", event: "kill", goal: 10, mode: 0 },
  ],
];

const HOUR = 3_600_000;
const localTime = () => Date.now() - new Date().getTimezoneOffset() * 60_000;

/** Number of the day; a new one starts at midnight on the player's clock. */
export const today = () => Math.floor(localTime() / (24 * HOUR));
export const hoursLeft = () => 24 - Math.floor((localTime() / HOUR) % 24);
export const tasksOf = (day: number) => TASKS.map((row) => row[day % row.length]);
