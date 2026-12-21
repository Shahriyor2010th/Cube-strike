let started: Promise<void> | null = null;

/**
 * Starts the game engine exactly once. It looks up the HUD / menu elements by id,
 * so call this only after React has rendered them (see App.tsx).
 */
export function loadEngine(): Promise<void> {
  if (!started) {
    started = import("./gameEngine.js").then(() => undefined);
  }
  return started;
}
