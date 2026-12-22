import { Cards } from "../components/Cards";
import { COLORS, MAPS, MODES, SIDES } from "../data/menuData";

/** Step 1: map cards, with the game mode select under them. */
export function StartScreen() {
  return (
    <div className="scr page" id="s-start">
      <header>
        <small>Step 1 of 2</small>
        <h1>Choose a map</h1>
      </header>
      <main>
        <Cards id="maps" choices={MAPS} />
      </main>
      <footer>
        <label className="mode">
          Game mode
          <select id="mode" defaultValue={0}>
            {MODES.map((m) => (
              <option value={m.value} key={m.value}>{`${m.title} – ${m.desc}`}</option>
            ))}
          </select>
        </label>
        <div className="btns">
          <button className="big sec back">BACK</button>
          <button className="big" id="b-next">NEXT</button>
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
      <h2>{side.title}</h2>
      <div className="chars">
        {characters.map(([title, desc], i) => (
          <button className="card" data-v={side.value} data-ch={i} key={title}>
            <img alt="" />
            <b>{title}</b>
            <small className={desc ? undefined : "cn"}>{desc}</small>
          </button>
        ))}
      </div>
      <div className="colors" data-v={side.value} hidden>
        <p>Choose a color</p>
        <div>
          {COLORS.map(([name, hex]) => (
            <button title={name} aria-label={name} data-c={hex} style={{ background: `#${hex}` }} key={hex} />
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
        <small>Step 2 of 2</small>
        <h1>Choose your side and character</h1>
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
            <b>Spectator</b>
            <small>Just watch the bots fight</small>
          </button>
        </div>
      </main>
      <footer>
        <div className="btns">
          <button className="big sec" id="b-prev">BACK</button>
          <button className="big" id="b-go">START GAME</button>
        </div>
      </footer>
    </div>
  );
}
