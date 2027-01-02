/** Levels and ranks. The names also need a Russian text in src/i18n/ru.ts. */
export const MAX_LEVEL = 50;
/** Invasion is locked before this level. */
export const INVASION_LEVEL = 5;

const RANKS = [
  { level: 1, name: "Recruit" },
  { level: 5, name: "Soldier" },
  { level: 10, name: "Sergeant" },
  { level: 20, name: "Lieutenant" },
  { level: 30, name: "Captain" },
  { level: 40, name: "Major" },
  { level: 50, name: "Legend" },
] as const;

export interface Standing {
  level: number;
  /** index of the rank, 0 = Recruit */
  rank: number;
  rankName: string;
  /** XP collected in this level, and how much the next one needs (0 at the last level) */
  into: number;
  need: number;
}

/** Level 2 needs 300 XP, and each later level needs 50 more than the one before. */
export function standing(xp: number): Standing {
  let level = 1;
  let into = xp;
  let need = 300;
  while (level < MAX_LEVEL && into >= need) {
    into -= need;
    level++;
    need += 50;
  }
  const rank = RANKS.filter((r) => level >= r.level).length - 1;
  return { level, rank, rankName: RANKS[rank].name, into, need: level < MAX_LEVEL ? need : 0 };
}
