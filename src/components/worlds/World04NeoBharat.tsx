import { useState } from 'react';
import { CheckCircle2, Cpu, Leaf, RotateCcw, Sun, Train } from 'lucide-react';
import type { GameSettings } from '../../types/game';
import { soundFx } from '../../utils/soundFx';

interface World04Props {
  settings: GameSettings;
  onComplete: (score: number) => void;
}

interface CityDistrict {
  id: string;
  name: string;
  sector: string;
  icon: 'sun' | 'train' | 'leaf' | 'cpu';
  mission: string;
  options: Array<{ label: string; optimal: boolean; outcome: string }>;
}

const DISTRICTS: CityDistrict[] = [
  {
    id: 'solar-lotus',
    name: 'Solar Lotus Hub',
    sector: 'Sector 01 · Clean Energy',
    icon: 'sun',
    mission:
      'Peak afternoon heat is surging across NeoBharat 2050. How do you balance the solar microgrid?',
    options: [
      {
        label: 'Route surplus rooftop solar into community thermal & battery stepwells.',
        optimal: true,
        outcome: 'Solar Lotus Hub online! Zero grid waste achieved.',
      },
      {
        label: 'Shut down public cooling stations until sunset.',
        optimal: false,
        outcome: 'Citizens need cool transit plazas! Try a renewable storage approach.',
      },
    ],
  },
  {
    id: 'hyper-rail',
    name: 'Vande Eco-Rail',
    sector: 'Sector 02 · Smart Mobility',
    icon: 'train',
    mission:
      'Commuter demand doubled between Bengaluru & Pune corridors. Choose the smart transit upgrade:',
    options: [
      {
        label: 'Sync autonomous electric pods with solar high-speed rail timetables.',
        optimal: true,
        outcome: 'Commute times cut by 60% with zero tailpipe emissions!',
      },
      {
        label: 'Widen diesel highways through the urban forest belt.',
        optimal: false,
        outcome: 'That hurts green cover and adds congestion. Think sustainable transit!',
      },
    ],
  },
  {
    id: 'stepwell-farm',
    name: 'Vertical Stepwell Farms',
    sector: 'Sector 03 · Bio-Architecture',
    icon: 'leaf',
    mission:
      'Design a water-wise urban farm inspired by ancient Indian stepwells:',
    options: [
      {
        label: 'Pair rainwater-harvesting stepwells with AI drip-sensor terraced gardens.',
        optimal: true,
        outcome: 'Fresh produce grows year-round using 80% less water!',
      },
      {
        label: 'Import all leafy greens by air freight every morning.',
        optimal: false,
        outcome: 'Too carbon-heavy! Combine heritage water wisdom with smart sensors.',
      },
    ],
  },
  {
    id: 'digital-commons',
    name: 'Bharat Open Grid',
    sector: 'Sector 04 · Civic AI',
    icon: 'cpu',
    mission:
      'Empower rural & urban builders alike through 2050 Digital Public Infrastructure:',
    options: [
      {
        label: 'Launch multilingual voice-first AI civic portals open to every village.',
        optimal: true,
        outcome: 'All 4 NeoBharat 2050 districts illuminated and connected!',
      },
      {
        label: 'Restrict services to desktop-only English forms.',
        optimal: false,
        outcome: 'True future tech must be inclusive across languages and phones!',
      },
    ],
  },
];

const ICONS = {
  sun: Sun,
  train: Train,
  leaf: Leaf,
  cpu: Cpu,
};

export function World04NeoBharat({ settings, onComplete }: World04Props) {
  const [poweredIds, setPoweredIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string>(DISTRICTS[0].id);
  const [log, setLog] = useState<string>(
    'Select each futuristic Indian eco-district and solve its smart-city mission.'
  );

  const active = DISTRICTS.find((d) => d.id === selectedId) ?? DISTRICTS[0];
  const isPowered = poweredIds.includes(active.id);

  const chooseOption = (opt: { optimal: boolean; outcome: string }) => {
    if (isPowered) return;
    if (opt.optimal) {
      soundFx.pickup(settings.soundEnabled);
      const next = [...poweredIds, active.id];
      setPoweredIds(next);
      setLog(opt.outcome);
      if (next.length === DISTRICTS.length) {
        onComplete(100);
      } else {
        const remaining = DISTRICTS.find((d) => !next.includes(d.id));
        if (remaining) {
          window.setTimeout(() => setSelectedId(remaining.id), 600);
        }
      }
    } else {
      soundFx.error(settings.soundEnabled);
      setLog(opt.outcome);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs">
        <span className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378]">
          ECO-DISTRICTS ONLINE {poweredIds.length}/{DISTRICTS.length}
        </span>
        <button
          type="button"
          onClick={() => {
            setPoweredIds([]);
            setSelectedId(DISTRICTS[0].id);
            setLog('City grid reset. Power up all 4 NeoBharat 2050 districts!');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] px-2.5 py-1 text-xs text-[#66584D] dark:text-[#C8BCB0]"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* Interactive Pixel Skyline Map */}
      <div className="rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/75 dark:bg-[#241C16] p-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {DISTRICTS.map((d) => {
            const Icon = ICONS[d.icon];
            const online = poweredIds.includes(d.id);
            const selected = d.id === active.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  soundFx.click(settings.soundEnabled);
                  setSelectedId(d.id);
                }}
                className={`relative flex flex-col items-start gap-2 rounded-xl border-2 p-3 text-left transition-all ${
                  selected
                    ? 'border-[#B86F52] bg-[#FAF6EF] dark:border-[#C98264] dark:bg-[#30251D] -translate-y-0.5'
                    : online
                    ? 'border-[#747A52] bg-[#FAF6EF]/80 dark:border-[#9BA378] dark:bg-[#292019]'
                    : 'border-[#CBBBA8] bg-[#F3EBDD]/70 dark:border-[#4A3B31] dark:bg-[#211A16]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon
                    className={`h-4 w-4 ${
                      online
                        ? 'text-[#747A52] dark:text-[#9BA378]'
                        : 'text-[#B86F52] dark:text-[#C98264]'
                    }`}
                  />
                  {online && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#747A52] dark:text-[#9BA378]" />
                  )}
                </div>
                <p className="font-display text-xs sm:text-sm font-bold text-[#352820] dark:text-[#F3EBDD]">
                  {d.name}
                </p>
                <span className="font-pixel text-[8px] text-[#817467] dark:text-[#B8AA9B]">
                  {online ? 'POWERED' : 'STANDBY'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Mission Console */}
      <div className="rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] p-4 sm:p-5">
        <p className="font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
          {active.sector.toUpperCase()}
        </p>
        <h3 className="mt-1 font-display text-lg font-bold text-[#352820] dark:text-[#F3EBDD]">
          {active.name}
        </h3>
        <p className="mt-1.5 text-sm text-[#4F3F34] dark:text-[#DDD1C4]">
          {active.mission}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5">
          {active.options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              disabled={isPowered}
              onClick={() => chooseOption(opt)}
              className={`min-h-[44px] rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors ${
                isPowered && opt.optimal
                  ? 'border-[#747A52] bg-[#747A52] text-[#FAF6EF] dark:bg-[#9BA378] dark:text-[#211A16]'
                  : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <p className="rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
        {log}
      </p>
    </div>
  );
}
