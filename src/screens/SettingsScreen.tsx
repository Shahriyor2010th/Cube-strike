import { useState } from "react";
import { createPortal } from "react-dom";
import { ButtonEditor } from "../components/ButtonEditor";
import { RangeField } from "../components/RangeField";
import {
  BOT_WEAPONS,
  CREDITS,
  DEFAULT_DIFFICULTY,
  DIFFICULTIES,
  HELP_KEYS,
  HELP_TOUCH,
  SENSITIVITY,
  SF_BOTS,
  TERRORIST_BOTS,
  TIPS,
  VOLUME,
} from "../data/menuData";
import { isTouch } from "../touch/device";

const TABS = ["Game", "Bots", "Controls", "How to play", "Credits"] as const;

/** Every tab stays mounted (only hidden): the engine binds the inputs once at start. */
export function SettingsScreen() {
  const [tab, setTab] = useState(0);
  const [editing, setEditing] = useState(false);
  return (
    <div className="scr page" id="s-set">
      <header>
        <h1>Settings</h1>
      </header>
      <main className="split">
        <nav>
          {TABS.map((t, i) => (
            <button key={t} className={i === tab ? "on" : ""} onClick={() => setTab(i)}>{t}</button>
          ))}
        </nav>
        <div className="pane">
          <section hidden={tab !== 0}>
            <label>
              Your name
              <input type="text" data-k="name" maxLength={14} defaultValue="You" />
            </label>
            <RangeField s={SENSITIVITY} />
            <RangeField s={VOLUME} />
            <label>Auto aim <input type="checkbox" data-k="aa" defaultChecked={isTouch} /></label>
            <label>Damage teammates <input type="checkbox" data-k="ff" /></label>
          </section>

          <section hidden={tab !== 1}>
            <p>Changes here apply when you start a new match.</p>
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
            <h2>Weapons bots may use</h2>
            <div className="checks">
              {BOT_WEAPONS.map((w, i) => (
                <label key={w}>
                  {w} <input type="checkbox" data-w={i} defaultChecked />
                </label>
              ))}
            </div>
          </section>

          <section hidden={tab !== 2} className="keys">
            {isTouch && <button className="big" onClick={() => setEditing(true)}>CUSTOMIZE BUTTONS</button>}
            {(isTouch ? HELP_TOUCH : HELP_KEYS).map(([key, what]) => (
              <div key={key}>
                <kbd>{key}</kbd>
                {what}
              </div>
            ))}
          </section>

          <section hidden={tab !== 3}>
            {TIPS.map(([title, text]) => (
              <div key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </div>
            ))}
          </section>

          <section hidden={tab !== 4}>
            {CREDITS.map(([license, models]) => (
              <div key={license}>
                <h2>{license}</h2>
                <ul>
                  {models.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </div>
      </main>
      <footer>
        <div className="btns">
          <button className="big back">DONE</button>
        </div>
      </footer>
      {editing && createPortal(<ButtonEditor onClose={() => setEditing(false)} />, document.body)}
    </div>
  );
}
