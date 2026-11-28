import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Sparkles, User } from 'lucide-react';
import { UNIVERSE_DATA } from '../../data/universeData';
import type { AvatarConfig, GameSettings } from '../../types/game';
import { drawPixelHeroOnCanvas } from '../PixelAvatar';
import { VirtualJoystick } from '../VirtualJoystick';
import { soundFx } from '../../utils/soundFx';

interface World10Props {
  avatar: AvatarConfig;
  settings: GameSettings;
  onOpenProfile: () => void;
  onComplete: (score: number) => void;
}

const SKILL_ORBS = [
  { id: 'react', label: 'React', x: 110, y: 110 },
  { id: 'ts', label: 'TypeScript', x: 250, y: 88 },
  { id: 'ai', label: 'AI APIs', x: 470, y: 100 },
  { id: 'tailwind', label: 'Tailwind', x: 135, y: 275 },
  { id: 'python', label: 'Python', x: 480, y: 265 },
];

const DEV_DESK = { x: 310, y: 170 };

export function World10PortfolioHQ({
  avatar,
  settings,
  onOpenProfile,
  onComplete,
}: World10Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef({ x: 310, y: 280, tx: null as number | null, ty: null as number | null });
  const keysRef = useRef<Record<string, boolean>>({});
  const joyRef = useRef({ dx: 0, dy: 0 });
  const doneRef = useRef(false);

  const [collectedOrbs, setCollectedOrbs] = useState<string[]>([]);
  const [deskVisited, setDeskVisited] = useState(false);
  const [status, setStatus] = useState(
    "Welcome to Annanya's Developer HQ! Collect all 5 Skill Power-Up orbs and inspect the Central Desk."
  );

  const orbsRef = useRef<string[]>([]);
  orbsRef.current = collectedOrbs;
  const deskRef = useRef(false);
  deskRef.current = deskVisited;

  useEffect(() => {
    if (!doneRef.current && collectedOrbs.length === SKILL_ORBS.length && deskVisited) {
      doneRef.current = true;
      onComplete(100);
    }
  }, [collectedOrbs.length, deskVisited, onComplete]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        keysRef.current[k] = true;
        playerRef.current.tx = null;
        playerRef.current.ty = null;
      }
    };
    const up = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const loop = () => {
      time += 0.016;
      const w = canvas.width;
      const h = canvas.height;

      let vx = joyRef.current.dx;
      let vy = joyRef.current.dy;
      if (keysRef.current['arrowleft'] || keysRef.current['a']) vx -= 1;
      if (keysRef.current['arrowright'] || keysRef.current['d']) vx += 1;
      if (keysRef.current['arrowup'] || keysRef.current['w']) vy -= 1;
      if (keysRef.current['arrowdown'] || keysRef.current['s']) vy += 1;

      let moving = false;
      const speed = 3.3;

      if (Math.hypot(vx, vy) > 0.08) {
        const m = Math.hypot(vx, vy);
        playerRef.current.x = Math.max(30, Math.min(w - 30, playerRef.current.x + (vx / m) * speed));
        playerRef.current.y = Math.max(40, Math.min(h - 24, playerRef.current.y + (vy / m) * speed));
        moving = true;
      } else if (playerRef.current.tx !== null && playerRef.current.ty !== null) {
        const dx = playerRef.current.tx - playerRef.current.x;
        const dy = playerRef.current.ty - playerRef.current.y;
        const d = Math.hypot(dx, dy);
        if (d > 5) {
          playerRef.current.x += (dx / d) * speed;
          playerRef.current.y += (dy / d) * speed;
          moving = true;
        } else {
          playerRef.current.tx = null;
          playerRef.current.ty = null;
        }
      }

      // Collect power-up orbs
      for (const orb of SKILL_ORBS) {
        if (
          !orbsRef.current.includes(orb.id) &&
          Math.hypot(playerRef.current.x - orb.x, playerRef.current.y - orb.y) < 32
        ) {
          soundFx.pickup(settings.soundEnabled);
          setCollectedOrbs((prev) => (prev.includes(orb.id) ? prev : [...prev, orb.id]));
          setStatus(`Skill Power-Up unlocked: ${orb.label}!`);
        }
      }

      // Inspect Central Developer Desk
      if (
        !deskRef.current &&
        Math.hypot(playerRef.current.x - DEV_DESK.x, playerRef.current.y - DEV_DESK.y) < 56
      ) {
        soundFx.pickup(settings.soundEnabled);
        setDeskVisited(true);
        setStatus("Inspected Annanya's Developer Desk — Portfolio Archives synced!");
      }

      // Warm cozy studio floor
      ctx.fillStyle = '#E5D6C3';
      ctx.fillRect(0, 0, w, h);

      // Subtle floor tile grid
      ctx.strokeStyle = 'rgba(129, 116, 103, 0.18)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 40) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 40) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Studio rug
      ctx.fillStyle = '#FAF6EF';
      ctx.fillRect(190, 120, 240, 115);
      ctx.strokeStyle = '#B86F52';
      ctx.lineWidth = 3;
      ctx.strokeRect(198, 128, 224, 99);

      // Central Developer Desk with Dual Pixel Monitors
      ctx.fillStyle = '#4A372B';
      ctx.fillRect(DEV_DESK.x - 56, DEV_DESK.y - 24, 112, 46);
      ctx.fillStyle = '#211A16';
      ctx.fillRect(DEV_DESK.x - 40, DEV_DESK.y - 18, 34, 22);
      ctx.fillRect(DEV_DESK.x + 6, DEV_DESK.y - 18, 34, 22);
      ctx.fillStyle = deskRef.current ? '#9BA378' : '#C98264';
      ctx.fillRect(DEV_DESK.x - 36, DEV_DESK.y - 14, 26, 14);
      ctx.fillRect(DEV_DESK.x + 10, DEV_DESK.y - 14, 26, 14);
      ctx.fillStyle = '#352820';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        deskRef.current ? 'DEV DESK ✓' : 'INSPECT DESK',
        DEV_DESK.x,
        DEV_DESK.y - 32
      );

      // Draw Skill Power-Up Orbs
      SKILL_ORBS.forEach((orb, i) => {
        if (orbsRef.current.includes(orb.id)) return;
        const bob = Math.sin(time * 3.5 + i) * 4;
        ctx.fillStyle = i % 2 === 0 ? '#B86F52' : '#747A52';
        ctx.beginPath();
        ctx.arc(orb.x, orb.y + bob, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FAF6EF';
        ctx.fillRect(orb.x - 3, orb.y - 3 + bob, 6, 6);
        ctx.fillStyle = '#352820';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(orb.label, orb.x, orb.y + 26 + bob);
      });

      drawPixelHeroOnCanvas(ctx, playerRef.current.x, playerRef.current.y, avatar, 2.3, time, moving);
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [avatar, settings.soundEnabled]);

  const handleTap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    playerRef.current.tx = ((e.clientX - rect.left) * canvas.width) / rect.width;
    playerRef.current.ty = ((e.clientY - rect.top) * canvas.height) / rect.height;
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
            <Sparkles className="h-3.5 w-3.5" />
            POWER-UPS {collectedOrbs.length}/{SKILL_ORBS.length}
          </span>
          <span className="font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378]">
            DESK: {deskVisited ? 'SYNCED ✓' : 'PENDING'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            doneRef.current = false;
            playerRef.current = { x: 310, y: 280, tx: null, ty: null };
            setCollectedOrbs([]);
            setDeskVisited(false);
            setStatus("HQ Studio refreshed! Collect all 5 Skill Orbs and visit Annanya's Desk.");
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] px-2.5 py-1 text-xs text-[#66584D] dark:text-[#C8BCB0]"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border-2 border-[#CBBBA8] dark:border-[#4A3B31]">
        <canvas
          ref={canvasRef}
          width={620}
          height={350}
          onClick={handleTap}
          className="w-full h-auto block cursor-pointer touch-none"
        />
      </div>

      <p className="rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
        {status}
      </p>

      {/* HQ Quick Contact Portals & Full Profile Shortcut */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={onOpenProfile}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#747A52] dark:bg-[#9BA378] px-3 py-1.5 font-pixel text-[10px] text-[#FAF6EF] dark:text-[#211A16]"
        >
          <User className="h-3.5 w-3.5" />
          <span>OPEN FULL PROFILE</span>
        </button>
        {UNIVERSE_DATA.contacts.map((c) => (
          <a
            key={c.id}
            href={c.href}
            target={c.external ? '_blank' : undefined}
            rel={c.external ? 'noopener noreferrer' : undefined}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#292019] px-3 py-1.5 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52]"
          >
            <span>{c.label}</span>
            <ArrowUpRight className="h-3 w-3 text-[#B86F52]" />
          </a>
        ))}
      </div>

      {settings.showTouchControls !== 'off' && (
        <div className="sm:hidden pt-1">
          <VirtualJoystick
            onVectorChange={(dx, dy) => {
              joyRef.current = { dx, dy };
            }}
          />
        </div>
      )}
    </div>
  );
}
