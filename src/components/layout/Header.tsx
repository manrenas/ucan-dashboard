import React from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { Sun, Moon, Search, Menu, GraduationCap, Bell } from 'lucide-react';
import { GradeBadge } from '../academic/GradeBadge';

interface HeaderProps {
  onToggleMobileSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleMobileSidebar }) => {
  const { settings, toggleTheme, stats, searchQuery, setSearchQuery } = useAcademic();

  return (
    <header className="sticky top-0 z-30 h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-8 flex items-center justify-between gap-4">
      {/* Left side */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-100 bg-slate-100 dark:bg-slate-800 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100 leading-tight">
            Dashboard Académico
          </h1>
          <p className="text-xs text-slate-400 hidden sm:block">
            Bem-vindo de volta ao seu controlo de carreira.
          </p>
        </div>
      </div>

      {/* Center Search Bar */}
      <div className="relative hidden md:block w-64 lg:w-80">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Pesquisar cadeira ou código..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
      </div>

      {/* Right side stats & theme toggle */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Live Status Pill */}
        <div className="hidden sm:flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800 rounded-full px-3 py-1 text-xs text-slate-600 dark:text-slate-300 font-medium">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span>Modo Live Ativo</span>
        </div>

        <div className="hidden lg:flex items-center gap-2 bg-slate-50 dark:bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Média:
          </span>
          <GradeBadge grade={stats.globalGPA} size="sm" />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          title="Alternar Tema Claro/Escuro"
          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all"
        >
          {settings.theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-700" />
          )}
        </button>

        {/* Student Avatar / Badge */}
        <div className="flex items-center space-x-3 pl-2 border-l border-slate-200 dark:border-slate-800">
          <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center border-2 border-white dark:border-slate-800 shadow-xs">
            {settings.studentName.slice(0, 2).toUpperCase()}
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">
              {settings.studentName}
            </div>
            <div className="text-[10px] text-slate-400">
              {settings.studentId}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
