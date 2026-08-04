import React from 'react';
import { useAcademic } from '../../context/AcademicContext';
import { X, FileSpreadsheet, Printer, Download, GraduationCap, CheckCircle } from 'lucide-react';
import { GradeBadge } from './GradeBadge';

interface ExportReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({ isOpen, onClose }) => {
  const { academicYears, stats, settings } = useAcademic();

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    let csv = 'Ano Lectivo,Semestre,Codigo,Cadeira,Tipo,Frequencia,Avaliacao Continua,Projeto,Exame,Media Final,Estado\n';

    academicYears.forEach((year) => {
      [1, 2].forEach((semNum) => {
        const subjects = year.semesters[semNum as 1 | 2];
        subjects.forEach((s) => {
          csv += `"${s.year}","${s.semester}º Semestre","${s.code || ''}","${s.name.replace(/"/g, '""')}","${s.type}","${s.frequencia ?? ''}","${s.avaliacaoContinua ?? ''}","${s.projeto ?? ''}","${s.exame ?? ''}","${s.finalGrade ?? ''}","${s.status}"\n`;
        });
      });
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `UCAN_Historico_Academico_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header - No print controls */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 no-print">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
              Relatório e Exportação Académica
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Export Options Bar - No print */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-800/30 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Escolha o formato de relatórios desejado:
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Exportar para Excel (CSV)
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
            >
              <Printer className="w-4 h-4" />
              Imprimir / Guardar em PDF
            </button>
          </div>
        </div>

        {/* Printable Transcript Document Area */}
        <div className="p-8 overflow-y-auto space-y-6 print:p-0 print:space-y-4" id="printable-transcript">
          {/* Document Header */}
          <div className="border-b-2 border-slate-900 dark:border-slate-100 pb-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight uppercase">
                {settings.university}
              </h1>
              <h2 className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                {settings.course} &bull; Histórico Escolar Oficial de Estudante
              </h2>
            </div>
            <div className="text-right font-mono text-xs text-slate-500">
              Data: {new Date().toLocaleDateString('pt-AO')}
            </div>
          </div>

          {/* Student details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl text-xs border border-slate-200 dark:border-slate-700">
            <div>
              <span className="text-slate-400 block font-semibold">Estudante:</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{settings.studentName}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Nº de Matrícula:</span>
              <span className="font-bold font-mono text-slate-800 dark:text-slate-100">{settings.studentId}</span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Média Global:</span>
              <span className="font-bold font-mono text-blue-600 dark:text-blue-400 text-sm">
                {stats.globalGPA.toFixed(1)} valores
              </span>
            </div>
            <div>
              <span className="text-slate-400 block font-semibold">Progresso do Curso:</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {stats.courseCompletionPercent}% ({stats.approvedSubjects}/{stats.totalSubjects} Cadeiras)
              </span>
            </div>
          </div>

          {/* Academic years tables */}
          <div className="space-y-6">
            {academicYears.map((yearObj) => (
              <div key={yearObj.id} className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-1 uppercase tracking-wider">
                  Ano Lectivo {yearObj.label}
                </h3>

                {[1, 2].map((semNum) => {
                  const subjects = yearObj.semesters[semNum as 1 | 2];
                  if (subjects.length === 0) return null;

                  return (
                    <div key={semNum} className="space-y-1">
                      <div className="text-xs font-bold text-slate-600 dark:text-slate-400">
                        {semNum}º Semestre
                      </div>
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-100/60 dark:bg-slate-800/40 text-[10px] font-bold uppercase text-slate-500">
                            <th className="py-1.5 px-2">Cadeira</th>
                            <th className="py-1.5 px-2">Tipo</th>
                            <th className="py-1.5 px-2 text-center">Freq</th>
                            <th className="py-1.5 px-2 text-center">AC / Proj</th>
                            <th className="py-1.5 px-2 text-center">Exame</th>
                            <th className="py-1.5 px-2 text-center">Média</th>
                            <th className="py-1.5 px-2 text-center">Estado</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {subjects.map((s) => (
                            <tr key={s.id}>
                              <td className="py-1.5 px-2 font-medium">{s.name}</td>
                              <td className="py-1.5 px-2 text-[10px]">{s.type.replace('_', ' ')}</td>
                              <td className="py-1.5 px-2 text-center font-mono">{s.frequencia ?? '-'}</td>
                              <td className="py-1.5 px-2 text-center font-mono">
                                {s.type === 'TIPO_C' ? s.avaliacaoContinua ?? '-' : s.type === 'TIPO_B' ? s.projeto ?? '-' : '-'}
                              </td>
                              <td className="py-1.5 px-2 text-center font-mono">{s.exame ?? '-'}</td>
                              <td className="py-1.5 px-2 text-center font-mono font-bold">
                                {s.finalGrade !== null && s.finalGrade !== undefined ? s.finalGrade.toFixed(1) : '-'}
                              </td>
                              <td className="py-1.5 px-2 text-center font-semibold">{s.status}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 no-print">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
