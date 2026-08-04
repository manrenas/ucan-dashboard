import { StudentPlan, StudentPlanItem, OfficialCurriculum, GradesState } from '../types/academic';

export const StudentPlanService = {
  /**
   * Initializes student plan mapping each subject to its default official location
   */
  getInitialStudentPlan(curriculum: OfficialCurriculum): StudentPlan {
    const items: Record<string, StudentPlanItem> = {};

    curriculum.years.forEach((y) => {
      y.semesters.forEach((s) => {
        s.subjects.forEach((sub) => {
          items[sub.id] = {
            subjectId: sub.id,
            plannedYearId: y.id,
            plannedSemesterNumber: s.number,
            isDelayed: false,
            isAnticipated: false,
          };
        });
      });
    });

    return { items };
  },

  /**
   * Syncs plan with current curriculum, preserving existing plan overrides
   */
  syncPlanWithCurriculum(plan: StudentPlan, curriculum: OfficialCurriculum): StudentPlan {
    const newItems: Record<string, StudentPlanItem> = { ...plan.items };

    curriculum.years.forEach((y) => {
      y.semesters.forEach((s) => {
        s.subjects.forEach((sub) => {
          if (!newItems[sub.id]) {
            newItems[sub.id] = {
              subjectId: sub.id,
              plannedYearId: y.id,
              plannedSemesterNumber: s.number,
              isDelayed: false,
              isAnticipated: false,
            };
          }
        });
      });
    });

    return { items: newItems };
  },

  /**
   * Updates a subject's planned year and semester in the student's individual plan
   */
  updateSubjectPlan(
    plan: StudentPlan,
    subjectId: string,
    plannedYearId: string,
    plannedSemesterNumber: number,
    curriculum: OfficialCurriculum
  ): StudentPlan {
    // Find official subject position
    let officialYearId = plannedYearId;
    let officialSemesterNumber = plannedSemesterNumber;

    curriculum.years.forEach((y) => {
      y.semesters.forEach((s) => {
        s.subjects.forEach((sub) => {
          if (sub.id === subjectId) {
            officialYearId = y.id;
            officialSemesterNumber = s.number;
          }
        });
      });
    });

    // Find year orders to compare
    const officialYearObj = curriculum.years.find((y) => y.id === officialYearId);
    const plannedYearObj = curriculum.years.find((y) => y.id === plannedYearId);

    const officialOrder = officialYearObj ? officialYearObj.order : 0;
    const plannedOrder = plannedYearObj ? plannedYearObj.order : 0;

    const isDelayed =
      plannedOrder > officialOrder ||
      (plannedOrder === officialOrder && plannedSemesterNumber > officialSemesterNumber);
    const isAnticipated =
      plannedOrder < officialOrder ||
      (plannedOrder === officialOrder && plannedSemesterNumber < officialSemesterNumber);

    return {
      items: {
        ...plan.items,
        [subjectId]: {
          ...plan.items[subjectId],
          subjectId,
          plannedYearId,
          plannedSemesterNumber,
          isDelayed,
          isAnticipated,
        },
      },
    };
  },

  /**
   * Gets list of subjects that are delayed ("Cadeiras em Atraso")
   */
  getDelayedSubjects(
    curriculum: OfficialCurriculum,
    plan: StudentPlan,
    grades: GradesState,
    minPassingGrade: number = 10
  ) {
    const delayedList: {
      subject: any;
      officialYearLabel: string;
      officialSemesterNumber: number;
      plannedYearLabel: string;
      plannedSemesterNumber: number;
      gradeStatus: string;
      isDelayed: boolean;
    }[] = [];

    const yearMap = new Map(curriculum.years.map((y) => [y.id, y]));

    curriculum.years.forEach((officialYear) => {
      officialYear.semesters.forEach((officialSem) => {
        officialSem.subjects.forEach((sub) => {
          const planItem = plan.items[sub.id] || {
            subjectId: sub.id,
            plannedYearId: officialYear.id,
            plannedSemesterNumber: officialSem.number,
            isDelayed: false,
          };

          const gradeEntry = grades[sub.id];
          const isFailed = gradeEntry && gradeEntry.status === 'Reprovado';
          const plannedYearObj = yearMap.get(planItem.plannedYearId);

          const isDelayed =
            planItem.isDelayed ||
            isFailed ||
            (plannedYearObj && plannedYearObj.order > officialYear.order);

          if (isDelayed || isFailed) {
            delayedList.push({
              subject: sub,
              officialYearLabel: officialYear.label,
              officialSemesterNumber: officialSem.number,
              plannedYearLabel: plannedYearObj ? plannedYearObj.label : officialYear.label,
              plannedSemesterNumber: planItem.plannedSemesterNumber,
              gradeStatus: gradeEntry ? gradeEntry.status : 'Em Curso',
              isDelayed: true,
            });
          }
        });
      });
    });

    return delayedList;
  },
};
