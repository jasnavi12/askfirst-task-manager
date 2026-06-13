"use client";

import { useState } from "react";
import { useTaskStore } from "@/store/taskStore";
import { Priority } from "@/types";

const priorities: Priority[] = ["Low", "Medium", "High"];

const priorityColors: Record<Priority, string> = {
  Low: "text-priority-low border-priority-low/40 bg-priority-low/10",
  Medium: "text-priority-medium border-priority-medium/40 bg-priority-medium/10",
  High: "text-priority-high border-priority-high/40 bg-priority-high/10",
};

const priorityDot: Record<Priority, string> = {
  Low: "bg-priority-low",
  Medium: "bg-priority-medium",
  High: "bg-priority-high",
};

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [error, setError] = useState("");
  const addTask = useTaskStore((s) => s.addTask);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }
    addTask(title.trim(), priority);
    setTitle("");
    setError("");
  };

  return (
    <div className="bg-surface-card border border-surface-border rounded-2xl p-6 mb-6">
      <h2 className="text-xs font-mono uppercase tracking-widest text-accent-light mb-4">
        New Task
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError("");
            }}
            placeholder="What needs to be done?"
            className="w-full bg-surface hover:bg-surface-hover border border-surface-border focus:border-accent rounded-xl px-4 py-3 text-white placeholder-white/25 outline-none transition-colors text-sm"
          />
          {error && (
            <p className="mt-1.5 text-xs text-priority-high">{error}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {priorities.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                priority === p
                  ? priorityColors[p] + " scale-105"
                  : "border-surface-border text-white/40 bg-transparent hover:border-white/20 hover:text-white/60"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  priority === p ? priorityDot[p] : "bg-white/30"
                }`}
              />
              {p}
            </button>
          ))}
        </div>

        <button
          type="submit"
          className="w-full bg-accent hover:bg-accent-light text-white font-semibold py-3 rounded-xl transition-colors text-sm tracking-wide"
        >
          Add Task
        </button>
      </form>
    </div>
  );
}
