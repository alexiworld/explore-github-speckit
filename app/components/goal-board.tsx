"use client";

import { useEffect, useRef } from "react";
import Sortable from "sortablejs";
import GoalCard from "./goal-card";

type Goal = {
  id: string;
  title: string;
  endDate: string;
  completed: boolean;
  createdAt: string;
};

type GoalBoardProps = {
  title: string;
  goals: Goal[];
  emptyCopy: string;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onReorder?: (reorderedGoals: Goal[]) => void;
  isActiveList?: boolean;
};

export default function GoalBoard({
  title,
  goals,
  emptyCopy,
  onComplete,
  onDelete,
  onReorder,
  isActiveList = false,
}: GoalBoardProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActiveList || !listRef.current) {
      return;
    }

    const sortable = Sortable.create(listRef.current, {
      animation: 180,
      handle: ".drag-handle",
      ghostClass: "opacity-60",
      chosenClass: "ring-2 ring-slate-300",
      dragClass: "scale-[1.01] shadow-lg",
      onEnd: (event) => {
        if (
          event.oldIndex === undefined ||
          event.newIndex === undefined ||
          event.oldIndex === event.newIndex
        ) {
          return;
        }

        const nextGoals = [...goals];
        const [movedGoal] = nextGoals.splice(event.oldIndex, 1);
        nextGoals.splice(event.newIndex, 0, movedGoal);
        onReorder?.(nextGoals);
      },
    });

    return () => {
      sortable.destroy();
    };
  }, [goals, isActiveList, onReorder]);

  return (
    <section className="space-y-5 rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm shadow-slate-200/50">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">
            {goals.length} goal{goals.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      {goals.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
          {emptyCopy}
        </div>
      ) : (
        <div ref={listRef} className="grid gap-4">
          {goals.map((goal) => (
            <div key={goal.id} data-id={goal.id} className="group">
              <GoalCard
                goal={goal}
                onComplete={onComplete}
                onDelete={onDelete}
                isReorderable={isActiveList}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
