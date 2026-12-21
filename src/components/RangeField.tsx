import type { RangeSetting } from "../data/menuData";

export function RangeField({ s }: { s: RangeSetting }) {
  return (
    <label>
      {s.label}
      <span>
        <b id={`v-${s.key}`}>{s.value}</b>
        {s.suffix}
        <input type="range" data-k={s.key} min={s.min} max={s.max} defaultValue={s.value} />
      </span>
    </label>
  );
}
