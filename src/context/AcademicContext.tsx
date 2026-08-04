import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import {
  OfficialCurriculum,
  StudentPlan,
  GradesState,
  AcademicYear,
  AcademicStats,
  Achievement,
  Subject,
  UserSettings,
  OfficialSubject,
} from '../types/academic';
import { storageService } from '../services/storageService';
import { CurriculumService } from '../services/curriculumService';
import { StudentPlanService } from '../services/studentPlanService';
import { GradeService } from '../services/gradeService';
import { calculateAcademicStats } from '../utils/academicCalculations';
import confetti from 'canvas-confetti';

interface AcademicContextType {
  curriculum: OfficialCurriculum;
  studentPlan: StudentPlan;
  grades: GradesState;
  academicYears: AcademicYear[];
  settings: UserSettings;
  achievements: Achievement[];
  stats: AcademicStats;
  viewMode: 'individual_plan' | 'official_curriculum';
  setViewMode: (mode: 'individual_plan' | 'official_curriculum') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedYear: string;
  setSelectedYear: (year: string) => void;

  // Grade update method (for backward compatibility)
  updateSubject: (updatedSubject: Subject) => void;

  // Curriculum Management methods
  addYear: (label: string) => void;
  updateYear: (yearId: string, updates: { label?: string; isCurrent?: boolean }) => void;
  removeYear: (yearId: string) => void;
  reorderYears: (yearIdsInOrder: string[]) => void;
  addSemester: (yearId: string, name?: string) => void;
  updateSemester: (yearId: string, semesterNumber: number, name: string) => void;
  removeSemester: (yearId: string, semesterNumber: number) => void;
  addSubjectToCurriculum: (yearId: string, semesterNumber: number, subjectData: Partial<OfficialSubject>) => void;
  updateOfficialSubject: (subjectData: OfficialSubject) => void;
  removeSubjectFromCurriculum: (subjectId: string) => void;
  duplicateSubject: (subjectId: string) => void;
  moveOfficialSubject: (subjectId: string, targetYearId: string, targetSemesterNumber: number) => void;

  // Student Plan methods ("Cadeiras em Atraso" / Plano Individual)
  updateSubjectPlan: (subjectId: string, targetYearId: string, targetSemesterNumber: number) => void;

  // Settings & Storage
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  resetAllData: () => void;
  exportBackupJSON: () => void;
  importBackupJSON: (jsonStr: string) => { success: boolean; message: string };
  recentlyUnlockedAchievement: Achievement | null;
  clearAchievementToast: () => void;
  toggleTheme: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const AcademicContext = createContext<AcademicContextType | undefined>(undefined);

export const AcademicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Primary state slices
  const [curriculum, setCurriculum] = useState<OfficialCurriculum>(() => storageService.getCurriculum());
  const [studentPlan, setStudentPlan] = useState<StudentPlan>(() => storageService.getStudentPlan(curriculum));
  const [grades, setGrades] = useState<GradesState>(() => storageService.getGrades(curriculum));
  const [settings, setSettings] = useState<UserSettings>(() => storageService.getSettings());
  const [achievements, setAchievements] = useState<Achievement[]>(() => storageService.getAchievements());

