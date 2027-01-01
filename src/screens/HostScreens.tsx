import classic from "../assets/classic.webp";
import invasion from "../assets/invasion.webp";
import { RangeField } from "../components/RangeField";
import { HOST_BOTS, HOST_TEAM } from "../data/menuData";
import { t } from "../i18n";

/** Online, step 1 of the host: the usual modes or Invasion. The engine handles the buttons. */
export function KindScreen() {
  return (
    <div className="scr page" id="s-kind">
      <header>
        <h1>{t("What do you want to play?")}</h1>
      </header>
      <main className="kinds">
        <button id="k-classic">
          <img src={classic} alt="" />
          <b>{t("CLASSIC MATCHES")}</b>
          <small>{t("10 maps and 5 modes")}</small>
        </button>
        <button id="k-inv">
          <img src={invasion} alt="" />
          <b>{t("INVASION")}</b>
          <small>{t("Hold the line together")}</small>
        </button>
      </main>
      <footer>
        <div className="btns">
          <button className="big sec back">{t("BACK")}</button>
        </div>
      </footer>
    </div>
  );
}

/** Online, last step of the host. data-inv is set by the engine: teammates for Invasion, both teams otherwise. */
export function BotsScreen() {
  return (
    <div className="scr page" id="s-bots">
      <header>
        <h1>{t("How many bots do you want?")}</h1>
        <p className="only-classic">{t("Every player who joins your team takes the place of one bot.")}</p>
        <p className="only-inv">{t("They defend the line with you. More players also bring more robots.")}</p>
      </header>
      <main>
        <div className="only-classic">{HOST_BOTS.map((s) => <RangeField s={s} key={s.key} />)}</div>
        <div className="only-inv"><RangeField s={HOST_TEAM} /></div>
      </main>
      <footer>
        <div className="btns">
          <button className="big sec" id="b-back">{t("BACK")}</button>
          <button className="big" id="b-start">{t("START GAME")}</button>
        </div>
      </footer>
    </div>
  );
}
