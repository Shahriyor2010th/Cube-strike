/**
 * Static content for the menus. The game engine finds these elements by id / data-attribute, so keep them in sync.
 * Every text here also needs a Russian one in src/i18n/ru.ts.
 */
import { isTouch } from "../touch/device";

export interface Choice {
  value: number;
  title: string;
  desc: string;
}

export const MAPS: Choice[] = [
  { value: 0, title: "Dust", desc: "Small map, close combat" },
  { value: 1, title: "Desert", desc: "Large map, long range" },
  { value: 2, title: "Dust II", desc: "Large map with corridors" },
  { value: 3, title: "Frozen Peaks", desc: "Block world, climb the icy hills" },
  { value: 4, title: "Space Station", desc: "Nine rooms joined by corridors" },
  { value: 5, title: "Taiwan", desc: "Temple and crop fields" },
  { value: 6, title: "Level 0", desc: "Endless yellow rooms, a maze" },
  { value: 7, title: "TDM Arena", desc: "Small and fast, two floors" },
  { value: 8, title: "Industry", desc: "Factory with bridges and roofs" },
  { value: 9, title: "Hallwyl Museum", desc: "Palace rooms and a grand staircase" },
];

export const MODES: Choice[] = [
  { value: 0, title: "Team fight", desc: "7 rounds, last team standing wins" },
  { value: 1, title: "Deadly fight", desc: "2 minutes, everyone against everyone" },
  { value: 2, title: "Classic", desc: "plant the bomb, 5 maps" },
  { value: 3, title: "Gun Game", desc: "every 3 kills give you the next weapon" },
  { value: 4, title: "One Shot", desc: "one bullet, every hit kills" },
];

/** Not in the mode list: it has its own button and map. */
export const INVASION: Choice = { value: 5, title: "Invasion", desc: "hold the line against the robots" };

/** value = team number in the engine; hazmat = suit color of that team */
export const SIDES = [
  { value: 1, title: "Special Forces", hazmat: "Yellow suit" },
  { value: 0, title: "Terrorists", hazmat: "Red suit" },
] as const;

