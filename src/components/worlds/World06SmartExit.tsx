import { useEffect, useRef, useState } from 'react';
import { Clock, KeyRound, Lock, RotateCcw } from 'lucide-react';
import type { AvatarConfig, GameSettings } from '../../types/game';
import { drawPixelHeroOnCanvas } from '../PixelAvatar';
import { VirtualJoystick } from '../VirtualJoystick';
import { soundFx } from '../../utils/soundFx';

interface World06Props {
  avatar: AvatarConfig;
  settings: GameSettings;
  onComplete: (score: number) => void;
}

const KEYS = [
  { id: 'brass', x: 96, y: 92, label: 'Brass Key' },
  { id: 'ivory', x: 520, y: 280, label: 'Ivory Key' },
];
const CLUE_DESK = { x: 112, y: 276 };
const EXIT_DOOR = { x: 545, y: 92 };

export function World06SmartExit({ avatar, settings, onComplete }: World06Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef({ x: 310, y: 185, tx: null as number | null, ty: null as number | null });
  const keysInputRef = useRef<Record<string, boolean>>({});
  const joyRef = useRef({ dx: 0, dy: 0 });
  const doneRef = useRef(false);

  const [foundKeys, setFoundKeys] = useState<string[]>([]);
  const [clueRead, setClueRead] = useState(false);
  const [showLock, setShowLock] = useState(false);
  const [timeLeft, setTimeLeft] = useState(75);
  const [status, setStatus] = useState(
    'Explore the manor! Find 2 hidden keys, read the desk clue, and unlock the top-right Exit Door.'
  );

  const foundKeysRef = useRef<string[]>([]);
  foundKeysRef.current = foundKeys;
  const clueRef = useRef(false);
  clueRef.current = clueRead;

  // Countdown timer
  useEffect(() => {
    if (doneRef.current || timeLeft <= 0) return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timeLeft]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        keysInputRef.current[k] = true;
        playerRef.current.tx = null;
        playerRef.current.ty = null;
      }
    };
    const up = (e: KeyboardEvent) => {
      keysInputRef.current[e.key.toLowerCase()] = false;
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
      if (keysInputRef.current['arrowleft'] || keysInputRef.current['a']) vx -= 1;
      if (keysInputRef.current['arrowright'] || keysInputRef.current['d']) vx += 1;
      if (keysInputRef.current['arrowup'] || keysInputRef.current['w']) vy -= 1;
      if (keysInputRef.current['arrowdown'] || keysInputRef.current['s']) vy += 1;

      let moving = false;
      const speed = 3.3;

      if (!doneRef.current && timeLeft > 0) {
        if (Math.hypot(vx, vy) > 0.08) {
          const m = Math.hypot(vx, vy);
          playerRef.current.x = Math.max(36, Math.min(w - 36, playerRef.current.x + (vx / m) * speed));
          playerRef.current.y = Math.max(40, Math.min(h - 30, playerRef.current.y + (vy / m) * speed));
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
      }

      // Check pickups
      for (const keyItem of KEYS) {
        if (
          !foundKeysRef.current.includes(keyItem.id) &&
          Math.hypot(playerRef.current.x - keyItem.x, playerRef.current.y - keyItem.y) < 30
        ) {
          soundFx.pickup(settings.soundEnabled);
          setFoundKeys((prev) => (prev.includes(keyItem.id) ? prev : [...prev, keyItem.id]));
          setStatus(`Found the ${keyItem.label}!`);
        }
      }

      if (
        !clueRef.current &&
        Math.hypot(playerRef.current.x - CLUE_DESK.x, playerRef.current.y - CLUE_DESK.y) < 36
      ) {
        soundFx.pickup(settings.soundEnabled);
        setClueRead(true);
        setStatus('Clue Note: "The SmartExit code is the fewest steps: 3 -> 1!"');
      }

      if (
        !doneRef.current &&
        foundKeysRef.current.length === 2 &&
        Math.hypot(playerRef.current.x - EXIT_DOOR.x, playerRef.current.y - EXIT_DOOR.y) < 40
      ) {
        setShowLock(true);
      }

      // Draw Cozy Mansion Floorboards
      ctx.fillStyle = '#4A372B';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#5D4637';
      for (let y = 24; y < h - 24; y += 22) {
        ctx.fillRect(24, y, w - 48, 20);
      }

      // Rug in center
      ctx.fillStyle = '#B86F52';
      ctx.fillRect(215, 128, 190, 114);
      ctx.fillStyle = '#E5D6C3';
      ctx.strokeStyle = '#E5D6C3';
      ctx.lineWidth = 3;
      ctx.strokeRect(225, 138, 170, 94);

      // Decorative inner walls
      ctx.fillStyle = '#352820';
      ctx.fillRect(185, 24, 14, 96);
      ctx.fillRect(420, 235, 14, 110);

      // Clue Desk
      ctx.fillStyle = '#8F583E';
      ctx.fillRect(CLUE_DESK.x - 22, CLUE_DESK.y - 14, 44, 28);
      ctx.fillStyle = '#FAF6EF';
      ctx.fillRect(CLUE_DESK.x - 8, CLUE_DESK.y - 7, 16, 12);
      ctx.fillStyle = '#FAF6EF';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(clueRef.current ? 'CLUE ✓' : 'CLUE', CLUE_DESK.x, CLUE_DESK.y - 20);

      // Exit Door
      const unlockedReady = foundKeysRef.current.length === 2;
      ctx.fillStyle = unlockedReady ? '#747A52' : '#B86F52';
      ctx.fillRect(EXIT_DOOR.x - 22, EXIT_DOOR.y - 24, 44, 48);
      ctx.fillStyle = '#FAF6EF';
      ctx.fillRect(EXIT_DOOR.x + 8, EXIT_DOOR.y - 2, 6, 6);
      ctx.fillText(unlockedReady ? 'EXIT OPEN' : 'EXIT LOCKED', EXIT_DOOR.x, EXIT_DOOR.y - 30);

      // Hidden Keys
      KEYS.forEach((k) => {
        if (foundKeysRef.current.includes(k.id)) return;
        const bob = Math.sin(time * 4 + k.x) * 3;
        ctx.fillStyle = '#D9A05B';
        ctx.fillRect(k.x - 9, k.y - 4 + bob, 18, 6);
        ctx.fillRect(k.x - 12, k.y - 7 + bob, 8, 12);
        ctx.fillStyle = '#FAF6EF';
        ctx.fillText('KEY', k.x, k.y - 14 + bob);
      });

      drawPixelHeroOnCanvas(ctx, playerRef.current.x, playerRef.current.y, avatar, 2.3, time, moving);

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [avatar, settings.soundEnabled, timeLeft]);

  const handleCanvasTap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    playerRef.current.tx = ((e.clientX - rect.left) * canvas.width) / rect.width;
    playerRef.current.ty = ((e.clientY - rect.top) * canvas.height) / rect.height;
  };

  const solveLock = (correct: boolean) => {
    if (correct) {
      doneRef.current = true;
      setShowLock(false);
      setStatus(`Escaped the SmartExit Manor with ${timeLeft}s remaining!`);
      onComplete(Math.max(80, timeLeft + 30));
    } else {
      soundFx.error(settings.soundEnabled);
      setStatus('Wrong lock pattern! Check the Clue Desk note: simplify 3 steps down to 1.');
    }
  };

  const resetManor = () => {
    doneRef.current = false;
    playerRef.current = { x: 310, y: 185, tx: null, ty: null };
    setFoundKeys([]);
    setClueRead(false);
    setShowLock(false);
    setTimeLeft(75);
    setStatus('Timer reset! Grab 2 keys, inspect the clue desk, and head to the Exit Door.');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1 font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
            <KeyRound className="h-3.5 w-3.5" /> KEYS {foundKeys.length}/2
          </span>
          <span className="inline-flex items-center gap-1 font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378] tabular-nums">
            <Clock className="h-3.5 w-3.5" /> {timeLeft}s
          </span>
        </div>

        <button
          type="button"
          onClick={resetManor}
          className="inline-flex items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] px-2.5 py-1 text-xs text-[#66584D] dark:text-[#C8BCB0]"
        >
          <RotateCcw className="h-3 w-3" /> Restart
        </button>
      </div>

      <div className="relative overflow-hidden rounded-xl border-2 border-[#CBBBA8] dark:border-[#4A3B31] bg-[#4A372B]">
        <canvas
          ref={canvasRef}
          width={620}
          height={360}
          onClick={handleCanvasTap}
          className="w-full h-auto block cursor-pointer touch-none"
        />

        {/* Time Up Overlay */}
        {timeLeft === 0 && !doneRef.current && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#211A16]/85 p-4 text-center text-[#FAF6EF]">
            <p className="font-pixel text-sm text-[#C98264]">TIME EXPIRED</p>
            <p className="mt-1 text-xs text-[#E5D6C3]">
              The manor doors sealed — try again to beat the clock!
            </p>
            <button
              type="button"
              onClick={resetManor}
              className="mt-4 rounded-xl bg-[#B86F52] px-4 py-2 font-pixel text-[10px] text-[#FAF6EF]"
            >
              TRY AGAIN
            </button>
          </div>
        )}

        {/* Final Logic Lock Modal Overlay */}
        {showLock && !doneRef.current && (
          <div className="absolute inset-x-3 bottom-3 z-20 rounded-xl border-2 border-[#B86F52] bg-[#FAF6EF]/95 dark:bg-[#30251D]/95 p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
                <Lock className="h-3.5 w-3.5" /> FINAL EXIT LOGIC LOCK
              </span>
              <button
                type="button"
                onClick={() => setShowLock(false)}
                className="text-xs text-[#817467]"
              >
                Close
              </button>
            </div>
            <p className="mt-1.5 text-sm font-medium text-[#352820] dark:text-[#F3EBDD]">
              Both keys turned! Complete the SmartExit logic rule to open the exit:
            </p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => solveLock(true)}
                className="rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3 py-2 text-xs font-semibold text-[#352820] dark:text-[#F3EBDD] hover:border-[#747A52]"
              >
                3 Steps → 1 Clear Tap
              </button>
              <button
                type="button"
                onClick={() => solveLock(false)}
                className="rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3 py-2 text-xs font-semibold text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52]"
              >
                Add 7 Popups First
              </button>
              <button
                type="button"
                onClick={() => solveLock(false)}
                className="rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3 py-2 text-xs font-semibold text-[#352820] dark:text-[#F3EBDD] hover:border-[#B86F52]"
              >
                Hide the Exit Sign
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
        {status}
      </p>

      {settings.showTouchControls !== 'off' && (
        <div className="sm:hidden pt-1">
          <VirtualJoystick
            onVectorChange={(dx, dy) => {
              joyRef.current = { dx, dy };
            }}
            actionLabel={foundKeys.length === 2 ? 'OPEN LOCK' : 'EXPLORE'}
            actionDisabled={foundKeys.length < 2}
            onAction={() => setShowLock(true)}
          />
        </div>
      )}
    </div>
  );
}
