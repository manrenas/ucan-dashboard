import React from 'react';
import { useAcademic } from '../context/AcademicContext';
import { ArrowUpRight, ChevronRight, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { calculateSubjectsAverage } from '../utils/academicCalculations';

interface DashboardPageProps { onEditSubject: (subject: any) => void; }

export const DashboardPage: React.FC<DashboardPageProps> = ({ onEditSubject }) => {
  const { academicYears, stats, settings, setActiveTab } = useAcademic();
  const evolution = academicYears.map(year => ({ year: year.label.replace(' Ano', 'º'), gpa: (() => { const value = calculateSubjectsAverage([...year.semesters[1], ...year.semesters[2]]); return value || null; })() }));
  const allSubjects = academicYears.flatMap(year => [...year.semesters[1], ...year.semesters[2]]);
  const current = allSubjects.filter(subject => subject.status === 'Em Curso').slice(0, 4);
  const delta = stats.targetGPA - stats.globalGPA;

  return <div className="animate-fadeIn">
    <section className="grid grid-cols-1 lg:grid-cols-[1.35fr_.65fr] border-y border-[var(--ink)]">
      <div className="py-8 lg:py-12 lg:pr-12">
        <p className="eyebrow">00 / visão de conjunto</p>
        <h1 className="editorial-title max-w-3xl mt-4 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[.89] text-[var(--ink)]">O teu percurso, lido com clareza.</h1>
        <p className="max-w-lg mt-6 text-sm leading-6 text-[var(--muted)]">{settings.course}. Um espaço para perceber o que já está sólido, o que precisa de atenção e qual é o próximo passo.</p>
      </div>
      <div className="lg:border-l border-t lg:border-t-0 border-[var(--rule)] py-8 lg:py-12 lg:pl-8 flex flex-col justify-between">
        <p className="eyebrow">Média geral</p>
        <div><span className="editorial-title text-7xl font-bold leading-none text-[var(--accent)]">{stats.globalGPA.toFixed(1)}</span><span className="ml-2 text-sm text-[var(--muted)]">em 20 valores</span></div>
        <p className="text-xs leading-5 text-[var(--muted)]">Meta: <strong className="text-[var(--ink)]">{stats.targetGPA.toFixed(1)}</strong> · {delta > 0 ? `faltam ${delta.toFixed(1)} valores` : 'meta atingida'}</p>
      </div>
    </section>

    <section className="grid grid-cols-2 lg:grid-cols-4 border-l border-[var(--rule)] mt-8">
      {[
        ['Cadeiras aprovadas', `${stats.approvedSubjects}`, `de ${stats.totalSubjects}`, CheckCircle2],
        ['Em curso', `${stats.remainingSubjects}`, 'por concluir', Clock],
        ['Pendentes', `${stats.failedSubjects}`, 'pedem revisão', XCircle],
        ['Semestres feitos', `${stats.completedSemesters}`, `de ${stats.totalSemesters}`, ArrowUpRight],
      ].map(([label, value, detail, Icon]: any) => <div key={label} className="min-h-36 p-4 sm:p-5 border-r border-y border-[var(--rule)] flex flex-col justify-between hover:bg-[var(--paper-deep)] transition-colors">
        <div className="flex justify-between gap-2"><p className="text-[11px] font-bold uppercase tracking-[.12em] text-[var(--muted)]">{label}</p><Icon className="w-4 h-4 text-[var(--accent)] stroke-[1.5]" /></div>
        <div><p className="font-mono text-3xl font-bold text-[var(--ink)]">{value}</p><p className="text-xs text-[var(--muted)] mt-1">{detail}</p></div>
      </div>)}
    </section>

    <section className="grid grid-cols-1 xl:grid-cols-[1.6fr_.8fr] gap-8 mt-12">
      <div className="surface-rule p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--rule)] pb-5">
          <div><p className="eyebrow">Leitura longitudinal</p><h2 className="text-3xl font-bold mt-1">Média por ano lectivo</h2></div>
          <button onClick={() => setActiveTab('estatisticas')} className="quiet-link text-xs font-bold whitespace-nowrap">Abrir análise</button>
        </div>
        <div className="h-72 pt-6">
          <ResponsiveContainer width="100%" height="100%"><AreaChart data={evolution} margin={{ left: -22, right: 6, top: 8, bottom: 0 }}>
            <XAxis dataKey="year" stroke="#8a8a7e" fontSize={11} tickLine={false} axisLine={{ stroke: '#c9c5ba' }} /><YAxis domain={[0, 20]} stroke="#8a8a7e" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ background: '#232823', border: '1px solid #232823', borderRadius: 0, color: '#f3f0e8', fontSize: 12 }} cursor={{ stroke: '#a34432', strokeWidth: 1 }} />
            <Area type="monotone" dataKey="gpa" stroke="#a34432" strokeWidth={2} fill="#a34432" fillOpacity={.1} dot={{ r: 3, fill: '#a34432', strokeWidth: 0 }} />
          </AreaChart></ResponsiveContainer>
        </div>
      </div>
      <aside className="surface-rule p-5 sm:p-7 flex flex-col">
        <p className="eyebrow">Ritmo do curso</p><h2 className="text-3xl font-bold mt-1">{stats.courseCompletionPercent}% feito</h2>
        <div className="my-8 h-2 bg-[var(--paper-deep)]"><div className="h-full bg-[var(--accent)] transition-all duration-700" style={{ width: `${stats.courseCompletionPercent}%` }} /></div>
        <dl className="mt-auto border-t border-[var(--rule)] text-sm"><div className="flex justify-between py-3 border-b border-[var(--rule)]"><dt className="text-[var(--muted)]">Aprovadas</dt><dd className="font-mono font-bold">{stats.approvedSubjects}</dd></div><div className="flex justify-between py-3 border-b border-[var(--rule)]"><dt className="text-[var(--muted)]">Em falta</dt><dd className="font-mono font-bold">{stats.remainingSubjects}</dd></div><div className="flex justify-between pt-3"><dt className="text-[var(--muted)]">Melhor nota</dt><dd className="font-mono font-bold text-[var(--accent)]">{stats.bestGrade.toFixed(1)}</dd></div></dl>
      </aside>
    </section>

    <section className="mt-12 border-t border-[var(--ink)]">
      <div className="flex items-end justify-between gap-4 py-5"><div><p className="eyebrow">Próximo movimento</p><h2 className="text-3xl font-bold mt-1">Cadeiras em curso</h2></div><button onClick={() => setActiveTab('anos-lectivos')} className="quiet-link text-xs font-bold flex gap-1 items-center">Ver percurso <ChevronRight className="w-3 h-3" /></button></div>
      {current.length ? <div className="grid grid-cols-1 md:grid-cols-2 border-l border-[var(--rule)]">{current.map((subject, i) => <article key={subject.id} className="group p-5 border-r border-y border-[var(--rule)] flex items-center justify-between gap-4 hover:bg-[var(--paper-deep)] transition-colors"><div><p className="font-mono text-[10px] text-[var(--muted)]">{String(i + 1).padStart(2, '0')} · {subject.year} · {subject.semester}º SEM.</p><h3 className="text-xl font-bold mt-1">{subject.name}</h3></div><button onClick={() => onEditSubject(subject)} className="shrink-0 px-3 py-2 border border-[var(--ink)] text-xs font-bold text-[var(--ink)] group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-white transition-colors">Registar nota</button></article>)}</div> : <p className="py-8 text-sm text-[var(--muted)] border-b border-[var(--rule)]">Não há cadeiras em curso neste momento.</p>}
    </section>
  </div>;
};
