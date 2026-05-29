import { useState } from 'react';
import { Search, Plus, Filter, AlertCircle } from 'lucide-react';
import type { Task, TaskFilters } from '../types';
import { STATUS_LABELS, PRIORITY_LABELS } from '../utils/constants';
import { TaskCard } from './TaskCard';

interface Props {
  tasks: Task[];
  loading: boolean;
  onAdd: () => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

export function TaskList({ tasks, loading, onAdd, onEdit, onDelete, onStatusChange }: Props) {
  const [filters, setFilters] = useState<TaskFilters>({
    status: 'all',
    priority: 'all',
    search: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  const filtered = tasks.filter(task => {
    if (filters.status !== 'all' && task.status !== filters.status) return false;
    if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      return task.title.toLowerCase().includes(q) || task.description.toLowerCase().includes(q);
    }
    return true;
  });

  const activeFiltersCount = [
    filters.status !== 'all',
    filters.priority !== 'all',
    filters.search !== '',
  ].filter(Boolean).length;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark-400" />
          <input
            type="text"
            value={filters.search}
            onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
            className="input pl-9 h-10 text-sm"
            placeholder="Buscar tarefas..."
          />
        </div>

        <button
          onClick={() => setShowFilters(v => !v)}
          className={`relative btn-secondary h-10 px-3.5 ${showFilters ? 'bg-dark-600' : ''}`}
          title="Filtros"
        >
          <Filter size={15} />
          {activeFiltersCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-neon-500 rounded-full text-dark-900 text-xs font-bold flex items-center justify-center">
              {activeFiltersCount}
            </span>
          )}
        </button>

        <button onClick={onAdd} className="btn-primary h-10 px-4 shrink-0">
          <Plus size={16} />
          <span className="hidden sm:inline">Nova tarefa</span>
        </button>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="card p-4 flex flex-wrap gap-4 animate-slide-up">
          <div className="flex-1 min-w-36">
            <label className="label text-xs">Status</label>
            <select
              value={filters.status}
              onChange={e => setFilters(f => ({ ...f, status: e.target.value as TaskFilters['status'] }))}
              className="input text-sm py-2"
            >
              <option value="all">Todos os status</option>
              {(Object.keys(STATUS_LABELS) as Task['status'][]).map(s => (
                <option key={s} value={s}>{STATUS_LABELS[s]}</option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-36">
            <label className="label text-xs">Prioridade</label>
            <select
              value={filters.priority}
              onChange={e => setFilters(f => ({ ...f, priority: e.target.value as TaskFilters['priority'] }))}
              className="input text-sm py-2"
            >
              <option value="all">Todas as prioridades</option>
              {(Object.keys(PRIORITY_LABELS) as Task['priority'][]).map(p => (
                <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>
              ))}
            </select>
          </div>
          {activeFiltersCount > 0 && (
            <div className="flex items-end">
              <button
                onClick={() => setFilters({ status: 'all', priority: 'all', search: '' })}
                className="btn-ghost text-sm h-10"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      )}

      {/* Results info */}
      {!loading && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-dark-400">
            {filtered.length} {filtered.length === 1 ? 'tarefa' : 'tarefas'}
            {activeFiltersCount > 0 ? ' encontradas' : ' no total'}
          </p>
        </div>
      )}

      {/* Tasks grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card p-4 animate-pulse space-y-3">
              <div className="h-4 bg-dark-700 rounded w-3/4" />
              <div className="h-3 bg-dark-700 rounded w-1/2" />
              <div className="flex gap-2">
                <div className="h-5 bg-dark-700 rounded-lg w-20" />
                <div className="h-5 bg-dark-700 rounded-lg w-16" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 flex flex-col items-center text-center">
          <div className="w-14 h-14 bg-dark-700 rounded-2xl flex items-center justify-center mb-4">
            <AlertCircle size={24} className="text-dark-400" />
          </div>
          <h3 className="text-base font-semibold text-dark-200 mb-1">
            {activeFiltersCount > 0 ? 'Nenhuma tarefa encontrada' : 'Nenhuma tarefa ainda'}
          </h3>
          <p className="text-sm text-dark-400 mb-5">
            {activeFiltersCount > 0
              ? 'Tente ajustar os filtros ou limpar a busca.'
              : 'Crie sua primeira tarefa para começar.'}
          </p>
          {activeFiltersCount === 0 && (
            <button onClick={onAdd} className="btn-primary">
              <Plus size={16} />
              Criar primeira tarefa
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}
