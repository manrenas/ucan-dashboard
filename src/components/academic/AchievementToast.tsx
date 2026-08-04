import React from 'react';
import { Achievement } from '../../types/academic';
import { Award, X, Sparkles } from 'lucide-react';

interface AchievementToastProps {
  achievement: Achievement | null;
  onClose: () => void;
}

export const AchievementToast: React.FC<AchievementToastProps> = ({ achievement, onClose }) => {
  if (!achievement) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-amber-500/40 animate-slideUp">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 flex items-center justify-center shrink-0 font-bold shadow-lg shadow-amber-500/30">
          <Award className="w-6 h-6" />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-400">
            <Sparkles className="w-3.5 h-3.5" /> Conquista Desbloqueada!
          </div>
          <h4 className="text-sm font-bold mt-0.5">{achievement.title}</h4>
          <p className="text-xs text-slate-300 mt-0.5 leading-snug">{achievement.description}</p>
        </div>

        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
