import { useEffect, useState } from "react";
import { WAIT_TIPS } from "../data/guide";
import { t } from "../i18n";
import { toMainMenu } from "../net/session";
import { useWaiting } from "./screenState";
import { MissSeconds } from "./MissSeconds";

const random = () => Math.floor(Math.random() * WAIT_TIPS.length);

/** Miss Seconds walks and tells a tip, another one every few seconds. */
export function WaitingTip() {
  const [tip, setTip] = useState(random);
  useEffect(() => {
    const timer = setInterval(() => setTip((n) => (n + 1) % WAIT_TIPS.length), 6000);
    return () => clearInterval(timer);
  }, []);
  return (
    <>
      <div className="walkway"><MissSeconds mood="walk" /></div>
      <p key={tip}>{t(WAIT_TIPS[tip])}</p>
    </>
  );
}

/** Covers the screen while a map loads or the host of a room is not ready yet. */
export function Waiting() {
  const waiting = useWaiting();
  if (!waiting) return null;
  return (
    <div className="waiting" role="status">
      <h1>{t(waiting === "host" ? "Waiting for the host…" : "Loading the map…")}</h1>
      <WaitingTip />
      <button className="big sec" onClick={toMainMenu}>{t("BACK TO MAIN MENU")}</button>
    </div>
  );
}
