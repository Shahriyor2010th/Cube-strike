import type { Choice } from "../data/menuData";

interface CardsProps {
  id: string;
  choices: Choice[];
}

/** Clickable option cards. Selection + preview images are handled by the engine. */
export function Cards({ id, choices }: CardsProps) {
  return (
    <div className="cards" id={id}>
      {choices.map((c) => (
        <div className="card" data-v={c.value} key={c.value}>
          <b>{c.title}</b>
          <small>{c.desc}</small>
        </div>
      ))}
    </div>
  );
}
