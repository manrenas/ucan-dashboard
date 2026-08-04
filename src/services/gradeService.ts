import {
  OfficialCurriculum,
  StudentPlan,
  GradesState,
  GradeEntry,
  AcademicYear,
  Subject,
  SubjectStatus,
} from '../types/academic';
import { INITIAL_ACADEMIC_YEARS } from '../data/initialData';
import { calculateSubjectGrade, getSubjectStatus } from '../utils/academicCalculations';

export const GradeService = {
  /**
   * Constructs initial grades map from preset dataset
   */
  getInitialGrades(curriculum: OfficialCurriculum): GradesState {
    const grades: GradesState = {};

    INITIAL_ACADEMIC_YEARS.forEach((y) => {
      [1, 2].forEach((semNum) => {
        y.semesters[semNum as 1 | 2].forEach((s) => {
          grades[s.id] = {
            frequencia: s.frequencia,
            avaliacaoContinua: s.avaliacaoContinua,
            projeto: s.projeto,
            exame: s.exame,
            finalGrade: s.finalGrade,
            status: s.status,
            observations: s.observations,
            completionDate: s.completionDate,
            customWeights: s.customWeights,
          };
        });
      });
    });

    return grades;
  },

  /**
   * Updates grade entries for a subject
   */
  updateGrade(
    grades: GradesState,
    subjectId: string,
    gradeData: Partial<GradeEntry>,
    type: string,
    minPassingGrade: number = 10
  ): GradesState {
    const currentEntry = grades[subjectId] || { status: 'Em Curso' };
    const merged = { ...currentEntry, ...gradeData };

    // Calculate final grade
    const finalGrade = calculateSubjectGrade({
      type: type as any,
      frequencia: merged.frequencia,
      avaliacaoContinua: merged.avaliacaoContinua,
      projeto: merged.projeto,
      exame: merged.exame,
    });

    const status: SubjectStatus = getSubjectStatus(finalGrade, minPassingGrade);
    const completionDate =
      status === 'Aprovado' ? merged.completionDate || new Date().toISOString().split('T')[0] : undefined;

    return {
      ...grades,
      [subjectId]: {
        ...merged,
        finalGrade,
        status,
        completionDate,
      },
    };
  },

  /**
   * Assembles full AcademicYear[] representation by merging Curriculum, Plan, and Grades
   */
  buildFullAcademicYears(
    curriculum: OfficialCurriculum,
    plan: StudentPlan,
    grades: GradesState,
    viewMode: 'individual_plan' | 'official_curriculum' = 'individual_plan'
  ): AcademicYear[] {
    const yearMap = new Map<string, AcademicYear>();

    // Prepare structure for each year in curriculum
    curriculum.years.forEach((y) => {
      const semObject: { [semNumber: number]: Subject[] } = {};

      y.semesters.forEach((s) => {
        semObject[s.number] = [];
      });

      // Ensure at least 1 and 2 exist
      if (!semObject[1]) semObject[1] = [];
      if (!semObject[2]) semObject[2] = [];

      yearMap.set(y.id, {
        id: y.id,
        label: y.label,
        isCurrent: y.isCurrent,
        order: y.order,
        semesters: semObject,
        rawSemesters: y.semesters,
      });
    });

    // Populate subjects into target years and semesters
    curriculum.years.forEach((offYear) => {
      offYear.semesters.forEach((offSem) => {
        offSem.subjects.forEach((offSub) => {
          const planItem = plan.items[offSub.id] || {
            subjectId: offSub.id,
            plannedYearId: offYear.id,
            plannedSemesterNumber: offSem.number,
          };

          const gradeEntry = grades[offSub.id] || {
            status: 'Em Curso',
            finalGrade: null,
          };

          const targetYearId = viewMode === 'individual_plan' ? planItem.plannedYearId : offYear.id;
          const targetSemNumber = viewMode === 'individual_plan' ? planItem.plannedSemesterNumber : offSem.number;

          const fullSubject: Subject = {
            ...offSub,
            ...gradeEntry,
            officialYearId: offYear.id,
            officialSemesterNumber: offSem.number,
            plannedYearId: planItem.plannedYearId,
            plannedSemesterNumber: planItem.plannedSemesterNumber,
            year: targetYearId,
            semester: targetSemNumber,
            isDelayed: planItem.isDelayed || gradeEntry.status === 'Reprovado',
            isAnticipated: planItem.isAnticipated,
          };

          let targetYear = yearMap.get(targetYearId);

          // If subject was mapped to a year that doesn't exist in curriculum map, put it in official year
          if (!targetYear) {
            targetYear = yearMap.get(offYear.id);
          }

          if (targetYear) {
            if (!targetYear.semesters[targetSemNumber]) {
              targetYear.semesters[targetSemNumber] = [];
            }
            targetYear.semesters[targetSemNumber].push(fullSubject);
          }
        });
      });
    });

    return Array.from(yearMap.values()).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  },
};
