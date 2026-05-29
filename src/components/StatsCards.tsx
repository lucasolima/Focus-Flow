import { CheckCircle2, Clock, ListTodo, Timer } from 'lucide-react';
import { formatMinutes } from '../utils/constants';
import type { DashboardStats } from '../types';

interface Props {
  stats: DashboardStats;
  loading: boolean;
}

export function StatsCards({ stats, loading }: Props) {
  const cards = [
    {
      label: 'Total de Tarefas',
      value: stats.total,
      icon: ListTodo,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
    },
    {
      label: 'Concluídas',
      value: stats.completed,
      icon: CheckCircle2,
      color: 'text-neon-400',
      bg: 'bg-neon-500/10',
      border: 'border-neon-500/20',
    },
    {
      label: 'Em Andamento',
      value: stats.in_progress,
      icon: Clock,
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/20',
    },
    {
      label: 'Tempo Estimado',
      value: formatMinutes(stats.total_estimated_minutes),
      icon: Timer,
      color: 'text-orange-400',
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/20',
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card p-5 animate-pulse">
            <div className="h-4 bg-dark-700 rounded w-2/3 mb-4" />
            <div className="h-8 bg-dark-700 rounded w-1/3" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(({ label, value, icon: Icon, color, bg, border }) => (
        <div
          key={label}
          className={`card p-5 border ${border} hover:shadow-card-hover transition-all duration-200 group`}
        >
          <div className="flex items-start justify-between mb-4">
            <p className="text-xs font-medium text-dark-400 leading-tight">{label}</p>
            <div className={`w-8 h-8 ${bg} rounded-xl flex items-center justify-center`}>
              <Icon size={16} className={color} />
            </div>
          </div>
          <p className={`text-2xl font-bold ${color}`}>{value}</p>
          {typeof value === 'number' && stats.total > 0 && (
            <div className="mt-3">
              <div className="h-1 bg-dark-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    color === 'text-neon-400' ? 'bg-neon-500' :
                    color === 'text-blue-400' ? 'bg-blue-500' :
                    color === 'text-yellow-400' ? 'bg-yellow-500' : 'bg-orange-500'
                  }`}
                  style={{ width: `${Math.min((value / stats.total) * 100, 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
