import React from 'react';
import { Delete, CornerDownLeft } from 'lucide-react';
import { LetterTrackerState } from '../types/game';

interface VirtualKeyboardProps {
  onKeyPress: (char: string) => void;
  onEnter: () => void;
  onBackspace: () => void;
  keyStatusMap: Record<string, LetterTrackerState>;
  disabled?: boolean;
}

const ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({
  onKeyPress,
  onEnter,
  onBackspace,
  keyStatusMap,
  disabled = false,
}) => {
  const getKeyClass = (key: string) => {
    if (key === 'ENTER') {
      return 'bg-[#7047EB] hover:bg-[#5D35D9] active:bg-[#4C28C7] text-white border-[#7047EB] px-2.5 sm:px-4 shadow-sm shadow-[#7047EB]/25 font-extrabold';
    }
    if (key === 'BACK') {
      return 'bg-[#FFEBEB] hover:bg-[#FFDADA] active:bg-[#FFC7C7] text-[#FF6B6B] border-[#FF6B6B]/40 px-2.5 sm:px-3.5';
    }

    const status = keyStatusMap[key];
    switch (status) {
      case 'bull':
        return 'bg-[#FFEBEB] border-[#FF6B6B] text-[#FF6B6B] font-extrabold hover:bg-[#FFDADA]';
      case 'cow':
        return 'bg-[#E8F9F8] border-[#28C7C0] text-[#20ABA5] font-extrabold hover:bg-[#D4F3F1]';
      case 'eliminated':
        return 'bg-[#F3EEF8] border-[#E7DFFF] text-[#746B85]/50 opacity-55 line-through';
      default:
        return 'bg-white border-[#E7DFFF] text-[#30264A] hover:bg-[#F2EEFF] hover:border-[#7047EB]/40 active:bg-[#E7DFFF] shadow-xs';
    }
  };

  return (
    <div className="w-full max-w-md mx-auto select-none space-y-1.5 sm:space-y-2">
      {ROWS.map((row, rowIdx) => (
        <div key={rowIdx} className="flex items-center justify-center gap-1 sm:gap-1.5">
          {row.map((key) => {
            const isAction = key === 'ENTER' || key === 'BACK';
            return (
              <button
                key={key}
                type="button"
                disabled={disabled}
                onClick={() => {
                  if (key === 'ENTER') onEnter();
                  else if (key === 'BACK') onBackspace();
                  else onKeyPress(key);
                }}
                aria-label={key === 'BACK' ? 'Backspace' : key === 'ENTER' ? 'Submit guess' : key}
                className={`touch-manipulation flex h-11 sm:h-12 items-center justify-center rounded-xl border-2 font-mono text-xs sm:text-sm font-bold transition-all active:scale-95 disabled:opacity-45 disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-[#7047EB] focus:outline-none ${
                  isAction ? 'flex-[1.55] min-w-[46px]' : 'flex-1 min-w-[26px] max-w-[42px]'
                } ${getKeyClass(key)}`}
              >
                {key === 'BACK' ? (
                  <Delete className="h-4 w-4 sm:h-5 sm:w-5" />
                ) : key === 'ENTER' ? (
                  <span className="flex items-center gap-1">
                    <span className="text-[11px] sm:text-xs">GO</span>
                    <CornerDownLeft className="h-3.5 w-3.5" />
                  </span>
                ) : (
                  key
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};
