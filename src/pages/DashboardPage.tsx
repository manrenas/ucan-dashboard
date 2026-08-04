import React from 'react';
import { useAcademic } from '../context/AcademicContext';
import {
  TrendingUp,
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  Target,
  BookOpen,
  CalendarCheck,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { GradeBadge } from '../components/academic/GradeBadge';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
} from 'recharts';
import { calculateSubjectsAverage, getGradeColorInfo } from '../utils/academicCalculations';

interface DashboardPageProps {
  onEditSubject: (subject: any) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onEditSubject }) => {
  const { academicYears, stats, setActiveTab, setSelectedYear } = useAcademic();

  // Prepare data for GPA evolution chart
  const gpaEvolutionData = academicYears.map((year) => {
    const yearSubjects = [...year.semesters[1], ...year.semesters[2]];
    const gpa = calculateSubjectsAverage(yearSubjects);
    return {
      year: year.label,
      gpa: gpa > 0 ? gpa : null,
    };
  });

  // Prepare grade distribution data
  const gradeBuckets = [
    { label: '18-20', count: 0, color: '#15803d' },
    { label: '16-17', count: 0, color: '#22c55e' },
    { label: '14-15', count: 0, color: '#2563eb' },
    { label: '10-13', count: 0, color: '#38bdf8' },
    { label: '9.x', count: 0, color: '#eab308' },
    { label: '0-8', count: 0, color: '#ef4444' },
  ];

  academicYears.forEach((year) => {
    [...year.semesters[1], ...year.semesters[2]].forEach((s) => {
      if (s.finalGrade !== null && s.finalGrade !== undefined) {
        if (s.finalGrade >= 18) gradeBuckets[0].count++;
        else if (s.finalGrade >= 16) gradeBuckets[1].count++;
        else if (s.finalGrade >= 14) gradeBuckets[2].count++;
        else if (s.finalGrade >= 10) gradeBuckets[3].count++;
        else if (s.finalGrade >= 9) gradeBuckets[4].count++;
        else gradeBuckets[5].count++;
      }
    });
  });

  // Prepare Course Completion Donut Data
  const completionData = [
    { name: 'Aprovadas', value: stats.approvedSubjects, color: '#22c55e' },
    { name: 'Reprovadas', value: stats.failedSubjects, color: '#ef4444' },
    { name: 'Restantes', value: stats.remainingSubjects, color: '#94a3b8' },
  ];

  // Collect all subjects for quick status view
  const allSubjects = academicYears.flatMap((y) => [...y.semesters[1], ...y.semesters[2]]);
  const activeSubjects = allSubjects.filter((s) => s.status === 'Em Curso').slice(0, 5);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-slate-900 text-white rounded-xl p-6 sm:p-8 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> UCAN Academic Dashboard
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Visão Geral do Percurso Académico
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              Monitore médias, acompanhe o progresso do plano de estudos de Engenharia Informática e simule os seus resultados futuros.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 p-4 rounded-xl flex items-center gap-4 shrink-0">
            <div>
              <div className="text-[10px] font-medium text-slate-300 uppercase tracking-wider">
                Média Global
              </div>
              <div className="text-3xl font-bold font-mono text-blue-400">
                {stats.globalGPA.toFixed(1)} <span className="text-xs text-slate-300 font-sans font-normal">val</span>
              </div>
            </div>
            <div className="h-10 w-px bg-white/20" />
            <div>
              <div className="text-[10px] font-medium text-slate-300 uppercase tracking-wider">
                Meta Definida
              </div>
              <div className="text-3xl font-bold font-mono text-emerald-400">
                {stats.targetGPA.toFixed(1)} <span className="text-xs text-slate-300 font-sans font-normal">val</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Média Global */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-400 font-medium">Média Global</p>
          <div className="flex items-baseline space-x-2 mt-1">
            <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.globalGPA.toFixed(1)}</h2>
            <span className="text-[10px] text-emerald-500 font-bold">UCAN</span>
          </div>
          <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-blue-500" style={{ width: `${(stats.globalGPA / 20) * 100}%` }} />
          </div>
        </div>

        {/* Conclusão do Curso */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-400 font-medium">Conclusão do Curso</p>
          <div className="flex items-baseline space-x-2 mt-1">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stats.courseCompletionPercent}%</h2>
            <span className="text-[10px] text-slate-400">{stats.approvedSubjects}/{stats.totalSubjects} Cadeiras</span>
          </div>
          <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-emerald-500" style={{ width: `${stats.courseCompletionPercent}%` }} />
          </div>
        </div>

        {/* Meta Definida */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <p className="text-xs text-slate-400 font-medium">Meta Definida</p>
          <div className="flex items-baseline space-x-2 mt-1">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">{stats.targetGPA.toFixed(1)}</h2>
            <span className="text-[10px] text-orange-500 font-bold">
              {stats.targetGPA - stats.globalGPA > 0
                ? `Faltam ${(stats.targetGPA - stats.globalGPA).toFixed(1)}`
                : 'Atingida!'}
            </span>
          </div>
          <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-orange-400" style={{ width: `${Math.min(100, (stats.globalGPA / stats.targetGPA) * 100)}%` }} />
          </div>
        </div>

        {/* Melhor Nota */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm border-l-4 border-l-blue-600">
          <p className="text-xs text-slate-400 font-medium uppercase">Melhor Nota</p>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">
            {stats.bestGrade.toFixed(1)}
          </h2>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-1">Desempenho de excelência</p>
        </div>
      </div>

      {/* Progress & Counts Secondary Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 p-4 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Cadeiras Aprovadas</div>
            <div className="text-lg font-bold text-slate-900 dark:text-slate-100 font-mono">
              {stats.approvedSubjects} / {stats.totalSubjects}
            </div>
          </div>
        </div>

        <div className="bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 p-4 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center shrink-0">
            <XCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Cadeiras Reprovadas</div>
            <div className="text-lg font-bold text-slate-900 dark:text-slate-100 font-mono">
              {stats.failedSubjects}
            </div>
          </div>
        </div>

        <div className="bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 p-4 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Cadeiras Restantes</div>
            <div className="text-lg font-bold text-slate-900 dark:text-slate-100 font-mono">
              {stats.remainingSubjects}
            </div>
          </div>
        </div>

        <div className="bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 p-4 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center shrink-0">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Semestres Concluídos</div>
            <div className="text-lg font-bold text-slate-900 dark:text-slate-100 font-mono">
              {stats.completedSemesters} / {stats.totalSemesters}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Evolution Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Evolução da Média por Ano Lectivo
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Progresso contínuo de desempenho ao longo do plano curricular
              </p>
            </div>
            <button
              onClick={() => setActiveTab('estatisticas')}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              Ver Estatísticas <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={gpaEvolutionData}>
                <defs>
                  <linearGradient id="gpaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis domain={[0, 20]} stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="gpa"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#gpaGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Course completion pie/donut */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
              Estado Geral do Curso
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Distribuição de cadeiras por estado
            </p>
          </div>

          <div className="h-48 relative my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={completionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {completionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-slate-100">
                {stats.courseCompletionPercent}%
              </span>
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                Concluído
              </span>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Aprovadas
              </span>
              <span className="font-bold font-mono">{stats.approvedSubjects}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400" /> Restantes
              </span>
              <span className="font-bold font-mono">{stats.remainingSubjects}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Current Active Subjects Quick Action Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Disciplinas Em Curso (Lançamento Rápido)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cadeiras sem nota atribuída prontas para lançamento
            </p>
          </div>
          <button
            onClick={() => setActiveTab('anos-lectivos')}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            Ver Todas <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {activeSubjects.map((s) => (
            <div
              key={s.id}
              className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-all"
            >
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase">
                  {s.year} &bull; {s.semester}º Sem
                </span>
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1">
                  {s.name}
                </div>
              </div>
              <button
                onClick={() => onEditSubject(s)}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs"
              >
                Lançar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
