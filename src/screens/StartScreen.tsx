import { Cards } from "../components/Cards";
import { MAPS, MODES, SIDES } from "../data/menuData";

export function StartScreen() {
  return (
    <div className="scr" id="s-start">
      <h1 className="ttl sm">SELECT MATCH</h1>
      <div className="lbl">MAP</div>
      <Cards id="maps" choices={MAPS} />
      <div className="two">
        <div className="grp">
          <div className="lbl">GAME MODE</div>
          <Cards id="modes" choices={MODES} />
        </div>
        <div className="grp">
          <div className="lbl">SIDE</div>
          <Cards id="sides" choices={SIDES} />
        </div>
      </div>
      <div className="lbl">Nothing selected = Team fight on Dust as Terrorists</div>
      <div className="btns">
        <button className="big" id="b-go">START GAME</button>
        <button className="big sec back">BACK</button>
      </div>
    </div>
  );
}
