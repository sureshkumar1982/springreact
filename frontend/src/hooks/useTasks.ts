import { useCallback, useEffect, useState } from "react";
import * as taskService from "../services/taskService";
import type { Task, TaskPayload } from "../types";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  async function addTask(payload: TaskPayload) {
    const newTask = await taskService.createTask(payload);
    setTasks((prev) => [...prev, newTask]);
  }

  async function toggleTask(task: Task) {
    const updated = await taskService.updateTask(task.id, {
      title: task.title,
      description: task.description ?? undefined,
      completed: !task.completed,
    });
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
  }

  async function removeTask(id: number) {
    await taskService.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return { tasks, loading, error, addTask, toggleTask, removeTask, refetch: fetchTasks };
}
