import React from 'react';

export type MascotMood = 'idle' | 'wave' | 'react' | 'celebrate' | 'puzzled';

interface MascotProps {
  mood?: MascotMood;
  className?: string;
  size?: number;
}

/**
 * Barnaby the Bull (Bulls = Coral Red #FF6B6B, Correct Letter & Exact Position)
 * Vivid, cheerful cartoon detective bull with sunny yellow horns and coral-red bowtie badge.
 */
export const BullMascot: React.FC<MascotProps> = ({
  mood = 'idle',
  className = '',
  size = 72,
}) => {
  const getAnimationClass = () => {
    switch (mood) {
      case 'react':
        return 'animate-bounce';
      case 'celebrate':
        return 'animate-[bounce_0.6s_infinite]';
      case 'puzzled':
        return 'animate-[spin_3s_ease-in-out_infinite]';
      case 'wave':
        return 'animate-pulse';
      default:
        return 'hover:scale-105 transition-transform';
    }
  };

  const isHappy = mood === 'react' || mood === 'celebrate';
  const isPuzzled = mood === 'puzzled';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${getAnimationClass()} ${className}`}
      style={{ width: size, height: size }}
      title="Barnaby the Bull: Correct letter in the exact position (Bull)"
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        <ellipse cx="50" cy="94" rx="28" ry="5" fill="#7047EB" opacity="0.15" />
        <path
          d="M 28 75 Q 16 78 20 66"
          stroke="#4C3D6D"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="20" cy="65" r="3.5" fill="#FF6B6B" />
        <path
          d="M 32 36 C 24 22 14 26 12 18 C 19 19 28 26 36 32"
          fill="#FFD166"
          stroke="#E5A610"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M 68 36 C 76 22 86 26 88 18 C 81 19 72 26 64 32"
          fill="#FFD166"
          stroke="#E5A610"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <ellipse cx="26" cy="42" rx="9" ry="5" transform="rotate(-20 26 42)" fill="#30264A" />
        <ellipse cx="26" cy="42" rx="6" ry="3" transform="rotate(-20 26 42)" fill="#FFAAA6" />
        <ellipse cx="74" cy="42" rx="9" ry="5" transform="rotate(20 74 42)" fill="#30264A" />
        <ellipse cx="74" cy="42" rx="6" ry="3" transform="rotate(20 74 42)" fill="#FFAAA6" />
        <path
          d="M 30 52 C 30 46 70 46 70 52 L 72 84 C 72 88 68 91 63 91 L 37 91 C 32 91 28 88 28 84 Z"
          fill="#30264A"
          stroke="#201933"
          strokeWidth="1.5"
        />
        <ellipse cx="50" cy="74" rx="14" ry="12" fill="#4C3D6D" />
        <ellipse cx="50" cy="46" rx="24" ry="20" fill="#403260" stroke="#30264A" strokeWidth="1.5" />
        {isHappy ? (
          <>
            <path d="M 39 42 Q 42 37 45 42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 55 42 Q 58 37 61 42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </>
        ) : isPuzzled ? (
          <>
            <circle cx="42" cy="42" r="3.5" fill="#FFFFFF" />
            <circle cx="42" cy="41" r="1.5" fill="#30264A" />
            <circle cx="58" cy="42" r="3.5" fill="#FFFFFF" />
            <circle cx="58" cy="43" r="1.5" fill="#30264A" />
            <path d="M 38 36 L 46 37" stroke="#FFD166" strokeWidth="2" strokeLinecap="round" />
            <path d="M 54 37 L 62 35" stroke="#FFD166" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="42" cy="42" r="3.5" fill="#FFFFFF" />
            <circle cx="42.5" cy="42" r="1.8" fill="#30264A" />
            <circle cx="58" cy="42" r="3.5" fill="#FFFFFF" />
            <circle cx="58.5" cy="42" r="1.8" fill="#30264A" />
          </>
        )}
        <rect x="37" y="49" width="26" height="14" rx="7" fill="#FFAAA6" stroke="#FF6B6B" strokeWidth="1" />
        <circle cx="44" cy="56" r="2.2" fill="#30264A" />
        <circle cx="56" cy="56" r="2.2" fill="#30264A" />
        <path d="M 46 61 A 4 4 0 0 0 54 61" stroke="#FFD166" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Coral-red bowtie */}
        <path d="M 50 67 L 40 62 L 40 72 Z" fill="#FF6B6B" />
        <path d="M 50 67 L 60 62 L 60 72 Z" fill="#FF6B6B" />
        <circle cx="50" cy="67" r="3" fill="#FFD166" />
        {isHappy && (
          <g fill="#FFD166">
            <circle cx="18" cy="30" r="2.5" />
            <circle cx="82" cy="28" r="2.5" />
          </g>
        )}
      </svg>
    </div>
  );
};

/**
 * Clara the Cow (Cows = Turquoise #28C7C0, Correct Letter & Wrong Position)
 * Friendly white spotted cow with soft pink muzzle and turquoise bell collar.
 */
export const CowMascot: React.FC<MascotProps> = ({
  mood = 'idle',
  className = '',
  size = 72,
}) => {
  const getAnimationClass = () => {
    switch (mood) {
      case 'react':
        return 'animate-bounce';
      case 'celebrate':
        return 'animate-[bounce_0.6s_infinite]';
      case 'puzzled':
        return 'animate-[spin_3s_ease-in-out_infinite]';
      case 'wave':
        return 'animate-pulse';
      default:
        return 'hover:scale-105 transition-transform';
    }
  };

  const isHappy = mood === 'react' || mood === 'celebrate';
  const isPuzzled = mood === 'puzzled';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${getAnimationClass()} ${className}`}
      style={{ width: size, height: size }}
      title="Clara the Cow: Correct letter in the wrong position (Cow)"
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-sm"
      >
        <ellipse cx="50" cy="94" rx="28" ry="5" fill="#28C7C0" opacity="0.18" />
        <path d="M 72 74 Q 84 76 80 64" stroke="#746B85" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="80" cy="63" r="3.5" fill="#28C7C0" />
        <path d="M 38 30 C 35 20 39 17 42 20 L 43 30 Z" fill="#FFD166" stroke="#E5A610" strokeWidth="1.2" />
        <path d="M 62 30 C 65 20 61 17 58 20 L 57 30 Z" fill="#FFD166" stroke="#E5A610" strokeWidth="1.2" />
        <ellipse cx="26" cy="40" rx="10" ry="5" transform="rotate(-18 26 40)" fill="#FFFFFF" stroke="#E7DFFF" strokeWidth="1.5" />
        <ellipse cx="26" cy="40" rx="6" ry="2.8" transform="rotate(-18 26 40)" fill="#FFAAA6" />
        <ellipse cx="74" cy="40" rx="10" ry="5" transform="rotate(18 74 40)" fill="#FFFFFF" stroke="#E7DFFF" strokeWidth="1.5" />
        <ellipse cx="74" cy="40" rx="6" ry="2.8" transform="rotate(18 74 40)" fill="#FFAAA6" />
        <path
          d="M 30 52 C 30 46 70 46 70 52 L 72 84 C 72 88 68 91 63 91 L 37 91 C 32 91 28 88 28 84 Z"
          fill="#FFFFFF"
          stroke="#D7CEF5"
          strokeWidth="1.8"
        />
        <ellipse cx="38" cy="76" rx="7" ry="6" fill="#28C7C0" opacity="0.35" />
        <ellipse cx="62" cy="80" rx="6" ry="5" fill="#30264A" opacity="0.22" />
        <ellipse cx="50" cy="45" rx="23" ry="19" fill="#FFFFFF" stroke="#D7CEF5" strokeWidth="1.8" />
        <ellipse cx="60" cy="39" rx="7.5" ry="9" transform="rotate(-12 60 39)" fill="#28C7C0" opacity="0.88" />
        {isHappy ? (
          <>
            <path d="M 39 41 Q 42 36 45 41" stroke="#30264A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M 55 41 Q 58 36 61 41" stroke="#30264A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </>
        ) : isPuzzled ? (
          <>
            <circle cx="42" cy="41" r="3" fill="#30264A" />
            <circle cx="58" cy="41" r="3" fill="#30264A" />
            <circle cx="42.8" cy="40" r="1" fill="#FFFFFF" />
            <circle cx="58.8" cy="40" r="1" fill="#FFFFFF" />
          </>
        ) : (
          <>
            <circle cx="42" cy="41" r="3" fill="#30264A" />
            <circle cx="43" cy="40" r="1" fill="#FFFFFF" />
            <circle cx="58" cy="41" r="3" fill="#30264A" />
            <circle cx="59" cy="40" r="1" fill="#FFFFFF" />
          </>
        )}
        <rect x="37" y="48" width="26" height="14" rx="7" fill="#FFD1DC" stroke="#FFAAA6" strokeWidth="1" />
        <circle cx="44" cy="55" r="2" fill="#30264A" />
        <circle cx="56" cy="55" r="2" fill="#30264A" />
        {/* Turquoise bell collar */}
        <path d="M 34 62 Q 50 70 66 62 L 66 67 Q 50 75 34 67 Z" fill="#28C7C0" />
        <circle cx="50" cy="70" r="5" fill="#FFD166" stroke="#E5A610" strokeWidth="1.2" />
        {isHappy && (
          <g fill="#28C7C0">
            <circle cx="18" cy="28" r="2.5" />
            <circle cx="82" cy="26" r="2.5" />
          </g>
        )}
      </svg>
    </div>
  );
};

