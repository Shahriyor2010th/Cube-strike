import { t } from "../i18n";
import { INVASION_LEVEL, standing, type Standing } from "../progress/levels";
import { useProgress } from "../progress/progress";

const STAR = "m0-6 1.8 3.8 4.2.6-3 2.9.7 4.2L0 3.5l-3.7 2 .7-4.2-3-2.9 4.2-.6z";

/** Marks on the shield: 1 to 3 stripes, then 1 to 3 stars, then one big star. */
function Marks({ rank }: { rank: number }) {
  if (rank < 3)
    return Array.from({ length: rank + 1 }, (_, i) => (
      <path key={i} className="stripe" d={`m12 ${21 + rank * 3.5 - i * 7} 8-6 8 6`} />
    ));
  if (rank === 6) return <path d={STAR} transform="translate(20 21) scale(2)" />;
  const spots = [[[20, 21]], [[14, 21], [26, 21]], [[20, 14], [14, 25], [26, 25]]][rank - 3];
  return spots.map(([x, y]) => <path key={`${x},${y}`} d={STAR} transform={`translate(${x} ${y})`} />);
}

function Badge({ rank }: { rank: number }) {
  return (
    <svg className={`badge r${rank}`} viewBox="0 0 40 46" aria-hidden="true">
      <path className="shield" d="M20 2 37 7v16c0 10-7 17-17 21C10 40 3 33 3 23V7z" />
      <Marks rank={rank} />
    </svg>
  );
}

function Bar({ now, from = 0 }: { now: Standing; from?: number }) {
  const part = (into: number) => (now.need ? into / now.need : 1);
  return (
    <div className="xpbar">
      <i style={{ scale: `${part(now.into)} 1` }} />
      <em style={{ scale: `${part(Math.min(from, now.into))} 1` }} />
    </div>
  );
}

const levelText = (now: Standing) => `${t("Level {0}", now.level)} · ${t(now.rankName)}`;
const xpText = (now: Standing) => (now.need ? t("{0} / {1} XP", now.into, now.need) : t("Highest level"));

/** Main menu: rank, level and XP */
export function RankBar() {
  const now = standing(useProgress().xp);
  return (
    <div className="rank">
      <Badge rank={now.rank} />
      <div>
        <b>{levelText(now)}</b>
        <Bar now={now} from={now.into} />
        <small>{xpText(now)}</small>
      </div>
    </div>
  );
}

/** End page: the XP of this match */
export function RewardPanel() {
  const { xp, reward } = useProgress();
  if (!reward) return null;
  const now = standing(xp);
  const old = standing(xp - reward.total);
  const levelUp = now.level > old.level;
  const parts = [
    [t("Match finished"), reward.finish],
    [t("Victory"), reward.win],
    [reward.limit ? t("Kills and bombs (limit)") : t("Kills and bombs"), reward.actions],
    [t("Daily tasks"), reward.tasks],
  ] as const;
  return (
    <div className={levelUp ? "rank reward up" : "rank reward"}>
      <Badge rank={now.rank} />
      <div>
        <b>
          {levelUp && <mark>{t(now.rank > old.rank ? "NEW RANK!" : "LEVEL UP!")}</mark>} {levelText(now)}
        </b>
        {old.level < INVASION_LEVEL && now.level >= INVASION_LEVEL && <mark>{t("Invasion is open now!")}</mark>}
        <Bar now={now} from={levelUp ? 0 : old.into} />
        <small>{xpText(now)}</small>
      </div>
      <div>
        <strong>{t("+{0} XP", reward.total)}</strong>
        {parts.map(([name, amount]) => amount > 0 && <small key={name}>{`${name} +${amount}`}</small>)}
      </div>
    </div>
  );
}
