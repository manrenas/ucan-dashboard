import React from 'react';
import { GraduationCap, Code2, ShieldCheck, Sparkles, Database, Layers, CheckCircle } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold">
            <GraduationCap className="w-4 h-4" /> UCAN Academic Dashboard
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Gestão Académica Inteligente de Alta Precisão
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            Desenvolvido especificamente para os estudantes de Engenharia Informática da Universidade Católica de Angola (UCAN), com o objetivo de substituir planilhas manuais e fornecer visibilidade preditiva de desempenho.
          </p>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Cálculos Automáticos UCAN
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Métricas ajustadas aos critérios de avaliação Tipo A, Tipo B e Tipo C, com escalão de cores oficial para rápida identificação de médias.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
            <Database className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Clean Architecture
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Código modular, tipos estritamente definidos e arquitetura desacoplada preparada para futura sincronização na nuvem via Firebase ou Supabase.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Privacidade e Offline
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Persistência em LocalStorage sem perda de dados, com opções instantâneas para exportação em PDF, Excel e cópia de segurança em JSON.
          </p>
        </div>
      </div>

      {/* Curriculum Tech Stack & Specs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Code2 className="w-5 h-5 text-blue-500" /> Especificações do Sistema
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
            <span className="font-bold text-slate-800 dark:text-slate-200 block">Instituição:</span>
            <span className="text-slate-600 dark:text-slate-400">Universidade Católica de Angola (UCAN)</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
            <span className="font-bold text-slate-800 dark:text-slate-200 block">Desenvolvedor:</span>
            <span className="text-slate-600 dark:text-slate-400">Renato Rocha</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
            <span className="font-bold text-slate-800 dark:text-slate-200 block">Curso:</span>
            <span className="text-slate-600 dark:text-slate-400">Licenciatura em Engenharia Informática</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
            <span className="font-bold text-slate-800 dark:text-slate-200 block">Tecnologias:</span>
            <span className="text-slate-600 dark:text-slate-400">React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Recharts</span>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
            <span className="font-bold text-slate-800 dark:text-slate-200 block">Versão:</span>
            <span className="text-slate-600 dark:text-slate-400 font-mono">1.0.0 (SaaS Grade)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
