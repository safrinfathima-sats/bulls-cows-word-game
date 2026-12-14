import React from 'react';
import { X, RotateCcw } from 'lucide-react';
import { GameStats } from '../types/game';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  stats: GameStats;
  onResetStats: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  isOpen,
  onClose,
  stats,
  onResetStats,
}) => {
  if (!isOpen) return null;

  const winPercentage =
    stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0;

  const maxFreq = Math.max(1, ...Object.values(stats.guessDistribution));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#30264A]/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md rounded-3xl border-2 border-[#E7DFFF] bg-white p-6 shadow-2xl text-[#30264A]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-[#746B85] hover:text-[#30264A] hover:bg-[#F2EEFF] transition-colors focus-visible:ring-2 focus-visible:ring-[#7047EB] focus:outline-none"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#7047EB] mb-4">
          Game Statistics
        </h2>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-4 gap-2 mb-6 text-center">
          <div className="p-2.5 rounded-2xl bg-[#FFF8EC] border-2 border-[#E7DFFF]">
            <div className="text-xl sm:text-2xl font-extrabold font-mono text-[#30264A] tabular-nums">
              {stats.gamesPlayed}
            </div>
            <div className="text-[11px] text-[#746B85] font-bold">Played</div>
          </div>

          <div className="p-2.5 rounded-2xl bg-[#E8F9F8] border-2 border-[#28C7C0]/40">
            <div className="text-xl sm:text-2xl font-extrabold font-mono text-[#20ABA5] tabular-nums">
              {winPercentage}%
            </div>
            <div className="text-[11px] text-[#20ABA5] font-bold">Win Rate</div>
          </div>

          <div className="p-2.5 rounded-2xl bg-[#FFEBEB] border-2 border-[#FF6B6B]/40">
            <div className="text-xl sm:text-2xl font-extrabold font-mono text-[#FF6B6B] tabular-nums">
              {stats.currentStreak}
            </div>
            <div className="text-[11px] text-[#FF6B6B] font-bold">Streak</div>
          </div>

          <div className="p-2.5 rounded-2xl bg-[#F2EEFF] border-2 border-[#7047EB]/30">
            <div className="text-xl sm:text-2xl font-extrabold font-mono text-[#7047EB] tabular-nums">
              {stats.maxStreak}
            </div>
            <div className="text-[11px] text-[#7047EB] font-bold">Best</div>
          </div>
        </div>

        {/* Guess Distribution */}
        <div className="mb-6">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#746B85] mb-3">
            Guess Distribution
          </h3>
          <div className="space-y-1.5">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => {
              const count =
                stats.guessDistribution[num as keyof typeof stats.guessDistribution] || 0;
              const widthPercent = count > 0 ? Math.max(12, Math.round((count / maxFreq) * 100)) : 8;
              return (
                <div key={num} className="flex items-center gap-2 text-xs font-mono">
                  <span className="w-4 text-right font-bold text-[#30264A]">{num}</span>
                  <div className="flex-1 h-6 rounded-lg bg-[#FFF8EC] border border-[#E7DFFF] overflow-hidden">
                    <div
                      style={{ width: `${widthPercent}%` }}
                      className={`h-full flex items-center justify-end pr-2 font-bold text-[11px] transition-all duration-300 ${
                        count > 0 ? 'bg-[#7047EB] text-white' : 'bg-[#E7DFFF]/70 text-[#746B85]'
                      }`}
                    >
                      {count}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onResetStats}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold rounded-xl bg-[#FFF8EC] hover:bg-[#FFEBEB] text-[#746B85] hover:text-[#FF6B6B] border-2 border-[#E7DFFF] transition-all"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Stats</span>
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-sm font-extrabold rounded-xl bg-[#7047EB] text-white hover:bg-[#5D35D9] shadow-md shadow-[#7047EB]/25 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
