import type { ProjectEmblemId } from '../data/portfolioData';

interface ProjectEmblemProps {
  emblem: ProjectEmblemId;
  variant?: 'cream' | 'beige';
}

export function ProjectEmblem({ emblem, variant = 'cream' }: ProjectEmblemProps) {
  const surfaceClass =
    variant === 'beige'
      ? 'bg-[#F3EBDD]/70 dark:bg-[#241C16] text-[#747A52] dark:text-[#9BA378]'
      : 'bg-[#E5D6C3]/65 dark:bg-[#271E18] text-[#B86F52] dark:text-[#C98264]';

  return (
    <div
      aria-hidden="true"
      className={`relative flex h-36 sm:h-40 w-full items-center justify-center overflow-hidden rounded-t-2xl border-b border-[#CBBBA8]/80 dark:border-[#4A3B31] ${surfaceClass}`}
    >
      {/* Subtle internal pixel dot grid & warm scanlines */}
      <div className="pointer-events-none absolute inset-0 bg-pixel-grid opacity-65" />
      <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-40" />

      <svg
        viewBox="0 0 280 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-24 w-60 opacity-90 transition-transform duration-300 group-hover:scale-105"
      >
        {emblem === 'truecompanion' && (
          <>
            <rect x="64" y="24" width="152" height="72" rx="4" stroke="currentColor" strokeWidth="1.5" />
            <rect x="76" y="36" width="52" height="36" rx="2" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
            <rect x="152" y="48" width="52" height="36" rx="2" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="1.2" />
            <rect x="90" y="48" width="6" height="6" fill="currentColor" />
            <rect x="108" y="48" width="6" height="6" fill="currentColor" />
            <rect x="94" y="60" width="16" height="3" fill="currentColor" />
            <line x1="128" y1="54" x2="152" y2="66" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x="164" y="60" width="28" height="3" fill="currentColor" />
            <rect x="164" y="68" width="18" height="3" fill="currentColor" opacity="0.6" />
          </>
        )}

        {emblem === 'cineflix' && (
          <>
            <rect x="52" y="22" width="176" height="76" rx="4" stroke="currentColor" strokeWidth="1.5" />
            {[60, 82, 104, 126, 148, 170, 192, 214].map((x) => (
              <g key={x}>
                <rect x={x} y="27" width="8" height="5" fill="currentColor" opacity="0.45" />
                <rect x={x} y="88" width="8" height="5" fill="currentColor" opacity="0.45" />
              </g>
            ))}
            <polygon points="128,44 128,76 156,60" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.16" />
            <line x1="70" y1="60" x2="108" y2="60" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
            <line x1="172" y1="60" x2="210" y2="60" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
          </>
        )}

        {emblem === 'soan-booth' && (
          <>
            <rect x="70" y="20" width="140" height="80" rx="4" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="140" cy="60" r="24" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="140" cy="60" r="13" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
            <rect x="137" y="57" width="6" height="6" fill="currentColor" />
            <rect x="82" y="30" width="16" height="6" fill="currentColor" opacity="0.4" />
            <rect x="184" y="30" width="14" height="10" stroke="currentColor" strokeWidth="1.2" />
            <path d="M56 32V20H68M224 32V20H212M56 88V100H68M224 88V100H212" stroke="currentColor" strokeWidth="1.5" />
          </>
        )}

        {emblem === 'neobharat' && (
          <>
            <line x1="40" y1="92" x2="240" y2="92" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="140" cy="56" r="26" stroke="currentColor" strokeWidth="1.3" opacity="0.5" />
            <circle cx="140" cy="56" r="6" fill="currentColor" />
            {[0, 45, 90, 135].map((angle) => (
              <line
                key={angle}
                x1="140"
                y1="30"
                x2="140"
                y2="82"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.38"
                transform={`rotate(${angle} 140 56)`}
              />
            ))}
            <rect x="64" y="54" width="18" height="38" stroke="currentColor" strokeWidth="1.4" />
            <rect x="88" y="40" width="16" height="52" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.12" />
            <rect x="176" y="44" width="16" height="48" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.12" />
            <rect x="198" y="58" width="18" height="34" stroke="currentColor" strokeWidth="1.4" />
          </>
        )}

        {emblem === 'safenest' && (
          <>
            <path
              d="M140 18L188 34V62C188 82 167 96 140 104C113 96 92 82 92 62V34L140 18Z"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <path
              d="M140 30L176 42V61C176 75 160 86 140 92C120 86 104 75 104 61V42L140 30Z"
              stroke="currentColor"
              strokeWidth="1.1"
              opacity="0.55"
            />
            <rect x="136" y="48" width="8" height="22" fill="currentColor" />
            <rect x="129" y="55" width="22" height="8" fill="currentColor" />
          </>
        )}

        {emblem === 'smartexit' && (
          <>
            <rect x="76" y="22" width="76" height="76" rx="4" stroke="currentColor" strokeWidth="1.5" />
            <rect x="88" y="34" width="52" height="52" rx="2" stroke="currentColor" strokeWidth="1.1" opacity="0.45" />
            <path d="M134 60H202" stroke="currentColor" strokeWidth="2" />
            <path d="M186 44L204 60L186 76" stroke="currentColor" strokeWidth="2" />
            <rect x="102" y="56" width="8" height="8" fill="currentColor" />
          </>
        )}

        {emblem === 'translatorbuddy' && (
          <>
            <rect x="52" y="26" width="74" height="50" rx="3" stroke="currentColor" strokeWidth="1.5" />
            <rect x="154" y="44" width="74" height="50" rx="3" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.12" />
            <path d="M132 42H154M148 36L154 42L148 48" stroke="currentColor" strokeWidth="1.4" />
            <path d="M148 76H126M132 70L126 76L132 82" stroke="currentColor" strokeWidth="1.4" />
            <rect x="66" y="42" width="38" height="4" fill="currentColor" />
            <rect x="66" y="52" width="26" height="4" fill="currentColor" opacity="0.5" />
            <rect x="168" y="60" width="42" height="4" fill="currentColor" />
            <rect x="168" y="70" width="28" height="4" fill="currentColor" opacity="0.5" />
          </>
        )}

        {emblem === 'timetravelos' && (
          <>
            <rect x="56" y="20" width="144" height="72" rx="4" stroke="currentColor" strokeWidth="1.5" />
            <line x1="56" y1="34" x2="200" y2="34" stroke="currentColor" strokeWidth="1.3" />
            <rect x="63" y="25" width="4" height="4" fill="currentColor" />
            <rect x="71" y="25" width="4" height="4" fill="currentColor" opacity="0.5" />
            <rect x="104" y="42" width="120" height="58" rx="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
            <line x1="104" y1="54" x2="224" y2="54" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="164" cy="77" r="14" stroke="currentColor" strokeWidth="1.3" />
            <path d="M164 69V77L170 81" stroke="currentColor" strokeWidth="1.5" />
          </>
        )}

        {emblem === 'signal-ai' && (
          <>
            <path
              d="M36 60L52 44L64 76L78 36L92 84L106 50L118 68L130 60"
              stroke="currentColor"
              strokeWidth="1.3"
              opacity="0.45"
            />
            <rect x="134" y="24" width="12" height="72" rx="2" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.16" />
            <path
              d="M150 60C166 60 170 38 186 38C202 38 206 82 222 82C232 82 238 60 246 60"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect x="184" y="36" width="5" height="5" fill="currentColor" />
            <rect x="220" y="80" width="5" height="5" fill="currentColor" />
          </>
        )}

        {emblem === 'portfolio-exe' && (
          <>
            <rect x="60" y="22" width="160" height="76" rx="5" stroke="currentColor" strokeWidth="1.6" />
            <rect x="72" y="34" width="136" height="52" rx="3" stroke="currentColor" strokeWidth="1.1" opacity="0.48" />
            <rect x="88" y="54" width="14" height="4" fill="currentColor" />
            <rect x="93" y="49" width="4" height="14" fill="currentColor" />
            <rect x="120" y="48" width="40" height="24" rx="2" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.14" />
            <rect x="128" y="56" width="24" height="4" fill="currentColor" />
            <rect x="128" y="63" width="14" height="3" fill="currentColor" opacity="0.55" />
            <circle cx="182" cy="56" r="4" fill="currentColor" />
            <circle cx="192" cy="64" r="4" stroke="currentColor" strokeWidth="1.5" />
          </>
        )}
      </svg>
    </div>
  );
}
