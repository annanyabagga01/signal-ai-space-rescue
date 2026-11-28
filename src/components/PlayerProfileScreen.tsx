import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  User,
} from 'lucide-react';
import { UNIVERSE_DATA } from '../data/universeData';
import type {
  AvatarConfig,
  ContactPortal,
  GameProgressState,
  WorldId,
} from '../types/game';
import { AvatarCustomizer, PixelAvatar } from './PixelAvatar';

interface PlayerProfileScreenProps {
  progress: GameProgressState;
  playerLevel: number;
  currentLevelXp: number;
  xpPerLevel: number;
  completionPercent: number;
  onUpdateAvatar: (patch: Partial<AvatarConfig>) => void;
  onEnterWorld: (worldId: WorldId) => void;
  onBackToMap: () => void;
}

const CONTACT_ICONS: Record<ContactPortal['id'], typeof Mail> = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  telegram: Send,
};

export function PlayerProfileScreen({
  progress,
  playerLevel,
  currentLevelXp,
  xpPerLevel,
  completionPercent,
  onUpdateAvatar,
  onEnterWorld,
  onBackToMap,
}: PlayerProfileScreenProps) {
  const [imgErr, setImgErr] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showAvatarEdit, setShowAvatarEdit] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(UNIVERSE_DATA.player.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 space-y-8">
      {/* Top Hero Profile Banner */}
      <section className="rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-5 sm:p-8 shadow-sm">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Replaceable Real Photo + Pixel Avatar Badge */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-full max-w-[260px] rounded-2xl border-2 border-[#B86F52]/55 dark:border-[#C98264]/50 bg-[#E5D6C3] dark:bg-[#292019] p-3 vintage-card-3d">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#211A16]">
                {!imgErr ? (
                  <img
                    src={UNIVERSE_DATA.player.photoUrl}
                    alt={UNIVERSE_DATA.player.photoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgErr(true)}
                    className="h-full w-full object-cover object-[50%_68%] sepia-[0.14] contrast-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <User className="h-12 w-12 text-[#817467]" />
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378]">
                  LVL {playerLevel} {UNIVERSE_DATA.player.classLabel.toUpperCase()}
                </span>
                <PixelAvatar config={progress.avatar} size={34} />
              </div>
            </div>
          </div>

          {/* Bio & RPG Stats */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-pixel text-[11px] tracking-[0.18em] text-[#B86F52] dark:text-[#C98264]">
                  PLAYER PROFILE
                </p>
                <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-[#352820] dark:text-[#F3EBDD]">
                  {UNIVERSE_DATA.player.name}
                </h1>
                <p className="mt-1 text-base font-medium text-[#747A52] dark:text-[#9BA378]">
                  {UNIVERSE_DATA.player.role}
                </p>
              </div>

              <button
                type="button"
                onClick={onBackToMap}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#B86F52] dark:bg-[#C98264] px-4 py-2 font-pixel text-[11px] text-[#FAF6EF] dark:text-[#211A16] hover:bg-[#A66045]"
              >
                <Compass className="h-4 w-4" />
                <span>WORLD MAP</span>
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#4F3F34] dark:text-[#DDD1C4]">
              {UNIVERSE_DATA.player.bio}
            </p>

            {/* Stat Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] p-3">
                <p className="font-pixel text-[9px] text-[#817467] dark:text-[#B8AA9B]">
                  TOTAL XP
                </p>
                <p className="mt-1 font-pixel text-sm text-[#B86F52] dark:text-[#C98264] tabular-nums">
                  {progress.xp}
                </p>
              </div>
              <div className="rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] p-3">
                <p className="font-pixel text-[9px] text-[#817467] dark:text-[#B8AA9B]">
                  WORLDS
                </p>
                <p className="mt-1 font-pixel text-sm text-[#747A52] dark:text-[#9BA378] tabular-nums">
                  {progress.completedWorlds.length}/10 ({completionPercent}%)
                </p>
              </div>
              <div className="rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] p-3">
                <p className="font-pixel text-[9px] text-[#817467] dark:text-[#B8AA9B]">
                  BADGES
                </p>
                <p className="mt-1 font-pixel text-sm text-[#352820] dark:text-[#F3EBDD] tabular-nums">
                  {progress.unlockedAchievements.length}/{UNIVERSE_DATA.achievements.length}
                </p>
              </div>
              <div className="rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] p-3">
                <p className="font-pixel text-[9px] text-[#817467] dark:text-[#B8AA9B]">
                  NEXT LVL
                </p>
                <p className="mt-1 font-pixel text-sm text-[#352820] dark:text-[#F3EBDD] tabular-nums">
                  {currentLevelXp}/{xpPerLevel}
                </p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setShowAvatarEdit((v) => !v)}
                className="text-xs font-medium text-[#B86F52] dark:text-[#C98264] underline underline-offset-4"
              >
                {showAvatarEdit ? 'Close Sprite Customizer' : 'Customize Pixel Sprite'}
              </button>
              {showAvatarEdit && (
                <div className="mt-3 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] p-4">
                  <AvatarCustomizer avatar={progress.avatar} onChange={onUpdateAvatar} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Inventory */}
      <section className="space-y-4">
        <div>
          <p className="font-pixel text-[11px] tracking-[0.18em] text-[#B86F52] dark:text-[#C98264]">
            SKILLS INVENTORY
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#352820] dark:text-[#F3EBDD]">
            Equipped Developer Power-Ups
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {UNIVERSE_DATA.skills.map((skill, idx) => {
            const isTerracotta = idx % 2 === 0;
            return (
              <div
                key={skill.id}
                className="rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-4 arcade-glow-hover"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[#352820] dark:text-[#F3EBDD]">
                    {skill.name}
                  </h3>
                  <span
                    className={`font-pixel text-[10px] tabular-nums ${
                      isTerracotta
                        ? 'text-[#B86F52] dark:text-[#C98264]'
                        : 'text-[#747A52] dark:text-[#9BA378]'
                    }`}
                  >
                    LVL {skill.level}/{skill.maxLevel}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#66584D] dark:text-[#C8BCB0]">
                  {skill.description}
                </p>
                <div className="mt-3 flex gap-1">
                  {Array.from({ length: skill.maxLevel }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 flex-1 rounded-[1px] ${
                        i < skill.level
                          ? isTerracotta
                            ? 'bg-[#B86F52] dark:bg-[#C98264]'
                            : 'bg-[#747A52] dark:bg-[#9BA378]'
                          : 'bg-[#E5D6C3] dark:bg-[#4A3B31]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievements Showcase */}
      <section className="space-y-4">
        <div>
          <p className="font-pixel text-[11px] tracking-[0.18em] text-[#747A52] dark:text-[#9BA378]">
            TROPHY HALL
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#352820] dark:text-[#F3EBDD]">
            Achievements ({progress.unlockedAchievements.length}/
            {UNIVERSE_DATA.achievements.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {UNIVERSE_DATA.achievements.map((ach) => {
            const unlocked = progress.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`flex items-start gap-3 rounded-xl border p-4 ${
                  unlocked
                    ? 'border-[#B86F52]/60 bg-[#FAF6EF] dark:border-[#C98264]/60 dark:bg-[#30251D]'
                    : 'border-[#CBBBA8]/65 bg-[#E5D6C3]/45 opacity-70 dark:border-[#4A3B31]/65 dark:bg-[#292019]/60'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    unlocked
                      ? 'bg-[#B86F52] text-[#FAF6EF] dark:bg-[#C98264] dark:text-[#211A16]'
                      : 'bg-[#E5D6C3] text-[#817467] dark:bg-[#211A16] dark:text-[#817467]'
                  }`}
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-display text-sm font-bold text-[#352820] dark:text-[#F3EBDD]">
                      {ach.title}
                    </p>
                    <span className="font-pixel text-[9px] text-[#747A52] dark:text-[#9BA378]">
                      +{ach.xpBonus}XP
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#66584D] dark:text-[#C8BCB0]">
                    {ach.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Project Collection (All 10 Worlds) */}
      <section className="space-y-4">
        <div>
          <p className="font-pixel text-[11px] tracking-[0.18em] text-[#B86F52] dark:text-[#C98264]">
            PROJECT COLLECTION
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#352820] dark:text-[#F3EBDD]">
            Ten Playable Portfolio Worlds
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {UNIVERSE_DATA.worlds.map((world, idx) => {
            const done = progress.completedWorlds.includes(world.id);
            return (
              <div
                key={world.id}
                className={`flex flex-col justify-between rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] p-5 arcade-glow-hover ${
                  idx % 2 === 1
                    ? 'bg-[#E5D6C3]/80 dark:bg-[#292019]'
                    : 'bg-[#FAF6EF] dark:bg-[#30251D]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
                      {world.worldNumber} · {world.biomeLabel}
                    </span>
                    {done && (
                      <span className="inline-flex items-center gap-1 font-pixel text-[9px] text-[#747A52] dark:text-[#9BA378]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> CLEARED
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#352820] dark:text-[#F3EBDD]">
                    {world.projectName}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#66584D] dark:text-[#C8BCB0]">
                    {world.description}
                  </p>
                  <p className="mt-2.5 text-xs font-medium text-[#747A52] dark:text-[#9BA378]">
                    {world.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#CBBBA8]/70 dark:border-[#4A3B31] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onEnterWorld(world.id)}
                    className="inline-flex min-h-[38px] items-center rounded-lg bg-[#B86F52] dark:bg-[#C98264] px-3.5 py-1.5 font-pixel text-[10px] text-[#FAF6EF] dark:text-[#211A16] hover:bg-[#A66045]"
                  >
                    ENTER WORLD
                  </button>
                  <a
                    href={world.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#211A16] px-3 py-1.5 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#747A52]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                  {world.liveDemoUrl && (
                    <a
                      href={world.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#747A52] dark:border-[#9BA378] px-3 py-1.5 text-xs font-medium text-[#747A52] dark:text-[#9BA378] hover:bg-[#747A52] hover:text-[#FAF6EF] dark:hover:bg-[#9BA378] dark:hover:text-[#211A16]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact Portals */}
      <section className="rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div>
            <p className="font-pixel text-[11px] tracking-[0.18em] text-[#B86F52] dark:text-[#C98264]">
              CONTACT PORTALS
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#352820] dark:text-[#F3EBDD]">
              Connect with Annanya Bagga
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[40px] items-center gap-2 self-start rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs font-medium text-[#352820] dark:text-[#F3EBDD]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#747A52]" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#B86F52]" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {UNIVERSE_DATA.contacts.map((c, idx) => {
            const Icon = CONTACT_ICONS[c.id];
            return (
              <a
                key={c.id}
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noopener noreferrer' : undefined}
                className="group flex flex-col justify-between rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD]/75 dark:bg-[#292019] p-4 arcade-glow-hover hover:border-[#B86F52] dark:hover:border-[#C98264]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`h-4 w-4 ${
                        idx % 2 === 0
                          ? 'text-[#B86F52] dark:text-[#C98264]'
                          : 'text-[#747A52] dark:text-[#9BA378]'
                      }`}
                    />
                    <span className="font-pixel text-[10px] text-[#352820] dark:text-[#F3EBDD]">
                      {c.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#817467] group-hover:text-[#B86F52]" />
                </div>
                <p className="mt-3 truncate text-xs font-medium text-[#66584D] dark:text-[#C8BCB0]">
                  {c.handle}
                </p>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
