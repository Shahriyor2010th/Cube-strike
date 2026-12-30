/** Custom button layout: position, size, opacity and visibility of everything on the phone screen, saved on the device. */
export interface Placement {
  /** center, as a share of the screen (0..1); missing = default place */
  x?: number;
  y?: number;
  size: number;
  opacity: number;
  hidden: boolean;
}
export type Layout = Record<string, Placement>;

export interface Item {
  id: string;
  label: string;
  selector: string;
  /** shown while playing, while watching other players, or both */
  when: "play" | "watch" | "both";
  /** the game can't be played without it */
  required?: boolean;
}

const button = (id: string, label: string, when: Item["when"] = "play", required = false): Item => ({ id, label, when, required, selector: `[data-b=${id}]` });

export const ITEMS: readonly Item[] = [
  { id: "stick", label: "Joystick", selector: "#stick", when: "both", required: true },
  button("fire", "Fire", "play", true),
  button("fire2", "Second fire button"),
  button("aim", "Aim"),
  button("jump", "Jump"),
  button("crouch", "Crouch"),
  button("reload", "Reload"),
  button("last", "Last weapon"),
  button("drop", "Drop weapon"),
  button("pause", "Pause", "both", true),
  button("score", "Scoreboard", "both"),
  button("cam", "View from behind"),
  button("next", "Next player", "watch", true),
  button("view", "Change view", "watch", true),
  button("up", "Fly up", "watch"),
  button("down", "Fly down", "watch"),
  { id: "guns", label: "Weapon row", selector: "#guns", when: "play", required: true },
  { id: "hint", label: "Shop", selector: "#hint", when: "play", required: true },
  { id: "bomb", label: "Plant the bomb", selector: "#bomb", when: "play", required: true },
  { id: "wp", label: "Ammo", selector: "#wp", when: "play" },
  { id: "hp", label: "Health", selector: "#hp", when: "play" },
  { id: "inv", label: "Money", selector: "#inv", when: "play" },
  { id: "mini", label: "Minimap", selector: "#mini", when: "both" },
];

export const elementOf = (item: Item) => document.querySelector<HTMLElement>(item.selector);

/** The second fire button is there for players who want it. */
export const defaultPlacement = (id: string): Placement => ({ size: 1, opacity: 1, hidden: id === "fire2" });

const KEY = "mix-strike-buttons";
const within = (value: unknown, min: number, max: number, fallback: number) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;

export const MIN_SIZE = 0.5;
export const MAX_SIZE = 2;
export const MIN_OPACITY = 0.2;

export function loadLayout(): Layout {
  let saved: Record<string, Partial<Placement> | undefined> = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {};
  } catch {
    // private mode or damaged data: use the default layout
  }
  return Object.fromEntries(
    ITEMS.map(({ id, required }) => {
      const base = defaultPlacement(id);
      const s = saved[id];
      if (!s) return [id, base];
      const placed = typeof s.x === "number" && typeof s.y === "number";
      return [id, {
        ...(placed && { x: within(s.x, 0, 1, 0.5), y: within(s.y, 0, 1, 0.5) }),
        size: within(s.size, MIN_SIZE, MAX_SIZE, 1),
        opacity: within(s.opacity, MIN_OPACITY, 1, 1),
        hidden: !required && (s.hidden ?? base.hidden),
      }];
    }),
  );
}

export function saveLayout(layout: Layout): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(layout));
  } catch {
    // the layout still works until the page is closed
  }
}

/** Writes the layout into CSS variables; src/styles/touch.css does the rest. */
export function applyLayout(layout: Layout): void {
  for (const item of ITEMS) {
    const element = elementOf(item);
    if (!element) continue;
    const { x, y, size, opacity, hidden } = layout[item.id];
    element.classList.toggle("moved", x !== undefined);
    element.classList.toggle("off", hidden);
    element.style.setProperty("--x", `${(x ?? 0) * 100}%`);
    element.style.setProperty("--y", `${(y ?? 0) * 100}%`);
    element.style.setProperty("--k", String(size));
    element.style.setProperty("--o", String(opacity));
  }
}
