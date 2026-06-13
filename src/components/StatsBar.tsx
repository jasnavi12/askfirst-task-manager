"use client";

import { useTaskStore } from "@/store/taskStore";

export default function StatsBar() {
  const tasks = useTaskStore((s) => s.tasks);
  const done = tasks.filter((t) => t.status === "done").length;
  const total = tasks.length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  if (total === 0) return null;

  return (
    <div className="bg-surface-card border border-surface-border rounded-2xl p-4 mb-4 animate-fadeIn">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-white/40 font-mono">Progress</span>
        <span className="text-xs text-accent-light font-mono font-semibold">
          {done}/{total} &nbsp;·&nbsp; {pct}%
        </span>
      </div>
      <div className="h-1.5 bg-surface rounded-full overflow-hidden">
        <div
          className="h-full bg-accent rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
