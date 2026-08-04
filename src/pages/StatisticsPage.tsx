import React from 'react';
import { useAcademic } from '../context/AcademicContext';
import { GoalCalculator } from '../components/academic/GoalCalculator';
import { GradeSimulator } from '../components/academic/GradeSimulator';
import { AchievementBadge } from '../components/academic/AchievementBadge';
import {
  BarChart3,
  TrendingUp,
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  PieChart as PieChartIcon,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  LineChart,
  Line,
} from 'recharts';
import { calculateSubjectsAverage, getGradeColorInfo } from '../utils/academicCalculations';

export const StatisticsPage: React.FC = () => {
  const { academicYears, stats, achievements } = useAcademic();

  // Averages per year
  const yearlyData = academicYears.map((y) => {
    const subjects = [...y.semesters[1], ...y.semesters[2]];
    const avg = calculateSubjectsAverage(subjects);
    return {
      year: y.label,
      average: avg > 0 ? avg : null,
    };
  });

  // Averages per semester
  const semesterData: { label: string; average: number | null }[] = [];
  academicYears.forEach((y) => {
    [1, 2].forEach((semNum) => {
      const subjects = y.semesters[semNum as 1 | 2];
      if (subjects.length > 0) {
        const avg = calculateSubjectsAverage(subjects);
        semesterData.push({
          label: `${y.label.slice(2, 4)} S${semNum}`,
          average: avg > 0 ? avg : null,
        });
      }
    });
  });

  // Averages per evaluation type
  const allSubjects = academicYears.flatMap((y) => [...y.semesters[1], ...y.semesters[2]]);

  const typeA = allSubjects.filter((s) => s.type === 'TIPO_A');
  const typeB = allSubjects.filter((s) => s.type === 'TIPO_B');
  const typeC = allSubjects.filter((s) => s.type === 'TIPO_C');

  const avgTypeA = calculateSubjectsAverage(typeA);
  const avgTypeB = calculateSubjectsAverage(typeB);
  const avgTypeC = calculateSubjectsAverage(typeC);

  const typeData = [
    { name: 'Tipo A (Sem Proj)', average: avgTypeA, color: '#2563eb' },
    { name: 'Tipo B (Com Proj)', average: avgTypeB, color: '#22c55e' },
    { name: 'Tipo C (Contínua)', average: avgTypeC, color: '#a855f7' },
  ];

  // Grade Distribution Histogram
  const gradeDistribution = [
    { range: '18-20', count: 0, color: '#15803d' },
    { range: '16-17', count: 0, color: '#22c55e' },
    { range: '14-15', count: 0, color: '#2563eb' },
    { range: '10-13', count: 0, color: '#38bdf8' },
    { range: '9.x', count: 0, color: '#eab308' },
    { range: '0-8', count: 0, color: '#ef4444' },
  ];

  allSubjects.forEach((s) => {
    if (s.finalGrade !== null && s.finalGrade !== undefined) {
      if (s.finalGrade >= 18) gradeDistribution[0].count++;
      else if (s.finalGrade >= 16) gradeDistribution[1].count++;
      else if (s.finalGrade >= 14) gradeDistribution[2].count++;
      else if (s.finalGrade >= 10) gradeDistribution[3].count++;
      else if (s.finalGrade >= 9) gradeDistribution[4].count++;
      else gradeDistribution[5].count++;
    }
  });

  const successRate =
    stats.approvedSubjects + stats.failedSubjects > 0
      ? Math.round(
          (stats.approvedSubjects / (stats.approvedSubjects + stats.failedSubjects)) * 100
        )
      : 100;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Estatísticas Detalhadas e Análise Preditiva
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Análise profunda de desempenho por ano, tipo de avaliação, distribuições e simulador.
            </p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-xs">
          <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">
            Taxa de Sucesso (Aprovações)
          </div>
          <div className="text-3xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
            {successRate}%
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {stats.approvedSubjects} aprovadas / {stats.approvedSubjects + stats.failedSubjects} avaliadas
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-xs">
          <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">
            Média de Tipo B (Com Projeto)
          </div>
          <div className="text-3xl font-extrabold font-mono text-blue-600 dark:text-blue-400">
            {avgTypeB > 0 ? avgTypeB.toFixed(1) : '- -'}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {typeB.length} disciplinas práticas
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-xs">
          <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">
            Média de Tipo A (Sem Projeto)
          </div>
          <div className="text-3xl font-extrabold font-mono text-indigo-600 dark:text-indigo-400">
            {avgTypeA > 0 ? avgTypeA.toFixed(1) : '- -'}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            {typeA.length} disciplinas teóricas
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 rounded-2xl shadow-xs">
          <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">
            Total ECTS Acumulados
          </div>
          <div className="text-3xl font-extrabold font-mono text-purple-600 dark:text-purple-400">
            {allSubjects
              .filter((s) => s.status === 'Aprovado')
              .reduce((acc, s) => acc + (s.ects || 0), 0)}
          </div>
          <p className="text-xs text-slate-400 mt-1">Créditos aprovados</p>
        </div>
      </div>

      {/* Goal Calculator Component */}
      <GoalCalculator />

      {/* Grade Simulator Component */}
      <GradeSimulator />

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Grade Distribution Bar Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
            Distribuição das Notas por Escalão UCAN
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            Quantidade de disciplinas concluídas por intervalo de nota
          </p>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeDistribution}>
                <XAxis dataKey="range" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Semester Averages Timeline Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
            Média por Semestre Curricular
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            Evolução cronológica semestre a semestre
          </p>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={semesterData}>
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis domain={[0, 20]} stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="average"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#22c55e' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Achievements Showcase Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-500/20">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Sistema de Conquistas e Troféus Académicos
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Marcos de excelência desbloqueados ao longo do teu percurso na UCAN.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((item) => (
            <AchievementBadge key={item.id} achievement={item} />
          ))}
        </div>
      </div>
    </div>
  );
};
