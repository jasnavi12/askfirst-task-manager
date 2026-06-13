"use client";

import { useTaskStore } from "@/store/taskStore";
import { Filter } from "@/types";

const filters: Filter[] = ["All", "Pending", "Done"];

export default function FilterBar() {
  const { activeFilter, setFilter, tasks } = useTaskStore();

  const counts: Record<Filter, number> = {
    All: tasks.length,
    Pending: tasks.filter((t) => t.status === "pending").length,
    Done: tasks.filter((t) => t.status === "done").length,
  };

  return (
    <div className="flex items-center gap-1 bg-surface-card border border-surface-border rounded-xl p-1 mb-4">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
            activeFilter === f
              ? "bg-accent text-white shadow-lg shadow-accent/20"
              : "text-white/40 hover:text-white/70"
          }`}
        >
          {f}
          <span
            className={`text-xs px-1.5 py-0.5 rounded-md font-mono ${
              activeFilter === f
                ? "bg-white/20 text-white"
                : "bg-surface text-white/30"
            }`}
          >
            {counts[f]}
          </span>
        </button>
      ))}
    </div>
  );
}
