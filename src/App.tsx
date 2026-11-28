import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GameHud } from './components/GameHud';
import {
  AchievementToast,
  InventoryModal,
  PauseSettingsModal,
  QuestModal,
  WorldClearModal,
} from './components/GameModals';
import { MainHub } from './components/MainHub';
import { PlayerProfileScreen } from './components/PlayerProfileScreen';
import { WorldMapView } from './components/WorldMapView';
import { WorldStageShell } from './components/WorldStageShell';
import { World01TrueCompanion } from './components/worlds/World01TrueCompanion';
import { World02Cineflix } from './components/worlds/World02Cineflix';
import { World03SoAnStudio } from './components/worlds/World03SoAnStudio';
import { World04NeoBharat } from './components/worlds/World04NeoBharat';
import { World05SafeNest } from './components/worlds/World05SafeNest';
import { World06SmartExit } from './components/worlds/World06SmartExit';
import { World07TranslatorBuddy } from './components/worlds/World07TranslatorBuddy';
import { World08TimeTravelOS } from './components/worlds/World08TimeTravelOS';
import { World09SignalAI } from './components/worlds/World09SignalAI';
import { World10PortfolioHQ } from './components/worlds/World10PortfolioHQ';
import { UNIVERSE_DATA } from './data/universeData';
import { useGameProgress } from './hooks/useGameProgress';
import { useTheme } from './hooks/useTheme';
import type { ScreenMode, WorldDefinition, WorldId } from './types/game';
import { soundFx } from './utils/soundFx';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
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
  } = useGameProgress();

  const [screen, setScreen] = useState<ScreenMode>('HUB');
  const [activeWorldId, setActiveWorldId] = useState<WorldId>('truecompanion');
  const [worldReplayKey, setWorldReplayKey] = useState(0);

  const [questsOpen, setQuestsOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [pauseOpen, setPauseOpen] = useState(false);

  const [clearedWorldModal, setClearedWorldModal] = useState<{
    world: WorldDefinition;
    xpEarned: number;
  } | null>(null);

  const activeWorld = useMemo(
    () =>
      UNIVERSE_DATA.worlds.find((w) => w.id === activeWorldId) ??
      UNIVERSE_DATA.worlds[0],
    [activeWorldId]
  );

  const handleNavigate = useCallback(
    (next: ScreenMode) => {
      soundFx.click(progress.settings.soundEnabled);
      setClearedWorldModal(null);
      setScreen(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress.settings.soundEnabled]
  );

  const handleEnterWorld = useCallback(
    (worldId: WorldId) => {
      soundFx.click(progress.settings.soundEnabled);
      setActiveWorldId(worldId);
      setWorldReplayKey((k) => k + 1);
      setClearedWorldModal(null);
      setQuestsOpen(false);
      setBagOpen(false);
      setPauseOpen(false);
      setScreen('WORLD_STAGE');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [progress.settings.soundEnabled]
  );

  const handleStartAdventure = useCallback(() => {
    const firstUnfinished =
      UNIVERSE_DATA.worlds.find((w) => !progress.completedWorlds.includes(w.id)) ??
      UNIVERSE_DATA.worlds[0];
    handleEnterWorld(firstUnfinished.id);
  }, [handleEnterWorld, progress.completedWorlds]);

  const handleMapFirstVisit = useCallback(() => {
    unlockAchievement('ach-first-steps');
  }, [unlockAchievement]);

  const handleWorldComplete = useCallback(
    (worldId: WorldId, score: number) => {
      const world = UNIVERSE_DATA.worlds.find((w) => w.id === worldId);
      if (!world) return;
      const { xpEarned } = completeWorld(worldId, score);
      setClearedWorldModal({ world, xpEarned });
    },
    [completeWorld]
  );

  const nextWorld = useMemo(() => {
    const idx = UNIVERSE_DATA.worlds.findIndex((w) => w.id === activeWorldId);
    if (idx < 0 || idx >= UNIVERSE_DATA.worlds.length - 1) return undefined;
    return UNIVERSE_DATA.worlds[idx + 1];
  }, [activeWorldId]);

  const renderActiveWorldStage = () => {
    const key = `${activeWorld.id}-${worldReplayKey}`;
    const onDone = (score: number) => handleWorldComplete(activeWorld.id, score);

    switch (activeWorld.id) {
      case 'truecompanion':
        return (
          <World01TrueCompanion
            key={key}
            avatar={progress.avatar}
            settings={progress.settings}
            onComplete={onDone}
          />
        );
      case 'cineflix':
        return (
          <World02Cineflix
            key={key}
            settings={progress.settings}
            onComplete={onDone}
          />
        );
      case 'soan-booth':
        return (
          <World03SoAnStudio
            key={key}
            avatar={progress.avatar}
            settings={progress.settings}
            onUpdateAvatar={updateAvatar}
            onComplete={onDone}
          />
        );
      case 'neobharat-2050':
        return (
          <World04NeoBharat
            key={key}
            settings={progress.settings}
            onComplete={onDone}
          />
        );
      case 'safenest-ai':
        return (
          <World05SafeNest
            key={key}
            settings={progress.settings}
            onComplete={onDone}
          />
        );
      case 'smartexit':
        return (
          <World06SmartExit
            key={key}
            avatar={progress.avatar}
            settings={progress.settings}
            onComplete={onDone}
          />
        );
      case 'translatorbuddy':
        return (
          <World07TranslatorBuddy
            key={key}
            settings={progress.settings}
            onComplete={onDone}
          />
        );
      case 'timetravelos':
        return (
          <World08TimeTravelOS
            key={key}
            settings={progress.settings}
            onComplete={onDone}
          />
        );
      case 'signal-ai':
        return (
          <World09SignalAI
            key={key}
            settings={progress.settings}
            onComplete={onDone}
          />
        );
      case 'portfolio-exe':
        return (
          <World10PortfolioHQ
            key={key}
            avatar={progress.avatar}
            settings={progress.settings}
            onOpenProfile={() => handleNavigate('PROFILE')}
            onComplete={onDone}
          />
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F3EBDD] dark:bg-[#211A16] text-[#352820] dark:text-[#F3EBDD]">
      {/* Subtle warm pixel grid & paper grain textures */}
      <div className="pointer-events-none fixed inset-0 bg-pixel-grid opacity-60" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 bg-paper-grain" aria-hidden="true" />

      {/* Top RPG HUD shown on Map, World Stage, and Player Profile */}
      {screen !== 'HUB' && (
        <GameHud
          screen={screen}
          playerLevel={playerLevel}
          currentLevelXp={currentLevelXp}
          xpPerLevel={xpPerLevel}
          completedCount={progress.completedWorlds.length}
          totalWorlds={UNIVERSE_DATA.worlds.length}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={handleNavigate}
          onOpenQuests={() => setQuestsOpen(true)}
          onOpenBag={() => setBagOpen(true)}
          onOpenPause={() => setPauseOpen(true)}
        />
      )}

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {screen === 'HUB' && (
            <motion.div
              key="hub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
            >
              <MainHub
                playerLevel={playerLevel}
                completionPercent={completionPercent}
                completedCount={progress.completedWorlds.length}
                avatar={progress.avatar}
                theme={theme}
                onToggleTheme={toggleTheme}
                onUpdateAvatar={updateAvatar}
                onNavigate={handleNavigate}
                onStartAdventure={handleStartAdventure}
                onOpenSettings={() => setPauseOpen(true)}
              />
            </motion.div>
          )}

          {screen === 'WORLD_MAP' && (
            <motion.div
              key="world-map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <WorldMapView
                avatar={progress.avatar}
                completedWorlds={progress.completedWorlds}
                settings={progress.settings}
                theme={theme}
                onEnterWorld={handleEnterWorld}
                onMapFirstVisit={handleMapFirstVisit}
              />
            </motion.div>
          )}

          {screen === 'WORLD_STAGE' && (
            <motion.div
              key={`stage-${activeWorld.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <WorldStageShell
                world={activeWorld}
                isCompleted={progress.completedWorlds.includes(activeWorld.id)}
                onBackToMap={() => handleNavigate('WORLD_MAP')}
              >
                {renderActiveWorldStage()}
              </WorldStageShell>
            </motion.div>
          )}

          {screen === 'PROFILE' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <PlayerProfileScreen
                progress={progress}
                playerLevel={playerLevel}
                currentLevelXp={currentLevelXp}
                xpPerLevel={xpPerLevel}
                completionPercent={completionPercent}
                onUpdateAvatar={updateAvatar}
                onEnterWorld={handleEnterWorld}
                onBackToMap={() => handleNavigate('WORLD_MAP')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Achievement Unlock Notification Toast */}
      <AchievementToast
        achievement={activeAchievement}
        onDismiss={dismissAchievement}
      />

      {/* Quest Tracker Modal */}
      <QuestModal
        open={questsOpen}
        onClose={() => setQuestsOpen(false)}
        progress={progress}
        isDailyClaimed={isDailyClaimed}
        onClaimDaily={claimDailyChallenge}
        onJumpToWorld={handleEnterWorld}
      />

      {/* Inventory & Collectibles Modal */}
      <InventoryModal
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        progress={progress}
      />

      {/* Pause & Settings Modal */}
      <PauseSettingsModal
        open={pauseOpen}
        onClose={() => setPauseOpen(false)}
        settings={progress.settings}
        theme={theme}
        onUpdateSettings={updateSettings}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
        onResetProgress={resetProgress}
      />

      {/* World Cleared Celebration Modal */}
      <WorldClearModal
        world={clearedWorldModal?.world ?? null}
        xpEarned={clearedWorldModal?.xpEarned ?? 0}
        completionPercent={completionPercent}
        onReplay={() => {
          setClearedWorldModal(null);
          setWorldReplayKey((k) => k + 1);
        }}
        onBackToMap={() => handleNavigate('WORLD_MAP')}
        onNextWorld={
          nextWorld ? () => handleEnterWorld(nextWorld.id) : undefined
        }
      />
    </div>
  );
}
