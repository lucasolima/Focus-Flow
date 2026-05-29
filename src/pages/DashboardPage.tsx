import { useState } from 'react';
import { Plus, TrendingUp } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { StatsCards } from '../components/StatsCards';
import { TaskList } from '../components/TaskList';
import { TaskModal } from '../components/TaskModal';
import type { Task, TaskInsert } from '../types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useAuth } from '../contexts/AuthContext';

export function DashboardPage() {
  const { user } = useAuth();
  const { tasks, loading, error, stats, createTask, updateTask, deleteTask } = useTasks();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  function openCreate() {
    setEditingTask(null);
    setModalOpen(true);
  }

  function openEdit(task: Task) {
    setEditingTask(task);
    setModalOpen(true);
  }

  async function handleSave(data: TaskInsert) {
    if (editingTask) {
      await updateTask(editingTask.id, data);
    } else {
      await createTask(data);
    }
  }

  async function handleDelete(id: string) {
    if (deleteConfirm === id) {
      await deleteTask(id);
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  }

  async function handleStatusChange(id: string, status: Task['status']) {
    await updateTask(id, { status });
  }

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const username = user?.email?.split('@')[0] ?? 'usuário';
  const today = format(new Date(), "EEEE, d 'de' MMMM", { locale: ptBR });

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Welcome header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-dark-50">
            {greeting()}, <span className="text-neon-400 capitalize">{username}</span>
          </h2>
          <p className="text-sm text-dark-400 mt-0.5 capitalize">{today}</p>
        </div>

        <button onClick={openCreate} className="btn-primary shrink-0">
          <Plus size={16} />
          <span className="hidden sm:inline">Nova tarefa</span>
        </button>
      </div>

      {/* Stats */}
      <StatsCards stats={stats} loading={loading} />

      {/* Progress bar */}
      {!loading && stats.total > 0 && (
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-neon-400" />
              <span className="text-sm font-medium text-dark-200">Progresso geral</span>
            </div>
            <span className="text-sm font-bold text-neon-400">
              {Math.round((stats.completed / stats.total) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-neon-600 to-neon-400 rounded-full transition-all duration-700"
              style={{ width: `${(stats.completed / stats.total) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-dark-500">{stats.completed} concluídas</span>
            <span className="text-xs text-dark-500">{stats.total} total</span>
          </div>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Task list */}
      <TaskList
        tasks={tasks}
        loading={loading}
        onAdd={openCreate}
        onEdit={openEdit}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />

      {/* Delete confirmation toast */}
      {deleteConfirm && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 animate-slide-up">
          <div className="bg-dark-700 border border-dark-600 rounded-xl px-5 py-3 shadow-card flex items-center gap-4">
            <span className="text-sm text-dark-200">Clique novamente para confirmar a exclusão</span>
            <button
              onClick={() => setDeleteConfirm(null)}
              className="text-xs text-dark-400 hover:text-dark-200"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Task modal */}
      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        task={editingTask}
      />
    </div>
  );
}
