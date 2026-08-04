import React from 'react';
import { useAcademic } from '../context/AcademicContext';
import { SubjectTable } from '../components/academic/SubjectTable';
import { Calendar, CheckCircle2, Clock, Award } from 'lucide-react';
import { calculateSubjectsAverage } from '../utils/academicCalculations';

interface AcademicYearsPageProps {
  onEditSubject: (subject: any) => void;
}

export const AcademicYearsPage: React.FC<AcademicYearsPageProps> = ({ onEditSubject }) => {
  const { academicYears, selectedYear, setSelectedYear, settings } = useAcademic();

  const currentYearObj = academicYears.find((y) => y.id === selectedYear) || academicYears[0];

  const sem1Subjects = currentYearObj ? currentYearObj.semesters[1] : [];
  const sem2Subjects = currentYearObj ? currentYearObj.semesters[2] : [];

  const yearSubjects = [...sem1Subjects, ...sem2Subjects];
  const annualAverage = calculateSubjectsAverage(yearSubjects);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Year Switcher Tabs Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Anos Lectivos - Plano de Estudos
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Selecione o ano lectivo para consultar e lançar notas das disciplinas semestrais.
              </p>
            </div>
          </div>

          {/* Annual Average Pill */}
          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-200/80 dark:border-slate-700 self-start sm:self-auto">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Média Anual ({selectedYear}):
            </span>
            <span className="text-base font-extrabold font-mono text-blue-600 dark:text-blue-400">
              {annualAverage > 0 ? annualAverage.toFixed(1) : '- -'}
            </span>
          </div>
        </div>

        {/* Year Pills Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 pb-1">
          {academicYears.map((year) => {
            const isSelected = selectedYear === year.id;
            return (
              <button
                key={year.id}
                onClick={() => setSelectedYear(year.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all shrink-0 flex items-center gap-2 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 scale-[1.02]'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span>Ano {year.label}</span>
                {year.isCurrent && (
                  <span className="text-[10px] bg-emerald-500 text-white px-1.5 py-0.2 rounded-full font-sans">
                    Atual
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1º Semestre Table */}
      {sem1Subjects.length > 0 ? (
        <SubjectTable
          subjects={sem1Subjects}
          semesterNumber={1}
          title={`1º Semestre (${selectedYear})`}
          onEditSubject={onEditSubject}
          minPassingGrade={settings.minPassingGrade}
        />
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-xs">
          Nenhuma disciplina configurada para o 1º Semestre deste ano.
        </div>
      )}

      {/* 2º Semestre Table */}
      {sem2Subjects.length > 0 ? (
        <SubjectTable
          subjects={sem2Subjects}
          semesterNumber={2}
          title={`2º Semestre (${selectedYear})`}
          onEditSubject={onEditSubject}
          minPassingGrade={settings.minPassingGrade}
        />
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-8 text-center text-slate-400 text-xs">
          Nenhuma disciplina configurada para o 2º Semestre deste ano.
        </div>
      )}
    </div>
  );
};
