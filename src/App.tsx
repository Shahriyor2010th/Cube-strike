import { useEffect } from "react";

/**
 * Static game shell: HUD layers, menus and overlays.
 *
 * The game engine drives all of these elements imperatively (by id / data-*
 * attributes), exactly like the original page, so this component never holds
 * state and never re-renders after the first paint.
 */
export default function App() {
  useEffect(() => {
    // The engine looks the DOM up on load, so it must be imported only after
    // React has committed the markup below.
    import("./game/engine");
  }, []);

  return (
    <>
      <div id="hp" className="h"></div>
      <div id="wp" className="h"></div>
      <div id="score" className="h"></div>
      <div id="feed" className="h"></div>
      <div id="cross" className="h">+</div>
      <div id="flash"></div>
      <div id="scope"></div>
      <div id="tab"></div>
      <canvas id="mini" className="h" width={150} height={150} />
      <div id="inv" className="h"></div>
      <div id="hint" className="h"></div>
      <div id="spec" className="h"></div>
      <div id="fb"></div>
      <div id="msg" className="h"></div>
      <div id="menu" className="m-land">
        <div className="scr" id="s-main" style={{ display: "flex" }}>
          <h1 className="ttl">CUBE STRIKE</h1>
          <div className="sub">Dust-style arena shooter</div>
          <div className="col">
            <button className="big" id="m-start">START</button><button className="big sec" id="m-set">SETTINGS</button><button className="big sec" id="m-multi">MULTIPLAYER</button>
          </div>
        </div>
        <div className="scr" id="s-multi">
          <h1 className="ttl sm">MULTIPLAYER</h1>
          <div className="sub">Coming soon!</div>
          <button className="big sec back">BACK TO MAIN MENU</button>
        </div>
        <div className="scr" id="s-start">
          <h1 className="ttl sm">SELECT MATCH</h1>
          <div className="lbl">MAP</div>
          <div className="cards" id="maps">
            <div className="card" data-v="0">
              <b>Dust</b><small>Small &middot; close combat</small>
            </div>
            <div className="card" data-v="1">
              <b>Desert</b><small>Large &middot; long range</small>
            </div>
            <div className="card" data-v="2">
              <b>Dust II</b><small>Large &middot; corridors, two bomb sites</small>
            </div>
          </div>
          <div className="two">
            <div className="grp">
              <div className="lbl">GAME MODE</div>
              <div className="cards" id="modes">
                <div className="card" data-v="0">
                  <b>Team fight</b><small>7 rounds &middot; last team standing</small>
                </div>
                <div className="card" data-v="1">
                  <b>Deadly fight</b><small>120 s &middot; free-for-all &middot; kills heal</small>
                </div>
              </div>
            </div>
            <div className="grp">
              <div className="lbl">SIDE</div>
              <div className="cards" id="sides">
                <div className="card" data-v="0">
                  <b>Terrorists</b><small>Spawn south</small>
                </div>
                <div className="card" data-v="1">
                  <b>Special Forces</b><small>Spawn north</small>
                </div>
                <div className="card" data-v="2">
                  <b>Spectator</b><small>Watch only &middot; no playing</small>
                </div>
              </div>
            </div>
          </div>
          <div className="lbl">
            Nothing selected = Team fight on Dust as Terrorists
          </div>
          <div className="btns">
            <button className="big" id="b-go">START GAME</button><button className="big sec back">BACK</button>
          </div>
        </div>
        <div className="scr" id="s-set">
          <h1 className="ttl sm">SETTINGS</h1>
          <div className="set">
            <h4>PLAYER</h4>
            <label>Name
              <input
                type="text"
                data-k="name"
                maxLength={14}
                defaultValue="You"
                style={{ width: 120 }} /></label>
            <label>Mouse sensitivity
              <span><b id="v-sens">100</b>%
                <input
                  type="range"
                  data-k="sens"
                  min={30}
                  max={250}
                  defaultValue={100} /></span></label>
            <h4>AUDIO &amp; GAMEPLAY</h4>
            <label>Volume
              <span><b id="v-vol">80</b>%
                <input
                  type="range"
                  data-k="vol"
                  min={0}
                  max={100}
                  defaultValue={80} /></span></label>
            <label>Auto aim <input type="checkbox" data-k="aa" /></label>
            <label>Damage allies <input type="checkbox" data-k="ff" /></label><span></span>
            <h4>BOTS (applied on resume / new match)</h4>
            <label>Terrorist bots
              <span><b id="v-nt">4</b>
                <input
                  type="range"
                  data-k="nt"
                  min={0}
                  max={20}
                  defaultValue={4} /></span></label>
            <label>Special Forces bots
              <span><b id="v-ns">4</b>
                <input
                  type="range"
                  data-k="ns"
                  min={0}
                  max={20}
                  defaultValue={4} /></span></label>
            <label>Difficulty
              <select data-k="diff" defaultValue="1">
                <option value="0">Easy</option>
                <option value="1">Medium</option>
                <option value="2">Hard</option>
              </select></label><span></span>
            <h4>WEAPONS BOTS MAY USE</h4>
            <label>AK-47 <input type="checkbox" data-w="0" defaultChecked /></label><label>Pistol <input type="checkbox" data-w="1" defaultChecked /></label>
            <label>Knife <input type="checkbox" data-w="2" defaultChecked /></label><label>Sniper <input type="checkbox" data-w="3" defaultChecked /></label>
            <label>Shotgun <input type="checkbox" data-w="4" defaultChecked /></label>
            <h4>GUIDE &amp; INFO</h4>
            <div className="guide">
              <div className="help">
                <span><kbd>W A S D</kbd>move</span><span><kbd>Mouse</kbd>look</span><span><kbd>LMB</kbd>shoot</span><span><kbd>RMB</kbd>aim</span><span><kbd>Space</kbd>jump</span><span><kbd>Shift</kbd>crouch</span><span><kbd>1</kbd>main weapon</span><span><kbd>2</kbd>pistol</span><span><kbd>3</kbd>knife</span><span><kbd>5 6 7</kbd>grenades (click to throw)</span><span><kbd>Wheel</kbd>switch</span><span><kbd>R</kbd>reload</span><span><kbd>Q</kbd>last weapon</span><span><kbd>G</kbd>drop weapon</span><span><kbd>H</kbd>medkit</span><span><kbd>B</kbd>shop</span><span><kbd>Tab</kbd>scoreboard</span><span><kbd>Esc</kbd>pause</span>
              </div>
              <div className="tip">
                You carry one main weapon (AK-47, shotgun or sniper) &mdash; buying
                another one drops the old one on the ground (G drops the one in hand) &middot; headshots deal
                double damage &middot; Deadly fight: everyone is an enemy and kills
                heal you &middot; open the shop (B) in the first 15 seconds &middot;
                walk over dropped weapons, grenades and medkits to take them; ammo is
                collected automatically next to a body
              </div>
              <div className="tip">
                Weapon models: &ldquo;Minecraft AK-47&rdquo; and &ldquo;(Minecraft) Sig P320&rdquo; by jape-_-, &ldquo;Minecraft - AWM&rdquo; by FinnishMan, &ldquo;Shotgun winchester&rdquo; by Mikmi, &ldquo;U.S. Soldier&rdquo; by samkoque (terrorist look is a recolored adaptation) &middot; CC BY 4.0
              </div>
            </div>
          </div>
          <button className="big sec back">BACK</button>
        </div>
        <div className="scr" id="s-shop">
          <h1 className="ttl sm">SHOP</h1>
          <div className="sub">
            <span id="money"></span> &middot; <span id="shopt"></span>
          </div>
          <div id="shopgrid"></div>
          <div id="shopmsg" className="lbl">&nbsp;</div>
          <button className="big" id="shopdone">DONE &mdash; PLAY</button>
        </div>
        <div className="scr" id="s-pause">
          <h1 className="ttl">PAUSED</h1>
          <div className="sub">Match in progress</div>
          <div className="col">
            <button className="big" id="p-res">RESUME</button><button className="big sec" id="p-set">SETTINGS</button><button className="big sec" id="p-new">NEW MATCH</button><button className="big sec" id="p-side">CHANGE SIDE</button><button className="big sec" id="p-main">MAIN MENU</button>
          </div>
        </div>
        <div className="scr" id="s-end">
          <h1 className="ttl" id="ttl2"></h1>
          <div className="sub" id="res2"></div>
          <div id="endb"></div>
          <div className="col">
            <button className="big" id="e-again">PLAY AGAIN</button><button className="big sec" id="e-main">MAIN MENU</button>
          </div>
        </div>
      </div>
    </>
  );
}
