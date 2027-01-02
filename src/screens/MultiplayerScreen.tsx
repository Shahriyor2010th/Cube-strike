import { useState, type FormEvent } from "react";
import { WaitingTip } from "../components/Waiting";
import { INVASION, MAPS, MODES } from "../data/menuData";
import { t } from "../i18n";
import { INVASION_LEVEL } from "../progress/levels";
import { useInvasionOpen } from "../progress/progress";
import { cancelRequest, connect, createRoom, disconnect, joinRoom, savedName, toMainMenu, useSession } from "../net/session";

const ROOM_MODES = [...MODES, INVASION];
const CODE = { type: "text", inputMode: "numeric", autoComplete: "off", pattern: "[0-9]{7,12}", required: true } as const;
const digits = (text: string) => text.replace(/\D/g, "").slice(0, 12); // a pasted code may contain spaces

/** Username first, then the lobby. The engine shows and hides the whole screen. */
export function MultiplayerScreen() {
  const { status } = useSession();
  return (
    <div className="scr page" id="s-multi">
      {status === "online" ? <Lobby /> : <Username waiting={status === "connecting"} />}
    </div>
  );
}

function Username({ waiting }: { waiting: boolean }) {
  const [name, setName] = useState(savedName);
  const { error } = useSession();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) connect(name.trim());
  };
  return (
    <form className="username" onSubmit={submit}>
      <h1 className="ttl sm">{t("MULTIPLAYER")}</h1>
      <label>
        {t("Choose your username")}
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={14} required disabled={waiting} />
      </label>
      <div className="note" role="status">{waiting && t("Connecting… The server may need up to a minute to wake up.")}</div>
      {waiting && <WaitingTip />}
      <div className="error" role="alert">{error && t(error)}</div>
      <button className="big" disabled={waiting}>{t("CONTINUE")}</button>
      <button type="button" className="big sec" onClick={toMainMenu}>{t("BACK TO MAIN MENU")}</button>
    </form>
  );
}

function Lobby() {
  const [form, setForm] = useState<"host" | "join" | null>(null);
  const { error } = useSession();
  const show = (next: typeof form) => {
    cancelRequest();
    setForm(next);
  };
  return (
    <>
      <header>
        <h1>{t("Multiplayer")}</h1>
      </header>
      <main className="lobby">
        <section className="actions">
          {form === null && (
            <>
              <button className="big" onClick={() => show("host")}>{t("HOST A ROOM")}</button>
              <button className="big sec" onClick={() => show("join")}>{t("JOIN THE ROOM")}</button>
            </>
          )}
          {form === "host" && <HostForm onBack={() => show(null)} />}
          {form === "join" && <JoinForm onBack={() => show(null)} />}
          <div className="error" role="alert">{error && t(error)}</div>
        </section>
        <PublicRooms />
      </main>
      {form === null && (
        <footer>
          <button className="big sec" onClick={toMainMenu}>{t("BACK TO MAIN MENU")}</button>
          <button className="big sec" onClick={disconnect}>{t("CHANGE USERNAME")}</button>
        </footer>
      )}
    </>
  );
}

function HostForm({ onBack }: { onBack: () => void }) {
  const [isPublic, setPublic] = useState(false);
  const [code, setCode] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    createRoom(isPublic, code);
  };
  return (
    <form onSubmit={submit}>
      <h2>{t("Host a room")}</h2>
      <div className="choice">
        <button type="button" className={isPublic ? "" : "on"} aria-pressed={!isPublic} onClick={() => setPublic(false)}>{t("Private")}</button>
        <button type="button" className={isPublic ? "on" : ""} aria-pressed={isPublic} onClick={() => setPublic(true)}>{t("Public")}</button>
      </div>
      {isPublic ? (
        <p>{t("Everyone sees your room in the list and can join without a code.")}</p>
      ) : (
        <label>
          {t("Host code, at least 7 digits")}
          <input {...CODE} value={code} onChange={(e) => setCode(digits(e.target.value))} />
        </label>
      )}
      <button className="big">{t("NEXT")}</button>
      <button type="button" className="big sec" onClick={onBack}>{t("BACK")}</button>
    </form>
  );
}

function JoinForm({ onBack }: { onBack: () => void }) {
  const [code, setCode] = useState("");
  const submit = (e: FormEvent) => {
    e.preventDefault();
    joinRoom({ code });
  };
  return (
    <form onSubmit={submit}>
      <h2>{t("Join the room")}</h2>
      <label>
        {t("Host code")}
        <input {...CODE} value={code} onChange={(e) => setCode(digits(e.target.value))} />
      </label>
      <button className="big">{t("JOIN")}</button>
      <button type="button" className="big sec" onClick={onBack}>{t("BACK")}</button>
    </form>
  );
}

const titleOf = (list: typeof MAPS, value: number) => {
  const choice = list.find((c) => c.value === value);
  return choice ? t(choice.title) : "";
};

function PublicRooms() {
  const { rooms } = useSession();
  const invasionOpen = useInvasionOpen();
  const [modes, setModes] = useState(() => ROOM_MODES.map((m) => m.value));
  const toggle = (mode: number) => setModes(modes.includes(mode) ? modes.filter((m) => m !== mode) : [...modes, mode]);
  const shown = rooms.filter((room) => modes.includes(room.mode));
  return (
    <section className="rooms">
      <h2>{t("Public rooms")}</h2>
      <fieldset>
        <legend>{t("Modes")}</legend>
        {ROOM_MODES.map(({ value, title }) => (
          <label key={value}>
            <input type="checkbox" checked={modes.includes(value)} onChange={() => toggle(value)} />
            {t(title)}
          </label>
        ))}
      </fieldset>
      {shown.length === 0 && <p>{t(rooms.length ? "No public rooms with these modes." : "There are no public rooms right now. Host one!")}</p>}
      <ul>
        {shown.map((room) => {
          const full = room.players >= room.max;
          const locked = room.mode === INVASION.value && !invasionOpen;
          return (
          <li key={room.id}>
            <div>
              <b>{room.name}</b>
              <small>{[titleOf(MAPS, room.map), titleOf(ROOM_MODES, room.mode)].filter(Boolean).join(" · ")}</small>
            </div>
            <span>{room.players}/{room.max}</span>
            <button className="big" disabled={full || locked} onClick={() => joinRoom({ id: room.id })}>
              {locked ? t("FROM LEVEL {0}", INVASION_LEVEL) : t(full ? "FULL" : "JOIN")}
            </button>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
