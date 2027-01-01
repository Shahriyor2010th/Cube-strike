import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { isTouch } from "../touch/device";
import { MissSeconds, type Mood } from "./MissSeconds";

export interface Scene {
  id: string;
  mood: Mood;
  /** the element she talks about */
  at?: string;
  /** during a match she stays in the corner */
  play: boolean;
  /** she only keeps company: small at the top or at the foot of a page, in the lower right corner, or at this part (0 to 1) of the main menu */
  stay?: "page" | "shop" | "foot" | "corner" | number;
  bubble: ReactNode;
  /** another bubble in the same place */
  bubbleId?: number;
  onPoke?: () => void;
}

interface Place {
  x: number;
  y: number;
  width: number;
  /** the side of the element, seen from her */
  side: 1 | -1;
  aim: number;
  bubble: { x: number; width: number };
  /** the highlighted element */
  spot?: DOMRect;
}

const GAP = 14;
const SHAPE = 190 / 160; // of the drawing
const SHOULDER = 0.5; // part of her height
const WALK = 0.34; // pixels per millisecond
const RUN = 1.1;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

function findPlace({ at, play, stay }: Scene): Place {
  const low = innerHeight <= 560;
  const corner = stay === "corner" && !low;
  const small = typeof stay === "string" && !corner;
  const width = play ? (isTouch ? 46 : 92) : small ? (low ? 46 : 64) : Math.max(84, Math.min(innerHeight * 0.18, 140));
  const height = width * SHAPE;
  const bubbleWidth = low ? 230 : 290;
  const rect = at ? document.querySelector(at)?.getBoundingClientRect() : undefined;
  const spot = rect?.width ? rect : undefined;
  const group = width + GAP + bubbleWidth;

  // at the foot of a page, left of its buttons
  if (stay === "foot") {
    const x = Math.max(GAP, (innerWidth - 1040) / 2);
    return { x, y: innerHeight - height - (low ? 4 : 24), width, side: 1, aim: 0, bubble: { x: x + width + GAP, width: bubbleWidth } };
  }
  // at the top of a page next to its title, or in the lower right corner
  if (small || corner) {
    const x = innerWidth * (corner ? 0.98 : stay === "shop" ? 0.66 : 0.88) - width;
    return { x, y: corner ? innerHeight - height - 20 : 6, width, side: -1, aim: 0, bubble: { x: x - GAP - bubbleWidth, width: bubbleWidth } };
  }

  if (play || !spot) {
    const free = innerWidth * 0.97 - group;
    const x = play ? (isTouch ? 10 : 20) : Math.max(GAP, stay === undefined ? innerWidth * 0.75 - group / 2 - GAP : innerWidth * 0.4 + (free - innerWidth * 0.4) * Number(stay));
    const y = play && isTouch ? 108 : innerHeight - height - (play ? 150 : low ? 14 : 60);
    const aim = spot ? angle(spot.left + spot.width / 2 - x - width, spot.top + spot.height / 2 - y - height * SHOULDER) : 0;
    return { x, y, width, side: 1, aim, bubble: { x: x + width + GAP, width: bubbleWidth }, spot };
  }
  // beside the element, with the bubble on her other side
  const onRight = innerWidth - spot.right > spot.left;
  const x = onRight
    ? Math.min(spot.right + GAP, innerWidth - group - GAP)
    : Math.max(spot.left - GAP - width, bubbleWidth + 2 * GAP);
  const middle = spot.top + spot.height / 2;
  const y = Math.max(8, Math.min(middle - height * SHOULDER, innerHeight - height - 8));
  return {
    x, y, width, spot,
    side: onRight ? -1 : 1,
    aim: angle(onRight ? -70 : 70, middle - y - height * SHOULDER),
    bubble: { x: onRight ? x + width + GAP : x - GAP - bubbleWidth, width: bubbleWidth },
  };
}
const angle = (dx: number, dy: number) => Math.round((Math.atan2(dy, dx) * 180) / Math.PI);

/**
 * Miss Seconds on the screen. She comes in from the side, walks to the place of the scene and talks there.
 * Without a scene she walks away; in a hurry she runs, and the next scene waits until she is gone.
 */
