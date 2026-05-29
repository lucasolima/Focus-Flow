import type { ReactNode } from 'react';
import { Zap } from 'lucide-react';

interface Props {
  children: ReactNode;
}

export function AuthLayout({ children }: Props) {
  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-dark-800 border-r border-dark-700 flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-500/5 via-transparent to-transparent" />
        <div className="absolute top-0 left-0 w-64 h-64 bg-neon-500/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-500/3 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

        <div className="relative z-10 max-w-sm text-center">
          <div className="inline-flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-neon-500 rounded-2xl flex items-center justify-center shadow-neon">
              <Zap size={24} className="text-dark-900" />
            </div>
            <span className="text-2xl font-bold text-dark-50">FocusFlow</span>
          </div>

          <h2 className="text-3xl font-bold text-dark-50 leading-tight mb-4">
            Sua produtividade,<br />
            <span className="text-neon-400">elevada ao máximo.</span>
          </h2>

          <p className="text-dark-300 text-base leading-relaxed mb-10">
            Organize suas tarefas, controle seu tempo e alcance seus objetivos com clareza e foco.
          </p>

          <div className="grid grid-cols-3 gap-4">
            {[
              { value: '100%', label: 'Focado' },
              { value: '∞', label: 'Tarefas' },
              { value: '0', label: 'Distrações' },
            ].map(item => (
              <div key={item.label} className="bg-dark-700/50 rounded-xl p-4 border border-dark-600">
                <div className="text-xl font-bold text-neon-400">{item.value}</div>
                <div className="text-xs text-dark-400 mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-fade-in">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-neon-500 rounded-xl flex items-center justify-center">
              <Zap size={16} className="text-dark-900" />
            </div>
            <span className="text-lg font-bold text-dark-50">FocusFlow</span>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
