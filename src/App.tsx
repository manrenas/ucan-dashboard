import React, { useState } from 'react';
import { AcademicProvider, useAcademic } from './context/AcademicContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { SubjectModal } from './components/academic/SubjectModal';
import { ExportReportModal } from './components/academic/ExportReportModal';
import { AchievementToast } from './components/academic/AchievementToast';
import { DashboardPage } from './pages/DashboardPage';
import { AcademicYearsPage } from './pages/AcademicYearsPage';
import { GeneralSummaryPage } from './pages/GeneralSummaryPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { SettingsPage } from './pages/SettingsPage';
import { AboutPage } from './pages/AboutPage';
import { CurriculumPage } from './pages/CurriculumPage';
import { Subject } from './types/academic';

const MainAppContent: React.FC = () => {
  const {
    activeTab,
    recentlyUnlockedAchievement,
    clearAchievementToast,
    updateSubject,
    settings,
  } = useAcademic();

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  const [isSubjectModalOpen, setIsSubjectModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const handleOpenEditSubject = (subject: Subject) => {
    setEditingSubject(subject);
    setIsSubjectModalOpen(true);
  };

  const handleSaveSubject = (updated: Subject) => {
    updateSubject(updated);
    setIsSubjectModalOpen(false);
    setEditingSubject(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row font-sans transition-colors duration-200">
      {/* Sidebar */}
      <Sidebar
        onOpenExportModal={() => setIsExportModalOpen(true)}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Backdrop for mobile sidebar */}
      {isMobileSidebarOpen && (
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activeTab === 'dashboard' && <DashboardPage onEditSubject={handleOpenEditSubject} />}
          {activeTab === 'anos-lectivos' && <AcademicYearsPage onEditSubject={handleOpenEditSubject} />}
          {activeTab === 'gestao-curricular' && <CurriculumPage />}
          {activeTab === 'resumo-geral' && (
            <GeneralSummaryPage
              onEditSubject={handleOpenEditSubject}
              onOpenExportModal={() => setIsExportModalOpen(true)}
            />
          )}
          {activeTab === 'estatisticas' && <StatisticsPage />}
          {activeTab === 'configuracoes' && <SettingsPage />}
          {activeTab === 'sobre' && <AboutPage />}
        </main>
      </div>

      {/* Subject Grade Edit Modal */}
      <SubjectModal
        subject={editingSubject}
        isOpen={isSubjectModalOpen}
        onClose={() => {
          setIsSubjectModalOpen(false);
          setEditingSubject(null);
        }}
        onSave={handleSaveSubject}
        minPassingGrade={settings.minPassingGrade}
      />

      {/* Export & Report Print Modal */}
      <ExportReportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />

      {/* Achievement Unlock Toast Notification */}
      <AchievementToast
        achievement={recentlyUnlockedAchievement}
        onClose={clearAchievementToast}
      />
    </div>
  );
};

export default function App() {
  return (
    <AcademicProvider>
      <MainAppContent />
    </AcademicProvider>
  );
}
