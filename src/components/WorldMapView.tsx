import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { UNIVERSE_DATA } from '../data/universeData';
import type {
  AvatarConfig,
  GameSettings,
  WorldDefinition,
  WorldId,
} from '../types/game';
import type { ThemeMode } from '../hooks/useTheme';
import { drawPixelHeroOnCanvas } from './PixelAvatar';
import { VirtualJoystick } from './VirtualJoystick';

const MAP_W = 1680;
const MAP_H = 1080;

// Visual stepping-path connections between the 10 islands
const SEA_ROUTES: Array<[WorldId, WorldId]> = [
  ['truecompanion', 'cineflix'],
  ['cineflix', 'soan-booth'],
  ['soan-booth', 'neobharat-2050'],
  ['truecompanion', 'safenest-ai'],
  ['safenest-ai', 'smartexit'],
  ['smartexit', 'translatorbuddy'],
  ['translatorbuddy', 'timetravelos'],
  ['neobharat-2050', 'timetravelos'],
  ['smartexit', 'signal-ai'],
  ['translatorbuddy', 'portfolio-exe'],
  ['signal-ai', 'portfolio-exe'],
];

interface WorldMapViewProps {
  avatar: AvatarConfig;
  completedWorlds: WorldId[];
  settings: GameSettings;
  theme: ThemeMode;
  onEnterWorld: (worldId: WorldId) => void;
  onMapFirstVisit: () => void;
}

