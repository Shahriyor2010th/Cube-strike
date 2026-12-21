/** Static content for the menus. The game engine finds these elements by id / data-attribute, so keep them in sync. */

export interface Choice {
  value: number;
  title: string;
  desc: string;
}

export const MAPS: Choice[] = [
  { value: 0, title: "Dust", desc: "Small · close combat" },
  { value: 1, title: "Desert", desc: "Large · long range" },
  { value: 2, title: "Dust II", desc: "Large · corridors, two bomb sites" },
  { value: 3, title: "Ice Spikes", desc: "Block world · jump one block · corner spawns" },
  { value: 4, title: "The Skeld", desc: "Spaceship · T Reactor · SF Navigation" },
];

export const MODES: Choice[] = [
  { value: 0, title: "Team fight", desc: "7 rounds · 3 min · last team standing" },
  { value: 1, title: "Deadly fight", desc: "120 s · free-for-all · kills heal" },
];

export const SIDES: Choice[] = [
  { value: 0, title: "Terrorists", desc: "Spawn south" },
  { value: 1, title: "Special Forces", desc: "Spawn north" },
  { value: 2, title: "Spectator", desc: "Watch only · no playing" },
];

export interface RangeSetting {
  key: string;
  label: string;
  min: number;
  max: number;
  value: number;
  /** text shown after the value, e.g. "%" */
  suffix?: string;
}

export const SENSITIVITY: RangeSetting = { key: "sens", label: "Mouse sensitivity", min: 30, max: 250, value: 100, suffix: "%" };
export const VOLUME: RangeSetting = { key: "vol", label: "Volume", min: 0, max: 100, value: 80, suffix: "%" };
export const TERRORIST_BOTS: RangeSetting = { key: "nt", label: "Terrorist bots", min: 0, max: 20, value: 4 };
export const SF_BOTS: RangeSetting = { key: "ns", label: "Special Forces bots", min: 0, max: 20, value: 4 };

export const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;
export const DEFAULT_DIFFICULTY = 1;

/** index = weapon slot used by the engine (data-w) */
export const BOT_WEAPONS = ["AK-47", "Pistol", "Knife", "AWM", "Shotgun", "UZI Pro", "Sniper Rifle", "Minigun"] as const;

export const HELP_KEYS: ReadonlyArray<readonly [string, string]> = [
  ["W A S D", "move"],
  ["Mouse", "look"],
  ["LMB", "shoot"],
  ["RMB", "aim"],
  ["Space", "jump"],
  ["Shift", "crouch"],
  ["1", "main weapon"],
  ["2", "pistol"],
  ["3", "knife"],
  ["5 6 7", "grenades (click to throw)"],
  ["Wheel", "switch"],
  ["R", "reload"],
  ["Q", "last weapon"],
  ["G", "drop weapon"],
  ["H", "medkit"],
  ["B", "shop"],
  ["Tab", "scoreboard"],
  ["Esc", "pause"],
];

export const TIPS: readonly string[] = [
  "You carry one main weapon (AK-47, UZI Pro, Minigun, shotgun, AWM or Sniper Rifle) — buying another one drops the old one on the ground (G drops the one in hand) · headshots deal double damage · armor (leather 25%, iron 45%, diamond 65%) blocks part of all damage until you die · the Minigun spins up before it fires · the AWM and Sniper Rifle share sniper ammo, the AK-47, UZI Pro and Minigun share rifle ammo · Deadly fight: everyone is an enemy and kills heal you · open the shop (B) in the first 15 seconds · walk over dropped weapons, grenades and medkits to take them; ammo is collected automatically next to a body · Ice Spikes is a block world: every block is half a player, so you can jump up one block but not two",
  "Weapon models: “Minecraft AK-47” and “(Minecraft) Sig P320” by jape-_-, “Minecraft - AWM” by FinnishMan, “Shotgun winchester” by Mikmi, “FREE | Uzi Pro - Minecraft” by LZ Blocks, “(Minecraft) Sniper Rifle” by jape-_-, “Minecraft Diamond Armor” by TNT3412 (iron and leather are recolors), “ICE SPIKES Minecraft” (map) by DURVESH123, “Among Us - Map \"The Skeld\"” by Pablopcb, “U.S. Soldier” by samkoque (terrorist look is a recolored adaptation) · CC BY 4.0 · Minigun: “Bad Ass Hot Glue Gun” by Kastle · CC BY-NC-SA 4.0",
];
