import { useEffect, useState } from "react";
import { TaskDone } from "./components/DailyTasks";
import { Guide } from "./components/Guide";
import { Hud } from "./components/Hud";
import { Menu } from "./components/Menu";
import { TouchControls } from "./components/TouchControls";
import { Waiting } from "./components/Waiting";
import { initCrazyGames } from "./engine/crazyGames";
import { loadEngine } from "./engine/loadEngine";
import { isTouch } from "./touch/device";
import { t } from "./i18n";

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
      <TaskDone />
      {isTouch && <TouchControls />}
      <Menu />
      <Guide />
      <Waiting />
      {error && (
        <pre style={{ position: "fixed", inset: 0, margin: 0, padding: 24, background: "#200", color: "#fcc", zIndex: 99, whiteSpace: "pre-wrap" }}>
          {t("Game failed to start: {0}", error)}
        </pre>
      )}
    </>
  );
}
