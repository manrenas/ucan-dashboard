import React from 'react';
import { getGradeColorInfo } from '../../utils/academicCalculations';

interface GradeBadgeProps {
  grade?: number | null;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export const GradeBadge: React.FC<GradeBadgeProps> = ({
  grade,
  size = 'md',
  showLabel = false,
  className = '',
}) => {
  const info = getGradeColorInfo(grade);

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 rounded-md font-mono font-semibold',
    md: 'text-sm px-2.5 py-1 rounded-lg font-mono font-bold',
    lg: 'text-lg px-3.5 py-1.5 rounded-xl font-mono font-extrabold',
  };

  const formattedGrade =
    grade !== null && grade !== undefined ? grade.toFixed(1) : '- -';

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <span
        className={`inline-flex items-center justify-center transition-all ${sizeClasses[size]} ${info.badgeBg} ${info.badgeText} border ${info.border}`}
      >
        {formattedGrade}
      </span>
      {showLabel && (
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {info.label}
        </span>
      )}
    </div>
  );
};
