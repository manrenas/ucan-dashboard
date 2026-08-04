import React from 'react';
import { Achievement } from '../../types/academic';
import { Award, Zap, TrendingUp, Flag, GraduationCap, Star, Lock } from 'lucide-react';

interface AchievementBadgeProps {
  achievement: Achievement;
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({ achievement }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-6 h-6" />;
      case 'Zap':
        return <Zap className="w-6 h-6" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" />;
      case 'Flag':
        return <Flag className="w-6 h-6" />;
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6" />;
      case 'Star':
        return <Star className="w-6 h-6" />;
      default:
        return <Award className="w-6 h-6" />;
    }
  };

  return (
    <div
      className={`p-4 rounded-2xl border transition-all flex items-start gap-4 ${
        achievement.unlocked
          ? 'bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-transparent dark:from-amber-500/20 dark:via-yellow-500/10 border-amber-300 dark:border-amber-700/60 shadow-xs'
          : 'bg-slate-100/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60 grayscale'
      }`}
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
          achievement.unlocked
            ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30'
            : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500'
        }`}
      >
        {achievement.unlocked ? getIcon(achievement.icon) : <Lock className="w-5 h-5" />}
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {achievement.title}
          </h4>
          {achievement.unlocked && achievement.unlockedAt && (
            <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-semibold bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 rounded-full">
              {achievement.unlockedAt}
            </span>
          )}
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
          {achievement.description}
        </p>
      </div>
    </div>
  );
};
