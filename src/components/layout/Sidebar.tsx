import React from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { LayoutDashboard, Calendar, Layers, BarChart3, Sliders, Settings, Info, GraduationCap, ChevronRight, ArrowUpRight } from 'lucide-react';

interface SidebarProps { onOpenExportModal: () => void; isMobileOpen?: boolean; onCloseMobile?: () => void; }

export const Sidebar: React.FC<SidebarProps> = ({ onOpenExportModal, isMobileOpen, onCloseMobile }) => {
  const { activeTab, setActiveTab, selectedYear, setSelectedYear, academicYears, stats, settings } = useAcademic();
  const navItems = [
    { id: 'dashboard', label: 'Visão de conjunto', icon: LayoutDashboard },
    { id: 'anos-lectivos', label: 'Percurso por ano', icon: Calendar, hasSubmenu: true },
    { id: 'gestao-curricular', label: 'Estrutura curricular', icon: Sliders },
    { id: 'resumo-geral', label: 'Registo completo', icon: Layers },
    { id: 'estatisticas', label: 'Leitura & projeções', icon: BarChart3 },
    { id: 'configuracoes', label: 'Definições', icon: Settings },
    { id: 'sobre', label: 'Sobre o caderno', icon: Info },
  ];
  const go = (id: string, year?: string) => { setActiveTab(id); if (year) setSelectedYear(year); onCloseMobile?.(); };

  return (
    <aside className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-[278px] bg-[var(--paper)] border-r border-[var(--rule)] flex flex-col justify-between p-5 transition-transform duration-300 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      <div>
        <button onClick={() => go('dashboard')} className="w-full text-left flex items-start gap-3 pb-7 border-b border-[var(--rule)]">
          <span className="w-9 h-9 border border-[var(--ink)] flex items-center justify-center text-[var(--accent)]"><GraduationCap className="w-5 h-5" /></span>
          <span><span className="block editorial-title text-[21px] leading-none font-bold text-[var(--ink)]">Caderno UCAN</span><span className="block mt-1 text-[9px] uppercase tracking-[.17em] text-[var(--muted)]">Engenharia Informática</span></span>
        </button>
        <nav className="pt-7">
          <p className="eyebrow mb-3">Índice</p>
          <div className="border-t border-[var(--rule)]">
            {navItems.map((item, index) => {
              const Icon = item.icon; const active = activeTab === item.id;
              return <div key={item.id} className="border-b border-[var(--rule)]">
                <button onClick={() => go(item.id)} className={`group w-full py-3 flex items-center gap-3 text-left transition-colors ${active ? 'text-[var(--accent)]' : 'text-[var(--ink)] hover:text-[var(--accent)]'}`}>
                  <span className="w-5 font-mono text-[10px] text-[var(--muted)]">0{index + 1}</span><Icon className="w-4 h-4 stroke-[1.5]" /><span className="text-[13px] font-semibold flex-1">{item.label}</span>{item.hasSubmenu && <ChevronRight className={`w-3.5 h-3.5 transition-transform ${active ? 'rotate-90' : ''}`} />}
                </button>
                {item.hasSubmenu && active && <div className="ml-8 mb-3 border-l border-[var(--rule)]">
                  {academicYears.map(year => <button key={year.id} onClick={() => go('anos-lectivos', year.id)} className={`w-full px-3 py-1.5 text-left text-xs font-mono transition-colors ${selectedYear === year.id ? 'text-[var(--accent)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'}`}>{selectedYear === year.id ? '— ' : ''}{year.label}{year.isCurrent ? ' · actual' : ''}</button>)}
                </div>}
              </div>;
            })}
          </div>
        </nav>
      </div>
      <div className="border-t border-[var(--rule)] pt-4">
        <div className="flex justify-between items-end mb-3"><div><p className="eyebrow">Curso concluído</p><p className="text-xs text-[var(--muted)] mt-1">{settings.course}</p></div><span className="font-mono text-xl font-bold text-[var(--ink)]">{stats.courseCompletionPercent}%</span></div>
        <div className="h-1 bg-[var(--paper-deep)]"><div className="h-full bg-[var(--accent)] transition-all duration-500" style={{ width: `${stats.courseCompletionPercent}%` }} /></div>
        <button onClick={onOpenExportModal} className="mt-5 w-full flex items-center justify-between py-2.5 border-y border-[var(--ink)] text-xs font-bold text-[var(--ink)] hover:text-[var(--accent)] transition-colors">Emitir histórico <ArrowUpRight className="w-4 h-4" /></button>
      </div>
    </aside>
  );
};
