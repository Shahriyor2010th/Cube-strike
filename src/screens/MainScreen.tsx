import squad from "../assets/squad.webp";
import { DailyTasks } from "../components/DailyTasks";
import { InvasionButton } from "../components/Invasion";
import { RankBar } from "../components/Rank";
import { MissSeconds } from "../components/MissSeconds";
import { useProgress } from "../progress/progress";
import { language, switchLanguage, t } from "../i18n";

/** The best result under the name of the mode */
function BestWave() {
  const { best } = useProgress();
  return best ? t("Best: wave {0}", best) : t("Stop the robots");
}

/** Name and buttons on the left, the three playable characters on the right. */
export function MainScreen() {
  return (
    <div className="scr" id="s-main" style={{ display: "flex" }}>
      <img className="squad" src={squad} width={2000} height={1180} alt="" />
      <h1 className="logo">
        <span>{t("Mix")}</span> <b>{t("STRIKE")}</b>
      </h1>
      <div className="sub">{t("Welcome to the mixed battles")}</div>
      <div className="col">
        <button className="big" id="m-start">{t("START")}</button>
        <InvasionButton id="m-inv" className="big" note={<BestWave />} />
        <button className="big sec" id="m-set">{t("SETTINGS")}</button>
        <button className="big sec" id="m-multi">{t("MULTIPLAYER")}</button>
      </div>
      <div className="corner">
        <RankBar />
        <button className="lang" onClick={switchLanguage}>{language === "ru" ? "English" : "Русский"}</button>
        <DailyTasks />
      </div>
      <div className="loading"><MissSeconds mood="walk" /> {t("Loading…")}</div>
    </div>
  );
}