export function Actor({ scene, hurry, onGone }: { scene: Scene | null; hurry: boolean; onGone: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const here = useRef<{ x: number; y: number } | null>(null); // null: behind the scenes
  const [move, setMove] = useState<{ mood: Mood; side: 1 | -1 }>({ mood: "walk", side: -1 });
  const [place, setPlace] = useState<Place | null>(null);
  const [resized, setResized] = useState(0);

  useEffect(() => {
    let timer = 0;
    const again = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => setResized((n) => n + 1), 200);
    };
    addEventListener("resize", again);
    addEventListener("scroll", again, true);
    return () => {
      clearTimeout(timer);
      removeEventListener("resize", again);
      removeEventListener("scroll", again, true);
    };
  }, []);

  useEffect(() => {
    const el = box.current!;
    let walking: Animation | undefined;
    let stopped = false;

    const go = async (x: number, y: number, run: boolean) => {
      const from = here.current!;
      const way = Math.hypot(x - from.x, y - from.y);
      if (way < 4) return;
      setMove({ mood: run ? "run" : "walk", side: x < from.x ? -1 : 1 });
      walking = el.animate([{ translate: `${from.x}px ${from.y}px` }, { translate: `${x}px ${y}px` }], {
        duration: still ? 1 : Math.max(250, way / (run ? RUN : WALK)),
        easing: run ? "ease-in" : "linear",
        fill: "forwards",
      });
      await walking.finished.catch(() => undefined);
      if (!stopped) here.current = { x, y };
    };
    const leave = async () => {
      if (!here.current) return;
      const { x, y } = here.current;
      const width = el.offsetWidth;
      await go(x + width / 2 < innerWidth / 2 ? -width - 40 : innerWidth + 40, y, hurry);
      if (!stopped) here.current = null;
    };
    const play = async () => {
      setPlace(null);
      if (!scene || hurry) {
        await leave();
        if (!stopped && hurry) onGone();
        return;
      }
      await new Promise(requestAnimationFrame); // the page is laid out
      if (stopped) return;
      const next = findPlace(scene);
      el.style.width = `${next.width}px`;
      here.current ??= { x: next.x + next.width / 2 < innerWidth / 2 && scene.play ? -next.width - 40 : innerWidth + 40, y: next.y };
      await go(next.x, next.y, scene.play);
      if (!stopped) setPlace(next);
    };
    void play();

    return () => {
      stopped = true;
      if (walking?.playState !== "running") return;
      const { left, top } = el.getBoundingClientRect(); // she turns around on the way
      here.current = { x: left, y: top };
    };
  }, [scene?.id, hurry, resized]);

  const talking = place && scene && !hurry;
  return (
    <>
      <div ref={box} className={scene?.onPoke ? "actor free" : "actor"} onClick={scene?.onPoke}>
        <MissSeconds
          mood={talking ? scene.mood : move.mood}
          side={talking ? place.side : move.side}
          aim={talking ? place.aim : 0}
        />
      </div>
      {talking && place.spot && (
        <div className="spot" style={{ left: place.spot.left - 6, top: place.spot.top - 6, width: place.spot.width + 12, height: place.spot.height + 12 }} />
      )}
      {talking && scene.bubble && <Bubble key={`${scene.id} ${scene.bubbleId}`} place={place} free={!!scene.onPoke}>{scene.bubble}</Bubble>}
    </>
  );
}

function Bubble({ place, free, children }: { place: Place; free: boolean; children: ReactNode }) {
  const { x, y, width, bubble } = place;
  const box = useRef<HTMLDivElement>(null);
  const mouth = y + width * SHAPE * SHOULDER;
  const [top, setTop] = useState(mouth);
  useLayoutEffect(() => {
    const height = box.current!.offsetHeight;
    setTop(Math.max(8, Math.min(mouth - height / 2, innerHeight - height - 8)));
  }, [mouth]);
  return (
    <div
      ref={box}
      className={`bubble talk${bubble.x < x ? " before" : ""}${free ? " chat" : ""}`}
      role="status"
      style={{ left: bubble.x, top, width: bubble.width, "--tip": `${mouth - top}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}
