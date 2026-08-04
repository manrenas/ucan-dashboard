import { AcademicYear, AcademicStats, EvaluationType, Subject, SubjectStatus } from '../types/academic';

/**
 * Calculates the final grade of a subject based on its evaluation type and components
 */
export function calculateSubjectGrade(subject: Partial<Subject>): number | null {
  const { type, frequencia, avaliacaoContinua, projeto, exame } = subject;

  if (type === 'TIPO_A') {
    // Tipo A: Frequência 30%, Exame 70%
    if (frequencia === undefined || frequencia === null) return null;
    if (exame === undefined || exame === null) return null;
    const grade = frequencia * 0.3 + exame * 0.7;
    return Math.round(grade * 10) / 10;
  }

  if (type === 'TIPO_B') {
    // Tipo B: Frequência 40%, Projeto ou Exame 60%
    if (frequencia === undefined || frequencia === null) return null;
    const secondPart = projeto ?? exame;
    if (secondPart === undefined || secondPart === null) return null;
    const grade = frequencia * 0.4 + secondPart * 0.6;
    return Math.round(grade * 10) / 10;
  }

  if (type === 'TIPO_C') {
    // Tipo C: Frequência 30%, Avaliação Contínua 20%, Exame 50%
    if (frequencia === undefined || frequencia === null) return null;
    if (avaliacaoContinua === undefined || avaliacaoContinua === null) return null;
    if (exame === undefined || exame === null) return null;
    const grade = frequencia * 0.3 + avaliacaoContinua * 0.2 + exame * 0.5;
    return Math.round(grade * 10) / 10;
  }

  return null;
}

/**
 * Determines subject status based on final grade
 */
export function getSubjectStatus(grade: number | null, minPassingGrade: number = 10): SubjectStatus {
  if (grade === null || grade === undefined) return 'Em Curso';
  return grade >= minPassingGrade ? 'Aprovado' : 'Reprovado';
}

/**
 * Returns color scheme for a given grade based on UCAN criteria:
 * 18-20: Verde Escuro
 * 16-17: Verde
 * 14-15: Azul
 * 10-13: Azul Claro
 * 9.x: Amarelo
 * 0-8: Vermelho
 */
export function getGradeColorInfo(grade: number | null | undefined): {
  bg: string;
  text: string;
  border: string;
  badgeBg: string;
  badgeText: string;
  label: string;
  hex: string;
} {
  if (grade === null || grade === undefined) {
    return {
      bg: 'bg-slate-100 dark:bg-slate-800',
      text: 'text-slate-500 dark:text-slate-400',
      border: 'border-slate-200 dark:border-slate-700',
      badgeBg: 'bg-slate-200/80 dark:bg-slate-800',
      badgeText: 'text-slate-600 dark:text-slate-300',
      label: 'Sem Nota',
      hex: '#94a3b8',
    };
  }

  if (grade >= 18) {
    return {
      bg: 'bg-emerald-950/20 dark:bg-emerald-950/40',
      text: 'text-emerald-700 dark:text-emerald-400',
      border: 'border-emerald-300 dark:border-emerald-800',
      badgeBg: 'bg-emerald-100 dark:bg-emerald-950/60',
      badgeText: 'text-emerald-800 dark:text-emerald-300',
      label: 'Excelente (18-20)',
      hex: '#15803d',
    };
  }

  if (grade >= 16) {
    return {
      bg: 'bg-green-950/10 dark:bg-green-950/30',
      text: 'text-green-600 dark:text-green-400',
      border: 'border-green-300 dark:border-green-800',
      badgeBg: 'bg-green-100 dark:bg-green-950/50',
      badgeText: 'text-green-800 dark:text-green-300',
      label: 'Muito Bom (16-17)',
      hex: '#22c55e',
    };
  }

  if (grade >= 14) {
    return {
      bg: 'bg-blue-950/10 dark:bg-blue-950/30',
      text: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-300 dark:border-blue-800',
      badgeBg: 'bg-blue-100 dark:bg-blue-950/50',
      badgeText: 'text-blue-800 dark:text-blue-300',
      label: 'Bom (14-15)',
      hex: '#2563eb',
    };
  }

  if (grade >= 10) {
    return {
      bg: 'bg-sky-950/10 dark:bg-sky-950/30',
      text: 'text-sky-600 dark:text-sky-400',
      border: 'border-sky-300 dark:border-sky-800',
      badgeBg: 'bg-sky-100 dark:bg-sky-950/50',
      badgeText: 'text-sky-800 dark:text-sky-300',
      label: 'Suficiente (10-13)',
      hex: '#38bdf8',
    };
  }

  if (grade >= 9) {
    return {
      bg: 'bg-amber-950/10 dark:bg-amber-950/30',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-300 dark:border-amber-800',
      badgeBg: 'bg-amber-100 dark:bg-amber-950/50',
      badgeText: 'text-amber-800 dark:text-amber-300',
      label: 'Tangente / Recurso (9.x)',
      hex: '#eab308',
    };
  }

  return {
    bg: 'bg-red-950/10 dark:bg-red-950/30',
    text: 'text-red-600 dark:text-red-400',
    border: 'border-red-300 dark:border-red-800',
    badgeBg: 'bg-red-100 dark:bg-red-950/50',
    badgeText: 'text-red-800 dark:text-red-300',
    label: 'Insuficiente (0-8)',
    hex: '#ef4444',
  };
}

/**
 * Calculates average of an array of subjects
 */
