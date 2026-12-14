import React, { useState } from 'react';
import { Trophy, Frown, RotateCcw, Share2, Check } from 'lucide-react';
import { GuessRecord } from '../types/game';
import { BullMascot, CowMascot } from './Mascots';

interface GameEndModalProps {
  isOpen: boolean;
  status: 'won' | 'lost';
  secretWord: string;
  guesses: GuessRecord[];
  onPlayAgain: () => void;
}

export const GameEndModal: React.FC<GameEndModalProps> = ({
  isOpen,
  status,
  secretWord,
  guesses,
  onPlayAgain,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const isWin = status === 'won';

  const handleShare = async () => {
    const header = isWin
      ? `Bulls & Cows — Solved in ${guesses.length}/8! 🐂🐄`
      : `Bulls & Cows — Missed (Word: ${secretWord}) 🐂🐄`;
    const rows = guesses.map((g, i) => `${i + 1}. 🐂${g.bulls}B  🐄${g.cows}C`).join('\n');
    const text = `${header}\n\n${rows}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#30264A]/50 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md rounded-3xl border-2 border-[#E7DFFF] bg-white p-6 shadow-2xl text-center text-[#30264A] max-h-[90vh] overflow-y-auto">
        {/* Mascot Celebration / Sympathy */}
        <div className="flex items-center justify-center gap-3 mb-2">
          <BullMascot mood={isWin ? 'celebrate' : 'puzzled'} size={68} />
          <CowMascot mood={isWin ? 'celebrate' : 'puzzled'} size={68} />
        </div>

        {/* Badge */}
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold mb-2 ${
            isWin
              ? 'bg-[#E9F9EF] text-[#36B56A] border border-[#36B56A]/40'
              : 'bg-[#FFEBEB] text-[#FF6B6B] border border-[#FF6B6B]/40'
          }`}
        >
          {isWin ? <Trophy className="h-3.5 w-3.5" /> : <Frown className="h-3.5 w-3.5" />}
          <span>{isWin ? `You Won in ${guesses.length}/8!` : 'Out of Tries!'}</span>
        </div>

        <h2 className="text-2xl font-extrabold text-[#7047EB] mb-1">
          {isWin ? 'Brilliant Deduction!' : 'So Close!'}
        </h2>
        <p className="text-xs text-[#746B85] mb-4 font-medium">
          {isWin
            ? 'Barnaby & Clara are doing their victory dance for you!'
            : 'Barnaby & Clara think you will get the next one!'}
        </p>

        {/* Secret Word Reveal */}
        <div className="mb-5 p-3.5 rounded-2xl bg-[#FFF8EC] border-2 border-[#E7DFFF]">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#746B85] mb-2">
            The Secret Word Was
          </div>
          <div className="flex items-center justify-center gap-2">
            {secretWord.split('').map((ch, idx) => (
              <span
                key={idx}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border-2 border-[#7047EB] font-mono text-xl font-extrabold text-[#7047EB] shadow-xs"
              >
                {ch}
              </span>
            ))}
          </div>
        </div>

        {/* Compact Attempt History */}
        {guesses.length > 0 && (
          <div className="mb-5 text-left max-h-40 overflow-y-auto space-y-1.5 pr-1">
            {guesses.map((g, i) => (
              <div
                key={g.id}
                className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#FFF8EC]/70 border border-[#E7DFFF] font-mono text-xs"
              >
                <span className="font-bold text-[#30264A]">
                  <span className="text-[#746B85] mr-2">{i + 1}.</span>
                  {g.word}
                </span>
                <span className="flex items-center gap-1.5 font-bold">
                  <span className="text-[#FF6B6B]">🐂 {g.bulls}B</span>
                  <span className="text-[#20ABA5]">🐄 {g.cows}C</span>
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleShare}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 text-sm font-bold rounded-xl bg-[#E8F9F8] hover:bg-[#D4F3F1] text-[#20ABA5] border-2 border-[#28C7C0]/40 transition-all active:scale-95"
          >
            {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
            <span>{copied ? 'Copied!' : 'Share Score'}</span>
          </button>

          <button
            onClick={onPlayAgain}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 text-sm font-extrabold rounded-xl bg-[#7047EB] hover:bg-[#5D35D9] text-white shadow-md shadow-[#7047EB]/25 transition-all active:scale-95"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    </div>
  );
};
