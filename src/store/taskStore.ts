import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Task, Priority, Filter } from "@/types";

interface TaskState {
  tasks: Task[];
  activeFilter: Filter;
  addTask: (title: string, priority: Priority) => void;
  toggleDone: (id: string) => void;
  setFilter: (filter: Filter) => void;
  deleteTask: (id: string) => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      activeFilter: "All",

      addTask: (title, priority) =>
        set((state) => ({
          tasks: [
            {
              id: crypto.randomUUID(),
              title,
              priority,
              status: "pending",
              createdAt: Date.now(),
            },
            ...state.tasks,
          ],
        })),

      toggleDone: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? { ...t, status: t.status === "done" ? "pending" : "done" }
              : t
          ),
        })),

      setFilter: (filter) => set({ activeFilter: filter }),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),
    }),
    {
      name: "taskflow-storage", // localStorage key
    }
  )
);
