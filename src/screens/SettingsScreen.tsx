import { useState } from "react";
import { createPortal } from "react-dom";
import { ButtonEditor } from "../components/ButtonEditor";
import { setCompanion, useCompanion } from "../companion/brain";
import { restartGuide } from "../components/Guide";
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
import { t } from "../i18n";

const TABS = ["Game", "Bots", "Controls", "How to play", "Credits"] as const;

/** Every tab stays mounted (only hidden): the engine binds the inputs once at start. */
export function SettingsScreen() {
  const [tab, setTab] = useState(0);
  const [editing, setEditing] = useState(false);
  const { enabled } = useCompanion();
  return (
    <div className="scr page" id="s-set">
      <header>
        <h1>{t("Settings")}</h1>
      </header>
      <main className="split">
        <nav>
          {TABS.map((name, i) => (
            <button key={name} className={i === tab ? "on" : ""} onClick={() => setTab(i)}>{t(name)}</button>
          ))}
        </nav>
        <div className="pane">
          <section hidden={tab !== 0}>
            <label>
              {t("Your name")}
              <input type="text" data-k="name" maxLength={14} defaultValue={t("You")} />
            </label>
            <RangeField s={SENSITIVITY} />
            <RangeField s={VOLUME} />
            <label>{t("Auto aim")} <input type="checkbox" data-k="aa" defaultChecked={isTouch} /></label>
            <label>{t("Damage teammates")} <input type="checkbox" data-k="ff" /></label>
            <label>{t("Miss Seconds keeps me company until level 5")} <input type="checkbox" checked={enabled} onChange={(e) => setCompanion(e.target.checked)} /></label>
          </section>

          <section hidden={tab !== 1}>
            <p>{t("Changes here apply when you start a new match.")}</p>
            <RangeField s={TERRORIST_BOTS} />
            <RangeField s={SF_BOTS} />
            <label>
              {t("Difficulty")}
              <select data-k="diff" defaultValue={DEFAULT_DIFFICULTY}>
                {DIFFICULTIES.map((d, i) => (
                  <option value={i} key={d}>{t(d)}</option>
                ))}
              </select>
            </label>
            <h2>{t("Weapons bots may use")}</h2>
            <div className="checks">
              {BOT_WEAPONS.map((w, i) => (
                <label key={w}>
                  {t(w)} <input type="checkbox" data-w={i} defaultChecked />
                </label>
              ))}
            </div>
          </section>

          <section hidden={tab !== 2} className="keys">
            {isTouch && <button className="big" onClick={() => setEditing(true)}>{t("CUSTOMIZE BUTTONS")}</button>}
            {(isTouch ? HELP_TOUCH : HELP_KEYS).map(([key, what]) => (
              <div key={key}>
                <kbd>{t(key)}</kbd>
                {t(what)}
              </div>
            ))}
          </section>

          <section hidden={tab !== 3}>
            <button className="big back" onClick={restartGuide}>{t("SHOW THE GUIDE AGAIN")}</button>
            {TIPS.map(([title, text]) => (
              <div key={title}>
                <h2>{t(title)}</h2>
                <p>{t(text)}</p>
              </div>
            ))}
          </section>

          <section hidden={tab !== 4}>
            {CREDITS.map(([license, models]) => (
              <div key={license}>
                <h2>{t(license)}</h2>
                <ul>
                  {models.map((m) => (
                    <li key={m}>{t(m)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        </div>
      </main>
      <footer>
        <div className="btns">
          <button className="big back">{t("DONE")}</button>
        </div>
      </footer>
      {editing && createPortal(<ButtonEditor onClose={() => setEditing(false)} />, document.body)}
    </div>
  );
}
