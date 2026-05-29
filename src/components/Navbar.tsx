import { Menu, LogOut, Bell } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Props {
  onMenuClick: () => void;
  title: string;
}

export function Navbar({ onMenuClick, title }: Props) {
  const { user, signOut } = useAuth();

  const initials = user?.email
    ? user.email.substring(0, 2).toUpperCase()
    : 'U';

  return (
    <header className="h-16 bg-dark-800 border-b border-dark-700 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-dark-400 hover:text-dark-200 transition-colors p-1"
        >
          <Menu size={22} />
        </button>
        <h1 className="text-base font-semibold text-dark-100">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative text-dark-400 hover:text-dark-200 transition-colors p-2 rounded-xl hover:bg-dark-700">
          <Bell size={18} />
        </button>

        <div className="flex items-center gap-3 pl-3 border-l border-dark-700">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-medium text-dark-100 leading-none">{user?.email?.split('@')[0]}</p>
            <p className="text-xs text-dark-400 mt-0.5">{user?.email}</p>
          </div>
          <div className="w-8 h-8 bg-neon-500/20 border border-neon-500/30 rounded-xl flex items-center justify-center">
            <span className="text-xs font-bold text-neon-400">{initials}</span>
          </div>
        </div>

        <button
          onClick={signOut}
          className="text-dark-400 hover:text-red-400 transition-colors p-2 rounded-xl hover:bg-red-500/10"
          title="Sair"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
