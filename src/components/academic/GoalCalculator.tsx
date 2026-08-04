import React, { useState } from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { calculateRequiredAverageForTarget } from '../../utils/academicCalculations';
import { Target, ArrowRight, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import { GradeBadge } from './GradeBadge';

export const GoalCalculator: React.FC = () => {
  const { academicYears, settings, updateSettings } = useAcademic();
  const [targetInput, setTargetInput] = useState<number>(settings.targetGPA || 16);

  const result = calculateRequiredAverageForTarget(academicYears, targetInput);

  const handleApplyTarget = () => {
    updateSettings({ targetGPA: targetInput });
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-500/20">
          <Target className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Calculadora de Objetivo Académico
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Descubra a média necessária nas disciplinas restantes para atingir a sua meta final.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Input Target */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Defina a sua Meta Final (0 - 20)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="10"
                max="20"
                step="0.5"
                value={targetInput}
                onChange={(e) => setTargetInput(parseFloat(e.target.value) || 10)}
                className="w-32 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 font-mono font-bold text-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={handleApplyTarget}
                className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
              >
                Guardar Meta
              </button>
            </div>
          </div>

          <div className="text-xs space-y-1 text-slate-600 dark:text-slate-400 font-mono">
            <div>&bull; Cadeiras já avaliadas: <span className="font-bold text-slate-800 dark:text-slate-200">{result.gradedCount}</span></div>
            <div>&bull; Cadeiras restantes: <span className="font-bold text-slate-800 dark:text-slate-200">{result.remainingCount}</span></div>
          </div>
        </div>

        {/* Output Box */}
        <div
          className={`p-5 rounded-xl border transition-all ${
            result.isAchievable
              ? 'bg-purple-50/50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800/50'
              : 'bg-red-50/50 dark:bg-red-950/20 border-red-200 dark:border-red-800/50'
          }`}
        >
          {result.remainingCount === 0 ? (
            <div className="text-center py-2">
              <Sparkles className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Todas as cadeiras foram concluídas!
              </p>
            </div>
          ) : result.isAchievable ? (
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 block mb-1">
                Média Necessária nas Restantes
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-mono text-purple-600 dark:text-purple-400">
                  {result.requiredAverage.toFixed(1)}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  valores / cadeira
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 inline" />
                Meta perfeitamente alcançável com esforço contínuo.
              </p>
            </div>
          ) : (
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 block mb-1">
                Aviso de Incompatibilidade
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold font-mono text-red-600 dark:text-red-400">
                  {result.requiredAverage.toFixed(1)}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  (Acima de 20 valores)
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-red-500 inline" />
                Matematicamente impossível atingir {targetInput} valores com o histórico atual. Ajuste a meta para um valor realista.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
