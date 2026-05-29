import { useState, useEffect, type FormEvent } from 'react';
import { X, Loader2 } from 'lucide-react';
import type { Task, TaskInsert } from '../types';
import { STATUS_LABELS, PRIORITY_LABELS, CATEGORIES } from '../utils/constants';

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (data: TaskInsert) => Promise<void>;
  task?: Task | null;
}

const defaultForm: TaskInsert = {
  title: '',
  description: '',
  category: '',
  status: 'pending',
  priority: 'medium',
  estimated_time: 0,
};

export function TaskModal({ open, onClose, onSave, task }: Props) {
  const [form, setForm] = useState<TaskInsert>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setForm(task ? {
        title: task.title,
        description: task.description,
        category: task.category,
        status: task.status,
        priority: task.priority,
        estimated_time: task.estimated_time,
      } : defaultForm);
      setError('');
    }
  }, [open, task]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('O título é obrigatório');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao salvar tarefa');
    } finally {
      setLoading(false);
    }
  }

  function set<K extends keyof TaskInsert>(key: K, value: TaskInsert[K]) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-dark-800 border border-dark-700 rounded-2xl shadow-card animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-dark-700">
          <h2 className="text-base font-semibold text-dark-50">
            {task ? 'Editar Tarefa' : 'Nova Tarefa'}
          </h2>
          <button
            onClick={onClose}
            className="text-dark-400 hover:text-dark-200 transition-colors p-1 rounded-lg hover:bg-dark-700"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="label" htmlFor="title">Título *</label>
            <input
              id="title"
              type="text"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              className="input"
              placeholder="O que você precisa fazer?"
              autoFocus
            />
          </div>

          <div>
            <label className="label" htmlFor="description">Descrição</label>
            <textarea
              id="description"
              value={form.description}
              onChange={e => set('description', e.target.value)}
              className="input resize-none"
              rows={3}
              placeholder="Detalhes opcionais..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="status">Status</label>
              <select
                id="status"
                value={form.status}
                onChange={e => set('status', e.target.value as Task['status'])}
                className="input"
              >
                {(Object.keys(STATUS_LABELS) as Task['status'][]).map(s => (
                  <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label" htmlFor="priority">Prioridade</label>
              <select
                id="priority"
                value={form.priority}
                onChange={e => set('priority', e.target.value as Task['priority'])}
                className="input"
              >
                {(Object.keys(PRIORITY_LABELS) as Task['priority'][]).map(p => (
                  <option key={p} value={p}>{PRIORITY_LABELS[p]}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label" htmlFor="category">Categoria</label>
              <select
                id="category"
                value={form.category}
                onChange={e => set('category', e.target.value)}
                className="input"
              >
                <option value="">Sem categoria</option>
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label" htmlFor="estimated_time">Tempo estimado (min)</label>
              <input
                id="estimated_time"
                type="number"
                min="0"
                max="9999"
                value={form.estimated_time || ''}
                onChange={e => set('estimated_time', Number(e.target.value) || 0)}
                className="input"
                placeholder="0"
              />
            </div>
          </div>

          {error && (
            <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancelar
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? <Loader2 size={15} className="animate-spin" /> : null}
              {loading ? 'Salvando...' : task ? 'Salvar alterações' : 'Criar tarefa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
