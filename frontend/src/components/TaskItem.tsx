import type { Task } from "../types";

interface Props {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: number) => void;
}

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <div className="flex items-start justify-between gap-4 p-4 bg-white rounded-lg border border-slate-200">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          className="mt-1 h-4 w-4 accent-indigo-600"
        />
        <div>
          <p className={`font-medium ${task.completed ? "line-through text-slate-400" : "text-slate-900"}`}>
            {task.title}
          </p>
          {task.description && (
            <p className="text-sm text-slate-500 mt-1">{task.description}</p>
          )}
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="text-sm text-red-500 hover:text-red-700"
      >
        Delete
      </button>
    </div>
  );
}
