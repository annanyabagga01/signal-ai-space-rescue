import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  Compass,
  Gift,
  Home,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { UNIVERSE_DATA } from '../data/universeData';
import type {
  AchievementDef,
  GameProgressState,
  GameSettings,
  ScreenMode,
  WorldDefinition,
  WorldId,
} from '../types/game';
import type { ThemeMode } from '../hooks/useTheme';

interface AchievementToastProps {
  achievement: AchievementDef | null;
  onDismiss: () => void;
}

export function AchievementToast({ achievement, onDismiss }: AchievementToastProps) {
  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.96 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-18 right-3 sm:right-5 z-[80] w-[calc(100vw-24px)] max-w-sm rounded-2xl border-2 border-[#B86F52] dark:border-[#C98264] bg-[#FAF6EF] dark:bg-[#30251D] p-4 shadow-2xl"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B86F52] dark:bg-[#C98264] text-[#FAF6EF] dark:text-[#211A16]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-pixel text-[10px] tracking-wider text-[#747A52] dark:text-[#9BA378]">
                ACHIEVEMENT UNLOCKED · +{achievement.xpBonus} XP
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#352820] dark:text-[#F3EBDD]">
                {achievement.title}
              </p>
              <p className="mt-0.5 text-xs text-[#66584D] dark:text-[#C8BCB0]">
                {achievement.description}
              </p>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss achievement notification"
              className="text-[#817467] hover:text-[#352820] dark:text-[#B8AA9B] dark:hover:text-[#F3EBDD]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface QuestModalProps {
  open: boolean;
  onClose: () => void;
  progress: GameProgressState;
  isDailyClaimed: boolean;
  onClaimDaily: () => void;
  onJumpToWorld: (worldId: WorldId) => void;
}

export function QuestModal({
  open,
  onClose,
  progress,
  isDailyClaimed,
  onClaimDaily,
  onJumpToWorld,
}: QuestModalProps) {
  const dayIndex = new Date().getDate() % UNIVERSE_DATA.dailyChallenges.length;
  const daily = UNIVERSE_DATA.dailyChallenges[dayIndex];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quest Tracker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#211A16]/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5D6C3] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] px-5 py-4">
              <div>
                <p className="font-pixel text-[10px] tracking-wider text-[#B86F52] dark:text-[#C98264]">
                  QUEST LOG
                </p>
                <h2 className="font-display text-xl font-bold text-[#352820] dark:text-[#F3EBDD]">
                  Universe Quests ({progress.completedWorlds.length}/10)
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quest tracker"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] text-[#352820] dark:text-[#F3EBDD]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {/* Daily Challenge Card */}
              <div className="rounded-xl border border-[#B86F52]/50 dark:border-[#C98264]/50 bg-[#E5D6C3]/75 dark:bg-[#292019] p-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="font-pixel text-[10px] tracking-wider text-[#B86F52] dark:text-[#C98264] flex items-center gap-1.5">
                      <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                      DAILY CHALLENGE · +{daily.rewardXp} XP
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-[#352820] dark:text-[#F3EBDD]">
                      {daily.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#66584D] dark:text-[#C8BCB0]">
                      {daily.task}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={isDailyClaimed}
                    onClick={onClaimDaily}
                    className={`min-h-[40px] rounded-xl px-4 py-2 font-pixel text-[10px] tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                      isDailyClaimed
                        ? 'bg-[#747A52]/25 text-[#747A52] dark:bg-[#9BA378]/20 dark:text-[#9BA378]'
                        : 'bg-[#B86F52] text-[#FAF6EF] hover:bg-[#A05D42] dark:bg-[#C98264] dark:text-[#211A16]'
                    }`}
                  >
                    {isDailyClaimed ? 'CLAIMED' : 'CLAIM BONUS'}
                  </button>
                </div>
              </div>

              {/* 10 World Quests */}
              <div className="divide-y divide-[#E5D6C3] dark:divide-[#4A3B31]">
                {UNIVERSE_DATA.worlds.map((world) => {
                  const done = progress.completedWorlds.includes(world.id);
                  return (
                    <div
                      key={world.id}
                      className="flex items-start justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
                            {world.worldNumber}
                          </span>
                          <span className="font-semibold text-[#352820] dark:text-[#F3EBDD]">
                            {world.worldTitle}
                          </span>
                          {done && (
                            <CheckCircle2
                              className="h-3.5 w-3.5 text-[#747A52] dark:text-[#9BA378] shrink-0"
                              aria-label="Completed"
                            />
                          )}
                        </div>
                        <p className="mt-1 text-xs text-[#66584D] dark:text-[#C8BCB0]">
                          {world.questObjective}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onJumpToWorld(world.id);
                        }}
                        className="min-h-[34px] rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#211A16] px-3 py-1 font-pixel text-[10px] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] dark:hover:border-[#C98264] whitespace-nowrap shrink-0"
                      >
                        {done ? 'REPLAY' : 'GO'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface InventoryModalProps {
  open: boolean;
  onClose: () => void;
  progress: GameProgressState;
}

export function InventoryModal({ open, onClose, progress }: InventoryModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Explorer Inventory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#211A16]/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5D6C3] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] px-5 py-4">
              <div>
                <p className="font-pixel text-[10px] tracking-wider text-[#747A52] dark:text-[#9BA378]">
                  EXPLORER BAG
                </p>
                <h2 className="font-display text-xl font-bold text-[#352820] dark:text-[#F3EBDD]">
                  World Relics ({progress.collectibles.length}/10)
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inventory"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] text-[#352820] dark:text-[#F3EBDD]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-5">
              {UNIVERSE_DATA.worlds.map((world) => {
                const owned = progress.collectibles.includes(world.collectibleId);
                return (
                  <div
                    key={world.collectibleId}
                    className={`rounded-xl border p-3.5 transition-colors ${
                      owned
                        ? 'border-[#747A52]/60 bg-[#E5D6C3]/65 dark:border-[#9BA378]/50 dark:bg-[#292019]'
                        : 'border-[#CBBBA8]/60 bg-[#F3EBDD]/50 opacity-65 dark:border-[#4A3B31]/60 dark:bg-[#211A16]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
                        {world.worldNumber}
                      </span>
                      <span className="font-pixel text-[9px] text-[#747A52] dark:text-[#9BA378]">
                        {owned ? 'UNLOCKED' : 'LOCKED'}
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-sm font-bold text-[#352820] dark:text-[#F3EBDD]">
                      {owned ? world.collectibleName : '??? Mysterious Relic'}
                    </p>
                    <p className="mt-0.5 text-xs text-[#66584D] dark:text-[#C8BCB0]">
                      {owned
                        ? world.collectibleDesc
                        : `Complete ${world.worldTitle} to earn this relic.`}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface PauseSettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: GameSettings;
  theme: ThemeMode;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onToggleTheme: () => void;
  onNavigate: (screen: ScreenMode) => void;
  onResetProgress: () => void;
}

export function PauseSettingsModal({
  open,
  onClose,
  settings,
  theme,
  onUpdateSettings,
  onToggleTheme,
  onNavigate,
  onResetProgress,
}: PauseSettingsModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Pause and Settings"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#211A16]/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-5 sm:p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E5D6C3] dark:border-[#4A3B31] pb-3.5">
              <div>
                <p className="font-pixel text-[10px] tracking-wider text-[#B86F52] dark:text-[#C98264]">
                  GAME PAUSED
                </p>
                <h2 className="font-display text-xl font-bold text-[#352820] dark:text-[#F3EBDD]">
                  Settings & Navigation
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Resume game"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] text-[#352820] dark:text-[#F3EBDD]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {/* Sound FX Setting */}
              <div className="flex items-center justify-between rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD]/70 dark:bg-[#292019] px-3.5 py-3">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[#352820] dark:text-[#F3EBDD]">
                  {settings.soundEnabled ? (
                    <Volume2 className="h-4 w-4 text-[#747A52] dark:text-[#9BA378]" />
                  ) : (
                    <VolumeX className="h-4 w-4 text-[#817467]" />
                  )}
                  <span>16-Bit Chime SFX</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSettings({ soundEnabled: !settings.soundEnabled })
                  }
                  className={`min-h-[34px] rounded-lg px-3 font-pixel text-[10px] ${
                    settings.soundEnabled
                      ? 'bg-[#747A52] text-[#FAF6EF] dark:bg-[#9BA378] dark:text-[#211A16]'
                      : 'border border-[#CBBBA8] dark:border-[#4A3B31] text-[#817467]'
                  }`}
                >
                  {settings.soundEnabled ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Touch Joystick Visibility */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD]/70 dark:bg-[#292019] px-3.5 py-3">
                <span className="text-sm font-medium text-[#352820] dark:text-[#F3EBDD]">
                  Touch Joystick
                </span>
                <div className="flex gap-1">
                  {(['auto', 'always', 'off'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onUpdateSettings({ showTouchControls: mode })}
                      className={`rounded-md px-2.5 py-1 font-pixel text-[9px] uppercase ${
                        settings.showTouchControls === mode
                          ? 'bg-[#B86F52] text-[#FAF6EF] dark:bg-[#C98264] dark:text-[#211A16]'
                          : 'text-[#817467] hover:text-[#352820] dark:text-[#B8AA9B]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Toggle */}
              <div className="flex items-center justify-between rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD]/70 dark:bg-[#292019] px-3.5 py-3">
                <span className="text-sm font-medium text-[#352820] dark:text-[#F3EBDD]">
                  Color Theme
                </span>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="min-h-[34px] rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] px-3 font-pixel text-[10px] text-[#352820] dark:text-[#F3EBDD]"
                >
                  {theme === 'dark' ? 'DARK COFFEE' : 'WARM CREAM'}
                </button>
              </div>
            </div>

            {/* Navigation Shortcuts */}
            <div className="mt-5 grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl bg-[#B86F52] dark:bg-[#C98264] font-pixel text-xs tracking-wider text-[#FAF6EF] dark:text-[#211A16] hover:bg-[#A66045]"
              >
                RESUME GAME
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('WORLD_MAP');
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] text-xs font-medium text-[#352820] dark:text-[#F3EBDD]"
                >
                  <Compass className="h-3.5 w-3.5 text-[#747A52] dark:text-[#9BA378]" />
                  <span>World Map</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('HUB');
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] text-xs font-medium text-[#352820] dark:text-[#F3EBDD]"
                >
                  <Home className="h-3.5 w-3.5 text-[#B86F52] dark:text-[#C98264]" />
                  <span>Title Hub</span>
                </button>
              </div>
            </div>

            {/* Reset Save Progress */}
            <div className="mt-5 border-t border-[#E5D6C3] dark:border-[#4A3B31] pt-4">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#817467] hover:text-[#B86F52] dark:text-[#B8AA9B] dark:hover:text-[#C98264]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset saved game progress</span>
                </button>
              ) : (
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#B86F52] dark:text-[#C98264] font-medium">
                    Reset all XP & badges?
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-md border border-[#CBBBA8] px-2.5 py-1 text-[#352820] dark:border-[#4A3B31] dark:text-[#F3EBDD]"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onResetProgress();
                        setConfirmReset(false);
                        onClose();
                      }}
                      className="rounded-md bg-[#B86F52] px-2.5 py-1 text-[#FAF6EF]"
                    >
                      Confirm Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface WorldClearModalProps {
  world: WorldDefinition | null;
  xpEarned: number;
  completionPercent: number;
  onReplay: () => void;
  onBackToMap: () => void;
  onNextWorld?: () => void;
}

export function WorldClearModal({
  world,
  xpEarned,
  completionPercent,
  onReplay,
  onBackToMap,
  onNextWorld,
}: WorldClearModalProps) {
  return (
    <AnimatePresence>
      {world && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="World Completed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#211A16]/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md rounded-2xl border-2 border-[#B86F52] dark:border-[#C98264] bg-[#FAF6EF] dark:bg-[#30251D] p-6 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#747A52] dark:bg-[#9BA378] text-[#FAF6EF] dark:text-[#211A16] shadow-md">
              <Sparkles className="h-7 w-7" aria-hidden="true" />
            </div>

            <p className="mt-4 font-pixel text-[11px] tracking-widest text-[#B86F52] dark:text-[#C98264]">
              {world.worldNumber} CLEARED
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-[#352820] dark:text-[#F3EBDD]">
              {world.worldTitle}
            </h2>
            <p className="mt-2 text-sm text-[#66584D] dark:text-[#C8BCB0]">
              You unlocked the relic{' '}
              <span className="font-semibold text-[#352820] dark:text-[#F3EBDD]">
                {world.collectibleName}
              </span>{' '}
              and earned experience toward your journey!
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/65 dark:bg-[#292019] p-3.5">
              <div>
                <p className="font-pixel text-[9px] text-[#817467] dark:text-[#B8AA9B]">
                  XP AWARDED
                </p>
                <p className="mt-1 font-pixel text-base text-[#B86F52] dark:text-[#C98264] tabular-nums">
                  +{xpEarned} XP
                </p>
              </div>
              <div>
                <p className="font-pixel text-[9px] text-[#817467] dark:text-[#B8AA9B]">
                  UNIVERSE
                </p>
                <p className="mt-1 font-pixel text-base text-[#747A52] dark:text-[#9BA378] tabular-nums">
                  {completionPercent}%
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              {onNextWorld && (
                <button
                  type="button"
                  onClick={onNextWorld}
                  className="min-h-[46px] rounded-xl bg-[#B86F52] dark:bg-[#C98264] font-pixel text-xs tracking-wider text-[#FAF6EF] dark:text-[#211A16] hover:bg-[#A66045]"
                >
                  NEXT WORLD
                </button>
              )}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onReplay}
                  className="min-h-[42px] rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] font-pixel text-[10px] text-[#352820] dark:text-[#F3EBDD]"
                >
                  PLAY AGAIN
                </button>
                <button
                  type="button"
                  onClick={onBackToMap}
                  className="min-h-[42px] rounded-xl border border-[#747A52] dark:border-[#9BA378] bg-[#747A52] dark:bg-[#9BA378] font-pixel text-[10px] text-[#FAF6EF] dark:text-[#211A16]"
                >
                  WORLD MAP
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
