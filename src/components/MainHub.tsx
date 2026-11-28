import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Compass,
  Moon,
  Palette,
  Play,
  SlidersHorizontal,
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import { UNIVERSE_DATA } from '../data/universeData';
import type { AvatarConfig, ScreenMode } from '../types/game';
import type { ThemeMode } from '../hooks/useTheme';
import {
  AvatarCustomizer,
  PixelAvatar,
  type AvatarAnimState,
} from './PixelAvatar';

interface MainHubProps {
  playerLevel: number;
  completionPercent: number;
  completedCount: number;
  avatar: AvatarConfig;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onUpdateAvatar: (patch: Partial<AvatarConfig>) => void;
  onNavigate: (screen: ScreenMode) => void;
  onStartAdventure: () => void;
  onOpenSettings: () => void;
}

export function MainHub({
  playerLevel,
  completionPercent,
  completedCount,
  avatar,
  theme,
  onToggleTheme,
  onUpdateAvatar,
  onNavigate,
  onStartAdventure,
  onOpenSettings,
}: MainHubProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [animState, setAnimState] = useState<AvatarAnimState>('idle');
  const [showCustomizer, setShowCustomizer] = useState(false);

  // Live 16-bit cozy pixel landscape opening canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = Math.max(320, Math.floor(parent.clientWidth / 2));
      canvas.height = Math.max(240, Math.floor(parent.clientHeight / 2));
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.016;
      const w = canvas.width;
      const h = canvas.height;
      const isDark = theme === 'dark';

      // Sky gradient bands (earthy 16-bit stepped palette)
      const skyBands = isDark
        ? ['#211A16', '#2A211B', '#352921', '#423226']
        : ['#F3EBDD', '#EFE3CE', '#E8D6BE', '#DEC7AA'];

      const bandH = Math.ceil((h * 0.65) / skyBands.length);
      skyBands.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.fillRect(0, i * bandH, w, bandH + 1);
      });

      // Warm pixel sun or crescent lantern moon
      const orbX = Math.floor(w * 0.78);
      const orbY = Math.floor(h * 0.2);
      ctx.fillStyle = isDark ? '#E5D6C3' : '#C98264';
      ctx.fillRect(orbX - 14, orbY - 14, 28, 28);
      ctx.fillStyle = isDark ? '#FAF6EF' : '#E5B090';
      ctx.fillRect(orbX - 10, orbY - 10, 20, 20);

      // Stars in dark coffee sky
      if (isDark) {
        for (let i = 0; i < 24; i++) {
          const sx = (i * 73 + 17) % w;
          const sy = (i * 31 + 11) % Math.floor(h * 0.45);
          const twinkle = Math.sin(time * 2 + i) > 0.2 ? 0.85 : 0.3;
          ctx.fillStyle = `rgba(243, 235, 221, ${twinkle})`;
          ctx.fillRect(sx, sy, 2, 2);
        }
      }

      // Drifting pixel clouds
      const cloudColor = isDark ? '#3E3128' : '#FAF6EF';
      for (let i = 0; i < 5; i++) {
        const cx = ((i * 150 + time * (6 + i * 1.4)) % (w + 90)) - 45;
        const cy = Math.floor(h * (0.12 + (i % 3) * 0.1));
        ctx.fillStyle = cloudColor;
        ctx.fillRect(Math.floor(cx), cy, 44, 10);
        ctx.fillRect(Math.floor(cx) + 8, cy - 6, 26, 6);
        ctx.fillRect(Math.floor(cx) + 6, cy + 10, 32, 4);
      }

      // Distant olive hills
      ctx.fillStyle = isDark ? '#3E4232' : '#969C76';
      for (let x = 0; x < w; x += 6) {
        const hillY =
          h * 0.56 + Math.sin(x * 0.015) * 16 + Math.cos(x * 0.03) * 7;
        ctx.fillRect(x, Math.floor(hillY), 6, h - Math.floor(hillY));
      }

      // Mid terracotta / olive rolling meadow
      ctx.fillStyle = isDark ? '#4B5038' : '#747A52';
      for (let x = 0; x < w; x += 4) {
        const hillY = h * 0.68 + Math.sin(x * 0.02 + 1.4) * 10;
        ctx.fillRect(x, Math.floor(hillY), 4, h - Math.floor(hillY));
      }

      // Shimmering earthy pixel river strip
      const riverY = Math.floor(h * 0.82);
      ctx.fillStyle = isDark ? '#2B3732' : '#8BA095';
      ctx.fillRect(0, riverY, w, h - riverY);
      ctx.fillStyle = isDark ? '#43544D' : '#B6C7BD';
      for (let i = 0; i < 18; i++) {
        const rx = ((i * 55 + time * 18) % (w + 30)) - 15;
        const ry = riverY + 6 + (i % 4) * 9;
        ctx.fillRect(Math.floor(rx), ry, 14, 2);
      }

      // Swaying pixel pine trees along meadow ridge
      const treePositions = [0.08, 0.15, 0.24, 0.72, 0.84, 0.92];
      treePositions.forEach((pct, idx) => {
        const tx = Math.floor(w * pct);
        const ty = Math.floor(h * 0.67 + Math.sin(tx * 0.02 + 1.4) * 8);
        const sway = Math.round(Math.sin(time * 1.8 + idx) * 1.2);
        // Trunk
        ctx.fillStyle = '#4A372B';
        ctx.fillRect(tx - 2, ty - 6, 4, 10);
        // Foliage
        ctx.fillStyle = isDark ? '#5C6345' : '#585E3D';
        ctx.fillRect(tx - 9 + sway, ty - 14, 18, 8);
        ctx.fillRect(tx - 6 + sway, ty - 21, 12, 7);
        ctx.fillRect(tx - 3 + sway, ty - 26, 6, 5);
      });

      // Warm floating fireflies / dust motes
      for (let i = 0; i < 14; i++) {
        const fx = ((i * 61 + Math.sin(time + i) * 20) % w + w) % w;
        const fy = h * 0.38 + Math.cos(time * 1.1 + i * 2) * (h * 0.22);
        const alpha = 0.35 + 0.45 * Math.sin(time * 2.5 + i);
        ctx.fillStyle = isDark
          ? `rgba(217, 160, 91, ${alpha})`
          : `rgba(184, 111, 82, ${alpha * 0.8})`;
        ctx.fillRect(Math.floor(fx), Math.floor(fy), 3, 3);
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col justify-between">
      {/* Live 16-bit Pixel Art Scenic Backdrop */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full [image-rendering:pixelated]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[#F3EBDD]/35 dark:bg-[#211A16]/45 crt-scanlines"
      />

      {/* Compact Top Utility Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-4 sm:px-6">
        <span className="font-pixel text-[10px] sm:text-xs tracking-widest text-[#352820] dark:text-[#F3EBDD] bg-[#FAF6EF]/85 dark:bg-[#30251D]/85 border border-[#CBBBA8] dark:border-[#4A3B31] rounded-lg px-3 py-1.5 backdrop-blur-sm">
          16-BIT PORTFOLIO RPG · {completedCount}/10 WORLDS
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF]/90 dark:bg-[#30251D]/90 px-3 font-pixel text-[10px] text-[#352820] dark:text-[#F3EBDD] backdrop-blur-sm hover:border-[#B86F52]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#C98264]" />
                <span>LIGHT</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#747A52]" />
                <span>DARK</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open settings"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF]/90 dark:bg-[#30251D]/90 text-[#352820] dark:text-[#F3EBDD] backdrop-blur-sm hover:border-[#B86F52]"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Title Hub Content */}
      <main className="relative z-10 mx-auto my-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Game Title & Main Menu Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#B86F52]/40 bg-[#FAF6EF]/90 dark:bg-[#30251D]/90 px-3 py-1.5 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#B86F52] dark:text-[#C98264]" aria-hidden="true" />
              <span className="font-pixel text-[10px] tracking-[0.18em] text-[#747A52] dark:text-[#9BA378]">
                WELCOME PLAYER 01
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.75rem,7vw,5rem)] font-bold leading-[0.98] tracking-tight text-[#352820] dark:text-[#F3EBDD] drop-shadow-[0_2px_0_rgba(250,246,239,0.5)] dark:drop-shadow-[0_2px_0_rgba(33,26,22,0.8)]">
              {UNIVERSE_DATA.gameTitle}
              <span className="mt-1 block font-pixel text-[clamp(1rem,2.4vw,1.65rem)] tracking-[0.14em] text-[#B86F52] dark:text-[#C98264]">
                {UNIVERSE_DATA.gameSubtitle}
              </span>
            </h1>

            <p className="mt-4 max-w-xl rounded-xl border border-[#CBBBA8]/70 dark:border-[#4A3B31]/80 bg-[#FAF6EF]/82 dark:bg-[#30251D]/82 px-4 py-3 text-base sm:text-lg font-medium text-[#352820] dark:text-[#F3EBDD] backdrop-blur-sm">
              “{UNIVERSE_DATA.tagline}”
            </p>

            {/* Primary RPG Hub Action Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3">
              <button
                type="button"
                onClick={onStartAdventure}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#B86F52] dark:bg-[#C98264] px-6 py-3 font-pixel text-xs tracking-wider text-[#FAF6EF] dark:text-[#211A16] shadow-[0_4px_0_#8F5139] dark:shadow-[0_4px_0_#94563D] arcade-btn-glow hover:bg-[#A66045] active:translate-y-[1px] transition-all whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                <span>START ADVENTURE</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('WORLD_MAP')}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border-2 border-[#747A52] dark:border-[#9BA378] bg-[#FAF6EF]/95 dark:bg-[#30251D]/95 px-5 py-3 font-pixel text-xs tracking-wider text-[#352820] dark:text-[#F3EBDD] hover:bg-[#747A52] hover:text-[#FAF6EF] dark:hover:bg-[#9BA378] dark:hover:text-[#211A16] transition-all whitespace-nowrap"
              >
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>EXPLORE WORLDS</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('PROFILE')}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/95 dark:bg-[#292019]/95 px-5 py-3 font-pixel text-xs tracking-wider text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] dark:hover:border-[#C98264] transition-all whitespace-nowrap"
              >
                <User className="h-4 w-4 shrink-0 text-[#B86F52] dark:text-[#C98264]" aria-hidden="true" />
                <span>PLAYER PROFILE</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Playable Character Card + Player Profile Stats + Avatar Customizer */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border-2 border-[#B86F52]/55 dark:border-[#C98264]/50 bg-[#FAF6EF]/95 dark:bg-[#30251D]/95 p-5 sm:p-6 backdrop-blur-md vintage-card-3d">
              <div className="flex items-center justify-between border-b border-[#E5D6C3] dark:border-[#4A3B31] pb-3">
                <span className="font-pixel text-[11px] tracking-wider text-[#B86F52] dark:text-[#C98264]">
                  PLAYER PROFILE
                </span>
                <span className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378] tabular-nums">
                  {completionPercent}% EXPLORED
                </span>
              </div>

              {/* Character Stage + Interactive Animation Preview */}
              <div className="mt-4 flex flex-col sm:flex-row items-center gap-4 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/70 dark:bg-[#292019] p-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#211A16]">
                    <PixelAvatar config={avatar} animState={animState} size={80} />
                  </div>
                  <div className="mt-2 flex gap-1">
                    {(['idle', 'walk', 'interact'] as AvatarAnimState[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setAnimState(mode)}
                        className={`rounded-md px-2 py-0.5 font-pixel text-[9px] uppercase transition-colors ${
                          animState === mode
                            ? 'bg-[#747A52] text-[#FAF6EF] dark:bg-[#9BA378] dark:text-[#211A16]'
                            : 'bg-[#FAF6EF] text-[#817467] dark:bg-[#30251D] dark:text-[#B8AA9B]'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Structured Profile Stats */}
                <dl className="w-full flex-1 divide-y divide-[#CBBBA8]/70 dark:divide-[#4A3B31] text-xs sm:text-sm">
                  <div className="flex justify-between gap-2 py-1.5">
                    <dt className="font-pixel text-[9px] text-[#747A52] dark:text-[#9BA378]">
                      PLAYER
                    </dt>
                    <dd className="font-semibold text-[#352820] dark:text-[#F3EBDD]">
                      {UNIVERSE_DATA.player.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 py-1.5">
                    <dt className="font-pixel text-[9px] text-[#747A52] dark:text-[#9BA378]">
                      LEVEL
                    </dt>
                    <dd className="font-pixel text-xs text-[#B86F52] dark:text-[#C98264] tabular-nums">
                      {playerLevel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 py-1.5">
                    <dt className="font-pixel text-[9px] text-[#747A52] dark:text-[#9BA378]">
                      CLASS
                    </dt>
                    <dd className="font-medium text-[#352820] dark:text-[#F3EBDD]">
                      {UNIVERSE_DATA.player.classLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 pt-1.5">
                    <dt className="font-pixel text-[9px] text-[#747A52] dark:text-[#9BA378]">
                      STATUS
                    </dt>
                    <dd className="text-right text-xs font-medium text-[#66584D] dark:text-[#C8BCB0]">
                      {UNIVERSE_DATA.player.status}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Avatar Customizer Drawer Toggle */}
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setShowCustomizer((v) => !v)}
                  className="flex w-full min-h-[40px] items-center justify-center gap-2 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3 py-2 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52] dark:hover:border-[#C98264] transition-colors"
                >
                  <Palette className="h-3.5 w-3.5 text-[#B86F52] dark:text-[#C98264]" />
                  <span>
                    {showCustomizer ? 'Hide Avatar Customizer' : 'Customize Playable Avatar'}
                  </span>
                </button>

                {showCustomizer && (
                  <div className="mt-3 rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD]/75 dark:bg-[#211A16]/75 p-3.5">
                    <AvatarCustomizer avatar={avatar} onChange={onUpdateAvatar} />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Subtle Ground Footer Hint */}
      <div className="relative z-10 pb-4 text-center">
        <p className="font-pixel text-[10px] tracking-widest text-[#352820]/80 dark:text-[#F3EBDD]/80">
          DESKTOP: WASD / ARROWS + MOUSE · MOBILE: TOUCH JOYSTICK & TAP
        </p>
      </div>
    </div>
  );
}
