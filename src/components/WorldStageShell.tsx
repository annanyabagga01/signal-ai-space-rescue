import { useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Github,
  Sparkles,
} from 'lucide-react';
import type { WorldDefinition } from '../types/game';

interface WorldStageShellProps {
  world: WorldDefinition;
  isCompleted: boolean;
  onBackToMap: () => void;
  children: ReactNode;
}

export function WorldStageShell({
  world,
  isCompleted,
  onBackToMap,
  children,
}: WorldStageShellProps) {
  const [mobileTab, setMobileTab] = useState<'play' | 'info'>('play');

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 sm:px-5 sm:py-6">
      {/* Compact Stage Sub-Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] px-4 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackToMap}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#211A16] px-3 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Map</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
                {world.worldNumber}
              </span>
              <span className="text-[#817467] dark:text-[#B8AA9B] truncate">
                · {world.biomeLabel}
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 font-pixel text-[9px] text-[#747A52] dark:text-[#9BA378] shrink-0">
                  <CheckCircle2 className="h-3.5 w-3.5" /> CLEARED
                </span>
              )}
            </div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-[#352820] dark:text-[#F3EBDD] truncate">
              {world.worldTitle}
            </h1>
          </div>
        </div>

        {/* Mobile Tab Switcher (Play vs Project Info) */}
        <div className="flex lg:hidden items-center gap-1 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3] dark:bg-[#292019] p-1">
          <button
            type="button"
            onClick={() => setMobileTab('play')}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium ${
              mobileTab === 'play'
                ? 'bg-[#B86F52] text-[#FAF6EF] dark:bg-[#C98264] dark:text-[#211A16]'
                : 'text-[#66584D] dark:text-[#B8AA9B]'
            }`}
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            <span>Mini-Game</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('info')}
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-medium ${
              mobileTab === 'info'
                ? 'bg-[#747A52] text-[#FAF6EF] dark:bg-[#9BA378] dark:text-[#211A16]'
                : 'text-[#66584D] dark:text-[#B8AA9B]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Project Info</span>
          </button>
        </div>

        {/* Desktop Direct Project Links */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <a
            href={world.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#211A16] px-3 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#747A52]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub Repo</span>
          </a>
          {world.liveDemoUrl && (
            <a
              href={world.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#B86F52] dark:bg-[#C98264] px-3 text-xs font-medium text-[#FAF6EF] dark:text-[#211A16] hover:bg-[#A66045]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Main Split: Playable Mini-Game + Project Information Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Playable Mini-Game Arena */}
        <div
          className={`lg:col-span-8 ${
            mobileTab === 'play' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] p-3.5 sm:p-5 shadow-sm">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#E5D6C3] dark:border-[#4A3B31] pb-2.5 text-xs">
              <span className="font-medium text-[#66584D] dark:text-[#C8BCB0]">
                <strong className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378] mr-2">
                  QUEST:
                </strong>
                {world.questObjective}
              </span>
              <span className="font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264] inline-flex items-center gap-1 shrink-0">
                <Sparkles className="h-3 w-3" /> +{world.xpReward} XP
              </span>
            </div>

            {children}
          </div>
        </div>

        {/* Portfolio Project Information Panel */}
        <aside
          className={`lg:col-span-4 ${
            mobileTab === 'info' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="rounded-2xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/75 dark:bg-[#292019] p-5 space-y-5">
            <div>
              <p className="font-pixel text-[10px] tracking-wider text-[#B86F52] dark:text-[#C98264]">
                PROJECT ARCHIVE
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-[#352820] dark:text-[#F3EBDD]">
                {world.projectName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4F3F34] dark:text-[#DDD1C4]">
                {world.description}
              </p>
            </div>

            <div className="border-t border-[#CBBBA8]/80 dark:border-[#4A3B31] pt-4">
              <p className="font-pixel text-[10px] tracking-wider text-[#747A52] dark:text-[#9BA378]">
                TECHNOLOGY STACK
              </p>
              <p className="mt-2 text-sm font-medium text-[#352820] dark:text-[#F3EBDD]">
                {world.technologies.join(' · ')}
              </p>
            </div>

            <div className="border-t border-[#CBBBA8]/80 dark:border-[#4A3B31] pt-4">
              <p className="font-pixel text-[10px] tracking-wider text-[#B86F52] dark:text-[#C98264]">
                PROJECT HIGHLIGHTS
              </p>
              <ul className="mt-2.5 space-y-2 text-sm text-[#4F3F34] dark:text-[#DDD1C4]">
                {world.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#747A52] dark:bg-[#9BA378]"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#CBBBA8]/80 dark:border-[#4A3B31] pt-4">
              <p className="font-pixel text-[10px] tracking-wider text-[#817467] dark:text-[#B8AA9B]">
                WORLD REWARD RELIC
              </p>
              <p className="mt-1 font-display text-sm font-bold text-[#352820] dark:text-[#F3EBDD]">
                {world.collectibleName}
              </p>
              <p className="text-xs text-[#66584D] dark:text-[#C8BCB0]">
                {world.collectibleDesc}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-[#CBBBA8]/80 dark:border-[#4A3B31] pt-4">
              <a
                href={world.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] px-4 py-2 text-sm font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#747A52]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub Repository</span>
              </a>

              {world.liveDemoUrl && (
                <a
                  href={world.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#B86F52] dark:bg-[#C98264] px-4 py-2 text-sm font-medium text-[#FAF6EF] dark:text-[#211A16] hover:bg-[#A66045]"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
