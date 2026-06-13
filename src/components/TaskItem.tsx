"use client";

import { useTaskStore } from "@/store/taskStore";
import { Task } from "@/types";

const priorityStyles = {
  Low: {
    badge: "text-priority-low bg-priority-low/10 border-priority-low/30",
    dot: "bg-priority-low",
  },
  Medium: {
    badge: "text-priority-medium bg-priority-medium/10 border-priority-medium/30",
    dot: "bg-priority-medium",
  },
  High: {
    badge: "text-priority-high bg-priority-high/10 border-priority-high/30",
    dot: "bg-priority-high",
  },
};

export default function TaskItem({ task }: { task: Task }) {
  const { toggleDone, deleteTask } = useTaskStore();
  const isDone = task.status === "done";
  const ps = priorityStyles[task.priority];

  return (
    <div
      className={`group flex items-start gap-3 p-4 rounded-xl border transition-all animate-slideIn ${
        isDone
          ? "bg-surface-card/50 border-surface-border/50 opacity-60"
          : "bg-surface-card border-surface-border hover:border-accent/30 hover:bg-surface-hover"
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => toggleDone(task.id)}
        aria-label={isDone ? "Mark as pending" : "Mark as done"}
        className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          isDone
            ? "border-accent bg-accent"
            : "border-surface-border hover:border-accent"
        }`}
      >
        {isDone && (
          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 10 10">
            <path
              d="M1.5 5L4 7.5L8.5 2.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm leading-snug break-words ${
            isDone ? "line-through text-white/30" : "text-white/90"
          }`}
        >
          {task.title}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-xs font-medium ${ps.badge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${ps.dot}`} />
            {task.priority}
          </span>
          <span className="text-xs text-white/20 font-mono">
            {new Date(task.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
            })}
          </span>
        </div>
      </div>

      {/* Delete */}
      <button
        onClick={() => deleteTask(task.id)}
        aria-label="Delete task"
        className="flex-shrink-0 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-white/30 hover:text-priority-high hover:bg-priority-high/10 transition-all"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
          <path
            d="M2 4h12M5 4V2.5A.5.5 0 015.5 2h5a.5.5 0 01.5.5V4M6 7v5M10 7v5M3 4l.8 9.5a.5.5 0 00.5.5h7.4a.5.5 0 00.5-.5L13 4"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
