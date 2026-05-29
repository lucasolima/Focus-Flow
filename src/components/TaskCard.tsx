import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Clock, Tag, Pencil, Trash2 } from 'lucide-react';
import type { Task } from '../types';
import { STATUS_LABELS, PRIORITY_LABELS, formatMinutes } from '../utils/constants';

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

const STATUS_OPTIONS: Task['status'][] = ['pending', 'in_progress', 'completed'];

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: Props) {
  return (
    <div className="card p-4 hover:shadow-card-hover transition-all duration-200 group animate-fade-in">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-sm leading-snug ${
              task.status === 'completed' ? 'line-through text-dark-400' : 'text-dark-50'
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="text-xs text-dark-400 mt-1 line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 text-dark-400 hover:text-dark-100 hover:bg-dark-700 rounded-lg transition-all"
            title="Editar"
          >
            <Pencil size={13} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-dark-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
            title="Excluir"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      <div className="flex items-center flex-wrap gap-2 mb-3">
        <span className={`badge-${task.status}`}>
          {STATUS_LABELS[task.status]}
        </span>
        <span className={`badge-${task.priority}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
        {task.category && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-dark-700 text-dark-300 text-xs font-medium rounded-lg">
            <Tag size={10} />
            {task.category}
          </span>
        )}
        {task.estimated_time > 0 && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-dark-700 text-dark-300 text-xs font-medium rounded-lg">
            <Clock size={10} />
            {formatMinutes(task.estimated_time)}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-dark-500">
          {format(new Date(task.created_at), "d 'de' MMM", { locale: ptBR })}
        </p>

        <select
          value={task.status}
          onChange={e => onStatusChange(task.id, e.target.value as Task['status'])}
          className="text-xs bg-dark-700 border border-dark-600 text-dark-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-neon-500/50 cursor-pointer"
        >
          {STATUS_OPTIONS.map(s => (
            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
