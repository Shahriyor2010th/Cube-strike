import { isTouch } from "./touch/device";

/** The menu background follows the mouse a little: --mx and --my go from -1 to 1 (used in game.css). */
export function initMenuMotion(): void {
  if (isTouch) return;
  addEventListener("mousemove", (e) => {
    const menu = document.getElementById("menu");
    if (!menu || document.pointerLockElement) return;
    menu.style.setProperty("--mx", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
    menu.style.setProperty("--my", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
  });
}
