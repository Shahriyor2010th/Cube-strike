import type { RangeSetting } from "../data/menuData";
import { t } from "../i18n";

export function RangeField({ s }: { s: RangeSetting }) {
  return (
    <label>
      {t(s.label)}
      <span>
        <b id={`v-${s.key}`}>{s.value}</b>
        {s.suffix}
        <input type="range" data-k={s.key} min={s.min} max={s.max} defaultValue={s.value} />
      </span>
    </label>
  );
}
