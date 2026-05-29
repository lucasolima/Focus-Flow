import { useState, useEffect, useCallback } from 'react';
import { taskService } from '../services/taskService';
import type { Task, TaskInsert, TaskUpdate, DashboardStats } from '../types';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskService.getAll();
      setTasks(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar tarefas');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = useCallback(async (task: TaskInsert) => {
    const newTask = await taskService.create(task);
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  }, []);

  const updateTask = useCallback(async (id: string, updates: TaskUpdate) => {
    const updated = await taskService.update(id, updates);
    setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
    return updated;
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    await taskService.remove(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  const stats: DashboardStats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    pending: tasks.filter(t => t.status === 'pending').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    total_estimated_minutes: tasks.reduce((sum, t) => sum + (t.estimated_time || 0), 0),
  };

  return { tasks, loading, error, stats, createTask, updateTask, deleteTask, refetch: fetchTasks };
}
