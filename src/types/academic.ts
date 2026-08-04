export type EvaluationType = 'TIPO_A' | 'TIPO_B' | 'TIPO_C';

export type SubjectStatus = 'Em Curso' | 'Aprovado' | 'Reprovado';

export interface EvaluationWeights {
  frequencia: number;
  exame: number;
  projeto?: number;
  avaliacaoContinua?: number;
}

// Official Curriculum models (Estrutura Curricular Oficial)
export interface OfficialSubject {
  id: string;
  name: string;
  code?: string;
  ects?: number;
  type: EvaluationType;
  professor?: string;
  description?: string;
  officialYearId?: string;
  officialSemesterNumber?: number;
  order?: number;
}

export interface OfficialSemester {
  number: number;
  name: string;
  subjects: OfficialSubject[];
}

export interface OfficialYear {
  id: string;
  label: string; // e.g., '1.º Ano' or '2024/2025'
  order: number;
  isCurrent?: boolean;
  semesters: OfficialSemester[];
}

export interface OfficialCurriculum {
  id: string;
  courseName: string;
  university: string;
  years: OfficialYear[];
}

// Student Plan models (Plano Individual)
export interface StudentPlanItem {
  subjectId: string;
  plannedYearId: string;
  plannedSemesterNumber: number;
  isDelayed?: boolean;
  isAnticipated?: boolean;
  customNote?: string;
}

export interface StudentPlan {
  items: Record<string, StudentPlanItem>; // subjectId -> plan item
}

// Grade storage models
export interface GradeEntry {
  frequencia?: number | null; // 0-20
  avaliacaoContinua?: number | null; // 0-20
  projeto?: number | null; // 0-20
  exame?: number | null; // 0-20
  finalGrade?: number | null; // 0-20
  status: SubjectStatus;
  observations?: string;
  completionDate?: string;
  customWeights?: EvaluationWeights;
}

export type GradesState = Record<string, GradeEntry>;

// Combined Subject interface (compatible with existing components)
export interface Subject extends OfficialSubject, GradeEntry {
  year: string; // Active mapped year ID
  semester: number; // Active mapped semester number (1, 2, etc.)
  officialYearId?: string;
  officialSemesterNumber?: number;
  plannedYearId?: string;
  plannedSemesterNumber?: number;
  isDelayed?: boolean;
  isAnticipated?: boolean;
}

// Academic Year object for rendering
export interface AcademicYear {
  id: string;
  label: string;
  isCurrent?: boolean;
  order?: number;
  semesters: {
    [semesterNumber: number]: Subject[];
  };
  rawSemesters?: OfficialSemester[];
}

export interface UserSettings {
  minPassingGrade: number; // default 10
  entryYear: string; // default "2024/2025"
  expectedGraduationYear: string; // default "2029/2030"
  targetGPA: number; // default 16
  theme: 'light' | 'dark' | 'system';
  language: 'pt-AO' | 'pt-PT' | 'en';
  studentName: string;
  studentId: string;
  university: string;
  course: string;
  autoSave: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  category: 'grades' | 'progress' | 'consistency' | 'completion';
}

export interface AcademicStats {
  globalGPA: number;
  currentYearGPA: number;
  bestGrade: number;
  worstGrade: number;
  courseCompletionPercent: number;
  completedSemesters: number;
  totalSemesters: number;
  approvedSubjects: number;
  failedSubjects: number;
  remainingSubjects: number;
  totalSubjects: number;
  targetGPA: number;
  delayedCount: number;
}

export interface SimulationSubject {
  id: string;
  name: string;
  year: string;
  semester: number;
  simulatedGrade: number;
  isExisting: boolean;
}
