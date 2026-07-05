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
};

export default function GoalBoard({
  title,
  goals,
  emptyCopy,
  onComplete,
  onDelete,
}: GoalBoardProps) {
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
        <div className="grid gap-4">
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              onComplete={onComplete}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
