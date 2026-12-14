import React from 'react';
import { LetterTrackerState } from '../types/game';
import { Sparkles, Trash2, ChevronDown, ChevronUp, Notebook } from 'lucide-react';

interface DeductionPadProps {
  letterStates: Record<string, LetterTrackerState>;
  onToggleLetterState: (letter: string) => void;
  onResetPad: () => void;
  onAutoDeduce: () => void;
  quickNotes: string;
  onQuickNotesChange: (notes: string) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const DeductionPad: React.FC<DeductionPadProps> = ({
  letterStates,
  onToggleLetterState,
  onResetPad,
  onAutoDeduce,
  quickNotes,
  onQuickNotesChange,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const getLetterStyle = (state: LetterTrackerState) => {
    switch (state) {
      case 'bull':
        return 'bg-[#FFEBEB] border-2 border-[#FF6B6B] text-[#FF6B6B] font-extrabold shadow-xs';
      case 'cow':
        return 'bg-[#E8F9F8] border-2 border-[#28C7C0] text-[#20ABA5] font-extrabold shadow-xs';
      case 'eliminated':
        return 'bg-[#FFF8EC] border border-[#E7DFFF] text-[#746B85]/40 line-through opacity-50';
      default:
        return 'bg-white border-2 border-[#E7DFFF] text-[#30264A] hover:border-[#7047EB]/50 hover:bg-[#F2EEFF] active:bg-[#E7DFFF] shadow-xs';
    }
  };

  const eliminatedCount = Object.values(letterStates).filter((s) => s === 'eliminated').length;
  const inWordCount = Object.values(letterStates).filter((s) => s === 'bull' || s === 'cow').length;

  return (
    <div className="w-full rounded-2xl border-2 border-[#E7DFFF] bg-white p-3.5 sm:p-4 shadow-md shadow-[#7047EB]/5 transition-all duration-200">
      {/* Scratchpad Header with Collapse Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7DFFF] pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF8EC] border-2 border-[#FFD166] text-[#7047EB] shadow-xs">
            <Notebook className="h-4 w-4 text-[#7047EB]" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-[#30264A] leading-tight">
              Detective Scratchpad
            </h2>
            <p className="text-[11px] text-[#746B85] font-medium">
              Tap letters: Normal → Cross Out → Cow → Bull
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onAutoDeduce}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold rounded-xl bg-[#E8F9F8] hover:bg-[#D4F3F1] text-[#20ABA5] border border-[#28C7C0]/40 transition-all active:scale-95"
            title="Cross out letters from 0 Bull & 0 Cow guesses"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Auto-Deduce</span>
          </button>

          <button
            type="button"
            onClick={onResetPad}
            className="inline-flex items-center gap-1 p-1.5 text-xs font-bold rounded-xl bg-[#FFF8EC] hover:bg-[#FFEBEB] text-[#746B85] hover:text-[#FF6B6B] border border-[#E7DFFF] transition-all active:scale-95"
            title="Reset scratchpad"
            aria-label="Reset scratchpad"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>

          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-bold rounded-xl bg-[#F2EEFF] hover:bg-[#E7DFFF] text-[#7047EB] border border-[#7047EB]/30 transition-all"
              title={isCollapsed ? 'Expand scratchpad' : 'Collapse scratchpad'}
              aria-label={isCollapsed ? 'Expand scratchpad' : 'Collapse scratchpad'}
            >
              {isCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      {!isCollapsed && (
        <div className="mt-3 space-y-3">
          {/* Summary counts */}
          <div className="flex items-center justify-between text-[11px] text-[#746B85] font-medium px-0.5">
            <span>
              <strong className="text-[#20ABA5]">{inWordCount}</strong> marked in word
            </span>
            <span>
              <strong className="text-[#746B85]">{eliminatedCount}</strong> crossed out
            </span>
          </div>

          {/* 26-Letter Matrix */}
          <div className="grid grid-cols-7 sm:grid-cols-9 lg:grid-cols-7 gap-1.5">
            {ALPHABET.map((letter) => {
              const state = letterStates[letter] || 'unknown';
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => onToggleLetterState(letter)}
                  aria-label={`Letter ${letter}, status ${state}`}
                  className={`touch-manipulation flex h-9 sm:h-10 items-center justify-center rounded-xl font-mono text-xs sm:text-sm font-bold transition-all active:scale-95 focus-visible:ring-2 focus-visible:ring-[#7047EB] focus:outline-none ${getLetterStyle(
                    state
                  )}`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-[#746B85]">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFF8EC] border border-[#E7DFFF]">
              <span className="line-through">A</span> Out
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E8F9F8] text-[#20ABA5] border border-[#28C7C0]/40">
              ● Cow
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FFEBEB] text-[#FF6B6B] border border-[#FF6B6B]/40">
              ● Bull
            </span>
          </div>

          {/* Quick Notes */}
          <div>
            <label htmlFor="quick-notes" className="block text-[11px] font-bold text-[#30264A] mb-1">
              Quick Notes
            </label>
            <textarea
              id="quick-notes"
              rows={2}
              value={quickNotes}
              onChange={(e) => onQuickNotesChange(e.target.value)}
              placeholder="Write down letter ideas or clues (e.g. C is 1st spot)..."
              className="w-full rounded-xl border-2 border-[#E7DFFF] bg-[#FFF8EC]/60 px-3 py-2 text-xs text-[#30264A] placeholder:text-[#746B85]/60 focus:border-[#7047EB] focus:bg-white focus:outline-none resize-none transition-colors"
            />
          </div>
        </div>
      )}
    </div>
  );
};
