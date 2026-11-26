import React from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { Sun, Moon, Search, Menu } from 'lucide-react';

interface HeaderProps { onToggleMobileSidebar: () => void; }

export const Header: React.FC<HeaderProps> = ({ onToggleMobileSidebar }) => {
  const { settings, toggleTheme, stats, searchQuery, setSearchQuery } = useAcademic();
  return <header className="sticky top-0 z-30 min-h-18 bg-[color-mix(in_srgb,var(--paper)_93%,transparent)] backdrop-blur-sm border-b border-[var(--rule)] px-5 sm:px-8 flex items-center justify-between gap-4">
    <div className="flex items-center gap-3 py-3">
      <button onClick={onToggleMobileSidebar} className="lg:hidden w-9 h-9 border border-[var(--rule)] text-[var(--ink)] hover:text-[var(--accent)]"><Menu className="w-4 h-4 mx-auto" /></button>
      <div><p className="eyebrow">Registo académico pessoal</p><p className="text-xs text-[var(--muted)] mt-0.5 hidden sm:block">Notas, percurso e próximas decisões.</p></div>
    </div>
    <div className="hidden md:flex flex-1 max-w-sm relative">
      <Search className="w-4 h-4 absolute left-0 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
      <input type="text" placeholder="Procurar uma cadeira" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-7 pr-2 py-2 bg-transparent border-b border-[var(--rule)] text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] transition-colors" />
    </div>
    <div className="flex items-center gap-4 py-3">
      <div className="hidden lg:block text-right"><p className="eyebrow">Média actual</p><p className="font-mono font-bold text-sm text-[var(--ink)]">{stats.globalGPA.toFixed(1)} <span className="text-[var(--muted)] font-normal">/20</span></p></div>
      <button onClick={toggleTheme} title="Alternar tema" className="w-8 h-8 border border-[var(--rule)] text-[var(--ink)] hover:text-[var(--accent)] transition-colors">{settings.theme === 'dark' ? <Sun className="w-4 h-4 mx-auto" /> : <Moon className="w-4 h-4 mx-auto" />}</button>
      <div className="hidden sm:block border-l border-[var(--rule)] pl-4"><p className="text-xs font-bold text-[var(--ink)] leading-none">{settings.studentName}</p><p className="font-mono text-[10px] text-[var(--muted)] mt-1">{settings.studentId}</p></div>
    </div>
  </header>;
};