/** Robot colors, [name, hex]. The engine reads them from the color buttons. */
export const COLORS: ReadonlyArray<readonly [string, string]> = [
  ["Red", "c51111"],
  ["Blue", "132ed1"],
  ["Green", "117f2d"],
  ["Pink", "ed54ba"],
  ["Orange", "ef7d0e"],
  ["Yellow", "f5f557"],
  ["Black", "3f474e"],
  ["White", "d6e0f0"],
  ["Purple", "6b2fbb"],
  ["Brown", "71491e"],
  ["Cyan", "38fedc"],
  ["Lime", "50ef39"],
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

export const SENSITIVITY: RangeSetting = { key: "sens", label: "Look sensitivity", min: 30, max: 250, value: 100, suffix: "%" };
export const VOLUME: RangeSetting = { key: "vol", label: "Volume", min: 0, max: 100, value: 80, suffix: "%" };
export const TERRORIST_BOTS: RangeSetting = { key: "nt", label: "Terrorist bots", min: 0, max: 20, value: 4 };
export const SF_BOTS: RangeSetting = { key: "ns", label: "Special Forces bots", min: 0, max: 20, value: 4 };

/** Asked before every match of an online room */
export const HOST_BOTS: readonly RangeSetting[] = [
  { key: "bt", label: "Terrorist bots", min: 0, max: 10, value: 4 },
  { key: "bs", label: "Special Forces bots", min: 0, max: 10, value: 4 },
];
export const HOST_TEAM: RangeSetting = { key: "ba", label: "Teammate bots", min: 0, max: 6, value: 3 };

export const DIFFICULTIES = ["Easy", "Medium", "Hard"] as const;
export const DEFAULT_DIFFICULTY = 1;

/** index = weapon slot used by the engine (data-w) */
export const BOT_WEAPONS = ["AK-47", "Pistol", "Katana", "AWM", "Shotgun", "UZI Pro", "Sniper Rifle", "Minigun", "MS-30", "KelTec RFB", "Thunder", "Desert Eagle"] as const;

export const HELP_KEYS: ReadonlyArray<readonly [string, string]> = [
  ["W A S D", "Move"],
  ["Mouse", "Look around"],
  ["Left click", "Shoot"],
  ["Right click", "Aim"],
  ["Space", "Jump"],
  ["Shift", "Crouch"],
  ["1", "Main weapon"],
  ["2", "Pistol"],
  ["3", "Katana"],
  ["5 6 7", "Frag, flash, smoke (click to throw)"],
  ["Wheel", "Switch weapon"],
  ["R", "Reload"],
  ["Q", "Last weapon"],
  ["G", "Drop weapon"],
  ["H", "Use medkit"],
  ["B", "Shop"],
  ["E", "Plant the bomb (Classic), use an ammo container (Invasion)"],
  ["F5", "View from behind"],
  ["Tab", "Scoreboard"],
  ["Esc", "Pause"],
];

/** Shown instead of HELP_KEYS on phones and tablets */
export const HELP_TOUCH: ReadonlyArray<readonly [string, string]> = [
  ["Joystick side", "Slide your thumb to move, a small push walks slowly"],
  ["Other side", "Slide to look around, also while holding a button"],
  ["Fire", "Shoot, or throw the grenade in your hand"],
  ["Aim", "Tap to aim, tap again to stop"],
  ["Jump", "Jump"],
  ["Crouch", "Tap to crouch, tap again to stand up"],
  ["Weapon row", "Tap a weapon, grenade or medkit to use it"],
  ["Reload", "Reload"],
  ["Two arrows", "Last weapon"],
  ["Down arrow", "Drop weapon"],
  ["Person", "View from behind"],
  ["Shop", "Tap the SHOP text while it is open"],
  ["Plant", "Tap the PLANT THE BOMB text (Classic)"],
  ["Ammo", "Tap the text near an ammo container (Invasion)"],
  ["Three lines", "Scoreboard, tap again to close"],
  ["Two bars", "Pause"],
];

/** [title, text] */
export const TIPS: ReadonlyArray<readonly [string, string]> = [
  ["Goal", "Team fight: the last team standing wins the round, 7 rounds in total. Deadly fight: everyone is your enemy, and every kill heals you."],
  ["Classic mode", "One random terrorist carries the bomb and plants it at A or B. Planting takes 4 seconds, and the bomb explodes 22 seconds later. Special Forces win by stopping the terrorists or when the 3 minutes run out. A dropped bomb can be picked up by any terrorist."],
  ["One Shot", "Everyone is your enemy and has a Desert Eagle with one bullet and a katana. Every hit kills, and every kill gives you one more bullet. If you miss, only the katana is left. The first player with 15 kills wins, or the best one after 5 minutes. After coming back you are safe for 1.5 seconds, until you attack."],
  ["Gun Game", "Everyone is your enemy and starts with the UZI Pro. Every 3 kills give you the next of 12 weapons. The last one is the katana: the first player to get a katana kill wins. There is no shop, and spare ammo never runs out. After 20 minutes the highest level wins."],
  ["Invasion", "Opens at level 5. Robots attack in waves, and the shop opens between them. From wave 3, copies of Miss Seconds run to you and explode after 2 seconds beside you: shoot them early or run out of the red circle. Every 5th wave brings a boss: Tank Crawler, Furnace, Drill Worm, Thunderhead and The Alarm, and then they return stronger. More players make a boss stronger too. Hits on its weak points do double damage, red marks on the ground show where it will strike, and jumping helps against shock waves. The green containers behind the sandbags fill all your weapons 5 times. An empty one can be refilled for $5000. Online, up to 10 players defend the line together."],
  ["Shop", isTouch
    ? "Tap SHOP in the first 25 seconds of a round. Win rounds and get kills to earn money."
    : "Press B in the first 25 seconds of a round. Win rounds and get kills to earn money."],
  ["Weapons", "You carry one main weapon, one pistol and the katana. Buying another one drops the old one. Headshots deal double damage."],
  ["Ammo", "Rifle ammo fits the AK-47, MS-30, KelTec RFB, UZI Pro and Minigun. AWM ammo also fits the Sniper Rifle. Pistol ammo fits all pistols."],
  ["Armor", "Leather blocks 25%, iron 45% and titanium 65% of all damage, until you die."],
  ["Picking things up", "Walk over dropped weapons, grenades and medkits to take them. Ammo is collected next to a body."],
  ["Moving on block maps", "On Frozen Peaks and Taiwan you can jump up one block, but not two."],
  ["Going upstairs", "TDM Arena and Industry have upper floors: take the ramps and stairs, or jump onto crates. In the Hallwyl Museum the grand staircase leads down to the lower hall."],
];

/** [license, models] */
export const CREDITS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ["CC BY 4.0", [
    "LOWPOLY | FPS | TDM | GAME | MAP by ResoForge (map TDM Arena) – Space_One",
    "CoverFire Firing Industry lowpoly (map Industry, simplified) – 00amza",
    "The Hallwyl Museum 1st Floor Combined (map Hallwyl Museum, simplified, gaps closed) – Thomas Flynn",
    "Bomb (simplified) – ibuuuoo",
    "U.S. Soldier – samkoque (the terrorist look is a recolored adaptation)",
  ]],
  ["Sketchfab Standard license", ["(PSX) - Backroom (map Level 0) – Kasugay"]],
  ["CC BY-SA 4.0", ["Taiwan (map, block textures redrawn) – patrix"]],
  ["SIL Open Font License 1.1", ["Caveat (font of the word Mix) – The Caveat Project Authors"]],
];
