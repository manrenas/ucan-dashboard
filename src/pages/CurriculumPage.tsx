import React, { useState } from 'react';
import { useAcademic } from '../context/AcademicContext';
import { OfficialYear, OfficialSubject, EvaluationType } from '../types/academic';
import { StudentPlanService } from '../services/studentPlanService';
import {
  BookOpen,
  Plus,
  Edit2,
  Trash2,
  Copy,
  ArrowRightLeft,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  Clock,
  Sparkles,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Calendar,
  Layers,
  GraduationCap,
} from 'lucide-react';

export const CurriculumPage: React.FC = () => {
  const {
    curriculum,
    studentPlan,
    grades,
    settings,
    viewMode,
    setViewMode,
    addYear,
    updateYear,
    removeYear,
    reorderYears,
    addSemester,
    updateSemester,
    removeSemester,
    addSubjectToCurriculum,
    updateOfficialSubject,
    removeSubjectFromCurriculum,
    duplicateSubject,
    moveOfficialSubject,
    updateSubjectPlan,
  } = useAcademic();

  const [activeSubTab, setActiveSubTab] = useState<'estrutura' | 'atraso'>('estrutura');

  // Modal States
  const [isYearModalOpen, setIsYearModalOpen] = useState(false);
  const [editingYear, setEditingYear] = useState<OfficialYear | null>(null);
  const [yearLabelInput, setYearLabelInput] = useState('');
  const [isYearCurrentInput, setIsYearCurrentInput] = useState(false);

  const [isSemModalOpen, setIsSemModalOpen] = useState(false);
  const [targetYearForSem, setTargetYearForSem] = useState<string>('');
  const [semNumberEditing, setSemNumberEditing] = useState<number | null>(null);
  const [semNameInput, setSemNameInput] = useState('');

  const [isSubModalOpen, setIsSubModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<OfficialSubject | null>(null);
  const [targetYearForSub, setTargetYearForSub] = useState<string>('');
  const [targetSemForSub, setTargetSemForSub] = useState<number>(1);

  // Subject Form Fields
  const [subName, setSubName] = useState('');
  const [subCode, setSubCode] = useState('');
  const [subEcts, setSubEcts] = useState<number>(5);
  const [subType, setSubType] = useState<EvaluationType>('TIPO_A');
  const [subProfessor, setSubProfessor] = useState('');
  const [subDescription, setSubDescription] = useState('');

  // Move Modal State
  const [isMoveModalOpen, setIsMoveModalOpen] = useState(false);
  const [movingSubject, setMovingSubject] = useState<OfficialSubject | null>(null);
  const [moveTargetYear, setMoveTargetYear] = useState('');
  const [moveTargetSem, setMoveTargetSem] = useState(1);

  // Delayed subjects list
  const delayedSubjects = StudentPlanService.getDelayedSubjects(
    curriculum,
    studentPlan,
    grades,
    settings.minPassingGrade
  );

  // Year Handlers
  const handleOpenAddYear = () => {
    setEditingYear(null);
    setYearLabelInput('');
    setIsYearCurrentInput(false);
    setIsYearModalOpen(true);
  };

  const handleOpenEditYear = (year: OfficialYear) => {
    setEditingYear(year);
    setYearLabelInput(year.label);
    setIsYearCurrentInput(!!year.isCurrent);
    setIsYearModalOpen(true);
  };

  const handleSaveYear = (e: React.FormEvent) => {
    e.preventDefault();
    if (!yearLabelInput.trim()) return;

    if (editingYear) {
      updateYear(editingYear.id, { label: yearLabelInput.trim(), isCurrent: isYearCurrentInput });
    } else {
      addYear(yearLabelInput.trim());
    }
    setIsYearModalOpen(false);
  };

  const handleMoveYear = (index: number, direction: 'up' | 'down') => {
    const yearsInOrder = [...curriculum.years];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= yearsInOrder.length) return;

    const temp = yearsInOrder[index];
    yearsInOrder[index] = yearsInOrder[targetIdx];
    yearsInOrder[targetIdx] = temp;

    reorderYears(yearsInOrder.map((y) => y.id));
  };

  // Semester Handlers
  const handleOpenAddSemester = (yearId: string) => {
    setTargetYearForSem(yearId);
    setSemNumberEditing(null);
    setSemNameInput('');
    setIsSemModalOpen(true);
  };

  const handleOpenEditSemester = (yearId: string, semNumber: number, currentName: string) => {
    setTargetYearForSem(yearId);
    setSemNumberEditing(semNumber);
    setSemNameInput(currentName);
    setIsSemModalOpen(true);
  };

  const handleSaveSemester = (e: React.FormEvent) => {
    e.preventDefault();
    if (semNumberEditing !== null) {
      updateSemester(targetYearForSem, semNumberEditing, semNameInput.trim());
    } else {
      addSemester(targetYearForSem, semNameInput.trim());
    }
    setIsSemModalOpen(false);
  };

  // Subject Handlers
  const handleOpenAddSubject = (yearId: string, semesterNumber: number) => {
    setEditingSubject(null);
    setTargetYearForSub(yearId);
    setTargetSemForSub(semesterNumber);

    setSubName('');
    setSubCode('');
    setSubEcts(5);
    setSubType('TIPO_A');
    setSubProfessor('');
    setSubDescription('');
    setIsSubModalOpen(true);
  };

  const handleOpenEditSubject = (subject: OfficialSubject) => {
    setEditingSubject(subject);
    setTargetYearForSub(subject.officialYearId);
    setTargetSemForSub(subject.officialSemesterNumber);

    setSubName(subject.name);
    setSubCode(subject.code || '');
    setSubEcts(subject.ects || 5);
    setSubType(subject.type);
    setSubProfessor(subject.professor || '');
    setSubDescription(subject.description || '');
    setIsSubModalOpen(true);
  };

  const handleSaveSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim()) return;

    const subjectData = {
      name: subName.trim(),
      code: subCode.trim() || undefined,
      ects: Number(subEcts) || 5,
      type: subType,
      professor: subProfessor.trim() || undefined,
      description: subDescription.trim() || undefined,
      officialYearId: targetYearForSub,
      officialSemesterNumber: targetSemForSub,
    };

    if (editingSubject) {
      updateOfficialSubject({
        ...editingSubject,
        ...subjectData,
      });
    } else {
      addSubjectToCurriculum(targetYearForSub, targetSemForSub, subjectData);
    }

    setIsSubModalOpen(false);
  };

  const handleOpenMoveSubject = (subject: OfficialSubject) => {
    setMovingSubject(subject);
    setMoveTargetYear(subject.officialYearId);
    setMoveTargetSem(subject.officialSemesterNumber);
    setIsMoveModalOpen(true);
  };

  const handleSaveMoveSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (movingSubject && moveTargetYear) {
      moveOfficialSubject(movingSubject.id, moveTargetYear, moveTargetSem);
    }
    setIsMoveModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold shadow-md shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                Gestão Curricular & Plano Individual
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Crie e edite dynamicamente a estrutura de anos, semestres e cadeiras do curso.
              </p>
            </div>
          </div>

          {/* Action Buttons & View Mode Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleOpenAddYear}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              + Novo Ano
            </button>
          </div>
        </div>

        {/* View mode indicator pill */}
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveSubTab('estrutura')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSubTab === 'estrutura'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Layers className="w-4 h-4" />
              Estrutura Curricular ({curriculum.years.length} Anos)
            </button>

            <button
              onClick={() => setActiveSubTab('atraso')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 relative ${
                activeSubTab === 'atraso'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Cadeiras em Atraso & Plano
              {delayedSubjects.length > 0 && (
                <span className="bg-amber-500 text-white text-[10px] px-1.5 py-0.2 rounded-full">
                  {delayedSubjects.length}
                </span>
              )}
            </button>
          </div>

          {/* Individual Plan vs Official Curriculum Toggle */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold">
            <span className="text-slate-400 px-2 text-[11px] font-medium hidden sm:inline">Modo de Exibição:</span>
            <button
              onClick={() => setViewMode('individual_plan')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'individual_plan'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Plano Individual
            </button>
            <button
              onClick={() => setViewMode('official_curriculum')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'official_curriculum'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs font-bold'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Currículo Oficial
            </button>
          </div>
        </div>
      </div>

      {/* SUB-TAB 1: ESTRUTURA CURRICULAR */}
      {activeSubTab === 'estrutura' && (
        <div className="space-y-6">
          {curriculum.years.map((year, yearIdx) => {
            const isFirst = yearIdx === 0;
            const isLast = yearIdx === curriculum.years.length - 1;

            return (
              <div
                key={year.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm transition-all"
              >
                {/* Year Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800 gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-bold flex items-center justify-center text-sm border border-slate-200 dark:border-slate-700">
                      {yearIdx + 1}º
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                          Ano: {year.label}
                        </h3>
                        {year.isCurrent && (
                          <span className="bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                            Ano Lectivo Atual
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400">
                        {year.semesters.length} Semestres •{' '}
                        {year.semesters.reduce((acc, s) => acc + s.subjects.length, 0)} Cadeiras
                      </p>
                    </div>
                  </div>

                  {/* Year Controls */}
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      disabled={isFirst}
                      onClick={() => handleMoveYear(yearIdx, 'up')}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-30 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      title="Subir ordem do ano"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      disabled={isLast}
                      onClick={() => handleMoveYear(yearIdx, 'down')}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-30 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      title="Descer ordem do ano"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleOpenAddSemester(year.id)}
                      className="px-3 py-1.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors flex items-center gap-1 ml-2"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      + Semestre
                    </button>
                    <button
                      onClick={() => handleOpenEditYear(year)}
                      className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Editar nome do ano"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Tem a certeza que pretende remover o ano "${year.label}" e todas as suas cadeiras?`)) {
                          removeYear(year.id);
                        }
                      }}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                      title="Remover ano"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Semesters List */}
                <div className="space-y-6">
                  {year.semesters.map((sem) => (
                    <div
                      key={sem.number}
                      className="bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 rounded-xl p-4"
                    >
                      {/* Semester Bar */}
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200/60 dark:border-slate-700/60">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                            {sem.name}
                          </h4>
                          <span className="text-xs text-slate-400 font-normal">
                            ({sem.subjects.length} disciplinas)
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenAddSubject(year.id, sem.number)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-semibold transition-all flex items-center gap-1 shadow-2xs"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            + Nova Cadeira
                          </button>
                          <button
                            onClick={() => handleOpenEditSemester(year.id, sem.number, sem.name)}
                            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                            title="Editar nome do semestre"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Remover semestre "${sem.name}"?`)) {
                                removeSemester(year.id, sem.number);
                              }
                            }}
                            className="p-1 text-red-400 hover:text-red-600 transition-colors"
                            title="Remover semestre"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Subjects Table */}
                      {sem.subjects.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="border-b border-slate-200 dark:border-slate-700 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                <th className="py-2 px-3">Código</th>
                                <th className="py-2 px-3">Nome da Cadeira</th>
                                <th className="py-2 px-3">Créditos</th>
                                <th className="py-2 px-3">Tipo Avaliação</th>
                                <th className="py-2 px-3">Docente</th>
                                <th className="py-2 px-3 text-right">Ações</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200/50 dark:divide-slate-700/50">
                              {sem.subjects.map((sub) => (
                                <tr key={sub.id} className="hover:bg-white dark:hover:bg-slate-800/80 transition-colors">
                                  <td className="py-2.5 px-3 font-mono font-semibold text-slate-500">
                                    {sub.code || '---'}
                                  </td>
                                  <td className="py-2.5 px-3 font-semibold text-slate-800 dark:text-slate-100">
                                    {sub.name}
                                    {sub.description && (
                                      <p className="text-[11px] font-normal text-slate-400 truncate max-w-xs">
                                        {sub.description}
                                      </p>
                                    )}
                                  </td>
                                  <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 font-mono">
                                    {sub.ects || 5} ECTS
                                  </td>
                                  <td className="py-2.5 px-3">
                                    <span className="px-2 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[10px]">
                                      {sub.type}
                                    </span>
                                  </td>
                                  <td className="py-2.5 px-3 text-slate-500">
                                    {sub.professor || '---'}
                                  </td>
                                  <td className="py-2.5 px-3 text-right space-x-1">
                                    <button
                                      onClick={() => duplicateSubject(sub.id)}
                                      className="p-1 rounded text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                      title="Duplicar cadeira"
                                    >
                                      <Copy className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleOpenMoveSubject(sub)}
                                      className="p-1 rounded text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors"
                                      title="Mover de ano/semestre"
                                    >
                                      <ArrowRightLeft className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => handleOpenEditSubject(sub)}
                                      className="p-1 rounded text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                      title="Editar cadeira"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => {
                                        if (confirm(`Remover "${sub.name}"?`)) {
                                          removeSubjectFromCurriculum(sub.id);
                                        }
                                      }}
                                      className="p-1 rounded text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                                      title="Remover cadeira"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="text-center py-4 text-xs text-slate-400 italic">
                          Nenhuma cadeira cadastrada para este semestre. Clique em "+ Nova Cadeira".
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SUB-TAB 2: CADEIRAS EM ATRASO & PLANO INDIVIDUAL */}
      {activeSubTab === 'atraso' && (
        <div className="space-y-6">
          {/* Explanation Banner */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 text-amber-900 dark:text-amber-200 space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Princípio do Plano Individual: Currículo Oficial ≠ Plano do Estudante
            </div>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              Quando uma cadeira fica em atraso ou não é concluída no ano previsto, ela{' '}
              <strong>não se altera no currículo oficial da universidade</strong>. No entanto, no seu{' '}
              <strong>Plano Individual de Estudos</strong>, pode definir em que ano e semestre pretende realizá-la!
            </p>
          </div>

          {/* List of Delayed Subjects */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-500" />
              Gestão de Cadeiras em Atraso & Reagendamentos
            </h3>

            {delayedSubjects.length > 0 ? (
              <div className="space-y-3">
                {delayedSubjects.map((item) => (
                  <div
                    key={item.subject.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-slate-100">
                          {item.subject.name}
                        </span>
                        <span className="text-xs font-mono text-slate-400">({item.subject.code || 'S/CÓDIGO'})</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            item.gradeStatus === 'Reprovado'
                              ? 'bg-red-500/10 text-red-600 border border-red-500/20'
                              : 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                          }`}
                        >
                          {item.gradeStatus === 'Reprovado' ? 'Reprovado' : 'Em Atraso / Pendente'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        <strong>Oficial:</strong> {item.officialYearLabel} ({item.officialSemesterNumber}º Semestre)
                        <span className="mx-2">•</span>
                        <strong>Agendado Atual:</strong> {item.plannedYearLabel} ({item.plannedSemesterNumber}º Semestre)
                      </p>
                    </div>

                    {/* Quick Re-schedule selector */}
                    <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
                      <select
                        value={studentPlan.items[item.subject.id]?.plannedYearId || item.subject.officialYearId}
                        onChange={(e) => {
                          const yearId = e.target.value;
                          const currentSem = studentPlan.items[item.subject.id]?.plannedSemesterNumber || 1;
                          updateSubjectPlan(item.subject.id, yearId, currentSem);
                        }}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200"
                      >
                        {curriculum.years.map((y) => (
                          <option key={y.id} value={y.id}>
                            Fazer no Ano {y.label}
                          </option>
                        ))}
                      </select>

                      <select
                        value={studentPlan.items[item.subject.id]?.plannedSemesterNumber || 1}
                        onChange={(e) => {
                          const semNum = Number(e.target.value);
                          const currentYearId = studentPlan.items[item.subject.id]?.plannedYearId || item.subject.officialYearId;
                          updateSubjectPlan(item.subject.id, currentYearId, semNum);
                        }}
                        className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200"
                      >
                        <option value={1}>1º Semestre</option>
                        <option value={2}>2º Semestre</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-400 text-xs space-y-1">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="font-bold text-slate-700 dark:text-slate-200 text-sm">
                  Excelente! Nenhuma cadeira em atraso registada.
                </p>
                <p>Todas as disciplinas estão em dia no seu plano curricular individual.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL 1: ADD / EDIT YEAR */}
      {isYearModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <form
            onSubmit={handleSaveYear}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 animate-scaleUp"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {editingYear ? 'Editar Ano Lectivo' : 'Adicionar Novo Ano Lectivo'}
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nome do Ano (ex: 5.º Ano ou 2028/2029)
              </label>
              <input
                type="text"
                required
                value={yearLabelInput}
                onChange={(e) => setYearLabelInput(e.target.value)}
                placeholder="Ex: 5.º Ano"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="isCurrentYear"
                checked={isYearCurrentInput}
                onChange={(e) => setIsYearCurrentInput(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <label htmlFor="isCurrentYear" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Definir como Ano Lectivo Atual
              </label>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsYearModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm"
              >
                Guardar Ano
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 2: ADD / EDIT SEMESTER */}
      {isSemModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <form
            onSubmit={handleSaveSemester}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 animate-scaleUp"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {semNumberEditing !== null ? 'Editar Nome do Semestre' : 'Adicionar Novo Semestre'}
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nome do Semestre (ex: 3.º Semestre ou Semestre de Verão)
              </label>
              <input
                type="text"
                required
                value={semNameInput}
                onChange={(e) => setSemNameInput(e.target.value)}
                placeholder="Ex: 3.º Semestre"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsSemModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm"
              >
                Guardar Semestre
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 3: ADD / EDIT SUBJECT */}
      {isSubModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
          <form
            onSubmit={handleSaveSubject}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 my-8 animate-scaleUp"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              {editingSubject ? 'Editar Cadeira' : 'Adicionar Nova Cadeira'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nome da Cadeira *
                </label>
                <input
                  type="text"
                  required
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder="Ex: Inteligência Artificial"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Código da Disciplina
                </label>
                <input
                  type="text"
                  value={subCode}
                  onChange={(e) => setSubCode(e.target.value)}
                  placeholder="Ex: IA101"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Créditos (ECTS)
                </label>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={subEcts}
                  onChange={(e) => setSubEcts(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Tipo de Avaliação *
                </label>
                <select
                  value={subType}
                  onChange={(e) => setSubType(e.target.value as EvaluationType)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="TIPO_A">Tipo A: Freq 30% + Exame 70%</option>
                  <option value="TIPO_B">Tipo B: Freq 40% + Proj/Exame 60%</option>
                  <option value="TIPO_C">Tipo C: Freq 30% + AC 20% + Exame 50%</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Docente (Opcional)
                </label>
                <input
                  type="text"
                  value={subProfessor}
                  onChange={(e) => setSubProfessor(e.target.value)}
                  placeholder="Ex: Prof. Dr. Silva"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Descrição ou Observações (Opcional)
                </label>
                <textarea
                  rows={2}
                  value={subDescription}
                  onChange={(e) => setSubDescription(e.target.value)}
                  placeholder="Breve descrição da ementa..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsSubModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm"
              >
                Guardar Cadeira
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 4: MOVE SUBJECT */}
      {isMoveModalOpen && movingSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <form
            onSubmit={handleSaveMoveSubject}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 animate-scaleUp"
          >
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Mover Cadeira no Currículo Oficial
            </h3>
            <p className="text-xs text-slate-500">
              Mover a cadeira <strong>"{movingSubject.name}"</strong> para outro ano ou semestre.
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Ano Lectivo de Destino
              </label>
              <select
                value={moveTargetYear}
                onChange={(e) => setMoveTargetYear(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100"
              >
                {curriculum.years.map((y) => (
                  <option key={y.id} value={y.id}>
                    Ano {y.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Semestre de Destino
              </label>
              <select
                value={moveTargetSem}
                onChange={(e) => setMoveTargetSem(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100"
              >
                <option value={1}>1.º Semestre</option>
                <option value={2}>2.º Semestre</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsMoveModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm"
              >
                Mover Cadeira
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
