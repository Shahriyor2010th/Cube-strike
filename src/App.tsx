import { useEffect, useState } from "react";
import { Hud } from "./components/Hud";
import { Menu } from "./components/Menu";
import { TouchControls } from "./components/TouchControls";
import { initCrazyGames } from "./engine/crazyGames";
import { loadEngine } from "./engine/loadEngine";
import { isTouch } from "./touch/device";

export default function App() {
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initCrazyGames();
    loadEngine()
      .then(() => document.body.classList.add("ready"))
      .catch((e: unknown) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  return (
    <>
      <Hud />
      {isTouch && <TouchControls />}
      <Menu />
      {error && (
        <pre style={{ position: "fixed", inset: 0, margin: 0, padding: 24, background: "#200", color: "#fcc", zIndex: 99, whiteSpace: "pre-wrap" }}>
          Game failed to start: {error}
        </pre>
      )}
    </>
  );
}
