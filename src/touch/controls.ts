/**
 * Touch input. Every finger has one job: the joystick (left side), looking around (right side) or a button.
 * Buttons send the same key and mouse events as a laptop, so the engine needs no second set of rules.
 */
const LOOK_SPEED = 2.8; // a finger travels less than a mouse
const STICK_RADIUS = 46;
const DEAD_ZONE = 0.14;

/** data-b of the button -> key code, or mouse button number */
const ACTIONS: Record<string, string | number> = {
  fire: 0,
  aim: 2,
  jump: "Space",
  crouch: "ShiftLeft",
  reload: "KeyR",
  last: "KeyQ",
  drop: "KeyG",
  score: "Tab",
  next: 0,
  view: "Space",
  up: "KeyE",
  down: "KeyQ",
};
/** These stay on until the next tap. */
const TOGGLES = new Set(["aim", "crouch", "score"]);

const send = (action: string | number, down: boolean) =>
  dispatchEvent(
    typeof action === "number"
      ? new MouseEvent(down ? "mousedown" : "mouseup", { button: action })
      : new KeyboardEvent(down ? "keydown" : "keyup", { code: action, cancelable: true }),
  );
const tap = (code: string) => {
  send(code, true);
  send(code, false);
};

interface Finger {
  job: "stick" | "look" | "button";
  x: number;
  y: number;
  button?: HTMLElement;
}

export function bindTouchControls(root: HTMLElement): () => void {
  const stick = root.querySelector<HTMLElement>("#stick")!;
  const knob = stick.firstElementChild as HTMLElement;
  const fingers = new Map<number, Finger>();

  const move = (x: number, y: number) => {
    const keys = window.mixInput?.keys;
    if (!keys) return;
    const length = Math.hypot(x, y);
    const scale = length > DEAD_ZONE ? 1 / Math.max(1, length) : 0;
    keys.jx = x * scale;
    keys.jy = -y * scale;
    knob.style.transform = `translate(${x * scale * STICK_RADIUS}px, ${y * scale * STICK_RADIUS}px)`;
  };

  const press = (button: HTMLElement, on: boolean) => {
    if (button.classList.contains("on") === on) return;
    button.classList.toggle("on", on);
    send(ACTIONS[button.dataset.b!], on);
  };
  const isToggle = (button: HTMLElement) => TOGGLES.has(button.dataset.b!);
  const releaseToggles = () => root.querySelectorAll<HTMLElement>("[data-b].on").forEach((b) => isToggle(b) && press(b, false));

  const release = (id: number) => {
    const finger = fingers.get(id);
    if (!finger) return;
    fingers.delete(id);
    if (finger.job === "stick") {
      move(0, 0);
      stick.classList.remove("on");
      stick.style.transform = "";
    }
    if (finger.button && !isToggle(finger.button)) press(finger.button, false);
  };
  const releaseAll = () => {
    [...fingers.keys()].forEach(release);
    releaseToggles();
  };

  const down = (e: PointerEvent) => {
    e.preventDefault();
    const button = (e.target as Element).closest<HTMLElement>("[data-b]") ?? undefined;
    const finger: Finger = { job: "button", x: e.clientX, y: e.clientY, button };
    if (button?.dataset.b === "pause") return document.exitPointerLock();
    if (button) {
      press(button, isToggle(button) ? !button.classList.contains("on") : true);
    } else if (e.clientX < innerWidth * 0.42 && ![...fingers.values()].some((f) => f.job === "stick")) {
      finger.job = "stick";
      // the joystick jumps under the thumb
      const home = stick.getBoundingClientRect();
      stick.style.transform = `translate(${e.clientX - home.left - home.width / 2}px, ${e.clientY - home.top - home.height / 2}px)`;
      stick.classList.add("on");
    } else {
      finger.job = "look";
    }
    fingers.set(e.pointerId, finger);
  };

  const drag = (e: PointerEvent) => {
    const finger = fingers.get(e.pointerId);
    if (!finger) return;
    if (finger.job === "stick") {
      move((e.clientX - finger.x) / STICK_RADIUS, (e.clientY - finger.y) / STICK_RADIUS);
      return;
    }
    // a finger that holds a button on the right can still turn the camera
    window.mixInput?.look((e.clientX - finger.x) * LOOK_SPEED, (e.clientY - finger.y) * LOOK_SPEED);
    finger.x = e.clientX;
    finger.y = e.clientY;
  };
  const up = (e: PointerEvent) => release(e.pointerId);

  /** HUD parts that work as buttons: carried weapons, the shop hint and the bomb prompt. */
  const hud = (e: PointerEvent) => {
    const target = e.target as Element;
    const key = target.closest("#guns div")?.querySelector("kbd")?.textContent ?? "";
    const code = /^\d$/.test(key) ? `Digit${key}` : /^[A-Z]$/.test(key) ? `Key${key}` : target.closest("#hint") ? "KeyB" : target.closest("#bomb") ? "KeyE" : "";
    if (!code) return;
    e.preventDefault();
    tap(code);
  };

  /** Dead, watching or throwing: buttons that disappear must not stay pressed. */
  const stateChanged = () => {
    if (document.body.dataset.play?.includes("dead")) releaseAll();
  };
  const paused = () => document.pointerLockElement || releaseAll();
  const block = (e: Event) => e.preventDefault();

  root.addEventListener("pointerdown", down);
  root.addEventListener("pointermove", drag);
  root.addEventListener("pointerup", up);
  root.addEventListener("pointercancel", up);
  root.addEventListener("touchstart", block, { passive: false });
  document.addEventListener("pointerdown", hud);
  document.addEventListener("pointerlockchange", paused);
  addEventListener("mixstate", stateChanged);
  addEventListener("blur", releaseAll);

  return () => {
    releaseAll();
    document.removeEventListener("pointerdown", hud);
    document.removeEventListener("pointerlockchange", paused);
    removeEventListener("mixstate", stateChanged);
    removeEventListener("blur", releaseAll);
  };
}
