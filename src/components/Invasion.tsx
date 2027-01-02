import type { MouseEvent, ReactNode } from "react";
import { INVASION_LEVEL } from "../progress/levels";
import { useInvasionOpen } from "../progress/progress";
import { t } from "../i18n";

const RATTLE = [0, -4, 4, -3, 3, -1, 0].map((x) => ({ transform: `translateX(${x}px)` }));

function rattle(e: MouseEvent<HTMLElement>) {
  e.stopPropagation(); // the engine must not get this click
  const time = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 380;
  e.currentTarget.querySelector(".chains")?.animate(RATTLE, time);
}

function Chains() {
  return (
    <span className="chains" aria-hidden="true">
      <i /><i /><i /><i />
      <svg viewBox="0 0 40 50">
        <path className="shackle" d="M10 24V14a10 10 0 0 1 20 0v10" />
        <rect x="3" y="21" width="34" height="27" rx="4" />
        <path className="shine" d="M6 24.5h28" />
        <path className="hole" d="M20 29a4 4 0 0 1 2 7.5l1.4 6.5h-6.8l1.4-6.5A4 4 0 0 1 20 29" />
      </svg>
    </span>
  );
}

/** A button for Invasion: in chains until the player has reached the level. The engine handles the click. */
export function InvasionButton({ id, className = "", picture, note }: { id: string; className?: string; picture?: string; note: ReactNode }) {
  const open = useInvasionOpen();
  return (
    <button id={id} className={open ? className : `${className} locked`} aria-disabled={!open} onClickCapture={open ? undefined : rattle}>
      {picture && <img src={picture} alt="" />}
      <b>{t("INVASION")}</b>
      <small>{open ? note : t("Opens at level {0}", INVASION_LEVEL)}</small>
      {!open && <Chains />}
    </button>
  );
}
