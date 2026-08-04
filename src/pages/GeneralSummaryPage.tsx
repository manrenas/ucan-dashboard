import React, { useState } from 'react';
import { useAcademic } from '../context/AcademicContext';
import { Subject, SubjectStatus, EvaluationType } from '../types/academic';
import { GradeBadge } from '../components/academic/GradeBadge';
import { Layers, Search, Filter, Edit2, FileSpreadsheet, Printer } from 'lucide-react';

interface GeneralSummaryPageProps {
  onEditSubject: (subject: Subject) => void;
  onOpenExportModal: () => void;
}

export const GeneralSummaryPage: React.FC<GeneralSummaryPageProps> = ({
  onEditSubject,
  onOpenExportModal,
}) => {
  const { academicYears, searchQuery, setSearchQuery, settings } = useAcademic();

  const [yearFilter, setYearFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');

  // Flatten all subjects
  const allSubjects: Subject[] = academicYears.flatMap((y) => [
    ...y.semesters[1],
    ...y.semesters[2],
  ]);

  // Filter subjects
  const filteredSubjects = allSubjects.filter((s) => {
    const matchesQuery =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.code && s.code.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesYear = yearFilter === 'ALL' || s.year === yearFilter;
    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    const matchesType = typeFilter === 'ALL' || s.type === typeFilter;

    return matchesQuery && matchesYear && matchesStatus && matchesType;
  });

  const totalECTS = filteredSubjects.reduce((acc, s) => acc + (s.ects || 0), 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Resumo Geral do Plano Curricular
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Visão global unificada de todas as {allSubjects.length} disciplinas do curso de Engenharia Informática UCAN.
            </p>
          </div>
        </div>

        {/* Action button */}
        <button
          onClick={onOpenExportModal}
          className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-xs font-bold transition-all shadow-sm shrink-0"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          Exportar Relatório Completo
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          <Filter className="w-3.5 h-3.5 text-blue-500" /> Filtros e Pesquisa
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* Year Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              Ano Lectivo
            </label>
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">Todos os Anos</option>
              {academicYears.map((y) => (
                <option key={y.id} value={y.id}>
                  Ano {y.label}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              Estado
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">Todos os Estados</option>
              <option value="Aprovado">Aprovado</option>
              <option value="Reprovado">Reprovado</option>
              <option value="Em Curso">Em Curso</option>
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              Tipo de Avaliação
            </label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">Todos os Tipos</option>
              <option value="TIPO_A">Tipo A (Sem Projeto)</option>
              <option value="TIPO_B">Tipo B (Com Projeto)</option>
              <option value="TIPO_C">Tipo C (Avaliação Contínua)</option>
            </select>
          </div>

          {/* Search Box */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              Pesquisar por Nome/Código
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ex: Programação..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="px-6 py-3 bg-slate-50/50 dark:bg-slate-800/30 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-500">
          <span>A mostrar {filteredSubjects.length} de {allSubjects.length} disciplinas</span>
          <span>Total ECTS: <strong className="font-mono text-slate-800 dark:text-slate-200">{totalECTS}</strong></span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/50 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <th className="py-3 px-6">Ano / Sem.</th>
                <th className="py-3 px-4">Cadeira</th>
                <th className="py-3 px-3">Tipo</th>
                <th className="py-3 px-3 text-center">Freq</th>
                <th className="py-3 px-3 text-center">AC / Proj</th>
                <th className="py-3 px-3 text-center">Exame</th>
                <th className="py-3 px-3 text-center">Média</th>
                <th className="py-3 px-3 text-center">Estado</th>
                <th className="py-3 px-6 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm">
              {filteredSubjects.map((s) => (
                <tr
                  key={s.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-3.5 px-6 font-mono text-xs text-slate-500">
                    <span className="font-bold text-slate-700 dark:text-slate-300">{s.year}</span> &bull; {s.semester}º
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800 dark:text-slate-100">
                    {s.name}
                    {s.code && <span className="block text-[10px] font-mono text-slate-400">{s.code}</span>}
                  </td>
                  <td className="py-3.5 px-3">
                    <span className="inline-flex text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      {s.type.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3.5 px-3 text-center font-mono text-xs">{s.frequencia ?? '-'}</td>
                  <td className="py-3.5 px-3 text-center font-mono text-xs">
                    {s.type === 'TIPO_C' ? s.avaliacaoContinua ?? '-' : s.type === 'TIPO_B' ? s.projeto ?? '-' : '-'}
                  </td>
                  <td className="py-3.5 px-3 text-center font-mono text-xs">{s.exame ?? '-'}</td>
                  <td className="py-3.5 px-3 text-center">
                    <GradeBadge grade={s.finalGrade} size="sm" />
                  </td>
                  <td className="py-3.5 px-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        s.status === 'Aprovado'
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : s.status === 'Reprovado'
                          ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {s.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <button
                      onClick={() => onEditSubject(s)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Editar Nota"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
