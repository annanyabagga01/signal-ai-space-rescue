export type ScreenMode = 'HUB' | 'WORLD_MAP' | 'WORLD_STAGE' | 'PROFILE';

export type WorldId =
  | 'truecompanion'
  | 'cineflix'
  | 'soan-booth'
  | 'neobharat-2050'
  | 'safenest-ai'
  | 'smartexit'
  | 'translatorbuddy'
  | 'timetravelos'
  | 'signal-ai'
  | 'portfolio-exe';

export type HairStyle = 'wavy' | 'bun' | 'bob' | 'spiky';
export type OutfitPalette = 'terracotta' | 'olive' | 'espresso' | 'sand' | 'sage';
export type AccessoryType = 'glasses' | 'crown' | 'beret' | 'headset' | 'none';
export type SkinTone = 'warm' | 'golden' | 'deep';

export interface AvatarConfig {
  hairStyle: HairStyle;
  outfit: OutfitPalette;
  accessory: AccessoryType;
  skinTone: SkinTone;
}

export interface WorldDefinition {
  id: WorldId;
  worldNumber: string;
  worldTitle: string;
  projectName: string;
  biomeLabel: string;
  tagline: string;
  description: string;
  questObjective: string;
  technologies: string[];
  highlights: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  xpReward: number;
  collectibleId: string;
  collectibleName: string;
  collectibleDesc: string;
  achievementId: string;
  // Coordinates on the 1800x1120 pixel world map canvas
  mapX: number;
  mapY: number;
  islandPalette: {
    ground: string;
    rim: string;
    accent: string;
    detail: string;
  };
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
  icon: string;
}

export interface GameSettings {
  soundEnabled: boolean;
  showTouchControls: 'auto' | 'always' | 'off';
}

export interface GameProgressState {
  xp: number;
  completedWorlds: WorldId[];
  worldBestScores: Partial<Record<WorldId, number>>;
  unlockedAchievements: string[];
  collectibles: string[];
  dailyClaimedDate: string | null;
  avatar: AvatarConfig;
  settings: GameSettings;
}

export interface SkillEntry {
  id: string;
  name: string;
  category: 'Frontend' | 'AI & Code' | 'Craft';
  level: number;
  maxLevel: number;
  description: string;
}

export interface ContactPortal {
  id: 'email' | 'github' | 'linkedin' | 'telegram';
  label: string;
  handle: string;
  href: string;
  external: boolean;
}
