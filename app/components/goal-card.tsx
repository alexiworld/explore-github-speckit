import { format, differenceInCalendarDays, parseISO } from "date-fns";

type Goal = {
  id: string;
  title: string;
  endDate: string;
  completed: boolean;
  createdAt: string;
};

type GoalCardProps = {
  goal: Goal;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  isReorderable?: boolean;
};

export default function GoalCard({
  goal,
  onComplete,
  onDelete,
  isReorderable = false,
}: GoalCardProps) {
  const endDate = parseISO(goal.endDate);
  const remainingDays = differenceInCalendarDays(endDate, new Date());
  const isUrgent = !goal.completed && remainingDays <= 3;
  const dueLabel =
    remainingDays >= 0
      ? `${remainingDays} day${remainingDays === 1 ? "" : "s"}`
      : `${Math.abs(remainingDays)} day${Math.abs(remainingDays) === 1 ? "" : "s"} late`;

  return (
    <article
      className={`rounded-3xl border p-5 shadow-sm transition-all duration-200 ${
        goal.completed
          ? "border-slate-200 bg-slate-50"
          : isUrgent
            ? "border-rose-300 bg-rose-50/80"
            : "border-slate-200 bg-white"
      }`}
    >
      <div className="mb-3 flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            {goal.completed ? "Completed" : "Active"}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">
            {goal.title}
          </h3>
        </div>

        {isReorderable ? (
          <div className="drag-handle flex h-9 w-9 shrink-0 cursor-grab items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-slate-300 hover:bg-white">
            <span className="text-lg leading-none">⋮⋮</span>
          </div>
        ) : null}
      </div>

      <div className="space-y-2 text-sm text-slate-600">
        <p>
          Due{" "}
          <span className="font-medium text-slate-900">
            {format(endDate, "MMM d, yyyy")}
          </span>
        </p>
        <p className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700 shadow-sm shadow-slate-200/80">
          {goal.completed ? "Finished" : "Remaining"}: {dueLabel}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {!goal.completed && (
          <button
            type="button"
            onClick={() => onComplete(goal.id)}
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500"
          >
            Mark completed
          </button>
        )}

        <button
          type="button"
          onClick={() => onDelete(goal.id)}
          className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
