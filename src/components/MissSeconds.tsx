import { useState, type CSSProperties } from "react";

export type Mood = "idle" | "wave" | "talk" | "point" | "cheer" | "walk" | "run" | "sad" | "scared" | "dance" | "look" | "stretch" | "sleep" | "dizzy";

interface Props {
  mood?: Mood;
  /** where she looks, walks and points: 1 right, -1 left */
  side?: 1 | -1;
  /** direction of the pointing arm in degrees, 0 = right, 90 = down */
  aim?: number;
}

const MARKS = Array.from({ length: 12 }, (_, i) => i * 30);

/** An arm or leg: a red line with a dark edge */
const Hose = ({ d }: { d: string }) => <><path className="hose" d={d} /><path className="hose in" d={d} /></>;

function Arm({ name }: { name: "l" | "r" }) {
  return (
    <g transform={name === "l" ? "translate(33 96)" : "translate(127 96)"}>
      <g className={`arm ${name}`}>
        <Hose d="M0 0q16-5 30 0" />
        <g className="fist"><circle cx="37" cy="0" r="9.5" /><path d="M33-7q2-8 7-5" /></g>
        <g className="finger"><path d="M30-7h9q3 0 3 3h13q4 0 4 4t-4 4H43q0 6-6 6h-7q-5-8 0-17z" /></g>
      </g>
    </g>
  );
}

function Leg({ name }: { name: "l" | "r" }) {
  return (
    <g transform={name === "l" ? "translate(66 128)" : "translate(94 128)"}>
      <g className={`leg ${name}`}>
        <Hose d="M0 0v42" />
        <path className="shoe" d="M-8 52V41q8-5 15 0 13 1 14 11z" />
      </g>
    </g>
  );
}

function Eye({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 74)`}>
      <path className="lash" d="M-6-13l-4-6M0-15v-7M6-13l4-6" />
      <g className="eye"><ellipse rx="8" ry="13" /><path d="M0-1 9-9 10 1z" /></g>
    </g>
  );
}

/** Miss Seconds, the stopwatch: an original character drawn for this game. src/styles/missSeconds.css moves her. */
export function MissSeconds({ mood = "idle", side = 1, aim = 0 }: Props) {
  const [seconds] = useState(() => new Date().getSeconds()); // her hand shows the real seconds
  return (
    <svg className={`ms ${mood} ${side < 0 ? "left" : "right"}`} style={{ "--aim": `${aim}deg` } as CSSProperties} viewBox="0 0 160 190" aria-hidden="true">
      <g className="dust"><circle cx="40" cy="176" r="7" /><circle cx="26" cy="170" r="5" /><circle cx="14" cy="177" r="4" /></g>
      <g className="legs"><Leg name="l" /><Leg name="r" /></g>
      <g className="body">
        <g className="crown"><path className="metal" d="M74 32V20h12v12z" /><rect className="case" x="68" y="10" width="24" height="12" rx="4" /></g>
        <path className="metal" d="m116 44 7-8 7 6-7 8z" />
        <circle className="case" cx="80" cy="82" r="52" />
        <circle className="dial" cx="80" cy="82" r="43" />
        {MARKS.map((a) => <path key={a} className={a % 90 ? "mark" : "mark big"} d={a % 90 ? "M80 44v4" : "M80 44v7"} transform={`rotate(${a} 80 82)`} />)}
        <g className="face">
          <Eye x={63} /><Eye x={97} />
          <path className="cheek" d="M47 94h7M106 94h7" />
          <g transform="translate(80 97)"><path className="mouth" d="M-14 0q14 5 28 0-2 17-14 17T-14 0z" /></g>
        </g>
        <g transform="translate(80 82)"><path className="second" style={{ animationDelay: `${-seconds}s` }} d="M0 7v-41" /><circle r="4" /></g>
      </g>
      <Arm name="l" /><Arm name="r" />
      <g className="zzz"><text x="118" y="30">z</text><text x="134" y="14">Z</text></g>
      <g className="stars">{[0, 120, 240].map((a) => <path key={a} d="m0-7 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" transform={`rotate(${a} 0 0) translate(34 0)`} />)}</g>
    </svg>
  );
}
