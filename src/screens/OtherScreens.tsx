import { RewardPanel } from "../components/Rank";
import { t } from "../i18n";

/** The engine fills the category sidebar (#shopnav) and the items of the open category (#shopgrid). */
export function ShopScreen() {
  return (
    <div className="scr page" id="s-shop">
      <header className="row">
        <h1>{t("Shop")}</h1>
        <span id="shopt" />
        <b id="money" />
      </header>
      <main className="split">
        <nav id="shopnav" />
        <div id="shopgrid" className="pane" />
      </main>
      <footer>
        <div id="shopmsg" />
        <div className="btns">
          <button className="big" id="shopdone">{t("PLAY")}</button>
        </div>
      </footer>
    </div>
  );
}

export function PauseScreen() {
  return (
    <div className="scr" id="s-pause">
      <h1 className="ttl">{t("PAUSED")}</h1>
      <div className="sub">{t("Match in progress")}</div>
      <div id="p-note">{"\u00a0"}</div>
      <div className="col">
        <button className="big" id="p-res">{t("RESUME")}</button>
        <button className="big sec" id="p-set">{t("SETTINGS")}</button>
        <button className="big sec" id="p-new">{t("NEW MATCH")}</button>
        <button className="big sec" id="p-side">{t("CHANGE SIDE")}</button>
        <button className="big sec" id="p-main">{t("MAIN MENU")}</button>
      </div>
    </div>
  );
}

export function EndScreen() {
  return (
    <div className="scr" id="s-end">
      <h1 className="ttl" id="ttl2" />
      <div className="sub" id="res2" />
      <RewardPanel />
      <div id="endb" />
      <div id="e-next" />
      <div id="e-vote" className="vote" />
      <div className="col">
        <button className="big" id="e-again">{t("PLAY AGAIN")}</button>
        <button className="big sec" id="e-main">{t("MAIN MENU")}</button>
      </div>
    </div>
  );
}
