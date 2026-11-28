import { useState } from 'react';
import { CheckCircle2, Home, RotateCcw, ShieldCheck } from 'lucide-react';
import type { GameSettings } from '../../types/game';
import { soundFx } from '../../utils/soundFx';

interface World05Props {
  settings: GameSettings;
  onComplete: (score: number) => void;
}

interface SafetyScenario {
  id: number;
  zone: string;
  scene: string;
  choices: Array<{ text: string; safe: boolean; feedback: string }>;
}

const SCENARIOS: SafetyScenario[] = [
  {
    id: 1,
    zone: 'Forest Lantern Path',
    scene:
      'Dusk is falling on the village trail and a traveler’s phone battery is at 8%. Which route keeps them safest?',
    choices: [
      {
        text: 'Share live location with a trusted contact and take the well-lit Cedar Main Road to Safe House.',
        safe: true,
        feedback: 'Protection Badge #1 earned! Staying visible and connected keeps the journey safe.',
      },
      {
        text: 'Cut through the unlit ravine shortcut alone without telling anyone.',
        safe: false,
        feedback: 'Unsafe hazard spotted! Always pick well-lit routes and notify trusted contacts.',
      },
    ],
  },
  {
    id: 2,
    zone: 'Village Message Board',
    scene:
      'A stranger sends a suspicious urgent link asking for your SafeNest home passcode to "verify delivery."',
    choices: [
      {
        text: 'Never share passcodes or tap unknown links — verify directly through official channels.',
        safe: true,
        feedback: 'Protection Badge #2 earned! Digital boundaries protect physical safety too.',
      },
      {
        text: 'Reply quickly with your passcode so the package arrives faster.',
        safe: false,
        feedback: 'Phishing hazard! Legitimate helpers never ask for private passcodes.',
      },
    ],
  },
  {
    id: 3,
    zone: 'River Crossing Bridge',
    scene:
      'Heavy monsoon rain causes water to rise near the old wooden footbridge outside the sanctuary.',
    choices: [
      {
        text: 'Trigger a SafeNest weather alert for neighbors and detour via the elevated stone overpass.',
        safe: true,
        feedback: 'Protection Badge #3 earned! Community alerts protect everyone nearby.',
      },
      {
        text: 'Sprint across the flooded wooden planks before the water rises higher.',
        safe: false,
        feedback: 'Flood hazard! Moving water is unpredictable — choose the high stone bridge.',
      },
    ],
  },
  {
    id: 4,
    zone: 'Sanctuary Safe House',
    scene:
      'A traveler feels uneasy walking home late from a workshop. How should SafeNest AI assist?',
    choices: [
      {
        text: 'Activate timed check-ins, highlight open verified safe spots nearby, and keep 1-tap SOS ready.',
        safe: true,
        feedback: 'All 4 Protection Badges earned! Every villager reached SafeNest Sanctuary safely!',
      },
      {
        text: 'Turn off check-ins so the screen looks empty.',
        safe: false,
        feedback: 'Calm proactive check-ins give immediate reassurance and fast backup.',
      },
    ],
  },
];

export function World05SafeNest({ settings, onComplete }: World05Props) {
  const [step, setStep] = useState(0);
  const [badges, setBadges] = useState<number[]>([]);
  const [message, setMessage] = useState(
    'Identify unsafe hazards and guide the village traveler across all 4 checkpoints to the Safe House!'
  );

  const current = SCENARIOS[step] ?? SCENARIOS[SCENARIOS.length - 1];
  const isStepDone = badges.includes(current.id);

  const handleSelect = (choice: { safe: boolean; feedback: string }) => {
    if (isStepDone) return;
    if (choice.safe) {
      soundFx.pickup(settings.soundEnabled);
      const nextBadges = [...badges, current.id];
      setBadges(nextBadges);
      setMessage(choice.feedback);

      if (nextBadges.length === SCENARIOS.length) {
        onComplete(100);
      } else {
        window.setTimeout(() => setStep((s) => Math.min(SCENARIOS.length - 1, s + 1)), 650);
      }
    } else {
      soundFx.error(settings.soundEnabled);
      setMessage(choice.feedback);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378]">
          <ShieldCheck className="h-4 w-4" />
          PROTECTION BADGES {badges.length}/{SCENARIOS.length}
        </span>
        <button
          type="button"
          onClick={() => {
            setStep(0);
            setBadges([]);
            setMessage('Sanctuary trail reset! Guide the traveler safely home.');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] px-2.5 py-1 text-xs text-[#66584D] dark:text-[#C8BCB0]"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* Visual Village Sanctuary Progress Path */}
      <div className="rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/70 dark:bg-[#292019] p-4">
        <div className="flex items-center justify-between gap-2">
          {SCENARIOS.map((sc, idx) => {
            const cleared = badges.includes(sc.id);
            const active = idx === step;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setStep(idx)}
                className="flex flex-1 flex-col items-center gap-1.5 text-center"
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 transition-all ${
                    cleared
                      ? 'border-[#747A52] bg-[#747A52] text-[#FAF6EF] dark:border-[#9BA378] dark:bg-[#9BA378] dark:text-[#211A16]'
                      : active
                      ? 'border-[#B86F52] bg-[#FAF6EF] text-[#B86F52] dark:border-[#C98264] dark:bg-[#30251D] dark:text-[#C98264]'
                      : 'border-[#CBBBA8] bg-[#F3EBDD] text-[#817467] dark:border-[#4A3B31] dark:bg-[#211A16]'
                  }`}
                >
                  {cleared ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : idx === SCENARIOS.length - 1 ? (
                    <Home className="h-4 w-4" />
                  ) : (
                    <span className="font-pixel text-[10px]">0{sc.id}</span>
                  )}
                </div>
                <span className="hidden sm:block text-[10px] font-medium text-[#4F3F34] dark:text-[#C8BCB0]">
                  {sc.zone}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scenario Card */}
      <div className="rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] p-4 sm:p-5">
        <p className="font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
          CHECKPOINT 0{current.id} · {current.zone.toUpperCase()}
        </p>
        <p className="mt-2 font-display text-base sm:text-lg font-semibold text-[#352820] dark:text-[#F3EBDD]">
          {current.scene}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5">
          {current.choices.map((c) => (
            <button
              key={c.text}
              type="button"
              disabled={isStepDone}
              onClick={() => handleSelect(c)}
              className={`min-h-[46px] rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-medium transition-colors ${
                isStepDone && c.safe
                  ? 'border-[#747A52] bg-[#747A52] text-[#FAF6EF] dark:bg-[#9BA378] dark:text-[#211A16]'
                  : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52]'
              }`}
            >
              {c.text}
            </button>
          ))}
        </div>
      </div>

      <p className="rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
        {message}
      </p>
    </div>
  );
}
