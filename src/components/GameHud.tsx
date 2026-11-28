import {
  Backpack,
  Compass,
  Moon,
  Pause,
  ScrollText,
  Sun,
  User,
} from 'lucide-react';
import type { ScreenMode } from '../types/game';
import type { ThemeMode } from '../hooks/useTheme';

interface GameHudProps {
  screen: ScreenMode;
  playerLevel: number;
  currentLevelXp: number;
  xpPerLevel: number;
  completedCount: number;
  totalWorlds: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (screen: ScreenMode) => void;
  onOpenQuests: () => void;
  onOpenBag: () => void;
  onOpenPause: () => void;
}

export function GameHud({
  screen,
  playerLevel,
  currentLevelXp,
  xpPerLevel,
  completedCount,
  totalWorlds,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenQuests,
  onOpenBag,
  onOpenPause,
}: GameHudProps) {
  const xpPercent = Math.min(100, Math.round((currentLevelXp / xpPerLevel) * 100));

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD]/95 dark:bg-[#211A16]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-5">
        {/* Left: Universe Title + Quick Map / Hub Switch */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('HUB')}
            className="font-pixel text-xs sm:text-sm tracking-wider text-[#352820] dark:text-[#F3EBDD] whitespace-nowrap shrink-0 hover:text-[#B86F52] dark:hover:text-[#C98264] transition-colors"
          >
            ANNANYA<span className="text-[#B86F52] dark:text-[#C98264]">.UNV</span>
          </button>

          {screen !== 'WORLD_MAP' && (
            <button
              type="button"
              onClick={() => onNavigate('WORLD_MAP')}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] px-2.5 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] dark:hover:border-[#C98264] whitespace-nowrap shrink-0"
            >
              <Compass className="h-3.5 w-3.5 text-[#747A52] dark:text-[#9BA378]" aria-hidden="true" />
              <span>World Map</span>
            </button>
          )}
        </div>

        {/* Center: Player Level & XP Bar */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-pixel text-[11px] text-[#B86F52] dark:text-[#C98264] whitespace-nowrap tabular-nums">
              LVL {playerLevel}
            </span>
            <div className="w-32 lg:w-40">
              <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3] dark:bg-[#30251D]">
                <div
                  className="h-full bg-[#747A52] dark:bg-[#9BA378] transition-all duration-300"
                  style={{ width: `${xpPercent}%` }}
                />
              </div>
            </div>
            <span className="font-pixel text-[10px] text-[#817467] dark:text-[#B8AA9B] tabular-nums whitespace-nowrap">
              {currentLevelXp}/{xpPerLevel} XP
            </span>
          </div>

          <span className="text-xs text-[#CBBBA8] dark:text-[#4A3B31]" aria-hidden="true">
            |
          </span>

          <span className="font-pixel text-[10px] text-[#352820] dark:text-[#F3EBDD] tabular-nums whitespace-nowrap">
            WORLDS {completedCount}/{totalWorlds}
          </span>
        </div>

        {/* Right: RPG Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="md:hidden font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264] tabular-nums mr-1">
            L{playerLevel} · {completedCount}/{totalWorlds}
          </span>

          <button
            type="button"
            onClick={onOpenQuests}
            title="Quests & Daily Challenge"
            aria-label="Open quests panel"
            className="inline-flex h-9 w-9 sm:w-auto sm:px-2.5 items-center justify-center gap-1.5 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-xs font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] dark:hover:border-[#C98264] transition-colors"
          >
            <ScrollText className="h-4 w-4 text-[#B86F52] dark:text-[#C98264] shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">Quests</span>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            title="Inventory & Relics"
            aria-label="Open inventory bag"
            className="inline-flex h-9 w-9 sm:w-auto sm:px-2.5 items-center justify-center gap-1.5 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-xs font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#747A52] dark:hover:border-[#9BA378] transition-colors"
          >
            <Backpack className="h-4 w-4 text-[#747A52] dark:text-[#9BA378] shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">Bag</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('PROFILE')}
            title="Player Profile"
            aria-label="Open player profile"
            className={`inline-flex h-9 w-9 sm:w-auto sm:px-2.5 items-center justify-center gap-1.5 rounded-lg border text-xs font-medium transition-colors ${
              screen === 'PROFILE'
                ? 'border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:border-[#C98264] dark:bg-[#C98264] dark:text-[#211A16]'
                : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] dark:hover:border-[#C98264]'
            }`}
          >
            <User className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">Profile</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] dark:hover:border-[#C98264] transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#C98264]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[#747A52]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenPause}
            title="Pause & Settings"
            aria-label="Open pause and settings menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] dark:hover:border-[#C98264] transition-colors"
          >
            <Pause className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
