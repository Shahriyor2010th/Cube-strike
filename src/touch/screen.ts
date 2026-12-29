import { isTouch } from "./device";

const portrait = matchMedia("(orientation: portrait)");

/** Phones have no mouse to lock: the engine's pointer lock becomes a simple "is playing" flag. */
function fakePointerLock(): void {
  let locked: Element | null = null;
  const set = (element: Element | null) => {
    if (locked === element) return;
    locked = element;
    setTimeout(() => document.dispatchEvent(new Event("pointerlockchange")));
  };
  Object.defineProperty(document, "pointerLockElement", { configurable: true, get: () => locked });
  document.exitPointerLock = () => set(null);
  Element.prototype.requestPointerLock = function (this: Element) {
    set(this);
    return Promise.resolve();
  };
}

/** Android: full screen, locked to landscape. iPhones and game portals don't allow it, the game then runs in the page. */
function goFullscreen(): void {
  if (window.self !== window.top || document.fullscreenElement || !document.documentElement.requestFullscreen) return;
  const orientation = screen.orientation as ScreenOrientation & { lock?(o: string): Promise<void> };
  document.documentElement
    .requestFullscreen({ navigationUI: "hide" })
    .then(() => orientation.lock?.("landscape"))
    .catch(() => undefined);
}

/** Must run before the engine loads. */
export function initTouchScreen(): void {
  if (!isTouch) return;
  fakePointerLock();

  const pause = () => document.exitPointerLock();
  portrait.addEventListener("change", () => portrait.matches && pause());
  document.addEventListener("visibilitychange", () => document.hidden && pause());
  document.addEventListener("fullscreenchange", () => document.fullscreenElement || pause());

  document.addEventListener("click", (e) => {
    if ((e.target as Element).closest("#m-start, #b-go, #p-res, #rotate")) goFullscreen();
  });
  // iPhones report the new size a moment after turning
  portrait.addEventListener("change", () => setTimeout(() => dispatchEvent(new Event("resize")), 300));
  // no pinch zoom
  document.addEventListener("gesturestart", (e) => e.preventDefault());
}
