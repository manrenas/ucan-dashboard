import React, { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { Subject, SimulationSubject } from '../../types/academic';
import { GradeBadge } from './GradeBadge';
import { Sliders, RotateCcw, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { calculateSubjectsAverage } from '../../utils/academicCalculations';

export const GradeSimulator: React.FC = () => {
  const { academicYears, stats } = useAcademic();

  // Collect all subjects
  const allSubjects: Subject[] = [];
  academicYears.forEach((year) => {
    allSubjects.push(...year.semesters[1]);
    allSubjects.push(...year.semesters[2]);
  });

  // Remaining / Ungraded subjects
  const ungradedSubjects = allSubjects.filter(
    (s) => s.finalGrade === null || s.finalGrade === undefined
  );

  // Initialize hypothetical grades with 14.0 as baseline simulation
  const [simulatedGrades, setSimulatedGrades] = useState<{ [key: string]: number }>(() => {
    const initial: { [key: string]: number } = {};
    ungradedSubjects.forEach((s) => {
      initial[s.id] = 14;
    });
    return initial;
  });

  const handleGradeChange = (id: string, value: number) => {
    setSimulatedGrades((prev) => ({ ...prev, [id]: value }));
  };

  const handleReset = () => {
    const resetState: { [key: string]: number } = {};
    ungradedSubjects.forEach((s) => {
      resetState[s.id] = 14;
    });
    setSimulatedGrades(resetState);
  };

  const handleSetAll = (val: number) => {
    const nextState: { [key: string]: number } = {};
    ungradedSubjects.forEach((s) => {
      nextState[s.id] = val;
    });
    setSimulatedGrades(nextState);
  };

  // Calculate simulated global average
  const simulatedSubjectsList = allSubjects.map((s) => {
    if (s.finalGrade !== null && s.finalGrade !== undefined) {
      return s;
    }
    const simVal = simulatedGrades[s.id] ?? 14;
    return { ...s, finalGrade: simVal };
  });

  const simulatedGPA = calculateSubjectsAverage(simulatedSubjectsList);
  const diff = Math.round((simulatedGPA - stats.globalGPA) * 10) / 10;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Simulador de Desempenho Futuro
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ajuste as notas hipotéticas das disciplinas restantes para prever a sua média final de licenciatura.
            </p>
          </div>
        </div>

        {/* Projected Result Badge */}
        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-700">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Média Final Prevista
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold font-mono text-blue-600 dark:text-blue-400">
                {simulatedGPA.toFixed(1)}
              </span>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                  diff >= 0
                    ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'bg-red-500/10 text-red-600 dark:text-red-400'
                }`}
              >
                {diff >= 0 ? `+${diff}` : `${diff}`} vs Atual ({stats.globalGPA.toFixed(1)})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6 bg-slate-50/60 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
        <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          Atribuir Nota Rápida a Todas as Restantes ({ungradedSubjects.length}):
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[10, 12, 14, 16, 18, 20].map((val) => (
            <button
              key={val}
              onClick={() => handleSetAll(val)}
              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold font-mono text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-700 hover:text-blue-600 transition-colors"
            >
              {val} val
            </button>
          ))}
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-200/80 dark:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors ml-2"
          >
            <RotateCcw className="w-3 h-3" />
            Reiniciar
          </button>
        </div>
      </div>

      {/* Grid of Remaining Subjects */}
      {ungradedSubjects.length === 0 ? (
        <div className="text-center py-8 text-slate-500 dark:text-slate-400 text-sm">
          Todas as disciplinas do plano de estudos já possuem nota lançada!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[420px] overflow-y-auto pr-1">
          {ungradedSubjects.map((s) => {
            const val = simulatedGrades[s.id] ?? 14;

            return (
              <div
                key={s.id}
                className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20 flex flex-col justify-between gap-2 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
              >
                <div>
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                    {s.year} &bull; {s.semester}º Semestre
                  </span>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                    {s.name}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <input
                    type="range"
                    min="10"
                    max="20"
                    step="0.5"
                    value={val}
                    onChange={(e) => handleGradeChange(s.id, parseFloat(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <GradeBadge grade={val} size="sm" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
