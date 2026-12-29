/**
 * Phones and tablets: the main pointer is a finger. Decided once, before React and the engine start.
 * The engine reads window.mixTouch, the styles use body.touch.
 */
declare global {
  interface Window {
    mixTouch?: boolean;
    /** Set by the engine: pressed keys (jx / jy = joystick, -1..1) and camera movement in pixels. */
    mixInput?: { keys: Record<string, boolean | number>; look(dx: number, dy: number): void };
  }
}

export const isTouch = matchMedia("(pointer: coarse)").matches && navigator.maxTouchPoints > 0;

if (isTouch) {
  window.mixTouch = true;
  document.body.classList.add("touch");
}
