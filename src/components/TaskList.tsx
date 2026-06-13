"use client";

import { useTaskStore } from "@/store/taskStore";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const { tasks, activeFilter } = useTaskStore();

  const filtered = tasks.filter((t) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Pending") return t.status === "pending";
    return t.status === "done";
  });

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fadeIn">
        <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-4">
          <svg className="w-6 h-6 text-accent/60" fill="none" viewBox="0 0 24 24">
            <path
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <p className="text-white/50 text-sm">No tasks yet</p>
        <p className="text-white/25 text-xs mt-1">Add one above to get started</p>
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fadeIn">
        <p className="text-white/40 text-sm">No {activeFilter.toLowerCase()} tasks</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {filtered.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
