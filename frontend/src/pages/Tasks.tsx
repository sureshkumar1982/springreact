import { FormEvent, useState } from "react";
import { useTasks } from "../hooks/useTasks";
import TaskItem from "../components/TaskItem";

export default function Tasks() {
  const { tasks, loading, error, addTask, toggleTask, removeTask } = useTasks();
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      await addTask({ title });
      setTitle("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-2">Your tasks</h1>
      <p className="text-slate-500 mb-6">
        A sample CRUD module — replace this with your own domain model.
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
        <input
          type="text"
          placeholder="What needs doing?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          type="submit"
          disabled={submitting}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition disabled:opacity-50"
        >
          Add
        </button>
      </form>

      {loading && <p className="text-slate-500">Loading tasks...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && tasks.length === 0 && (
        <p className="text-slate-400">No tasks yet — add your first one above.</p>
      )}

      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={toggleTask} onDelete={removeTask} />
        ))}
      </div>
    </div>
  );
}
