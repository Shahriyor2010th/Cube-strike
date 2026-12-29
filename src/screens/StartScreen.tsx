import { Cards } from "../components/Cards";
import { COLORS, MAPS, MODES, SIDES } from "../data/menuData";
import { t } from "../i18n";

/** Step 1: map cards, with the game mode select under them. */
export function StartScreen() {
  return (
    <div className="scr page" id="s-start">
      <header>
        <small>{t("Step 1 of 2")}</small>
        <h1>{t("Choose a map")}</h1>
      </header>
      <main>
        <Cards id="maps" choices={MAPS} />
      </main>
      <footer>
        <label className="mode">
          {t("Game mode")}
          <select id="mode" defaultValue={0}>
            {MODES.map((m) => (
              <option value={m.value} key={m.value}>{`${t(m.title)} – ${t(m.desc)}`}</option>
            ))}
          </select>
        </label>
        <div className="btns">
          <button className="big sec back">{t("BACK")}</button>
          <button className="big" id="b-next">{t("NEXT")}</button>
        </div>
      </footer>
    </div>
  );
}

interface SideProps {
  side: (typeof SIDES)[number];
}

/** One team: its characters (data-ch) and the color list that opens for the crewmate. */
function Side({ side }: SideProps) {
  const characters = [
    ["Soldier", "Classic look"],
    ["Hazmat", side.hazmat],
    ["Among Us", ""],
  ];
  return (
    <section className={`side t${side.value}`}>
      <h2>{t(side.title)}</h2>
      <div className="chars">
        {characters.map(([title, desc], i) => (
          <button className="card" data-v={side.value} data-ch={i} key={title}>
            <img alt="" />
            <b>{t(title)}</b>
            <small className={desc ? undefined : "cn"}>{desc && t(desc)}</small>
          </button>
        ))}
      </div>
      <div className="colors" data-v={side.value} hidden>
        <p>{t("Choose a color")}</p>
        <div>
          {COLORS.map(([name, hex]) => (
            <button title={t(name)} aria-label={t(name)} data-c={hex} style={{ background: `#${hex}` }} key={hex} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Step 2: both teams with their characters, spectator below. The engine writes the chosen map and mode into #pick. */
export function SideScreen() {
  return (
    <div className="scr page" id="s-side">
      <header>
        <small>{t("Step 2 of 2")}</small>
        <h1>{t("Choose your side and character")}</h1>
        <p id="pick" />
      </header>
      <main>
        <div className="sides">
          {SIDES.map((s) => (
            <Side side={s} key={s.value} />
          ))}
        </div>
        <div className="spec">
          <button className="card" data-v={2}>
            <b>{t("Spectator")}</b>
            <small>{t("Just watch the bots fight")}</small>
          </button>
        </div>
      </main>
      <footer>
        <div className="btns">
          <button className="big sec" id="b-prev">{t("BACK")}</button>
          <button className="big" id="b-go">{t("START GAME")}</button>
        </div>
      </footer>
    </div>
  );
}
