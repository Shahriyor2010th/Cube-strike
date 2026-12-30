import { memo, useEffect, useRef } from "react";
import { bindTouchControls } from "../touch/controls";
import { applyLayout, loadLayout } from "../touch/layout";
import { t } from "../i18n";

/** [data-b, label for screen readers, icon path in a 24x24 box] */
const BUTTONS: ReadonlyArray<readonly [string, string, string]> = [
  ["fire", "Fire", "M12 2v5M12 17v5M2 12h5M17 12h5M12 12h.01"],
  ["fire2", "Fire", "M12 2v5M12 17v5M2 12h5M17 12h5M12 12h.01"],
  ["aim", "Aim", "M12 5a7 7 0 1 0 0 14a7 7 0 0 0 0-14M12 2v7M12 15v7M2 12h7M15 12h7"],
  ["jump", "Jump", "M5 13l7-8l7 8M12 5v11M6 20h12"],
  ["crouch", "Crouch", "M5 9l7 8l7-8M6 20h12"],
  ["reload", "Reload", "M20 5v5h-5M20 10a8.500 8.500 0 1 0 .4 5"],
  ["last", "Last weapon", "M4 8h15l-4-4M20 16H5l4 4"],
  ["drop", "Drop weapon", "M12 3v11M7 10l5 5l5-5M4 20h16"],
  ["pause", "Pause", "M8 5v14M16 5v14"],
  ["score", "Scoreboard", "M4 6h16M4 12h16M4 18h16"],
  ["cam", "View from behind", "M12 4a3 3 0 1 0 0 6a3 3 0 0 0 0-6M6 20v-1a6 6 0 0 1 12 0v1"],
  ["next", "Watch next player", "M6 5l9 7l-9 7zM19 5v14"],
  ["view", "Change view", "M2 12c5-8 15-8 20 0c-5 8-15 8-20 0M12 9.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5"],
  ["up", "Fly up", "M5 15l7-7l7 7"],
  ["down", "Fly down", "M5 9l7 7l7-7"],
];

/** On-screen controls and the "turn your phone" page, only rendered on touch devices. */
function TouchControlsBase() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    applyLayout(loadLayout());
    return bindTouchControls(root.current!);
  }, []);
  return (
    <>
      <div id="touch" ref={root}>
        <div id="stick"><i /></div>
        {BUTTONS.map(([id, label, icon]) => (
          <div className="tbtn" data-b={id} role="button" aria-label={t(label)} key={id}>
            <svg viewBox="0 0 24 24"><path d={icon} /></svg>
          </div>
        ))}
      </div>
      <div id="rotate">
        <svg viewBox="0 0 64 64"><rect x="20" y="8" width="24" height="44" rx="4" /><path d="M50 18c8 8 8 22 0 30M50 48v-8M50 48h8" /></svg>
        <h1>{t("Turn your phone")}</h1>
        <p>{t("Mix-Strike is played with the phone held sideways.")}</p>
      </div>
    </>
  );
}

export const TouchControls = memo(TouchControlsBase);
