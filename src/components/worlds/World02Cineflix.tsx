import { useState } from 'react';
import { Clapperboard, RotateCcw, Sparkles, Ticket } from 'lucide-react';
import type { GameSettings } from '../../types/game';
import { soundFx } from '../../utils/soundFx';

interface World02Props {
  settings: GameSettings;
  onComplete: (score: number) => void;
}

interface CinemaPortal {
  id: number;
  portalName: string;
  filmHint: string;
  prompt: string;
  choices: string[];
  answer: string;
  funFact: string;
}

const PORTALS: CinemaPortal[] = [
  {
    id: 1,
    portalName: 'Portal I · Sci-Fi Odyssey',
    filmHint: 'Wormholes, Cooper, TARS, and time dilation across Saturn.',
    prompt: 'Which genre & iconic film match this Cineflix portal?',
    choices: [
      'Sci-Fi Drama — Interstellar',
      'Animated Musical — Coco',
      'Mystery Noir — Knives Out',
    ],
    answer: 'Sci-Fi Drama — Interstellar',
    funFact: 'Physicist Kip Thorne consulted on the black hole simulation!',
  },
  {
    id: 2,
    portalName: 'Portal II · Cozy Fantasy',
    filmHint: 'A spirited bathhouse, soot sprites, and a magical dragon named Haku.',
    prompt: 'Select the matching cinema portal:',
    choices: [
      'Action Thriller — Inception',
      'Animated Fantasy — Spirited Away',
      'Sports Biopic — Dangal',
    ],
    answer: 'Animated Fantasy — Spirited Away',
    funFact: 'Studio Ghibli animated every frame by hand with warm painterly palettes.',
  },
  {
    id: 3,
    portalName: 'Portal III · Indian Classic',
    filmHint: 'Three engineering friends questioning rote learning and chasing excellence.',
    prompt: 'Identify the genre and film behind this golden reel:',
    choices: [
      'Coming-of-Age Comedy Drama — 3 Idiots',
      'Space Opera — Dune',
      'Historical Epic — Gladiator',
    ],
    answer: 'Coming-of-Age Comedy Drama — 3 Idiots',
    funFact: 'All is well — a beloved favorite among developers and students everywhere!',
  },
  {
    id: 4,
    portalName: 'Portal IV · Mind-Bending Heist',
    filmHint: 'A spinning metal top, shared dream layers, and folding city streets.',
    prompt: 'Unlock the final Golden Ticket:',
    choices: [
      'Romantic Comedy — La La Land',
      'Sci-Fi Heist Thriller — Inception',
      'Documentary — Free Solo',
    ],
    answer: 'Sci-Fi Heist Thriller — Inception',
    funFact: 'The rotating hallway fight was filmed inside a real spinning set!',
  },
];

