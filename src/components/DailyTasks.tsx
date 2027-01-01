import { useState } from "react";
import { t } from "../i18n";
import { hoursLeft, TASK_XP, tasksOf } from "../progress/daily";
import { useProgress } from "../progress/progress";
import { MissSeconds } from "./MissSeconds";

/** Miss Seconds's words for 0, 1, 2 and 3 finished tasks */
const HOST_SAYS = [
  "Three new tasks for today. Let's go!",
  "One is done. Keep going!",
  "Only one task left!",
  "All done! You are amazing!",
];

/** Main menu: a button that opens the three tasks of the day */
export function DailyTasks() {
  const [open, setOpen] = useState(false);
  const { day, counts } = useProgress();
  const tasks = tasksOf(day);
  const ready = tasks.filter((task, i) => counts[i] >= task.goal).length;
  return (
    <div className="tasks">
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        {t("Daily tasks")} <b>{`${ready}/${tasks.length}`}</b>
      </button>
      {open && (
        <div>
          <div className="host">
            <MissSeconds mood={ready === tasks.length ? "cheer" : ready ? "talk" : "wave"} />
            <div className="bubble">
              {t(HOST_SAYS[ready])}
              <small>{t("New tasks in {0} h", hoursLeft())}</small>
            </div>
          </div>
          <ul>
            {tasks.map((task, i) => {
              const now = Math.min(counts[i], task.goal);
              return (
                <li key={task.text} className={now === task.goal ? "ok" : undefined}>
                  <span>{t(task.text, task.goal)}</span>
                  <b>{t("+{0} XP", TASK_XP)}</b>
                  <div className="xpbar">
                    <em style={{ scale: `${now / task.goal} 1` }} />
                  </div>
                  <small>{now === task.goal ? "✓" : `${now}/${task.goal}`}</small>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

/** A short notice during the match when a task is completed */
export function TaskDone() {
  const { done } = useProgress();
  if (!done) return null;
  return (
    <div key={done.text} className="h taskdone" role="status">
      <MissSeconds mood="cheer" />
      <b>{`${t("Daily task done!")} ${t("+{0} XP", TASK_XP)}`}</b>
      <span>{t(done.text, done.goal)}</span>
    </div>
  );
}
