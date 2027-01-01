import { useSyncExternalStore } from "react";

/** Empty until the engine is ready, then the visible menu page ("s-main", ...), "match" while the player plays, "dead" while watching. The engine shows pages with style.display. */
function screen(): string {
  const menu = document.getElementById("menu");
  if (!menu || !document.body.classList.contains("ready")) return "";
  if (menu.style.display === "none") return document.body.dataset.play?.includes("dead") ? "dead" : "match";
  return [...menu.children].find((page) => (page as HTMLElement).style.display === "flex")?.id ?? "";
}

/** "map" = the map is loading, "host" = waiting for the host of the room; set by the engine */
const waiting = () => document.body.dataset.wait ?? "";

function subscribe(listener: () => void): () => void {
  const observer = new MutationObserver(listener);
  observer.observe(document.body, { attributes: true, attributeFilter: ["class", "data-play", "data-wait"] });
  const menu = document.getElementById("menu");
  if (menu) [menu, ...menu.children].forEach((page) => observer.observe(page, { attributes: true, attributeFilter: ["style"] }));
  return () => observer.disconnect();
}

export const useScreen = () => useSyncExternalStore(subscribe, screen);
export const useWaiting = () => useSyncExternalStore(subscribe, waiting);
