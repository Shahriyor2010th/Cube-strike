import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { applyLayout, defaultPlacement, elementOf, ITEMS, loadLayout, MAX_SIZE, MIN_OPACITY, MIN_SIZE, saveLayout, type Item, type Layout, type Placement } from "../touch/layout";
import { t } from "../i18n";

const PANEL_TOP = 116; // px, same as #editor .panel in touch.css
const REACH = 12; // px around small buttons that still count as a hit

type Drag = { id: string | null; dx: number; dy: number };

/** Center of an element as a share of the screen. */
const centerOf = (item: Item) => {
  const r = elementOf(item)!.getBoundingClientRect();
  return { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight };
};

/** Keeps the whole element on the screen. */
const clampCenter = (item: Item, x: number, y: number) => {
  const r = elementOf(item)!.getBoundingClientRect();
  const halfW = Math.min(0.5, r.width / 2 / innerWidth);
  const halfH = Math.min(0.5, r.height / 2 / innerHeight);
  return { x: Math.min(1 - halfW, Math.max(halfW, x)), y: Math.min(1 - halfH, Math.max(halfH, y)) };
};

/** Drag, resize, fade and hide everything on the phone screen. Nothing is kept until SAVE. */
export function ButtonEditor({ onClose }: { onClose: () => void }) {
  const [layout, setLayout] = useState<Layout>(loadLayout);
  const [picked, setPicked] = useState("fire");
  const [mode, setMode] = useState<"play" | "watch">("play");
  const [panel, setPanel] = useState({ x: 0, y: 0 });
  const drag = useRef<Drag | null>(null);

  const visible = ITEMS.filter((i) => i.when === "both" || i.when === mode);
  const item = ITEMS.find((i) => i.id === picked)!;
  const place = layout[picked];

  useEffect(() => {
    document.body.classList.add("edit");
    return () => {
      document.body.classList.remove("edit", "watching");
      applyLayout(loadLayout());
    };
  }, []);
  useEffect(() => void document.body.classList.toggle("watching", mode === "watch"), [mode]);
  useEffect(() => applyLayout(layout), [layout]);
  useEffect(() => {
    const element = elementOf(item);
    element?.classList.add("picked");
    return () => element?.classList.remove("picked");
  }, [item]);

  const change = (id: string, part: Partial<Placement>) => setLayout((l) => ({ ...l, [id]: { ...l[id], ...part } }));

  const down = (e: ReactPointerEvent) => {
    if (drag.current) return;
    // the smallest element under the finger wins
    const hit = visible
      .map((i) => ({ i, r: elementOf(i)!.getBoundingClientRect() }))
      .filter(({ r }) => e.clientX > r.left - REACH && e.clientX < r.right + REACH && e.clientY > r.top - REACH && e.clientY < r.bottom + REACH)
      .sort((a, b) => a.r.width * a.r.height - b.r.width * b.r.height)[0]?.i;
    if (!hit) return;
    const center = centerOf(hit);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: hit.id, dx: center.x * innerWidth - e.clientX, dy: center.y * innerHeight - e.clientY };
    setPicked(hit.id);
  };
  const panelDown = (e: ReactPointerEvent) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: null, dx: panel.x - e.clientX, dy: panel.y - e.clientY };
  };
  const move = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (d.id === null) {
      setPanel({ x: e.clientX + d.dx, y: Math.min(innerHeight - PANEL_TOP - 60, Math.max(-PANEL_TOP, e.clientY + d.dy)) });
      return;
    }
    const dragged = ITEMS.find((i) => i.id === d.id)!;
    change(d.id, clampCenter(dragged, (e.clientX + d.dx) / innerWidth, (e.clientY + d.dy) / innerHeight));
  };
  const up = () => void (drag.current = null);

  const show = (next: "play" | "watch") => {
    setMode(next);
    setPicked(next === "play" ? "fire" : "next");
  };
  const save = () => {
    saveLayout(layout);
    onClose();
  };

  return (
    <div id="editor" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <div className="panel" style={{ transform: `translate(calc(-50% + ${panel.x}px), ${panel.y}px)` }} onPointerDown={(e) => e.stopPropagation()}>
        <div className="line">
          <span className="grip" onPointerDown={panelDown}>⠿ {t(item.label)}</span>
          <button className={mode === "play" ? "on" : ""} onClick={() => show("play")}>{t("Playing")}</button>
          <button className={mode === "watch" ? "on" : ""} onClick={() => show("watch")}>{t("Watching")}</button>
        </div>
        <div className="line">
          <label>
            {t("Size {0}%", Math.round(place.size * 100))}
            <input type="range" min={MIN_SIZE} max={MAX_SIZE} step={0.05} value={place.size}
              onChange={(e) => change(picked, { ...(place.x === undefined && centerOf(item)), size: +e.target.value })} />
          </label>
          <label>
            {t("Opacity {0}%", Math.round(place.opacity * 100))}
            <input type="range" min={MIN_OPACITY} max={1} step={0.05} value={place.opacity} onChange={(e) => change(picked, { opacity: +e.target.value })} />
          </label>
        </div>
        <div className="line">
          <button disabled={item.required} onClick={() => change(picked, { hidden: !place.hidden })}>{t(place.hidden ? "Show" : "Hide")}</button>
          <button onClick={() => setLayout((l) => ({ ...l, [picked]: defaultPlacement(picked) }))}>{t("Reset")}</button>
          <button onClick={() => setLayout(Object.fromEntries(ITEMS.map((i) => [i.id, defaultPlacement(i.id)])))}>{t("Reset all")}</button>
          <button onClick={onClose}>{t("Cancel")}</button>
          <button className="save" onClick={save}>{t("Save")}</button>
        </div>
      </div>
    </div>
  );
}