  const [viewMode, setViewMode] = useState<'individual_plan' | 'official_curriculum'>('individual_plan');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedYear, setSelectedYear] = useState<string>('2024/2025');
  const [recentlyUnlockedAchievement, setRecentlyUnlockedAchievement] = useState<Achievement | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Auto-sync selectedYear if not in curriculum
  useEffect(() => {
    if (curriculum.years.length > 0) {
      const exists = curriculum.years.some((y) => y.id === selectedYear);
      if (!exists) {
        setSelectedYear(curriculum.years[0].id);
      }
    }
  }, [curriculum, selectedYear]);

  // Sync theme with DOM
  useEffect(() => {
    const isDark =
      settings.theme === 'dark' ||
      (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  // Save changes to storage
  useEffect(() => {
    storageService.saveCurriculum(curriculum);
  }, [curriculum]);

  useEffect(() => {
    storageService.saveStudentPlan(studentPlan);
  }, [studentPlan]);

  useEffect(() => {
    storageService.saveGrades(grades);
  }, [grades]);

  useEffect(() => {
    storageService.saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    storageService.saveAchievements(achievements);
  }, [achievements]);

  // Compute full AcademicYears tree for components
  const academicYears = useMemo(() => {
    return GradeService.buildFullAcademicYears(curriculum, studentPlan, grades, viewMode);
  }, [curriculum, studentPlan, grades, viewMode]);

  // Compute academic statistics
  const stats = useMemo(() => {
    return calculateAcademicStats(academicYears, settings.targetGPA, settings.minPassingGrade);
  }, [academicYears, settings.targetGPA, settings.minPassingGrade]);

  // Check achievement unlocks
  useEffect(() => {
    const newAchievements = [...achievements];
    let changed = false;

    // First 18 grade
    const first18 = newAchievements.find((a) => a.id === 'first_18');
    if (first18 && !first18.unlocked) {
      if (stats.bestGrade >= 18) {
        first18.unlocked = true;
        first18.unlockedAt = new Date().toISOString().split('T')[0];
        changed = true;
        triggerCelebration(first18);
      }
    }

    // 50% completed
    const halfway = newAchievements.find((a) => a.id === 'halfway_there');
    if (halfway && !halfway.unlocked) {
      if (stats.courseCompletionPercent >= 50) {
        halfway.unlocked = true;
        halfway.unlockedAt = new Date().toISOString().split('T')[0];
        changed = true;
        triggerCelebration(halfway);
      }
    }

    // 100% completed
    const completed = newAchievements.find((a) => a.id === 'course_completed');
    if (completed && !completed.unlocked) {
      if (stats.courseCompletionPercent === 100) {
        completed.unlocked = true;
        completed.unlockedAt = new Date().toISOString().split('T')[0];
        changed = true;
        triggerCelebration(completed);
      }
    }

    if (changed) {
      setAchievements(newAchievements);
    }
  }, [academicYears, stats]);

  const triggerCelebration = (achievement: Achievement) => {
    setRecentlyUnlockedAchievement(achievement);
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // Ignore
    }
  };

  // Grade updates
  const updateSubject = (updatedSubject: Subject) => {
    setGrades((prev) =>
      GradeService.updateGrade(
        prev,
        updatedSubject.id,
        {
          frequencia: updatedSubject.frequencia,
          avaliacaoContinua: updatedSubject.avaliacaoContinua,
          projeto: updatedSubject.projeto,
          exame: updatedSubject.exame,
          observations: updatedSubject.observations,
          completionDate: updatedSubject.completionDate,
        },
        updatedSubject.type,
        settings.minPassingGrade
      )
    );
  };

  // Curriculum Management Handlers
  const addYear = (label: string) => {
    const nextCurriculum = CurriculumService.addYear(curriculum, label);
    setCurriculum(nextCurriculum);
    setStudentPlan((prev) => StudentPlanService.syncPlanWithCurriculum(prev, nextCurriculum));
  };

  const updateYear = (yearId: string, updates: { label?: string; isCurrent?: boolean }) => {
    setCurriculum((prev) => CurriculumService.updateYear(prev, yearId, updates));
  };

  const removeYear = (yearId: string) => {
    const nextCurriculum = CurriculumService.removeYear(curriculum, yearId);
    setCurriculum(nextCurriculum);
    setStudentPlan((prev) => StudentPlanService.syncPlanWithCurriculum(prev, nextCurriculum));
  };

  const reorderYears = (yearIdsInOrder: string[]) => {
    setCurriculum((prev) => CurriculumService.reorderYears(prev, yearIdsInOrder));
  };

  const addSemester = (yearId: string, name?: string) => {
    setCurriculum((prev) => CurriculumService.addSemester(prev, yearId, name));
  };

  const updateSemester = (yearId: string, semesterNumber: number, name: string) => {
    setCurriculum((prev) => CurriculumService.updateSemester(prev, yearId, semesterNumber, name));
  };

  const removeSemester = (yearId: string, semesterNumber: number) => {
    setCurriculum((prev) => CurriculumService.removeSemester(prev, yearId, semesterNumber));
  };

  const addSubjectToCurriculum = (
    yearId: string,
    semesterNumber: number,
    subjectData: Partial<OfficialSubject>
  ) => {
    const { curriculum: nextCurriculum, newSubject } = CurriculumService.addSubject(
      curriculum,
      yearId,
      semesterNumber,
      subjectData
    );
    setCurriculum(nextCurriculum);
    setStudentPlan((prev) => StudentPlanService.syncPlanWithCurriculum(prev, nextCurriculum));
  };

  const updateOfficialSubject = (subjectData: OfficialSubject) => {
    setCurriculum((prev) => CurriculumService.updateSubject(prev, subjectData));
  };

  const removeSubjectFromCurriculum = (subjectId: string) => {
    setCurriculum((prev) => CurriculumService.removeSubject(prev, subjectId));
  };

  const duplicateSubject = (subjectId: string) => {
    const { curriculum: nextCurriculum, duplicatedSubject } = CurriculumService.duplicateSubject(
      curriculum,
      subjectId
    );
    setCurriculum(nextCurriculum);
    if (duplicatedSubject) {
      setStudentPlan((prev) => StudentPlanService.syncPlanWithCurriculum(prev, nextCurriculum));
    }
  };

  const moveOfficialSubject = (subjectId: string, targetYearId: string, targetSemesterNumber: number) => {
    setCurriculum((prev) => CurriculumService.moveSubject(prev, subjectId, targetYearId, targetSemesterNumber));
  };

  // Student Plan Handlers ("Cadeiras em Atraso")
  const updateSubjectPlan = (subjectId: string, targetYearId: string, targetSemesterNumber: number) => {
    setStudentPlan((prev) =>
      StudentPlanService.updateSubjectPlan(prev, subjectId, targetYearId, targetSemesterNumber, curriculum)
    );
  };

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const toggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    updateSettings({ theme: nextTheme });
  };

  const resetAllData = () => {
    const initial = storageService.resetAll();
    setCurriculum(initial.curriculum);
    setStudentPlan(initial.studentPlan);
    setGrades(initial.grades);
    setSettings(initial.settings);
    setAchievements(initial.achievements);
  };

  const exportBackupJSON = () => {
    const jsonStr = storageService.exportDataJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ucan_academic_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackupJSON = (jsonStr: string) => {
    const res = storageService.importDataJSON(jsonStr);
    if (res.success) {
      const cur = storageService.getCurriculum();
      setCurriculum(cur);
      setStudentPlan(storageService.getStudentPlan(cur));
      setGrades(storageService.getGrades(cur));
      setSettings(storageService.getSettings());
      setAchievements(storageService.getAchievements());
    }
    return res;
  };

  const clearAchievementToast = () => {
    setRecentlyUnlockedAchievement(null);
  };

  return (
    <AcademicContext.Provider
      value={{
        curriculum,
        studentPlan,
        grades,
        academicYears,
        settings,
        achievements,
        stats,
        viewMode,
        setViewMode,
        activeTab,
        setActiveTab,
        selectedYear,
        setSelectedYear,
        updateSubject,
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
        updateSettings,
        resetAllData,
        exportBackupJSON,
        importBackupJSON,
        recentlyUnlockedAchievement,
        clearAchievementToast,
        toggleTheme,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </AcademicContext.Provider>
  );
};

export const useAcademic = () => {
  const context = useContext(AcademicContext);
  if (!context) {
    throw new Error('useAcademic must be used within an AcademicProvider');
  }
  return context;
};
