import { playTone } from '../../utils/soundFx';

export interface PlanetDecor {
  x: number;
  y: number;
  radius: number;
  color: string;
  bandColor: string;
  craterColor: string;
  hasRing?: boolean;
  ringColor?: string;
}

export interface SpaceMission {
  id: number;
  code: string;
  name: string;
  galaxy: string;
  objective: string;
  difficulty: 'Beginner' | 'Easy' | 'Moderate' | 'Challenging' | 'Master';
  astronautCount: number;
  asteroidCount: number;
  asteroidSpeed: number;
  starCount: number;
  fuelCount: number;
  energyCount: number;
  worldW: number;
  worldH: number;
  palette: {
    bgTop: string;
    bgBottom: string;
    nebulaA: string;
    nebulaB: string;
    starTint: string;
    accent: string;
  };
  planets: PlanetDecor[];
}

export const SPACE_MISSIONS: SpaceMission[] = [
  {
    id: 1,
    code: 'M-01',
    name: 'Amber Orbit',
    galaxy: 'Terracotta Nebula',
    objective: 'Follow SOS pings, rescue 2 stranded astronauts, and dock at the Rescue Station.',
    difficulty: 'Beginner',
    astronautCount: 2,
    asteroidCount: 5,
    asteroidSpeed: 24,
    starCount: 7,
    fuelCount: 4,
    energyCount: 3,
    worldW: 1120,
    worldH: 760,
    palette: {
      bgTop: '#1E1614',
      bgBottom: '#2B1F1B',
      nebulaA: 'rgba(184, 111, 82, 0.22)',
      nebulaB: 'rgba(217, 164, 100, 0.16)',
      starTint: '#F3EBDD',
      accent: '#C98264',
    },
    planets: [
      {
        x: 840,
        y: 220,
        radius: 62,
        color: '#B86F52',
        bandColor: '#C98264',
        craterColor: '#8E4E37',
        hasRing: true,
        ringColor: '#E5D6C3',
      },
      {
        x: 240,
        y: 590,
        radius: 34,
        color: '#747A52',
        bandColor: '#9BA378',
        craterColor: '#565C3B',
      },
    ],
  },
  {
    id: 2,
    code: 'M-02',
    name: 'Emerald Drift',
    galaxy: 'Olive Asteroid Belt',
    objective: 'Weave through the Olive Belt to rescue 3 astronauts and collect drifting stars.',
    difficulty: 'Easy',
    astronautCount: 3,
    asteroidCount: 8,
    asteroidSpeed: 34,
    starCount: 9,
    fuelCount: 4,
    energyCount: 4,
    worldW: 1220,
    worldH: 820,
    palette: {
      bgTop: '#171C17',
      bgBottom: '#252B21',
      nebulaA: 'rgba(116, 122, 82, 0.24)',
      nebulaB: 'rgba(184, 111, 82, 0.15)',
      starTint: '#FAF6EF',
      accent: '#9BA378',
    },
    planets: [
      {
        x: 360,
        y: 210,
        radius: 56,
        color: '#747A52',
        bandColor: '#9BA378',
        craterColor: '#4F5538',
        hasRing: true,
        ringColor: '#D4B68A',
      },
      {
        x: 980,
        y: 620,
        radius: 44,
        color: '#C98264',
        bandColor: '#E0A88A',
        craterColor: '#93543B',
      },
    ],
  },
  {
    id: 3,
    code: 'M-03',
    name: 'Solar Dust Sea',
    galaxy: 'Ochre Expanse',
    objective: 'Navigate brisk meteor streams to bring 3 explorers safely home.',
    difficulty: 'Moderate',
    astronautCount: 3,
    asteroidCount: 10,
    asteroidSpeed: 46,
    starCount: 10,
    fuelCount: 5,
    energyCount: 4,
    worldW: 1300,
    worldH: 860,
    palette: {
      bgTop: '#221712',
      bgBottom: '#332219',
      nebulaA: 'rgba(217, 160, 91, 0.22)',
      nebulaB: 'rgba(184, 111, 82, 0.18)',
      starTint: '#FEF3C7',
      accent: '#E0A458',
    },
    planets: [
      {
        x: 640,
        y: 260,
        radius: 68,
        color: '#C88B4B',
        bandColor: '#E2B478',
        craterColor: '#96612D',
        hasRing: true,
        ringColor: '#F3EBDD',
      },
      {
        x: 1040,
        y: 210,
        radius: 28,
        color: '#A08B78',
        bandColor: '#CBBBA8',
        craterColor: '#756252',
      },
    ],
  },
  {
    id: 4,
    code: 'M-04',
    name: 'Twilight Horizon',
    galaxy: 'Amethyst Rift',
    objective: 'Track faint SOS beacons across the Rift and rescue 4 stranded astronauts.',
    difficulty: 'Challenging',
    astronautCount: 4,
    asteroidCount: 12,
    asteroidSpeed: 56,
    starCount: 12,
    fuelCount: 5,
    energyCount: 5,
    worldW: 1380,
    worldH: 900,
    palette: {
      bgTop: '#1B141E',
      bgBottom: '#2A1E2E',
      nebulaA: 'rgba(154, 108, 168, 0.24)',
      nebulaB: 'rgba(184, 111, 82, 0.16)',
      starTint: '#F3EBDD',
      accent: '#C79CD4',
    },
    planets: [
      {
        x: 980,
        y: 260,
        radius: 64,
        color: '#7E5A8A',
        bandColor: '#A982B5',
        craterColor: '#563961',
        hasRing: true,
        ringColor: '#E5D6C3',
      },
      {
        x: 310,
        y: 670,
        radius: 42,
        color: '#B86F52',
        bandColor: '#D6997E',
        craterColor: '#854933',
      },
    ],
  },
  {
    id: 5,
    code: 'M-05',
    name: 'Crown of Stars',
    galaxy: 'Golden Galaxy Core',
    objective: 'Master the dense galactic core: rescue all 5 astronauts and return to base.',
    difficulty: 'Master',
    astronautCount: 5,
    asteroidCount: 14,
    asteroidSpeed: 64,
    starCount: 14,
    fuelCount: 6,
    energyCount: 5,
    worldW: 1460,
    worldH: 940,
    palette: {
      bgTop: '#1B1410',
      bgBottom: '#2E1E16',
      nebulaA: 'rgba(224, 164, 88, 0.25)',
      nebulaB: 'rgba(116, 122, 82, 0.18)',
      starTint: '#FFF6E0',
      accent: '#E8B666',
    },
    planets: [
      {
        x: 740,
        y: 440,
        radius: 74,
        color: '#B86F52',
        bandColor: '#E8B666',
        craterColor: '#7C422C',
        hasRing: true,
        ringColor: '#FAF6EF',
      },
      {
        x: 1180,
        y: 220,
        radius: 36,
        color: '#747A52',
        bandColor: '#9BA378',
        craterColor: '#4E5337',
      },
    ],
  },
];

