import { useEffect, useRef, useState } from "react";
import { poke, useCompanion, wakeUp, watch } from "../companion/brain";
import { INVASION_GUIDE, MATCH_GUIDE, ONE_SHOT_GUIDE, SCREEN_GUIDE, type MatchStep } from "../data/guide";
import { t } from "../i18n";
import { isTouch } from "../touch/device";
import { Actor, type Scene } from "./Actor";
import { useScreen, useWaiting } from "./screenState";

const KEY = "mix-strike-miss-seconds";
const RESTART = "mixguide";
const EVERYTHING = ["match", ...Object.keys(SCREEN_GUIDE)];
/** Buttons that send her away in a hurry: the match begins, or her own page opens */
const HURRY = "#b-go, #m-inv:not(.locked), #shopdone, .tasks > button";
/** Where she stands on a page while she only keeps company; at the top of the others */
const STAY: Readonly<Record<string, Scene["stay"]>> = { "s-shop": "shop", "s-pause": "corner", "s-end": "corner", "s-kind": "foot", "s-bots": "foot" };
const MIN_TIME = 2800;
const MAX_TIME = 10_000;

/** Seen parts. Players who already have XP know the game. */
function loadSeen(): string[] {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved !== null) return saved.split(",");
    return JSON.parse(localStorage.getItem("mix-strike-progress") ?? "{}")?.xp > 0 ? EVERYTHING : [];
  } catch {
    return []; // storage is blocked or damaged
  }
}

/** Settings: shows the guide from the beginning */
export const restartGuide = () => dispatchEvent(new Event(RESTART));

/** Miss Seconds shows new players around: a short tour on every menu page and a few tips in the first match. */
export function Guide() {
  const [seen, setSeen] = useState(loadSeen);
  /** the step of every page, of "match", "oneshot" and "invasion"; it stays when the player leaves for a moment */
  const [steps, setSteps] = useState<Readonly<Record<string, number>>>({});
  const [hurry, setHurry] = useState(false);
  const screen = useScreen();
  const waiting = useWaiting();
  const before = useRef(screen);
  const companion = useCompanion();

  const see = (...parts: string[]) => setSeen((old) => [...new Set([...old, ...parts])]);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, seen.join(","));
    } catch {
      // the guide comes again next time
    }
  }, [seen]);

  useEffect(() => {
    const restart = () => {
      setSeen([]);
      setSteps({});
    };
    addEventListener(RESTART, restart);
    return () => removeEventListener(RESTART, restart);
  }, []);

  // who goes on has understood the page; settings and multiplayer are only a detour
  useEffect(() => {
    const old = before.current;
    before.current = screen;
    if (old !== screen && SCREEN_GUIDE[old] && screen && !["s-set", "s-multi"].includes(screen)) see(old);
  }, [screen]);

  const match = screen === "match";
  const play = document.body.dataset.play ?? "";
  const noShop = play.includes("gg"); // Gun Game
  const oneShot = match && play.includes("os");
  const invasion = match && play.includes("inv");
  const part = oneShot ? "oneshot" : invasion ? "invasion" : screen; // what is explained now
  const active = !waiting && !seen.includes(part);
  const matchSteps = MATCH_GUIDE.filter(({ keys }) => !noShop || !keys.includes("KeyB"));
  const tour = !active ? [] : oneShot ? ONE_SHOT_GUIDE : invasion ? INVASION_GUIDE : match ? matchSteps : SCREEN_GUIDE[screen] ?? [];
  const n = Math.min(steps[part] ?? 0, tour.length - 1);
  const step = tour[n];
  const last = n === tour.length - 1;
  const next = () => (last ? see(part) : setSteps({ ...steps, [part]: n + 1 }));

  // when there is nothing to explain, she keeps the player company
  useEffect(wakeUp, []);
  useEffect(() => watch(waiting ? "" : screen, !!step), [screen, waiting, !!step]);

  // using the element she points at also goes on
  useEffect(() => {
    const used = (e: Event) => {
      const target = e.target as Element;
      if (target.closest(HURRY)) setHurry(true);
      if (!match && step?.at && target.closest(step.at) && (e.type === "change" || !target.closest("select"))) next();
    };
    addEventListener("click", used, true);
    addEventListener("change", used, true);
    return () => {
      removeEventListener("click", used, true);
      removeEventListener("change", used, true);
    };
  });

  let scene: Scene | null = null;
  if (step) {
    const hello = screen === "s-main" && n === 0;
    scene = {
      id: `${part} ${n}`,
      at: step.at,
      play: match,
      stay: STAY[screen] === "corner" ? "corner" : undefined,
      mood: screen === "s-end" ? "cheer" : hello ? "wave" : step.at ? "point" : "talk",
      bubble: match ? (
        <div onPointerDown={isTouch ? () => see(part) : undefined}>
          <p>{t(step.text)}</p>
          <small>{t(isTouch ? "Tap here to hide the tips" : "Enter hides the tips")}</small>
        </div>
      ) : (
        <>
          <p>{t(step.text)}</p>
          <div>
            <button onClick={next}>{t(hello ? "SHOW ME" : last ? "OK" : "NEXT")}</button>
            {!last && <button className="no" onClick={() => see(...EVERYTHING)}>{t("SKIP")}</button>}
          </div>
        </>
      ),
    };
  }
  if (!step && companion.here && screen && !waiting) {
    const play = match || screen === "dead";
    const stay = play ? undefined : screen === "s-main" ? companion.spot : STAY[screen] ?? "page";
    scene = {
      id: play ? "company match" : `company ${stay}`,
      play,
      stay,
      mood: companion.mood,
      bubble: companion.line && <p>{companion.line.text}</p>,
      bubbleId: companion.line?.id,
      onPoke: play ? undefined : poke,
    };
  }
  return (
    <>
      <Actor scene={scene} hurry={hurry} onGone={() => setHurry(false)} />
      {match && step && <MatchKeys key={`${part} ${n}`} step={step as MatchStep} onNext={next} onEnd={() => see(part)} />}
    </>
  );
}

/** The mouse is locked during a match: a step ends when the player does it, or after a while. */
function MatchKeys({ step: { keys }, onNext, onEnd }: { step: MatchStep; onNext: () => void; onEnd: () => void }) {
  useEffect(() => {
    const started = performance.now();
    let timer = setTimeout(onNext, MAX_TIME);
    const act = (action: string) => {
      if (action === "Enter") return onEnd();
      if (!keys.includes(action)) return;
      if (action === "KeyB") return onNext(); // the shop covers the tips
      clearTimeout(timer);
      timer = setTimeout(onNext, Math.max(600, MIN_TIME - (performance.now() - started)));
    };
    const key = (e: KeyboardEvent) => act(e.code);
    const mouse = () => act("mouse");
    addEventListener("keydown", key);
    addEventListener("mousedown", mouse);
    return () => {
      clearTimeout(timer);
      removeEventListener("keydown", key);
      removeEventListener("mousedown", mouse);
    };
  }, []);
  return null;
}
