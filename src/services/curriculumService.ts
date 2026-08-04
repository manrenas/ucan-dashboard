import { OfficialCurriculum, OfficialYear, OfficialSemester, OfficialSubject, EvaluationType } from '../types/academic';
import { INITIAL_ACADEMIC_YEARS, DEFAULT_SETTINGS } from '../data/initialData';

export const CurriculumService = {
  /**
   * Constructs initial official curriculum structure from dataset
   */
  getInitialCurriculum(): OfficialCurriculum {
    const years: OfficialYear[] = INITIAL_ACADEMIC_YEARS.map((y, yearIdx) => {
      const sem1Subjects: OfficialSubject[] = y.semesters[1].map((s, idx) => ({
        id: s.id,
        name: s.name,
        code: s.code,
        ects: s.ects || 5,
        type: s.type,
        officialYearId: y.id,
        officialSemesterNumber: 1,
        order: idx,
      }));

      const sem2Subjects: OfficialSubject[] = y.semesters[2].map((s, idx) => ({
        id: s.id,
        name: s.name,
        code: s.code,
        ects: s.ects || 5,
        type: s.type,
        officialYearId: y.id,
        officialSemesterNumber: 2,
        order: idx,
      }));

      return {
        id: y.id,
        label: y.label,
        order: yearIdx,
        isCurrent: y.isCurrent,
        semesters: [
          { number: 1, name: '1.º Semestre', subjects: sem1Subjects },
          { number: 2, name: '2.º Semestre', subjects: sem2Subjects },
        ],
      };
    });

    return {
      id: 'ucan_eng_inf',
      courseName: DEFAULT_SETTINGS.course,
      university: DEFAULT_SETTINGS.university,
      years,
    };
  },

  /**
   * Adds a new academic year to the official curriculum
   */
  addYear(curriculum: OfficialCurriculum, label: string): OfficialCurriculum {
    const id = label.trim().toLowerCase().replace(/\s+/g, '_') || `ano_${Date.now()}`;
    const newYear: OfficialYear = {
      id,
      label,
      order: curriculum.years.length,
      isCurrent: curriculum.years.length === 0,
      semesters: [
        { number: 1, name: '1.º Semestre', subjects: [] },
        { number: 2, name: '2.º Semestre', subjects: [] },
      ],
    };

    return {
      ...curriculum,
      years: [...curriculum.years, newYear],
    };
  },

  /**
   * Updates an existing year's label or current status
   */
  updateYear(
    curriculum: OfficialCurriculum,
    yearId: string,
    updates: { label?: string; isCurrent?: boolean }
  ): OfficialCurriculum {
    return {
      ...curriculum,
      years: curriculum.years.map((y) => {
        if (updates.isCurrent && y.id !== yearId) {
          return { ...y, isCurrent: false };
        }
        if (y.id === yearId) {
          return {
            ...y,
            label: updates.label ?? y.label,
            isCurrent: updates.isCurrent ?? y.isCurrent,
          };
        }
        return y;
      }),
    };
  },

  /**
   * Removes an academic year and its subjects from official curriculum
   */
  removeYear(curriculum: OfficialCurriculum, yearId: string): OfficialCurriculum {
    const remainingYears = curriculum.years
      .filter((y) => y.id !== yearId)
      .map((y, idx) => ({ ...y, order: idx }));

    return {
      ...curriculum,
      years: remainingYears,
    };
  },

  /**
   * Reorders years in the curriculum
   */
  reorderYears(curriculum: OfficialCurriculum, yearIdsInOrder: string[]): OfficialCurriculum {
    const yearMap = new Map(curriculum.years.map((y) => [y.id, y]));
    const reordered: OfficialYear[] = [];

    yearIdsInOrder.forEach((id, idx) => {
      const year = yearMap.get(id);
      if (year) {
        reordered.push({ ...year, order: idx });
      }
    });

    return {
      ...curriculum,
      years: reordered,
    };
  },

  /**
   * Adds a new semester to a specific year
   */
  addSemester(curriculum: OfficialCurriculum, yearId: string, name?: string): OfficialCurriculum {
    return {
      ...curriculum,
      years: curriculum.years.map((y) => {
        if (y.id !== yearId) return y;
        const maxSemNumber = y.semesters.reduce((max, s) => Math.max(max, s.number), 0);
        const newNumber = maxSemNumber + 1;
        const newSemName = name || `${newNumber}.º Semestre`;

        return {
          ...y,
          semesters: [
            ...y.semesters,
            { number: newNumber, name: newSemName, subjects: [] },
          ],
        };
      }),
    };
  },

  /**
   * Updates a semester's display name
   */
  updateSemester(
    curriculum: OfficialCurriculum,
    yearId: string,
    semesterNumber: number,
    newName: string
  ): OfficialCurriculum {
    return {
      ...curriculum,
      years: curriculum.years.map((y) => {
        if (y.id !== yearId) return y;
        return {
          ...y,
          semesters: y.semesters.map((s) => (s.number === semesterNumber ? { ...s, name: newName } : s)),
        };
      }),
    };
  },

  /**
   * Removes a semester from a year
   */
  removeSemester(curriculum: OfficialCurriculum, yearId: string, semesterNumber: number): OfficialCurriculum {
    return {
      ...curriculum,
      years: curriculum.years.map((y) => {
        if (y.id !== yearId) return y;
        return {
          ...y,
          semesters: y.semesters.filter((s) => s.number !== semesterNumber),
        };
      }),
    };
  },

  /**
   * Adds a new subject to a semester
   */
  addSubject(
    curriculum: OfficialCurriculum,
    yearId: string,
    semesterNumber: number,
    subjectData: Partial<OfficialSubject>
  ): { curriculum: OfficialCurriculum; newSubject: OfficialSubject } {
    const newId = `sub_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    const newSubject: OfficialSubject = {
      id: newId,
      name: subjectData.name || 'Nova Cadeira',
      code: subjectData.code || '',
      ects: subjectData.ects || 5,
      type: subjectData.type || 'TIPO_A',
      professor: subjectData.professor || '',
      description: subjectData.description || '',
      officialYearId: yearId,
      officialSemesterNumber: semesterNumber,
    };

    const updatedCurriculum: OfficialCurriculum = {
      ...curriculum,
      years: curriculum.years.map((y) => {
        if (y.id !== yearId) return y;
        return {
          ...y,
          semesters: y.semesters.map((s) => {
            if (s.number !== semesterNumber) return s;
            return {
              ...s,
              subjects: [...s.subjects, newSubject],
            };
          }),
        };
      }),
    };

    return { curriculum: updatedCurriculum, newSubject };
  },

  /**
   * Updates an existing subject's official definition
   */
  updateSubject(curriculum: OfficialCurriculum, updatedSubject: OfficialSubject): OfficialCurriculum {
    return {
      ...curriculum,
      years: curriculum.years.map((y) => ({
        ...y,
        semesters: y.semesters.map((s) => ({
          ...s,
          subjects: s.subjects.map((sub) => (sub.id === updatedSubject.id ? { ...sub, ...updatedSubject } : sub)),
        })),
      })),
    };
  },

  /**
   * Removes a subject from the curriculum
   */
  removeSubject(curriculum: OfficialCurriculum, subjectId: string): OfficialCurriculum {
    return {
      ...curriculum,
      years: curriculum.years.map((y) => ({
        ...y,
        semesters: y.semesters.map((s) => ({
          ...s,
          subjects: s.subjects.filter((sub) => sub.id !== subjectId),
        })),
      })),
    };
  },

  /**
   * Duplicates a subject in the curriculum
   */
  duplicateSubject(curriculum: OfficialCurriculum, subjectId: string): { curriculum: OfficialCurriculum; duplicatedSubject?: OfficialSubject } {
    let duplicated: OfficialSubject | undefined;

    const updatedCurriculum: OfficialCurriculum = {
      ...curriculum,
      years: curriculum.years.map((y) => ({
        ...y,
        semesters: y.semesters.map((s) => {
          const targetIndex = s.subjects.findIndex((sub) => sub.id === subjectId);
          if (targetIndex === -1) return s;

          const original = s.subjects[targetIndex];
          const newId = `sub_${Date.now()}_dup`;
          duplicated = {
            ...original,
            id: newId,
            name: `${original.name} (Cópia)`,
            code: original.code ? `${original.code}_C` : '',
          };

          const newSubjects = [...s.subjects];
          newSubjects.splice(targetIndex + 1, 0, duplicated);

          return { ...s, subjects: newSubjects };
        }),
      })),
    };

    return { curriculum: updatedCurriculum, duplicatedSubject: duplicated };
  },

  /**
   * Moves a subject to another official year or semester
   */
  moveSubject(
    curriculum: OfficialCurriculum,
    subjectId: string,
    targetYearId: string,
    targetSemesterNumber: number
  ): OfficialCurriculum {
    let targetSubject: OfficialSubject | undefined;

    // Remove from source
    const cleanedYears = curriculum.years.map((y) => ({
      ...y,
      semesters: y.semesters.map((s) => {
        const found = s.subjects.find((sub) => sub.id === subjectId);
        if (found) targetSubject = found;
        return {
          ...s,
          subjects: s.subjects.filter((sub) => sub.id !== subjectId),
        };
      }),
    }));

    if (!targetSubject) return curriculum;

    const movedSubject: OfficialSubject = {
      ...targetSubject,
      officialYearId: targetYearId,
      officialSemesterNumber: targetSemesterNumber,
    };

    // Add to target
    return {
      ...curriculum,
      years: cleanedYears.map((y) => {
        if (y.id !== targetYearId) return y;
        return {
          ...y,
          semesters: y.semesters.map((s) => {
            if (s.number !== targetSemesterNumber) return s;
            return {
              ...s,
              subjects: [...s.subjects, movedSubject],
            };
          }),
        };
      }),
    };
  },
};
