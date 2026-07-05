"use client";

import { useEffect, useMemo, useState } from "react";
import GoalBoard from "./components/goal-board";
import GoalFormModal from "./components/goal-form-modal";

type Goal = {
  id: string;
  title: string;
  endDate: string;
  completed: boolean;
  createdAt: string;
};

const STORAGE_KEY = "doit-goals-v1";

function loadStoredGoals(): Goal[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Goal[]) : [];
  } catch {
    return [];
  }
}

function saveGoals(goals: Goal[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
}

export default function Home() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setGoals(loadStoredGoals());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveGoals(goals);
    }
  }, [goals, hydrated]);

  const activeGoals = useMemo(
    () => goals.filter((goal) => !goal.completed),
    [goals],
  );

  const completedGoals = useMemo(
    () =>
      goals
        .filter((goal) => goal.completed)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [goals],
  );

  const handleCreateGoal = (payload: { title: string; endDate: string }) => {
    const newGoal: Goal = {
      id:
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `${Date.now()}`,
      title: payload.title,
      endDate: payload.endDate,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setGoals((current) => [newGoal, ...current]);
    setIsModalOpen(false);
  };

  const handleCompleteGoal = (id: string) => {
    setGoals((current) =>
      current.map((goal) =>
        goal.id === id ? { ...goal, completed: true } : goal,
      ),
    );
  };

  const handleDeleteGoal = (id: string) => {
    setGoals((current) => current.filter((goal) => goal.id !== id));
  };

  const handleReorderActiveGoals = (reorderedActiveGoals: Goal[]) => {
    setGoals((current) => {
      const completedGoals = current.filter((goal) => goal.completed);
      return [...reorderedActiveGoals, ...completedGoals];
    });
  };

  if (!hydrated) {
    return (
      <main className="min-h-screen bg-slate-50 text-slate-700">
        <div className="flex min-h-screen items-center justify-center px-4 py-24">
          <div className="rounded-[2rem] border border-slate-200 bg-white/95 px-8 py-12 text-center shadow-lg shadow-slate-200/80">
            <p className="text-base font-medium text-slate-700">
              Loading your goals...
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-rose-50 via-slate-50 to-slate-100 px-4 py-10 text-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-sm shadow-slate-200/60 backdrop-blur-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex rounded-full bg-rose-100 px-4 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-rose-700">
                Goal tracker
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Keep momentum with your active and completed goals.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
                Create goals with deadlines, highlight urgent work, and manage
                completed items in a simple local-first workflow.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500"
              >
                Add a new goal
              </button>
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                {goals.length} total goal{goals.length === 1 ? "" : "s"}
              </span>
            </div>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <GoalBoard
            title="Active goals"
            goals={activeGoals}
            emptyCopy="No active goals yet. Add one to get started."
            onComplete={handleCompleteGoal}
            onDelete={handleDeleteGoal}
            onReorder={handleReorderActiveGoals}
            isActiveList
          />

          <GoalBoard
            title="Completed goals"
            goals={completedGoals}
            emptyCopy="Completed goals will appear here after you mark them done."
            onComplete={handleCompleteGoal}
            onDelete={handleDeleteGoal}
          />
        </div>
      </div>

      <GoalFormModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateGoal}
      />
    </main>
  );
}
