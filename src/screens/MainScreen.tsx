export function MainScreen() {
  return (
    <div className="scr" id="s-main" style={{ display: "flex" }}>
      <h1 className="ttl">MIX-STRIKE</h1>
      <div className="sub">Welcome to the mixed battles</div>
      <div className="col">
        <button className="big" id="m-start">START</button>
        <button className="big sec" id="m-set">SETTINGS</button>
        <button className="big sec" id="m-multi">MULTIPLAYER</button>
      </div>
      <div className="loading">Loading…</div>
    </div>
  );
}

export function MultiplayerScreen() {
  return (
    <div className="scr" id="s-multi">
      <h1 className="ttl sm">MULTIPLAYER</h1>
      <div className="sub">Coming soon!</div>
      <button className="big sec back">BACK TO MAIN MENU</button>
    </div>
  );
}