export function calculateSubjectsAverage(subjects: Subject[]): number {
  const gradedSubjects = subjects.filter((s) => s.finalGrade !== null && s.finalGrade !== undefined);
  if (gradedSubjects.length === 0) return 0;

  const total = gradedSubjects.reduce((acc, s) => acc + (s.finalGrade || 0), 0);
  return Math.round((total / gradedSubjects.length) * 10) / 10;
}

/**
 * Calculates complete academic statistics across all years
 */
export function calculateAcademicStats(
  academicYears: AcademicYear[],
  targetGPA: number = 16,
  minPassingGrade: number = 10
): AcademicStats {
  const allSubjects: Subject[] = [];
  
  academicYears.forEach((year) => {
    Object.values(year.semesters).forEach((semSubjects) => {
      if (Array.isArray(semSubjects)) {
        allSubjects.push(...semSubjects);
      }
    });
  });

  const gradedSubjects = allSubjects.filter((s) => s.finalGrade !== null && s.finalGrade !== undefined);
  const globalGPA = gradedSubjects.length > 0 ? calculateSubjectsAverage(gradedSubjects) : 0;

  // Current year GPA
  const currentYearObj = academicYears.find((y) => y.isCurrent) || academicYears[0];
  const currentYearSubjects: Subject[] = [];
  if (currentYearObj) {
    Object.values(currentYearObj.semesters).forEach((semSubjects) => {
      if (Array.isArray(semSubjects)) {
        currentYearSubjects.push(...semSubjects);
      }
    });
  }
  const currentYearGraded = currentYearSubjects.filter((s) => s.finalGrade !== null && s.finalGrade !== undefined);
  const currentYearGPA = currentYearGraded.length > 0 ? calculateSubjectsAverage(currentYearGraded) : 0;

  // Best & Worst grades
  let bestGrade = 0;
  let worstGrade = 20;

  if (gradedSubjects.length > 0) {
    gradedSubjects.forEach((s) => {
      if (s.finalGrade! > bestGrade) bestGrade = s.finalGrade!;
      if (s.finalGrade! < worstGrade) worstGrade = s.finalGrade!;
    });
  } else {
    worstGrade = 0;
  }

  const totalSubjects = allSubjects.length;
  const approvedSubjects = allSubjects.filter((s) => s.finalGrade !== null && s.finalGrade !== undefined && s.finalGrade >= minPassingGrade).length;
  const failedSubjects = allSubjects.filter((s) => s.finalGrade !== null && s.finalGrade !== undefined && s.finalGrade < minPassingGrade).length;
  const remainingSubjects = totalSubjects - approvedSubjects;
  const delayedCount = allSubjects.filter((s) => s.isDelayed || s.status === 'Reprovado').length;

  const courseCompletionPercent = totalSubjects > 0 ? Math.round((approvedSubjects / totalSubjects) * 100) : 0;

  // Calculate completed semesters (semesters where all subjects are graded/approved)
  let completedSemesters = 0;
  let totalSemesters = 0;

  academicYears.forEach((year) => {
    Object.values(year.semesters).forEach((semSubjects) => {
      if (Array.isArray(semSubjects) && semSubjects.length > 0) {
        totalSemesters++;
        const isSemDone = semSubjects.every((s) => s.finalGrade !== null && s.finalGrade !== undefined && s.finalGrade >= minPassingGrade);
        if (isSemDone) completedSemesters++;
      }
    });
  });

  return {
    globalGPA,
    currentYearGPA,
    bestGrade,
    worstGrade,
    courseCompletionPercent,
    completedSemesters,
    totalSemesters,
    approvedSubjects,
    failedSubjects,
    remainingSubjects,
    totalSubjects,
    targetGPA,
    delayedCount,
  };
}

/**
 * Required grade calculation for target GPA (Calculadora de Objetivo)
 */
export function calculateRequiredAverageForTarget(
  academicYears: AcademicYear[],
  desiredTargetGPA: number
): {
  requiredAverage: number;
  isAchievable: boolean;
  gradedCount: number;
  remainingCount: number;
  currentSum: number;
} {
  const allSubjects: Subject[] = [];
  academicYears.forEach((year) => {
    Object.values(year.semesters).forEach((semSubjects) => {
      if (Array.isArray(semSubjects)) {
        allSubjects.push(...semSubjects);
      }
    });
  });

  const gradedSubjects = allSubjects.filter((s) => s.finalGrade !== null && s.finalGrade !== undefined);
  const remainingSubjects = allSubjects.filter((s) => s.finalGrade === null || s.finalGrade === undefined);

  const gradedCount = gradedSubjects.length;
  const remainingCount = remainingSubjects.length;
  const totalCount = allSubjects.length;

  if (remainingCount === 0) {
    return {
      requiredAverage: 0,
      isAchievable: true,
      gradedCount,
      remainingCount: 0,
      currentSum: gradedSubjects.reduce((acc, s) => acc + (s.finalGrade || 0), 0),
    };
  }

  const currentSum = gradedSubjects.reduce((acc, s) => acc + (s.finalGrade || 0), 0);
  const targetTotalSum = desiredTargetGPA * totalCount;
  const neededSum = targetTotalSum - currentSum;
  const requiredAverage = Math.round((neededSum / remainingCount) * 10) / 10;

  const isAchievable = requiredAverage <= 20 && requiredAverage >= 0;

  return {
    requiredAverage,
    isAchievable,
    gradedCount,
    remainingCount,
    currentSum,
  };
}
