import { useCallback, useEffect, useMemo, useState } from 'react';
import { UNIVERSE_DATA } from '../data/universeData';
import type {
  AchievementDef,
  AvatarConfig,
  GameProgressState,
  GameSettings,
  WorldId,
} from '../types/game';
import { soundFx } from '../utils/soundFx';

const SAVE_KEY = 'annanya-digital-universe-save-v1';

const DEFAULT_PROGRESS: GameProgressState = {
  xp: 0,
  completedWorlds: [],
  worldBestScores: {},
  unlockedAchievements: [],
  collectibles: [],
  dailyClaimedDate: null,
  avatar: {
    hairStyle: 'wavy',
    outfit: 'terracotta',
    accessory: 'glasses',
    skinTone: 'warm',
  },
  settings: {
    soundEnabled: true,
    showTouchControls: 'auto',
  },
};

function loadProgress(): GameProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<GameProgressState>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      avatar: { ...DEFAULT_PROGRESS.avatar, ...(parsed.avatar ?? {}) },
      settings: { ...DEFAULT_PROGRESS.settings, ...(parsed.settings ?? {}) },
      completedWorlds: Array.isArray(parsed.completedWorlds)
        ? parsed.completedWorlds
        : [],
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements
        : [],
      collectibles: Array.isArray(parsed.collectibles) ? parsed.collectibles : [],
      worldBestScores: parsed.worldBestScores ?? {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export function useGameProgress() {
  const [progress, setProgress] = useState<GameProgressState>(loadProgress);
  const [achievementQueue, setAchievementQueue] = useState<AchievementDef[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Auto-dismiss achievement popup after 3.8s
  useEffect(() => {
    if (achievementQueue.length === 0) return;
    const timer = window.setTimeout(() => {
      setAchievementQueue((prev) => prev.slice(1));
    }, 3800);
    return () => window.clearTimeout(timer);
  }, [achievementQueue]);

  const xpPerLevel = 250;
  const playerLevel = UNIVERSE_DATA.player.baseLevel + Math.floor(progress.xp / xpPerLevel);
  const currentLevelXp = progress.xp % xpPerLevel;
  const completionPercent = Math.round(
    (progress.completedWorlds.length / UNIVERSE_DATA.worlds.length) * 100
  );

  const enqueueAchievements = useCallback(
    (ids: string[], soundOn: boolean) => {
      const defs = ids
        .map((id) => UNIVERSE_DATA.achievements.find((a) => a.id === id))
        .filter((a): a is AchievementDef => Boolean(a));
      if (defs.length > 0) {
        soundFx.achievement(soundOn);
        setAchievementQueue((prev) => [...prev, ...defs]);
      }
    },
    []
  );

  const unlockAchievement = useCallback(
    (achievementId: string) => {
      setProgress((prev) => {
        if (prev.unlockedAchievements.includes(achievementId)) return prev;
        const def = UNIVERSE_DATA.achievements.find((a) => a.id === achievementId);
        if (!def) return prev;
        enqueueAchievements([achievementId], prev.settings.soundEnabled);
        return {
          ...prev,
          xp: prev.xp + def.xpBonus,
          unlockedAchievements: [...prev.unlockedAchievements, achievementId],
        };
      });
    },
    [enqueueAchievements]
  );

  const completeWorld = useCallback(
    (worldId: WorldId, score = 100): { xpEarned: number; firstClear: boolean } => {
      const world = UNIVERSE_DATA.worlds.find((w) => w.id === worldId);
      if (!world) return { xpEarned: 0, firstClear: false };

      let earned = 0;
      let firstClear = false;

      setProgress((prev) => {
        const alreadyCompleted = prev.completedWorlds.includes(worldId);
        firstClear = !alreadyCompleted;
        const baseXp = alreadyCompleted ? Math.round(world.xpReward * 0.25) : world.xpReward;
        const nextCompleted = alreadyCompleted
          ? prev.completedWorlds
          : [...prev.completedWorlds, worldId];
        const nextCollectibles = prev.collectibles.includes(world.collectibleId)
          ? prev.collectibles
          : [...prev.collectibles, world.collectibleId];

        const newlyUnlocked: string[] = [];
        let bonusXp = 0;

        if (!prev.unlockedAchievements.includes(world.achievementId)) {
          newlyUnlocked.push(world.achievementId);
          const def = UNIVERSE_DATA.achievements.find((a) => a.id === world.achievementId);
          bonusXp += def?.xpBonus ?? 0;
        }

        if (
          nextCompleted.length === UNIVERSE_DATA.worlds.length &&
          !prev.unlockedAchievements.includes('ach-conqueror')
        ) {
          newlyUnlocked.push('ach-conqueror');
          const conqDef = UNIVERSE_DATA.achievements.find((a) => a.id === 'ach-conqueror');
          bonusXp += conqDef?.xpBonus ?? 0;
        }

        earned = baseXp + bonusXp;

        if (newlyUnlocked.length > 0) {
          enqueueAchievements(newlyUnlocked, prev.settings.soundEnabled);
        } else {
          soundFx.victory(prev.settings.soundEnabled);
        }

        const prevBest = prev.worldBestScores[worldId] ?? 0;

        return {
          ...prev,
          xp: prev.xp + earned,
          completedWorlds: nextCompleted,
          collectibles: nextCollectibles,
          worldBestScores: {
            ...prev.worldBestScores,
            [worldId]: Math.max(prevBest, score),
          },
          unlockedAchievements: [...prev.unlockedAchievements, ...newlyUnlocked],
        };
      });

      return { xpEarned: earned || world.xpReward, firstClear };
    },
    [enqueueAchievements]
  );

  const claimDailyChallenge = useCallback(() => {
    const today = getTodayKey();
    setProgress((prev) => {
      if (prev.dailyClaimedDate === today) return prev;
      soundFx.pickup(prev.settings.soundEnabled);
      return {
        ...prev,
        xp: prev.xp + 100,
        dailyClaimedDate: today,
      };
    });
  }, []);

  const updateAvatar = useCallback((patch: Partial<AvatarConfig>) => {
    setProgress((prev) => ({
      ...prev,
      avatar: { ...prev.avatar, ...patch },
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<GameSettings>) => {
    setProgress((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      settings: prev.settings,
      avatar: prev.avatar,
    }));
    setAchievementQueue([]);
  }, []);

  const dismissAchievement = useCallback(() => {
    setAchievementQueue((prev) => prev.slice(1));
  }, []);

  const activeAchievement = achievementQueue[0] ?? null;

  const isDailyClaimed = useMemo(
    () => progress.dailyClaimedDate === getTodayKey(),
    [progress.dailyClaimedDate]
  );

  return {
    progress,
    playerLevel,
    currentLevelXp,
    xpPerLevel,
    completionPercent,
    isDailyClaimed,
    activeAchievement,
    unlockAchievement,
    completeWorld,
    claimDailyChallenge,
    updateAvatar,
    updateSettings,
    resetProgress,
    dismissAchievement,
  };
}
