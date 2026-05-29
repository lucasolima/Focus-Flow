import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Clock, Zap, X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/tasks', icon: CheckSquare, label: 'Tarefas' },
  { to: '/dashboard/time', icon: Clock, label: 'Tempo' },
];

export function Sidebar({ open, onClose }: Props) {
  return (
    <>
      {/* Backdrop mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-dark-800 border-r border-dark-700 z-30 flex flex-col
          transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b border-dark-700">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-neon-500 rounded-xl flex items-center justify-center shadow-neon-sm">
              <Zap size={18} className="text-dark-900" />
            </div>
            <span className="text-lg font-bold text-dark-50">FocusFlow</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-dark-400 hover:text-dark-200 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <p className="text-xs font-semibold text-dark-500 uppercase tracking-wider px-3 mb-3">
            Menu
          </p>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-neon-500/10 text-neon-400 border border-neon-500/20'
                    : 'text-dark-300 hover:bg-dark-700 hover:text-dark-100'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-dark-700">
          <div className="px-3 py-3 bg-dark-700/50 rounded-xl">
            <p className="text-xs text-dark-400 leading-relaxed">
              Mantenha o foco. <span className="text-neon-400 font-medium">Uma tarefa por vez.</span>
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
