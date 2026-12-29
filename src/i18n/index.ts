import { RU } from "./ru";

/** The language is chosen by the small script in index.html, before anything is drawn. */
export type Language = "en" | "ru";
export const LANGUAGE_KEY = "mix-strike-language";

declare global {
  interface Window {
    mixLang?: Language;
    /** The engine translates its texts with this. */
    mixT?: typeof t;
  }
}

export const language: Language = window.mixLang ?? "en";

/** Translates an English text. {0}, {1}... are replaced by the arguments. */
export function t(text: string, ...args: ReadonlyArray<string | number>): string {
  const found = language === "ru" ? RU[text] : text;
  if (found === undefined && import.meta.env.DEV) console.warn(`No Russian text for: ${text}`);
  return (found ?? text).replace(/\{(\d)\}/g, (_, i: string) => String(args[+i] ?? ""));
}

/** Everything is written once at start (menus, map signs, bot names), so a new language needs a reload. */
export function switchLanguage(): void {
  try {
    localStorage.setItem(LANGUAGE_KEY, language === "ru" ? "en" : "ru");
  } catch {
    return; // storage is blocked: the choice could not survive the reload
  }
  location.reload();
}

window.mixT = t;
document.title = t("Mix-Strike");