export function WorldMapView({
  avatar,
  completedWorlds,
  settings,
  theme,
  onEnterWorld,
  onMapFirstVisit,
}: WorldMapViewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef({ x: 280, y: 310, targetX: null as number | null, targetY: null as number | null });
  const keysRef = useRef<Record<string, boolean>>({});
  const joyRef = useRef({ dx: 0, dy: 0 });
  const camRef = useRef({ x: 0, y: 0 });

  const [selectedWorld, setSelectedWorld] = useState<WorldDefinition>(
    UNIVERSE_DATA.worlds[0]
  );
  const [nearbyWorld, setNearbyWorld] = useState<WorldDefinition | null>(
    UNIVERSE_DATA.worlds[0]
  );
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    onMapFirstVisit();
    setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 900);
  }, [onMapFirstVisit]);

  // Keyboard movement & Enter/Space to enter nearby world
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        keysRef.current[k] = true;
        playerRef.current.targetX = null;
        playerRef.current.targetY = null;
      }
      if ((k === 'enter' || k === ' ') && nearbyWorld) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag !== 'BUTTON' && tag !== 'A') {
          e.preventDefault();
          onEnterWorld(nearbyWorld.id);
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [nearbyWorld, onEnterWorld]);

  // Main 60 FPS Canvas World Map Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;
    let lastNearbyId: WorldId | null = 'truecompanion';

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const drawIslandLandmark = (w: WorldDefinition, cx: number, cy: number, t: number) => {
      const bob = Math.sin(t * 2.5 + cx * 0.01) * 3;
      ctx.save();
      switch (w.id) {
        case 'truecompanion': {
          // Cozy trees + floating friendship star
          ctx.fillStyle = '#4A372B';
          ctx.fillRect(cx - 34, cy - 16, 6, 14);
          ctx.fillRect(cx + 26, cy - 12, 6, 12);
          ctx.fillStyle = '#585E3D';
          ctx.fillRect(cx - 44, cy - 30, 26, 16);
          ctx.fillRect(cx + 18, cy - 24, 22, 14);
          // Floating star
          ctx.fillStyle = '#E8B86D';
          ctx.fillRect(cx - 4, cy - 34 + bob, 8, 8);
          ctx.fillRect(cx - 8, cy - 31 + bob, 16, 2);
          ctx.fillRect(cx - 1, cy - 38 + bob, 2, 16);
          break;
        }
        case 'cineflix': {
          // Vintage movie marquee
          ctx.fillStyle = '#352820';
          ctx.fillRect(cx - 26, cy - 34, 52, 26);
          ctx.fillStyle = '#F3EBDD';
          ctx.fillRect(cx - 20, cy - 28, 40, 14);
          ctx.fillStyle = '#B86F52';
          ctx.beginPath();
          ctx.moveTo(cx - 5, cy - 25);
          ctx.lineTo(cx + 7, cy - 21);
          ctx.lineTo(cx - 5, cy - 17);
          ctx.fill();
          break;
        }
        case 'soan-booth': {
          // Retro pixel camera studio
          ctx.fillStyle = '#352820';
          ctx.fillRect(cx - 22, cy - 30, 44, 24);
          ctx.fillStyle = '#FAF6EF';
          ctx.fillRect(cx - 8, cy - 24, 16, 12);
          ctx.fillStyle = '#747A52';
          ctx.fillRect(cx - 4, cy - 21, 8, 6);
          // Periodic warm flash
          if (Math.sin(t * 3) > 0.85) {
            ctx.fillStyle = 'rgba(250, 246, 239, 0.7)';
            ctx.fillRect(cx + 12, cy - 34, 8, 8);
          }
          break;
        }
        case 'neobharat-2050': {
          // Solar eco towers & lotus spire
          ctx.fillStyle = '#FAF6EF';
          ctx.fillRect(cx - 28, cy - 32, 14, 26);
          ctx.fillRect(cx - 8, cy - 46, 16, 40);
          ctx.fillRect(cx + 14, cy - 28, 14, 22);
          ctx.fillStyle = '#747A52';
          ctx.fillRect(cx - 26, cy - 22, 10, 4);
          ctx.fillRect(cx - 5, cy - 34, 10, 5);
          ctx.fillRect(cx + 16, cy - 18, 10, 4);
          break;
        }
        case 'safenest-ai': {
          // Cozy timber safe-house with warm glowing window
          ctx.fillStyle = '#B86F52';
          ctx.beginPath();
          ctx.moveTo(cx - 24, cy - 20);
          ctx.lineTo(cx, cy - 38);
          ctx.lineTo(cx + 24, cy - 20);
          ctx.fill();
          ctx.fillStyle = '#FAF6EF';
          ctx.fillRect(cx - 18, cy - 20, 36, 18);
          ctx.fillStyle = '#E8B86D';
          ctx.fillRect(cx - 5, cy - 14, 10, 8);
          break;
        }
        case 'smartexit': {
          // Puzzle manor + floating brass key
          ctx.fillStyle = '#352820';
          ctx.fillRect(cx - 24, cy - 34, 48, 28);
          ctx.fillStyle = '#E5D6C3';
          ctx.fillRect(cx - 6, cy - 20, 12, 14);
          ctx.fillStyle = '#D9A05B';
          ctx.fillRect(cx + 18, cy - 36 + bob, 10, 4);
          ctx.fillRect(cx + 14, cy - 38 + bob, 6, 8);
          break;
        }
        case 'translatorbuddy': {
          // Floating open parchment books
          ctx.fillStyle = '#FAF6EF';
          ctx.fillRect(cx - 24, cy - 28 + bob, 18, 12);
          ctx.fillRect(cx + 6, cy - 34 - bob, 18, 12);
          ctx.fillStyle = '#B86F52';
          ctx.fillRect(cx - 16, cy - 28 + bob, 2, 12);
          ctx.fillRect(cx + 14, cy - 34 - bob, 2, 12);
          break;
        }
        case 'timetravelos': {
          // Rotating steampunk brass gear
          ctx.translate(cx, cy - 22);
          ctx.rotate(t * 0.9);
          ctx.fillStyle = '#D9A05B';
          ctx.fillRect(-14, -4, 28, 8);
          ctx.fillRect(-4, -14, 8, 28);
          ctx.fillStyle = '#352820';
          ctx.fillRect(-6, -6, 12, 12);
          break;
        }
        case 'signal-ai': {
          // Dish + expanding signal waves
          ctx.fillStyle = '#FAF6EF';
          ctx.fillRect(cx - 3, cy - 26, 6, 20);
          ctx.fillRect(cx - 14, cy - 32, 28, 8);
          const r = 10 + ((t * 16) % 18);
          ctx.strokeStyle = `rgba(201, 130, 100, ${Math.max(0, 1 - r / 28)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy - 30, r, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
          break;
        }
        case 'portfolio-exe': {
          // Central Developer HQ citadel
          ctx.fillStyle = '#FAF6EF';
          ctx.fillRect(cx - 26, cy - 36, 52, 30);
          ctx.fillStyle = '#352820';
          ctx.fillRect(cx - 20, cy - 30, 40, 18);
          ctx.fillStyle = '#9BA378';
          ctx.fillRect(cx - 14, cy - 25, 16, 3);
          ctx.fillRect(cx - 14, cy - 19, 26, 3);
          break;
        }
      }
      ctx.restore();
    };

    const draw = () => {
      time += 0.016;
      const vw = canvas.width;
      const vh = canvas.height;
      const isDark = theme === 'dark';

      // Input movement vector
      let vx = joyRef.current.dx;
      let vy = joyRef.current.dy;
      if (keysRef.current['arrowleft'] || keysRef.current['a']) vx -= 1;
      if (keysRef.current['arrowright'] || keysRef.current['d']) vx += 1;
      if (keysRef.current['arrowup'] || keysRef.current['w']) vy -= 1;
      if (keysRef.current['arrowdown'] || keysRef.current['s']) vy += 1;

      const speed = 4.6;
      let isMoving = false;

      if (Math.hypot(vx, vy) > 0.08) {
        const mag = Math.hypot(vx, vy);
        playerRef.current.x = Math.max(
          80,
          Math.min(MAP_W - 80, playerRef.current.x + (vx / mag) * speed)
        );
        playerRef.current.y = Math.max(
          80,
          Math.min(MAP_H - 80, playerRef.current.y + (vy / mag) * speed)
        );
        isMoving = true;
      } else if (
        playerRef.current.targetX !== null &&
        playerRef.current.targetY !== null
      ) {
        const dx = playerRef.current.targetX - playerRef.current.x;
        const dy = playerRef.current.targetY - playerRef.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 6) {
          playerRef.current.x += (dx / dist) * speed * 1.15;
          playerRef.current.y += (dy / dist) * speed * 1.15;
          isMoving = true;
        } else {
          playerRef.current.targetX = null;
          playerRef.current.targetY = null;
        }
      }

      // Smooth camera follow clamped to archipelago bounds
      const targetCamX = Math.max(0, Math.min(MAP_W - vw, playerRef.current.x - vw / 2));
      const targetCamY = Math.max(0, Math.min(MAP_H - vh, playerRef.current.y - vh / 2));
      camRef.current.x += (targetCamX - camRef.current.x) * 0.12;
      camRef.current.y += (targetCamY - camRef.current.y) * 0.12;

      // Check nearest island
      let closest: WorldDefinition | null = null;
      let minDist = 135;
      for (const w of UNIVERSE_DATA.worlds) {
        const d = Math.hypot(playerRef.current.x - w.mapX, playerRef.current.y - w.mapY);
        if (d < minDist) {
          minDist = d;
          closest = w;
        }
      }
      if ((closest?.id ?? null) !== lastNearbyId) {
        lastNearbyId = closest?.id ?? null;
        setNearbyWorld(closest);
        if (closest) {
          setSelectedWorld(closest);
        }
      }

      // 1. Earthy Ocean Canvas
      ctx.fillStyle = isDark ? '#272E29' : '#96A89E';
      ctx.fillRect(0, 0, vw, vh);

      ctx.save();
      ctx.translate(-Math.round(camRef.current.x), -Math.round(camRef.current.y));

      // Animated pixel water waves
      ctx.fillStyle = isDark ? 'rgba(203, 187, 168, 0.08)' : 'rgba(250, 246, 239, 0.28)';
      for (let gx = 40; gx < MAP_W; gx += 120) {
        for (let gy = 40; gy < MAP_H; gy += 90) {
          const offset = Math.sin(time * 1.7 + gx * 0.02 + gy * 0.01) * 10;
          ctx.fillRect(Math.round(gx + offset), gy, 24, 3);
          ctx.fillRect(Math.round(gx + offset + 12), gy + 14, 14, 2);
        }
      }

      // 2. Stepping-stone / wooden sea routes between islands
      ctx.strokeStyle = isDark ? 'rgba(229, 214, 195, 0.25)' : 'rgba(53, 40, 32, 0.25)';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 10]);
      SEA_ROUTES.forEach(([aId, bId]) => {
        const a = UNIVERSE_DATA.worlds.find((w) => w.id === aId);
        const b = UNIVERSE_DATA.worlds.find((w) => w.id === bId);
        if (!a || !b) return;
        ctx.beginPath();
        ctx.moveTo(a.mapX, a.mapY);
        ctx.lineTo(b.mapX, b.mapY);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // 3. Render 10 Unique Pixel Islands
      for (const w of UNIVERSE_DATA.worlds) {
        const isDone = completedWorlds.includes(w.id);
        const isNear = closest?.id === w.id;

        // Soft animated coastal foam halo
        const pulse = Math.sin(time * 2.4 + w.mapX * 0.01) * 4;
        ctx.fillStyle = isDark
          ? 'rgba(229, 214, 195, 0.14)'
          : 'rgba(250, 246, 239, 0.45)';
        ctx.beginPath();
        ctx.ellipse(w.mapX, w.mapY + 6, 94 + pulse, 56 + pulse * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Highlight beacon if player is near
        if (isNear) {
          ctx.strokeStyle = isDark ? '#C98264' : '#B86F52';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(w.mapX, w.mapY + 6, 102, 62, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Island rim / cliff base
        ctx.fillStyle = w.islandPalette.rim;
        ctx.beginPath();
        ctx.ellipse(w.mapX, w.mapY + 12, 82, 46, 0, 0, Math.PI * 2);
        ctx.fill();

        // Island grass / terrain top
        ctx.fillStyle = w.islandPalette.ground;
        ctx.beginPath();
        ctx.ellipse(w.mapX, w.mapY, 80, 44, 0, 0, Math.PI * 2);
        ctx.fill();

        // Animated pixel landmark
        drawIslandLandmark(w, w.mapX, w.mapY, time);

        // Completed golden/olive flag badge
        if (isDone) {
          ctx.fillStyle = '#747A52';
          ctx.fillRect(w.mapX + 46, w.mapY - 40, 22, 22);
          ctx.fillStyle = '#FAF6EF';
          ctx.font = 'bold 13px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('✓', w.mapX + 57, w.mapY - 24);
        }

        // Island Label Plate
        const label = w.projectName;
        ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
        const textW = Math.max(94, ctx.measureText(label).width + 20);
        ctx.fillStyle = isDark ? 'rgba(33, 26, 22, 0.9)' : 'rgba(250, 246, 239, 0.94)';
        ctx.fillRect(Math.round(w.mapX - textW / 2), w.mapY + 34, Math.round(textW), 24);
        ctx.strokeStyle = isNear ? '#B86F52' : '#CBBBA8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(Math.round(w.mapX - textW / 2), w.mapY + 34, Math.round(textW), 24);
        ctx.fillStyle = isDark ? '#F3EBDD' : '#352820';
        ctx.textAlign = 'center';
        ctx.fillText(label, w.mapX, w.mapY + 50);
      }

      // 4. Drifting overhead soft pixel clouds
      ctx.fillStyle = isDark ? 'rgba(48, 37, 29, 0.32)' : 'rgba(250, 246, 239, 0.48)';
      for (let i = 0; i < 6; i++) {
        const cx = ((i * 310 + time * (14 + i * 2)) % (MAP_W + 180)) - 90;
        const cy = 90 + (i % 4) * 250;
        ctx.fillRect(Math.round(cx), cy, 76, 18);
        ctx.fillRect(Math.round(cx) + 14, cy - 10, 46, 10);
      }

      // 5. Playable Customized Pixel Hero
      drawPixelHeroOnCanvas(
        ctx,
        playerRef.current.x,
        playerRef.current.y,
        avatar,
        2.7,
        time,
        isMoving
      );

      ctx.restore();
      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [avatar, completedWorlds, theme]);

  // Tap/click on Canvas to walk toward island or point
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const worldX = e.clientX - rect.left + camRef.current.x;
    const worldY = e.clientY - rect.top + camRef.current.y;

    // Check if an island was tapped directly
    for (const w of UNIVERSE_DATA.worlds) {
      if (Math.hypot(worldX - w.mapX, worldY - w.mapY) < 92) {
        setSelectedWorld(w);
        playerRef.current.targetX = w.mapX;
        playerRef.current.targetY = w.mapY + 26;
        return;
      }
    }

    playerRef.current.targetX = Math.max(80, Math.min(MAP_W - 80, worldX));
    playerRef.current.targetY = Math.max(80, Math.min(MAP_H - 80, worldY));
  };

  const focusIsland = (world: WorldDefinition) => {
    setSelectedWorld(world);
    playerRef.current.targetX = world.mapX;
    playerRef.current.targetY = world.mapY + 26;
  };

  const showJoystick =
    settings.showTouchControls === 'always' ||
    (settings.showTouchControls === 'auto' && isTouchDevice);

  const isSelectedCompleted = completedWorlds.includes(selectedWorld.id);

  return (
    <div className="flex flex-col h-[calc(100vh-56px)] sm:h-[calc(100vh-64px)] overflow-hidden">
      {/* Quick Scrollable World Dock Strip for Instant Island Navigation */}
      <div className="shrink-0 border-b border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#292019] px-3 py-2">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto pb-0.5">
          <span className="hidden sm:inline-flex items-center gap-1 font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378] whitespace-nowrap shrink-0 mr-1">
            <Compass className="h-3.5 w-3.5" /> ISLANDS:
          </span>
          {UNIVERSE_DATA.worlds.map((w, idx) => {
            const active = selectedWorld.id === w.id;
            const done = completedWorlds.includes(w.id);
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => focusIsland(w)}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:border-[#C98264] dark:bg-[#C98264] dark:text-[#211A16]'
                    : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52]'
                }`}
              >
                <span className="font-pixel text-[9px] opacity-80">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{w.projectName}</span>
                {done && (
                  <CheckCircle2
                    className={`h-3 w-3 shrink-0 ${
                      active ? 'text-[#FAF6EF] dark:text-[#211A16]' : 'text-[#747A52] dark:text-[#9BA378]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Pixel Archipelago Canvas Viewport */}
      <div className="relative flex-1 overflow-hidden">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="h-full w-full block cursor-pointer"
        />

        {/* Subtle Map Controls Hint Pill on Desktop */}
        <div className="pointer-events-none hidden md:flex items-center gap-2 absolute top-3 left-3 rounded-xl border border-[#CBBBA8]/80 dark:border-[#4A3B31]/80 bg-[#FAF6EF]/90 dark:bg-[#30251D]/90 px-3 py-1.5 text-xs text-[#66584D] dark:text-[#C8BCB0] backdrop-blur-sm">
          <span className="font-pixel text-[9px] text-[#B86F52] dark:text-[#C98264]">
            MOVE:
          </span>
          <span>WASD / Arrows or Click any Island · Press Enter to explore</span>
        </div>

        {/* Selected / Nearby Island Floating Preview Card */}
        <div className="absolute top-3 right-3 left-3 sm:left-auto sm:w-80 z-20 rounded-2xl border-2 border-[#B86F52]/60 dark:border-[#C98264]/60 bg-[#FAF6EF]/95 dark:bg-[#30251D]/95 p-4 shadow-xl backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <span className="font-pixel text-[10px] tracking-wider text-[#B86F52] dark:text-[#C98264]">
              {selectedWorld.worldNumber}
            </span>
            <span className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378] flex items-center gap-1">
              {isSelectedCompleted ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" /> CLEARED
                </>
              ) : (
                <>
                  <Sparkles className="h-3 w-3" /> +{selectedWorld.xpReward} XP
                </>
              )}
            </span>
          </div>

          <h2 className="mt-1 font-display text-lg font-bold text-[#352820] dark:text-[#F3EBDD]">
            {selectedWorld.worldTitle}
          </h2>
          <p className="text-xs font-medium text-[#747A52] dark:text-[#9BA378]">
            {selectedWorld.biomeLabel} · {selectedWorld.projectName}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#66584D] dark:text-[#C8BCB0]">
            {selectedWorld.tagline}
          </p>

          <button
            type="button"
            onClick={() => onEnterWorld(selectedWorld.id)}
            className="mt-3.5 flex w-full min-h-[42px] items-center justify-center rounded-xl bg-[#B86F52] dark:bg-[#C98264] px-4 py-2 font-pixel text-[11px] tracking-wider text-[#FAF6EF] dark:text-[#211A16] shadow-[0_3px_0_#8F5139] dark:shadow-[0_3px_0_#94563D] hover:bg-[#A66045] active:translate-y-[1px] transition-all"
          >
            ENTER WORLD
          </button>
        </div>

        {/* Mobile / Optional On-Screen Virtual Joystick */}
        {showJoystick && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
            <VirtualJoystick
              onVectorChange={(dx, dy) => {
                joyRef.current = { dx, dy };
                if (Math.hypot(dx, dy) > 0.1) {
                  playerRef.current.targetX = null;
                  playerRef.current.targetY = null;
                }
              }}
              actionLabel={nearbyWorld ? 'ENTER WORLD' : 'WALK TO ISLAND'}
              actionDisabled={!nearbyWorld}
              onAction={() => {
                if (nearbyWorld) onEnterWorld(nearbyWorld.id);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
