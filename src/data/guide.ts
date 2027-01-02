import { isTouch } from "../touch/device";

/** What Miss Seconds says. Every text also needs a Russian one in src/i18n/ru.ts. */
export interface Step {
  text: string;
  /** she walks to this element and points at it */
  at?: string;
}

/** Shown once, when the screen with this id opens */
export const SCREEN_GUIDE: Readonly<Record<string, readonly Step[]>> = {
  "s-main": [
    { text: "Hi, I'm Miss Seconds! Welcome to Mix-Strike. Let me show you around, it takes only a few seconds." },
    { at: "#m-start", text: "Here you start a match with bots." },
    { at: "#m-inv", text: "Invasion! Hold the line against waves of robots. It opens at level 5." },
    { at: "#m-multi", text: "Here you play online with your friends." },
    { at: "#m-set", text: "Sound, bots and controls are in here." },
    { at: ".tasks > button", text: "And I have three tasks for you every day. They give XP! Now press START when you are ready." },
  ],
  "s-start": [
    { at: "#maps .card", text: "Pick a map. Dust is good for your first match." },
    { at: "#mode", text: "Here you choose the game mode. Start with Team fight." },
    { at: "#b-next", text: "Ready? Then go on!" },
  ],
  "s-side": [
    { at: "#s-side .chars .card", text: "Choose your team and your character. The robot comes in 12 colors!" },
    { at: "#b-go", text: "Press here and the match begins. I'd better run!" },
  ],
  "s-shop": [
    { at: "#shopgrid .item", text: "Buy weapons and armor here. Kills and won rounds bring money." },
    { at: "#shopdone", text: "Done shopping? Press PLAY!" },
  ],
  "s-kind": [{ at: "#k-inv", text: "Play the usual modes, or defend the line with your friends from level 5!" }],
  "s-end": [{ text: "Well played! Every match gives you XP, and my daily tasks give even more." }],
};

export interface MatchStep extends Step {
  /** one of these keys (or "mouse") shows that the player has understood */
  keys: readonly string[];
}

/** The first match, step by step. She stays in her corner, `at` is only highlighted. */
export const MATCH_GUIDE: readonly MatchStep[] = isTouch
  ? [
      { text: "Slide your left thumb to move and your right thumb to look around.", keys: [] },
      { text: "The biggest button shoots. The one with the crosshair aims.", keys: ["mouse"] },
      { at: "#hint", text: "Tap SHOP at the top to buy weapons while it is open.", keys: ["KeyB"] },
      { at: "#guns", text: "Tap a weapon in the row below to use it. The person button shows you from behind.", keys: ["Digit1", "Digit2", "Digit3", "F5"] },
      { at: "#mini", text: "Stay near your team and watch the minimap. Good luck!", keys: [] },
    ]
  : [
      { text: "Move with W A S D, jump with Space and look around with the mouse.", keys: ["KeyW", "KeyA", "KeyS", "KeyD"] },
      { text: "Left click shoots, right click aims. Hits on the head hurt twice as much.", keys: ["mouse"] },
      { at: "#hint", text: "Press B to open the shop in the first 25 seconds of a round.", keys: ["KeyB"] },
      { at: "#guns", text: "Change weapons with 1, 2 and 3, reload with R. F5 shows you from behind.", keys: ["Digit1", "Digit2", "Digit3", "KeyR", "F5"] },
      { at: "#mini", text: "Stay near your team and watch the minimap. Good luck!", keys: [] },
    ];

/** The rules of One Shot, shown in the first match of that mode */
export const ONE_SHOT_GUIDE: readonly MatchStep[] = [
  { text: "This is One Shot! You have one bullet, and every hit kills.", keys: ["mouse"] },
  { text: "Each kill gives you one more bullet. If you miss, get close with the katana!", keys: [] },
  { text: "The first one with 15 kills wins. I'd better hide!", keys: [] },
];

/** The rules of Invasion, shown in the first match of that mode */
export const INVASION_GUIDE: readonly MatchStep[] = [
  { text: "The robots come from the city. Stay behind the sandbags and stop them!", keys: [] },
  { at: "#hint", text: "Every kill gives money. The shop is open only between the waves.", keys: ["KeyB"] },
  { text: "Out of ammo? The green containers behind you fill all your weapons.", keys: ["KeyE"] },
  { text: "If you fall, your team can still save the wave, and you come back after it.", keys: [] },
];

/** Loading and waiting */
export const WAIT_TIPS: readonly string[] = [
  "Crouching makes you a smaller target.",
  "Reload behind cover, never in front of an enemy.",
  "The katana is the fastest thing to run with.",
  "Snipers hit best when you aim through the scope.",
  "A smoke grenade hides you from bots too.",
  "Walk over dropped weapons to pick them up.",
  "Look at the minimap: enemies who shoot appear there.",
  "Each daily task gives 100 XP.",
];
