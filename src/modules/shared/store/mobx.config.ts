import { configure } from "mobx";

let scheduled = false;
const queue: Array<() => void> = [];

configure({
  enforceActions: "observed",
  reactionScheduler: (run) => {
    queue.push(run);
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      const pending = queue.splice(0);
      for (const fn of pending) fn();
    });
  },
});
