import { useState } from 'react';
import { CheckCircle2, Clock, Cog, RotateCcw } from 'lucide-react';
import type { GameSettings } from '../../types/game';
import { soundFx } from '../../utils/soundFx';

interface World08Props {
  settings: GameSettings;
  onComplete: (score: number) => void;
}

interface EraNode {
  year: string;
  osTitle: string;
  scene: string;
  artifactId: string;
  artifactName: string;
  correctOrderIndex: number;
}

const ERAS: EraNode[] = [
  {
    year: '1984',
    osTitle: 'Chrono-DOS 1.0',
    scene:
      'A glowing amber CRT desk hums inside a brass workshop. Tucked beside a floppy drive sits a lost relic.',
    artifactId: 'floppy',
    artifactName: '3.5" Floppy Diskette',
    correctOrderIndex: 0,
  },
  {
    year: '2005',
    osTitle: 'AeroGlass OS',
    scene:
      'Early web browsers and MP3 playlists spin across a beige desktop monitor. An iconic relic blinks on the dock.',
    artifactId: 'browser',
    artifactName: 'Tab-Zero Web Disc',
    correctOrderIndex: 1,
  },
  {
    year: '2050',
    osTitle: 'Spatial AI-OS',
    scene:
      'Floating holographic parchment windows orbit a warm clockwork core. A neural relic awaits recovery.',
    artifactId: 'neural-core',
    artifactName: 'Quantum Prompt Crystal',
    correctOrderIndex: 2,
  },
];

export function World08TimeTravelOS({ settings, onComplete }: World08Props) {
  const [activeYear, setActiveYear] = useState<string>('1984');
  const [collected, setCollected] = useState<string[]>([]);
  const [timelineOrder, setTimelineOrder] = useState<string[]>([]);
  const [repaired, setRepaired] = useState(false);
  const [log, setLog] = useState(
    'Step 1: Jump to 1984, 2005, and 2050 to recover all 3 lost timeline artifacts.'
  );

  const era = ERAS.find((e) => e.year === activeYear) ?? ERAS[0];
  const hasCurrentArtifact = collected.includes(era.artifactId);

  const collectArtifact = () => {
    if (hasCurrentArtifact) return;
    soundFx.pickup(settings.soundEnabled);
    const next = [...collected, era.artifactId];
    setCollected(next);
    if (next.length === 3) {
      setLog(
        'All 3 artifacts recovered! Step 2: Click them in chronological order (oldest → newest) to repair the timeline!'
      );
    } else {
      setLog(`Recovered ${era.artifactName} from ${era.year}! Jump to another era.`);
    }
  };

  const placeArtifactInOrder = (artifactId: string) => {
    if (repaired || timelineOrder.includes(artifactId)) return;
    const expected = ERAS[timelineOrder.length];
    if (expected.artifactId === artifactId) {
      soundFx.pickup(settings.soundEnabled);
      const nextOrder = [...timelineOrder, artifactId];
      setTimelineOrder(nextOrder);
      if (nextOrder.length === 3) {
        setRepaired(true);
        setLog('Timeline 1984 → 2005 → 2050 synchronized! Chrono-OS fully repaired!');
        onComplete(100);
      } else {
        setLog(`Locked ${expected.year} into the timeline! Pick the next era artifact.`);
      }
    } else {
      soundFx.error(settings.soundEnabled);
      setLog('Chronological mismatch! Start from 1984, then 2005, then 2050.');
    }
  };

  const resetOs = () => {
    setActiveYear('1984');
    setCollected([]);
    setTimelineOrder([]);
    setRepaired(false);
    setLog('Chrono-OS rebooted! Recover the 3 era artifacts and arrange them in order.');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
          <Clock className="h-3.5 w-3.5" />
          RELICS {collected.length}/3 · TIMELINE {timelineOrder.length}/3
        </span>
        <button
          type="button"
          onClick={resetOs}
          className="inline-flex items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] px-2.5 py-1 text-xs text-[#66584D] dark:text-[#C8BCB0]"
        >
          <RotateCcw className="h-3 w-3" /> Reboot
        </button>
      </div>

      {/* Steampunk Era Switcher Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {ERAS.map((e) => {
          const isCurrent = e.year === activeYear;
          const grabbed = collected.includes(e.artifactId);
          return (
            <button
              key={e.year}
              type="button"
              onClick={() => {
                soundFx.click(settings.soundEnabled);
                setActiveYear(e.year);
              }}
              className={`rounded-xl border-2 p-3 text-center transition-all ${
                isCurrent
                  ? 'border-[#B86F52] bg-[#E5D6C3] dark:border-[#C98264] dark:bg-[#3A2C23]'
                  : 'border-[#CBBBA8] bg-[#F3EBDD] dark:border-[#4A3B31] dark:bg-[#292019]'
              }`}
            >
              <div className="flex items-center justify-center gap-1">
                <span className="font-pixel text-xs text-[#352820] dark:text-[#F3EBDD]">
                  {e.year}
                </span>
                {grabbed && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#747A52] dark:text-[#9BA378]" />
                )}
              </div>
              <p className="mt-1 text-[10px] text-[#817467] dark:text-[#B8AA9B]">
                {e.osTitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Retro Steampunk OS Window */}
      <div className="rounded-2xl border-2 border-[#CBBBA8] dark:border-[#4A3B31] bg-[#211A16] text-[#F3EBDD] overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#4A3B31] bg-[#30251D] px-4 py-2">
          <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-[#D9A05B]">
            <Cog className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '8s' }} />
            {era.osTitle} — YEAR {era.year}
          </span>
          <span className="font-pixel text-[9px] text-[#9BA378]">CHRONO DESK</span>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <p className="text-sm text-[#E5D6C3] leading-relaxed">{era.scene}</p>

          <button
            type="button"
            disabled={hasCurrentArtifact}
            onClick={collectArtifact}
            className={`min-h-[44px] w-full sm:w-auto rounded-xl px-4 py-2.5 font-pixel text-[10px] tracking-wider transition-colors ${
              hasCurrentArtifact
                ? 'bg-[#747A52]/30 text-[#9BA378]'
                : 'bg-[#B86F52] text-[#FAF6EF] hover:bg-[#A66045]'
            }`}
          >
            {hasCurrentArtifact
              ? `RECOVERED: ${era.artifactName.toUpperCase()}`
              : `RECOVER ${era.artifactName.toUpperCase()}`}
          </button>
        </div>
      </div>

      {/* Step 2: Chronological Repair Dock */}
      {collected.length === 3 && (
        <div className="rounded-xl border-2 border-[#747A52] dark:border-[#9BA378] bg-[#E5D6C3]/75 dark:bg-[#292019] p-4 space-y-3">
          <p className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378]">
            TIMELINE REPAIR BAY · CLICK OLDEST TO NEWEST
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[ERAS[2], ERAS[0], ERAS[1]].map((item) => {
              const placedIdx = timelineOrder.indexOf(item.artifactId);
              return (
                <button
                  key={item.artifactId}
                  type="button"
                  disabled={placedIdx !== -1}
                  onClick={() => placeArtifactInOrder(item.artifactId)}
                  className={`min-h-[48px] rounded-xl border-2 px-3 py-2 text-xs font-semibold transition-all ${
                    placedIdx !== -1
                      ? 'border-[#747A52] bg-[#747A52] text-[#FAF6EF] dark:bg-[#9BA378] dark:text-[#211A16]'
                      : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52]'
                  }`}
                >
                  {item.artifactName}
                  {placedIdx !== -1 ? ` (#${placedIdx + 1})` : ''}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <p className="rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
        {log}
      </p>
    </div>
  );
}
