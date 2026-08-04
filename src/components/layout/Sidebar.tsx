import React from 'react';
import { useAcademic } from '../../context/AcademicContext';
import {
  LayoutDashboard,
  Calendar,
  Layers,
  BarChart3,
  Sliders,
  Settings,
  Info,
  GraduationCap,
  ChevronRight,
  Award,
} from 'lucide-react';

interface SidebarProps {
  onOpenExportModal: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenExportModal, isMobileOpen, onCloseMobile }) => {
  const { activeTab, setActiveTab, selectedYear, setSelectedYear, academicYears, stats } = useAcademic();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'anos-lectivos', label: 'Anos Lectivos', icon: Calendar, hasSubmenu: true },
    { id: 'gestao-curricular', label: 'Gestão Curricular', icon: Sliders },
    { id: 'resumo-geral', label: 'Resumo Geral', icon: Layers },
    { id: 'estatisticas', label: 'Estatísticas & Simulador', icon: BarChart3 },
    { id: 'configuracoes', label: 'Configurações', icon: Settings },
    { id: 'sobre', label: 'Sobre', icon: Info },
  ];

  const handleNavClick = (id: string, year?: string) => {
    setActiveTab(id);
    if (year) setSelectedYear(year);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <aside
      className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-4 transition-transform duration-300 ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      <div>
        {/* Brand Header */}
        <div className="flex items-center space-x-3 px-3 py-3 mb-6 border-b border-slate-100 dark:border-slate-800">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold tracking-tight text-base text-slate-900 dark:text-slate-100 leading-tight">
              UCAN Dashboard
            </h1>
            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
              Eng. Informática
            </p>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1">
          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold px-3 py-2">
            Navegação Principal
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <div key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.hasSubmenu && (
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        activeTab === 'anos-lectivos' ? 'rotate-90' : ''
                      }`}
                    />
                  )}
                </button>

                {/* Submenu for Academic Years */}
                {item.hasSubmenu && activeTab === 'anos-lectivos' && (
                  <div className="ml-4 pl-3 border-l border-slate-200 dark:border-slate-800 my-1 space-y-1">
                    {academicYears.map((y) => {
                      const isYearActive = selectedYear === y.id;
                      return (
                        <button
                          key={y.id}
                          onClick={() => handleNavClick('anos-lectivos', y.id)}
                          className={`w-full text-left px-3 py-1.5 rounded text-xs font-mono transition-colors flex items-center justify-between ${
                            isYearActive
                              ? 'text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-950/40'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                          }`}
                        >
                          <span>Ano {y.label}</span>
                          {y.isCurrent && (
                            <span className="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-[10px] px-1.5 rounded font-sans font-medium">
                              Atual
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Footer Mini Card */}
      <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        {/* Progress bar */}
        <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
            <span className="text-slate-400 font-medium text-[11px]">Conclusão do Curso</span>
            <span className="font-mono text-blue-600 dark:text-blue-400">{stats.courseCompletionPercent}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${stats.courseCompletionPercent}%` }}
            />
          </div>
        </div>

        <button
          onClick={onOpenExportModal}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium shadow-sm transition-all"
        >
          <Award className="w-4 h-4 text-white" />
          Emitir Histórico Escolar
        </button>
      </div>
    </aside>
  );
};