interface MascotDuoBannerProps {
  bullMood?: MascotMood;
  cowMood?: MascotMood;
  speechText?: string;
  onDismissSpeech?: () => void;
  onTapMascot?: () => void;
  compact?: boolean;
}

/**
 * Mascot Duo Banner:
 * Displays Barnaby the Bull and Clara the Cow standing together,
 * within a bright white card with lavender borders and cheerful speech bubble.
 */
export const MascotDuoBanner: React.FC<MascotDuoBannerProps> = ({
  bullMood = 'idle',
  cowMood = 'idle',
  speechText,
  onDismissSpeech,
  onTapMascot,
  compact = false,
}) => {
  return (
    <div className="relative w-full rounded-2xl bg-white border-2 border-[#E7DFFF] p-3 sm:p-4 shadow-md shadow-[#7047EB]/5 transition-all duration-300">
      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onTapMascot}
          className="flex items-center gap-2 sm:gap-3 shrink-0 p-1.5 rounded-2xl hover:bg-[#FFF8EC] transition-colors cursor-pointer group focus-visible:ring-2 focus-visible:ring-[#7047EB] focus:outline-none"
          title="Click to interact with Barnaby & Clara"
          aria-label="Interact with Barnaby the Bull and Clara the Cow"
        >
          <div className="flex flex-col items-center">
            <BullMascot mood={bullMood} size={compact ? 54 : 66} />
            <span className="text-[11px] font-bold text-[#FF6B6B] -mt-1 font-sans flex items-center gap-0.5">
              <span>Barnaby</span>
              <span className="text-[9px] bg-[#FFEBEB] text-[#FF6B6B] border border-[#FF6B6B]/30 px-1 rounded-md font-bold">
                Bull
              </span>
            </span>
          </div>

          <span className="text-[#FFD166] font-extrabold text-sm -mt-3 group-hover:scale-125 transition-transform">★</span>

          <div className="flex flex-col items-center">
            <CowMascot mood={cowMood} size={compact ? 54 : 66} />
            <span className="text-[11px] font-bold text-[#20ABA5] -mt-1 font-sans flex items-center gap-0.5">
              <span>Clara</span>
              <span className="text-[9px] bg-[#E8F9F8] text-[#20ABA5] border border-[#28C7C0]/40 px-1 rounded-md font-bold">
                Cow
              </span>
            </span>
          </div>
        </button>

        <div className="relative flex-1 w-full">
          <div className="relative rounded-2xl bg-[#FFF8EC] border-2 border-[#E7DFFF] p-3 text-xs sm:text-sm text-[#30264A] shadow-xs">
            <div className="hidden sm:block absolute top-1/2 -left-2 -translate-y-1/2 w-0 h-0 border-y-[6px] border-y-transparent border-r-[8px] border-r-[#E7DFFF]" />
            <div className="sm:hidden absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-x-[6px] border-x-transparent border-b-[8px] border-b-[#E7DFFF]" />

            <div className="flex items-start justify-between gap-2">
              <div className="leading-relaxed">
                {speechText ? (
                  <p className="font-semibold text-[#30264A]">{speechText}</p>
                ) : (
                  <div className="space-y-1 text-xs">
                    <p className="font-medium text-[#30264A]">
                      <strong className="text-[#FF6B6B] font-bold">Barnaby:</strong> &quot;I count <span className="text-[#FF6B6B] font-bold">Bulls</span> — right letter, right spot! 🎯&quot;
                    </p>
                    <p className="font-medium text-[#30264A]">
                      <strong className="text-[#20ABA5] font-bold">Clara:</strong> &quot;And I count <span className="text-[#20ABA5] font-bold">Cows</span> — right letter, wrong spot! 💡&quot;
                    </p>
                  </div>
                )}
              </div>

              {onDismissSpeech && (
                <button
                  type="button"
                  onClick={onDismissSpeech}
                  className="text-[#746B85] hover:text-[#30264A] hover:bg-[#E7DFFF]/40 p-1 rounded-lg text-xs shrink-0 focus-visible:ring-1 focus-visible:ring-[#7047EB]"
                  title="Dismiss tip"
                  aria-label="Dismiss mascot message"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
