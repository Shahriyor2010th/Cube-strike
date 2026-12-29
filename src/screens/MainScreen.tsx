import { language, switchLanguage, t } from "../i18n";

export function MainScreen() {
  return (
    <div className="scr" id="s-main" style={{ display: "flex" }}>
      <h1 className="ttl">{t("MIX-STRIKE")}</h1>
      <div className="sub">{t("Welcome to the mixed battles")}</div>
      <div className="col">
        <button className="big" id="m-start">{t("START")}</button>
        <button className="big sec" id="m-set">{t("SETTINGS")}</button>
        <button className="big sec" id="m-multi">{t("MULTIPLAYER")}</button>
      </div>
      <button className="lang" onClick={switchLanguage}>{language === "ru" ? "English" : "Русский"}</button>
      <div className="loading">{t("Loading…")}</div>
    </div>
  );
}

export function MultiplayerScreen() {
  return (
    <div className="scr" id="s-multi">
      <h1 className="ttl sm">{t("MULTIPLAYER")}</h1>
      <div className="sub">{t("Coming soon!")}</div>
      <button className="big sec back">{t("BACK TO MAIN MENU")}</button>
    </div>
  );
}
