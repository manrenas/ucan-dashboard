import {
  OfficialCurriculum,
  StudentPlan,
  GradesState,
  UserSettings,
  Achievement,
  AcademicYear,
} from '../types/academic';
import { DEFAULT_SETTINGS, INITIAL_ACHIEVEMENTS } from '../data/initialData';
import { CurriculumService } from './curriculumService';
import { StudentPlanService } from './studentPlanService';
import { GradeService } from './gradeService';

const KEYS = {
  CURRICULUM: 'ucan_curriculum_v2',
  STUDENT_PLAN: 'ucan_student_plan_v2',
  GRADES: 'ucan_grades_v2',
  SETTINGS: 'ucan_user_settings_v1',
  ACHIEVEMENTS: 'ucan_achievements_v1',
  LEGACY_YEARS: 'ucan_academic_years_v1',
};

export const storageService = {
  /**
   * Loads curriculum from storage or initializes from dataset / legacy migration
   */
  getCurriculum(): OfficialCurriculum {
    try {
      const data = localStorage.getItem(KEYS.CURRICULUM);
      if (data) {
        return JSON.parse(data);
      }

      // Check legacy format migration
      const legacyData = localStorage.getItem(KEYS.LEGACY_YEARS);
      if (legacyData) {
        const legacyYears: AcademicYear[] = JSON.parse(legacyData);
        if (Array.isArray(legacyYears) && legacyYears.length > 0) {
          const curriculum = CurriculumService.getInitialCurriculum();
          // Keep structure
          return curriculum;
        }
      }
    } catch (e) {
      console.error('Error reading curriculum from LocalStorage:', e);
    }
    return CurriculumService.getInitialCurriculum();
  },

  /**
   * Saves curriculum to storage
   */
  saveCurriculum(curriculum: OfficialCurriculum): void {
    try {
      localStorage.setItem(KEYS.CURRICULUM, JSON.stringify(curriculum));
    } catch (e) {
      console.error('Error saving curriculum:', e);
    }
  },

  /**
   * Loads student plan from storage or initializes default
   */
  getStudentPlan(curriculum: OfficialCurriculum): StudentPlan {
    try {
      const data = localStorage.getItem(KEYS.STUDENT_PLAN);
      if (data) {
        const parsed: StudentPlan = JSON.parse(data);
        return StudentPlanService.syncPlanWithCurriculum(parsed, curriculum);
      }
    } catch (e) {
      console.error('Error reading student plan:', e);
    }
    return StudentPlanService.getInitialStudentPlan(curriculum);
  },

  /**
   * Saves student plan to storage
   */
  saveStudentPlan(plan: StudentPlan): void {
    try {
      localStorage.setItem(KEYS.STUDENT_PLAN, JSON.stringify(plan));
    } catch (e) {
      console.error('Error saving student plan:', e);
    }
  },

  /**
   * Loads grades map from storage or initializes default
   */
  getGrades(curriculum: OfficialCurriculum): GradesState {
    try {
      const data = localStorage.getItem(KEYS.GRADES);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Error reading grades:', e);
    }
    return GradeService.getInitialGrades(curriculum);
  },

  /**
   * Saves grades map to storage
   */
  saveGrades(grades: GradesState): void {
    try {
      localStorage.setItem(KEYS.GRADES, JSON.stringify(grades));
    } catch (e) {
      console.error('Error saving grades:', e);
    }
  },

  /**
   * Loads settings from storage
   */
  getSettings(): UserSettings {
    try {
      const data = localStorage.getItem(KEYS.SETTINGS);
      if (data) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
      }
    } catch (e) {
      console.error('Error reading settings:', e);
    }
    return DEFAULT_SETTINGS;
  },

  /**
   * Saves settings to storage
   */
  saveSettings(settings: UserSettings): void {
    try {
      localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Error saving settings:', e);
    }
  },

  /**
   * Loads achievements from storage
   */
  getAchievements(): Achievement[] {
    try {
      const data = localStorage.getItem(KEYS.ACHIEVEMENTS);
      if (data) {
        return JSON.parse(data);
      }
    } catch (e) {
      console.error('Error reading achievements:', e);
    }
    return INITIAL_ACHIEVEMENTS;
  },

  /**
   * Saves achievements to storage
   */
  saveAchievements(achievements: Achievement[]): void {
    try {
      localStorage.setItem(KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
    } catch (e) {
      console.error('Error saving achievements:', e);
    }
  },

  /**
   * Resets all stored data to default UCAN initial state
   */
  resetAll() {
    localStorage.removeItem(KEYS.CURRICULUM);
    localStorage.removeItem(KEYS.STUDENT_PLAN);
    localStorage.removeItem(KEYS.GRADES);
    localStorage.removeItem(KEYS.SETTINGS);
    localStorage.removeItem(KEYS.ACHIEVEMENTS);
    localStorage.removeItem(KEYS.LEGACY_YEARS);

    const curriculum = CurriculumService.getInitialCurriculum();
    const studentPlan = StudentPlanService.getInitialStudentPlan(curriculum);
    const grades = GradeService.getInitialGrades(curriculum);

    return {
      curriculum,
      studentPlan,
      grades,
      settings: DEFAULT_SETTINGS,
      achievements: INITIAL_ACHIEVEMENTS,
    };
  },

  /**
   * Exports full application backup as JSON string
   */
  exportDataJSON(): string {
    const curriculum = this.getCurriculum();
    const data = {
      version: '2.0.0',
      exportedAt: new Date().toISOString(),
      curriculum,
      studentPlan: this.getStudentPlan(curriculum),
      grades: this.getGrades(curriculum),
      settings: this.getSettings(),
      achievements: this.getAchievements(),
    };
    return JSON.stringify(data, null, 2);
  },

  /**
   * Imports full backup from JSON
   */
  importDataJSON(jsonStr: string): { success: boolean; message: string } {
    try {
      const data = JSON.parse(jsonStr);

      if (data.curriculum && data.curriculum.years) {
        this.saveCurriculum(data.curriculum);
        if (data.studentPlan) this.saveStudentPlan(data.studentPlan);
        if (data.grades) this.saveGrades(data.grades);
        if (data.settings) this.saveSettings(data.settings);
        if (data.achievements) this.saveAchievements(data.achievements);
        return { success: true, message: 'Dados importados com sucesso!' };
      }

      // Legacy fallback
      if (data.academicYears && Array.isArray(data.academicYears)) {
        localStorage.setItem(KEYS.LEGACY_YEARS, JSON.stringify(data.academicYears));
        if (data.settings) this.saveSettings(data.settings);
        if (data.achievements) this.saveAchievements(data.achievements);
        return { success: true, message: 'Backup legado importado com sucesso!' };
      }

      return { success: false, message: 'Formato de ficheiro JSON não reconhecido.' };
    } catch (e) {
      return { success: false, message: 'Erro ao analisar ficheiro JSON.' };
    }
  },
};
