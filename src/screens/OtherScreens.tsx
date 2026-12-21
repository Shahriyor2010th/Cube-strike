export function ShopScreen() {
  return (
    <div className="scr" id="s-shop">
      <h1 className="ttl sm">SHOP</h1>
      <div className="sub">
        <span id="money" /> · <span id="shopt" />
      </div>
      <div id="shopgrid" />
      <div id="shopmsg" className="lbl">{"\u00a0"}</div>
      <button className="big" id="shopdone">DONE — PLAY</button>
    </div>
  );
}

export function PauseScreen() {
  return (
    <div className="scr" id="s-pause">
      <h1 className="ttl">PAUSED</h1>
      <div className="sub">Match in progress</div>
      <div id="p-note" className="lbl" style={{ color: "var(--ac)" }}>{"\u00a0"}</div>
      <div className="col">
        <button className="big" id="p-res">RESUME</button>
        <button className="big sec" id="p-set">SETTINGS</button>
        <button className="big sec" id="p-new">NEW MATCH</button>
        <button className="big sec" id="p-side">CHANGE SIDE</button>
        <button className="big sec" id="p-main">MAIN MENU</button>
      </div>
    </div>
  );
}

export function EndScreen() {
  return (
    <div className="scr" id="s-end">
      <h1 className="ttl" id="ttl2" />
      <div className="sub" id="res2" />
      <div id="endb" />
      <div className="col">
        <button className="big" id="e-again">PLAY AGAIN</button>
        <button className="big sec" id="e-main">MAIN MENU</button>
      </div>
    </div>
  );
}
