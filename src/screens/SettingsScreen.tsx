import { RangeField } from "../components/RangeField";
import {
  BOT_WEAPONS,
  DEFAULT_DIFFICULTY,
  DIFFICULTIES,
  HELP_KEYS,
  SENSITIVITY,
  SF_BOTS,
  TERRORIST_BOTS,
  TIPS,
  VOLUME,
} from "../data/menuData";

export function SettingsScreen() {
  return (
    <div className="scr" id="s-set">
      <h1 className="ttl sm">SETTINGS</h1>
      <div className="set">
        <h4>PLAYER</h4>
        <label>
          Name
          <input type="text" data-k="name" maxLength={14} style={{ width: "120px" }} defaultValue="You" />
        </label>
        <RangeField s={SENSITIVITY} />

        <h4>AUDIO &amp; GAMEPLAY</h4>
        <RangeField s={VOLUME} />
        <label>Auto aim <input type="checkbox" data-k="aa" /></label>
        <label>Damage allies <input type="checkbox" data-k="ff" /></label>
        <span />

        <h4>BOTS (applied on new match)</h4>
        <RangeField s={TERRORIST_BOTS} />
        <RangeField s={SF_BOTS} />
        <label>
          Difficulty
          <select data-k="diff" defaultValue={DEFAULT_DIFFICULTY}>
            {DIFFICULTIES.map((d, i) => (
              <option value={i} key={d}>{d}</option>
            ))}
          </select>
        </label>
        <span />

        <h4>WEAPONS BOTS MAY USE</h4>
        {BOT_WEAPONS.map((w, i) => (
          <label key={w}>
            {w} <input type="checkbox" data-w={i} defaultChecked />
          </label>
        ))}

        <h4>GUIDE &amp; INFO</h4>
        <div className="guide">
          <div className="help">
            {HELP_KEYS.map(([key, what]) => (
              <span key={key}>
                <kbd>{key}</kbd>
                {what}
              </span>
            ))}
          </div>
          {TIPS.map((t) => (
            <div className="tip" key={t.slice(0, 24)}>{t}</div>
          ))}
        </div>
      </div>
      <button className="big sec back">BACK</button>
    </div>
  );
}
