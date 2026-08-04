import React, { useState } from 'react';
import { Subject } from '../../types/academic';
import { GradeBadge } from './GradeBadge';
import { Edit2, CheckCircle2, XCircle, Clock, Info, Check, HelpCircle } from 'lucide-react';
import { calculateSubjectsAverage } from '../../utils/academicCalculations';

interface SubjectTableProps {
  subjects: Subject[];
  title?: string;
  semesterNumber: 1 | 2;
  onEditSubject: (subject: Subject) => void;
  minPassingGrade?: number;
}

export const SubjectTable: React.FC<SubjectTableProps> = ({
  subjects,
  title,
  semesterNumber,
  onEditSubject,
  minPassingGrade = 10,
}) => {
  const semesterAverage = calculateSubjectsAverage(subjects);
  const totalSubjects = subjects.length;
  const approvedCount = subjects.filter((s) => s.status === 'Aprovado').length;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden mb-8 transition-all hover:border-slate-300 dark:hover:border-slate-700">
      {/* Table Header / Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 font-extrabold flex items-center justify-center text-sm border border-blue-500/20">
            {semesterNumber}º
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-tight">
              {title || `${semesterNumber}º Semestre`}
            </h3>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {approvedCount} de {totalSubjects} disciplinas concluídas
            </div>
          </div>
        </div>

        {/* Semester Average Indicator */}
        <div className="flex items-center gap-3 bg-white dark:bg-slate-800/80 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700/80 shadow-xs self-start sm:self-auto">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Média do Semestre:
          </span>
          <GradeBadge grade={semesterAverage > 0 ? semesterAverage : null} size="md" showLabel />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-900/50 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              <th className="py-3 px-6">Cadeira</th>
              <th className="py-3 px-3">Tipo</th>
              <th className="py-3 px-3 text-center">Freq (30-40%)</th>
              <th className="py-3 px-3 text-center">AC / Proj</th>
              <th className="py-3 px-3 text-center">Exame</th>
              <th className="py-3 px-3 text-center">Média</th>
              <th className="py-3 px-3 text-center">Estado</th>
              <th className="py-3 px-6 text-right">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm">
            {subjects.map((s) => {
              const isApproved = s.status === 'Aprovado';
              const isFailed = s.status === 'Reprovado';

              return (
                <tr
                  key={s.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group"
                >
                  {/* Name & Code */}
                  <td className="py-3.5 px-6">
                    <div className="font-semibold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {s.name}
                    </div>
                    {s.code && (
                      <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                        {s.code} {s.ects ? `• ${s.ects} ECTS` : ''}
                      </span>
                    )}
                    {s.observations && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 italic mt-0.5 line-clamp-1">
                        "{s.observations}"
                      </p>
                    )}
                  </td>

                  {/* Evaluation Type */}
                  <td className="py-3.5 px-3">
                    <span
                      className="inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                      title={
                        s.type === 'TIPO_A'
                          ? 'Tipo A: Frequência 30% + Exame 70%'
                          : s.type === 'TIPO_B'
                          ? 'Tipo B: Frequência 40% + Projeto/Exame 60%'
                          : 'Tipo C: Frequência 30% + AC 20% + Exame 50%'
                      }
                    >
                      {s.type.replace('_', ' ')}
                    </span>
                  </td>

                  {/* Frequência */}
                  <td className="py-3.5 px-3 text-center font-mono text-xs text-slate-600 dark:text-slate-300">
                    {s.frequencia !== null && s.frequencia !== undefined ? s.frequencia : '-'}
                  </td>

                  {/* AC / Projeto */}
                  <td className="py-3.5 px-3 text-center font-mono text-xs text-slate-600 dark:text-slate-300">
                    {s.type === 'TIPO_C'
                      ? s.avaliacaoContinua ?? '-'
                      : s.type === 'TIPO_B'
                      ? s.projeto ?? '-'
                      : 'N/A'}
                  </td>

                  {/* Exame */}
                  <td className="py-3.5 px-3 text-center font-mono text-xs text-slate-600 dark:text-slate-300">
                    {s.exame !== null && s.exame !== undefined ? s.exame : '-'}
                  </td>

                  {/* Média Final */}
                  <td className="py-3.5 px-3 text-center">
                    <GradeBadge grade={s.finalGrade} size="sm" />
                  </td>

                  {/* Estado */}
                  <td className="py-3.5 px-3 text-center">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        isApproved
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                          : isFailed
                          ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                          : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                      }`}
                    >
                      {isApproved && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {isFailed && <XCircle className="w-3.5 h-3.5" />}
                      {!isApproved && !isFailed && <Clock className="w-3.5 h-3.5" />}
                      {s.status}
                    </span>
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-6 text-right">
                    <button
                      onClick={() => onEditSubject(s)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-all hover:scale-[1.03]"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      Lançar Nota
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