export interface SpaceRescueSave {
  unlockedMission: number;
  completedMissions: number[];
  bestStars: Record<number, number>;
  totalRescued: number;
  muted: boolean;
}

const SAVE_KEY = 'signal-ai-space-rescue-save-v1';

const DEFAULT_SAVE: SpaceRescueSave = {
  unlockedMission: 1,
  completedMissions: [],
  bestStars: {},
  totalRescued: 0,
  muted: false,
};

export function loadSpaceRescueSave(): SpaceRescueSave {
  if (typeof window === 'undefined') return DEFAULT_SAVE;
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return DEFAULT_SAVE;
    const parsed = JSON.parse(raw) as Partial<SpaceRescueSave>;
    return {
      unlockedMission: Math.max(1, Math.min(SPACE_MISSIONS.length, parsed.unlockedMission ?? 1)),
      completedMissions: Array.isArray(parsed.completedMissions)
        ? parsed.completedMissions
        : [],
      bestStars: parsed.bestStars && typeof parsed.bestStars === 'object' ? parsed.bestStars : {},
      totalRescued: parsed.totalRescued ?? 0,
      muted: Boolean(parsed.muted),
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

export function saveSpaceRescueSave(data: SpaceRescueSave): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

export const spaceSfx = {
  rescue: (on: boolean) => {
    playTone(on, 523.25, 0.09, 'triangle', 0.08, 0);
    playTone(on, 659.25, 0.09, 'triangle', 0.08, 0.07);
    playTone(on, 987.77, 0.14, 'triangle', 0.09, 0.14);
  },
  pickupStar: (on: boolean) => {
    playTone(on, 740, 0.07, 'triangle', 0.07, 0);
    playTone(on, 1046.5, 0.11, 'triangle', 0.07, 0.05);
  },
  pickupFuel: (on: boolean) => {
    playTone(on, 440, 0.08, 'sine', 0.07, 0);
    playTone(on, 587.33, 0.11, 'sine', 0.07, 0.06);
  },
  boost: (on: boolean) => {
    playTone(on, 240, 0.09, 'sawtooth', 0.04, 0);
  },
  ping: (on: boolean) => {
    playTone(on, 880, 0.07, 'sine', 0.06, 0);
    playTone(on, 1174.66, 0.1, 'sine', 0.05, 0.06);
  },
  hit: (on: boolean) => {
    playTone(on, 165, 0.13, 'sawtooth', 0.09, 0);
    playTone(on, 110, 0.14, 'square', 0.06, 0.05);
  },
  missionComplete: (on: boolean) => {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) =>
      playTone(on, freq, 0.16, 'triangle', 0.09, i * 0.085)
    );
  },
};
