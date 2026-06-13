import AddTask from "@/components/AddTask";
import FilterBar from "@/components/FilterBar";
import TaskList from "@/components/TaskList";
import StatsBar from "@/components/StatsBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface">
      {/* Ambient glow top */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-accent/8 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-lg mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-mono text-accent-light tracking-widest uppercase">
              TaskFlow
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Your tasks, in order.
          </h1>
          <p className="text-sm text-white/35 mt-1">
            Add, prioritize, and clear your list.
          </p>
        </div>

        {/* Add Task Form */}
        <AddTask />

        {/* Progress */}
        <StatsBar />

        {/* Filter + List */}
        <FilterBar />
        <TaskList />
      </div>
    </main>
  );
}
