import { memo } from "react";

/**
 * In-game overlay. The elements are intentionally empty and never re-rendered by React:
 * the game engine fills them every frame (health, ammo, score, minimap, ...).
 */
function HudBase() {
  return (
    <>
      <div id="hp" className="h" />
      <div id="wp" className="h" />
      <div id="score" className="h" />
      <div id="boss" className="h" hidden />
      <div id="feed" className="h" />
      <div id="cross" className="h">+</div>
      <div id="flash" />
      <div id="scope" />
      <div id="tab" />
      <canvas id="mini" className="h" width={300} height={300} />
      <div id="inv" className="h" />
      <div id="guns" className="h" />
      <div id="hint" className="h" />
      <div id="spec" className="h" />
      <div id="bomb" className="h" />
      <div id="fb" />
      <div id="msg" className="h" />
    </>
  );
}

export const Hud = memo(HudBase);
