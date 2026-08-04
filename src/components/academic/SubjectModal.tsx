import React, { useState, useEffect } from 'react';
import { Subject, EvaluationType } from '../../types/academic';
import { calculateSubjectGrade, getGradeColorInfo, getSubjectStatus } from '../../utils/academicCalculations';
import { X, Save, Calculator, HelpCircle, Check, AlertTriangle } from 'lucide-react';
import { GradeBadge } from './GradeBadge';

interface SubjectModalProps {
  subject: Subject | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: Subject) => void;
  minPassingGrade?: number;
}

export const SubjectModal: React.FC<SubjectModalProps> = ({
  subject,
  isOpen,
  onClose,
  onSave,
  minPassingGrade = 10,
}) => {
  if (!isOpen || !subject) return null;

  const [type, setType] = useState<EvaluationType>(subject.type);
  const [frequencia, setFrequencia] = useState<string>(
    subject.frequencia !== null && subject.frequencia !== undefined ? String(subject.frequencia) : ''
  );
  const [avaliacaoContinua, setAvaliacaoContinua] = useState<string>(
    subject.avaliacaoContinua !== null && subject.avaliacaoContinua !== undefined ? String(subject.avaliacaoContinua) : ''
  );
  const [projeto, setProjeto] = useState<string>(
    subject.projeto !== null && subject.projeto !== undefined ? String(subject.projeto) : ''
  );
  const [exame, setExame] = useState<string>(
    subject.exame !== null && subject.exame !== undefined ? String(subject.exame) : ''
  );
  const [observations, setObservations] = useState<string>(subject.observations || '');

  useEffect(() => {
    if (subject) {
      setType(subject.type);
      setFrequencia(subject.frequencia !== null && subject.frequencia !== undefined ? String(subject.frequencia) : '');
      setAvaliacaoContinua(subject.avaliacaoContinua !== null && subject.avaliacaoContinua !== undefined ? String(subject.avaliacaoContinua) : '');
      setProjeto(subject.projeto !== null && subject.projeto !== undefined ? String(subject.projeto) : '');
      setExame(subject.exame !== null && subject.exame !== undefined ? String(subject.exame) : '');
      setObservations(subject.observations || '');
    }
  }, [subject]);

  const numFreq = frequencia !== '' ? parseFloat(frequencia) : null;
  const numAC = avaliacaoContinua !== '' ? parseFloat(avaliacaoContinua) : null;
  const numProj = projeto !== '' ? parseFloat(projeto) : null;
  const numExame = exame !== '' ? parseFloat(exame) : null;

  const previewSubject: Partial<Subject> = {
    type,
    frequencia: numFreq,
    avaliacaoContinua: numAC,
    projeto: numProj,
    exame: numExame,
  };

  const calculatedGrade = calculateSubjectGrade(previewSubject);
  const calculatedStatus = getSubjectStatus(calculatedGrade, minPassingGrade);
  const colorInfo = getGradeColorInfo(calculatedGrade);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: Subject = {
      ...subject,
      type,
      frequencia: numFreq,
      avaliacaoContinua: numAC,
      projeto: numProj,
      exame: numExame,
      finalGrade: calculatedGrade,
      status: calculatedStatus,
      observations,
    };
    onSave(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div
        className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        id="subject-modal"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {subject.year} &bull; {subject.semester}º Semestre
            </span>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight">
              {subject.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* Evaluation Type Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Tipo de Avaliação
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setType('TIPO_A')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  type === 'TIPO_A'
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300'
                }`}
              >
                <div className="font-bold text-xs">Tipo A</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  Freq (30%) + Exame (70%)
                </div>
              </button>

              <button
                type="button"
                onClick={() => setType('TIPO_B')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  type === 'TIPO_B'
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300'
                }`}
              >
                <div className="font-bold text-xs">Tipo B</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  Freq (40%) + Proj/Exame (60%)
                </div>
              </button>

              <button
                type="button"
                onClick={() => setType('TIPO_C')}
                className={`p-3 rounded-xl border text-left transition-all ${
                  type === 'TIPO_C'
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-300'
                }`}
              >
                <div className="font-bold text-xs">Tipo C</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  Freq (30%) + AC (20%) + Exame (50%)
                </div>
              </button>
            </div>
          </div>

          {/* Grades Inputs Grid */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Frequência (0 - 20)
              </label>
              <input
                type="number"
                min="0"
                max="20"
                step="0.1"
                placeholder="Ex: 14.5"
                value={frequencia}
                onChange={(e) => setFrequencia(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {type === 'TIPO_C' && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Avaliação Contínua (0 - 20)
                </label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  step="0.1"
                  placeholder="Ex: 16.0"
                  value={avaliacaoContinua}
                  onChange={(e) => setAvaliacaoContinua(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            {type === 'TIPO_B' && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Projeto (0 - 20)
                </label>
                <input
                  type="number"
                  min="0"
                  max="20"
                  step="0.1"
                  placeholder="Ex: 17.0"
                  value={projeto}
                  onChange={(e) => setProjeto(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Exame (0 - 20)
              </label>
              <input
                type="number"
                min="0"
                max="20"
                step="0.1"
                placeholder="Ex: 15.0"
                value={exame}
                onChange={(e) => setExame(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Observations */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Observações
            </label>
            <textarea
              rows={2}
              placeholder="Notas sobre exames, trabalhos, datas de entrega..."
              value={observations}
              onChange={(e) => setObservations(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Real-time Calculation Result Box */}
          <div className={`p-4 rounded-xl border transition-all ${colorInfo.bg} ${colorInfo.border}`}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Média Final Calculada
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <GradeBadge grade={calculatedGrade} size="lg" />
                  <span className={`text-xs font-semibold ${colorInfo.text}`}>
                    {colorInfo.label}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-500 dark:text-slate-400 block">Estado:</span>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                    calculatedStatus === 'Aprovado'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                      : calculatedStatus === 'Reprovado'
                      ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                      : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                  }`}
                >
                  {calculatedStatus === 'Aprovado' && <Check className="w-3 h-3" />}
                  {calculatedStatus === 'Reprovado' && <AlertTriangle className="w-3 h-3" />}
                  {calculatedStatus}
                </span>
              </div>
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Save className="w-4 h-4" />
            Guardar Alterações
          </button>
        </div>
      </div>
    </div>
  );
};