export function World02Cineflix({ settings, onComplete }: World02Props) {
  const [unlockedPortals, setUnlockedPortals] = useState<number[]>([]);
  const [selectedPortalId, setSelectedPortalId] = useState<number>(1);
  const [streak, setStreak] = useState<number>(0);
  const [statusMsg, setStatusMsg] = useState<string>(
    'Select any Cinema Portal below and match the film & genre to earn Golden Tickets!'
  );

  const activePortal = PORTALS.find((p) => p.id === selectedPortalId) ?? PORTALS[0];
  const isPortalCleared = unlockedPortals.includes(activePortal.id);

  const handleChoice = (choice: string) => {
    if (isPortalCleared) return;
    if (choice === activePortal.answer) {
      soundFx.pickup(settings.soundEnabled);
      const next = [...unlockedPortals, activePortal.id];
      setUnlockedPortals(next);
      setStreak((s) => s + 1);
      setStatusMsg(`Ticket Earned! ${activePortal.funFact}`);

      if (next.length === PORTALS.length) {
        onComplete(100);
      } else {
        const nextOpen = PORTALS.find((p) => !next.includes(p.id));
        if (nextOpen) {
          window.setTimeout(() => setSelectedPortalId(nextOpen.id), 650);
        }
      }
    } else {
      soundFx.error(settings.soundEnabled);
      setStreak(0);
      setStatusMsg('Not quite that reel! Read the cinematic clue and try again.');
    }
  };

  const resetGame = () => {
    setUnlockedPortals([]);
    setSelectedPortalId(1);
    setStreak(0);
    setStatusMsg('Theater curtains reset! Collect all 4 Golden Movie Tickets.');
  };

  return (
    <div className="space-y-4">
      {/* HUD Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
            <Ticket className="h-3.5 w-3.5" />
            TICKETS {unlockedPortals.length}/{PORTALS.length}
          </span>
          <span className="inline-flex items-center gap-1 font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378]">
            <Sparkles className="h-3.5 w-3.5" /> STREAK {streak}
          </span>
        </div>

        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] px-2.5 py-1 text-xs text-[#66584D] dark:text-[#C8BCB0]"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* 4 Interactive Pixel Movie Portals */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {PORTALS.map((portal) => {
          const done = unlockedPortals.includes(portal.id);
          const active = selectedPortalId === portal.id;
          return (
            <button
              key={portal.id}
              type="button"
              onClick={() => {
                soundFx.click(settings.soundEnabled);
                setSelectedPortalId(portal.id);
              }}
              className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border-2 p-3 text-center transition-all ${
                active
                  ? 'border-[#B86F52] bg-[#E5D6C3] dark:border-[#C98264] dark:bg-[#3A2C23] -translate-y-0.5'
                  : done
                  ? 'border-[#747A52]/70 bg-[#FAF6EF] dark:border-[#9BA378]/60 dark:bg-[#292019]'
                  : 'border-[#CBBBA8] bg-[#F3EBDD] dark:border-[#4A3B31] dark:bg-[#241C16]'
              }`}
            >
              <Clapperboard
                className={`h-5 w-5 ${
                  done
                    ? 'text-[#747A52] dark:text-[#9BA378]'
                    : 'text-[#B86F52] dark:text-[#C98264]'
                }`}
              />
              <span className="font-pixel text-[9px] text-[#352820] dark:text-[#F3EBDD]">
                REEL 0{portal.id}
              </span>
              <span className="text-[10px] font-medium text-[#817467] dark:text-[#B8AA9B]">
                {done ? 'TICKET ✓' : 'OPEN'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Cinema Screening Room */}
      <div className="rounded-2xl border-2 border-[#CBBBA8] dark:border-[#4A3B31] bg-[#211A16] p-5 text-[#F3EBDD] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 crt-scanlines opacity-60"
        />
        <div className="relative z-10">
          <p className="font-pixel text-[10px] tracking-widest text-[#C98264]">
            NOW SCREENING · {activePortal.portalName.toUpperCase()}
          </p>
          <p className="mt-2 font-display text-lg sm:text-xl font-bold text-[#FAF6EF]">
            “{activePortal.filmHint}”
          </p>
          <p className="mt-1.5 text-xs text-[#C8BCB0]">{activePortal.prompt}</p>

          <div className="mt-4 grid grid-cols-1 gap-2.5">
            {activePortal.choices.map((choice) => {
              const isAnswer = choice === activePortal.answer;
              return (
                <button
                  key={choice}
                  type="button"
                  disabled={isPortalCleared}
                  onClick={() => handleChoice(choice)}
                  className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all ${
                    isPortalCleared && isAnswer
                      ? 'border-[#9BA378] bg-[#747A52] text-[#FAF6EF]'
                      : 'border-[#4A3B31] bg-[#30251D] text-[#F3EBDD] hover:border-[#C98264] hover:bg-[#3B2E24]'
                  }`}
                >
                  {choice}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
        {statusMsg}
      </p>
    </div>
  );
}
