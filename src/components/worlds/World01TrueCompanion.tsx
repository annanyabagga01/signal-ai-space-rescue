import { useEffect, useRef, useState } from 'react';
import { MessageCircle, RotateCcw, Star } from 'lucide-react';
import type { AvatarConfig, GameSettings } from '../../types/game';
import { drawPixelHeroOnCanvas } from '../PixelAvatar';
import { VirtualJoystick } from '../VirtualJoystick';
import { soundFx } from '../../utils/soundFx';

interface World01Props {
  avatar: AvatarConfig;
  settings: GameSettings;
  onComplete: (score: number) => void;
}

interface GardenNpc {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
  question: string;
  options: Array<{ text: string; kind: boolean }>;
  thanks: string;
}

const GARDEN_NPCS: GardenNpc[] = [
  {
    id: 'pip',
    name: 'Pip the Sprout',
    x: 150,
    y: 120,
    color: '#B86F52',
    question: 'My petals feel droopy after a long day of coding. What helps most?',
    options: [
      { text: 'Take a warm breath, hydrate, and share how you feel.', kind: true },
      { text: 'Just ignore it and keep rushing nonstop.', kind: false },
    ],
    thanks: 'Thank you! That felt so calming. Here is a friendship glow!',
  },
  {
    id: 'milo',
    name: 'Milo the Owl',
    x: 470,
    y: 110,
    color: '#747A52',
    question: 'A friend is nervous before their first hackathon demo. What do you say?',
    options: [
      { text: 'You built something real — I will cheer from the front row!', kind: true },
      { text: 'Hopefully nobody notices the bugs.', kind: false },
    ],
    thanks: 'Hoo-ray! Encouragement makes every garden bloom brighter!',
  },
  {
    id: 'luna',
    name: 'Luna the Firefly',
    x: 320,
    y: 280,
    color: '#C98264',
    question: 'What makes an AI companion truly helpful in daily life?',
    options: [
      { text: 'Listening thoughtfully with warmth, clarity, and empathy.', kind: true },
      { text: 'Sending endless noisy notifications.', kind: false },
    ],
    thanks: 'Exactly right! May your stars shine warmly.',
  },
];

const INITIAL_STARS = [
  { id: 1, x: 90, y: 270 },
  { id: 2, x: 240, y: 75 },
  { id: 3, x: 375, y: 170 },
  { id: 4, x: 540, y: 265 },
  { id: 5, x: 190, y: 315 },
];

export function World01TrueCompanion({ avatar, settings, onComplete }: World01Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const playerRef = useRef({ x: 300, y: 195, tx: null as number | null, ty: null as number | null });
  const keysRef = useRef<Record<string, boolean>>({});
  const joyRef = useRef({ dx: 0, dy: 0 });
  const completedRef = useRef(false);

  const [collectedStars, setCollectedStars] = useState<number[]>([]);
  const [befriendedNpcs, setBefriendedNpcs] = useState<string[]>([]);
  const [activeNpc, setActiveNpc] = useState<GardenNpc | null>(null);
  const [feedback, setFeedback] = useState<string>('Walk around the garden to collect 5 stars and chat with 3 spirits!');
  const [nearbyNpcId, setNearbyNpcId] = useState<string | null>(null);

  const starsRef = useRef<number[]>([]);
  starsRef.current = collectedStars;
  const npcDoneRef = useRef<string[]>([]);
  npcDoneRef.current = befriendedNpcs;

  // Check win condition
  useEffect(() => {
    if (
      !completedRef.current &&
      collectedStars.length === INITIAL_STARS.length &&
      befriendedNpcs.length === GARDEN_NPCS.length
    ) {
      completedRef.current = true;
      onComplete(100);
    }
  }, [collectedStars.length, befriendedNpcs.length, onComplete]);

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
    let lastNear: string | null = null;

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
      const speed = 3.2;

      if (Math.hypot(vx, vy) > 0.08) {
        const m = Math.hypot(vx, vy);
        playerRef.current.x = Math.max(28, Math.min(w - 28, playerRef.current.x + (vx / m) * speed));
        playerRef.current.y = Math.max(36, Math.min(h - 24, playerRef.current.y + (vy / m) * speed));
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

      // Auto-collect friendship stars on walkover
      for (const s of INITIAL_STARS) {
        if (!starsRef.current.includes(s.id)) {
          if (Math.hypot(playerRef.current.x - s.x, playerRef.current.y - s.y) < 30) {
            soundFx.pickup(settings.soundEnabled);
            setCollectedStars((prev) => (prev.includes(s.id) ? prev : [...prev, s.id]));
            setFeedback('Collected a Friendship Star!');
          }
        }
      }

      // Detect nearest NPC
      let near: string | null = null;
      for (const npc of GARDEN_NPCS) {
        if (Math.hypot(playerRef.current.x - npc.x, playerRef.current.y - npc.y) < 58) {
          near = npc.id;
          break;
        }
      }
      if (near !== lastNear) {
        lastNear = near;
        setNearbyNpcId(near);
      }

      // Draw cozy garden meadow
      ctx.fillStyle = '#8F966B';
      ctx.fillRect(0, 0, w, h);

      // Stone garden path loop
      ctx.fillStyle = '#E5D6C3';
      ctx.fillRect(110, 175, 400, 34);
      ctx.fillRect(285, 90, 34, 210);

      // Decorative wildflowers & cozy pixel trees
      const trees = [
        [48, 52],
        [565, 58],
        [55, 325],
        [570, 330],
      ];
      trees.forEach(([tx, ty], i) => {
        const sway = Math.round(Math.sin(time * 2 + i) * 1.5);
        ctx.fillStyle = '#4A372B';
        ctx.fillRect(tx - 4, ty, 8, 16);
        ctx.fillStyle = '#5D6441';
        ctx.fillRect(tx - 18 + sway, ty - 20, 36, 22);
        ctx.fillStyle = '#747A52';
        ctx.fillRect(tx - 12 + sway, ty - 30, 24, 14);
      });

      // Draw floating Friendship Stars
      INITIAL_STARS.forEach((s) => {
        if (starsRef.current.includes(s.id)) return;
        const bob = Math.sin(time * 3.5 + s.id) * 4;
        ctx.fillStyle = '#FAF6EF';
        ctx.fillRect(s.x - 6, s.y - 6 + bob, 12, 12);
        ctx.fillStyle = '#D9A05B';
        ctx.fillRect(s.x - 4, s.y - 4 + bob, 8, 8);
        ctx.fillRect(s.x - 9, s.y - 1 + bob, 18, 2);
        ctx.fillRect(s.x - 1, s.y - 9 + bob, 2, 18);
      });

      // Draw 3 Friendly Pixel Spirits
      GARDEN_NPCS.forEach((npc) => {
        const done = npcDoneRef.current.includes(npc.id);
        const bob = Math.sin(time * 2.8 + npc.x) * 2.5;
        ctx.fillStyle = 'rgba(53, 40, 32, 0.25)';
        ctx.beginPath();
        ctx.ellipse(npc.x, npc.y + 16, 14, 5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Spirit body
        ctx.fillStyle = npc.color;
        ctx.fillRect(npc.x - 12, npc.y - 12 + bob, 24, 24);
        ctx.fillStyle = '#FAF6EF';
        ctx.fillRect(npc.x - 6, npc.y - 5 + bob, 4, 5);
        ctx.fillRect(npc.x + 2, npc.y - 5 + bob, 4, 5);
        ctx.fillStyle = '#352820';
        ctx.fillRect(npc.x - 5, npc.y - 3 + bob, 2, 3);
        ctx.fillRect(npc.x + 3, npc.y - 3 + bob, 2, 3);

        // Quest indicator or checkmark
        ctx.fillStyle = done ? '#747A52' : '#FAF6EF';
        ctx.fillRect(npc.x - 8, npc.y - 30 + bob, 16, 14);
        ctx.fillStyle = done ? '#FAF6EF' : '#B86F52';
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(done ? '♥' : '!', npc.x, npc.y - 19 + bob);
      });

      // Draw Player Sprite
      drawPixelHeroOnCanvas(ctx, playerRef.current.x, playerRef.current.y, avatar, 2.3, time, moving);

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [avatar, settings.soundEnabled]);

  const handleCanvasTap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    // Check if tapped an NPC directly
    for (const npc of GARDEN_NPCS) {
      if (Math.hypot(x - npc.x, y - npc.y) < 38) {
        playerRef.current.tx = npc.x;
        playerRef.current.ty = npc.y + 28;
        setActiveNpc(npc);
        soundFx.click(settings.soundEnabled);
        return;
      }
    }

    playerRef.current.tx = x;
    playerRef.current.ty = y;
  };

  const handleDialogueOption = (npc: GardenNpc, isKind: boolean) => {
    if (isKind) {
      soundFx.pickup(settings.soundEnabled);
      setBefriendedNpcs((prev) => (prev.includes(npc.id) ? prev : [...prev, npc.id]));
      setFeedback(`${npc.name}: "${npc.thanks}"`);
      setActiveNpc(null);
    } else {
      soundFx.error(settings.soundEnabled);
      setFeedback(`${npc.name} looks unsure. Try a kinder, more supportive response!`);
    }
  };

  const resetGarden = () => {
    completedRef.current = false;
    playerRef.current = { x: 300, y: 195, tx: null, ty: null };
    setCollectedStars([]);
    setBefriendedNpcs([]);
    setActiveNpc(null);
    setFeedback('Garden refreshed! Gather 5 stars and befriend all 3 spirits.');
  };

  const nearbyNpc = GARDEN_NPCS.find((n) => n.id === nearbyNpcId) ?? null;

  return (
    <div className="space-y-3">
      {/* Mini-game HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
            <Star className="h-3.5 w-3.5 fill-current" />
            STARS {collectedStars.length}/{INITIAL_STARS.length}
          </span>
          <span className="inline-flex items-center gap-1.5 font-pixel text-[10px] text-[#747A52] dark:text-[#9BA378]">
            <MessageCircle className="h-3.5 w-3.5" />
            FRIENDS {befriendedNpcs.length}/{GARDEN_NPCS.length}
          </span>
        </div>

        <button
          type="button"
          onClick={resetGarden}
          className="inline-flex items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] px-2.5 py-1 text-xs text-[#66584D] dark:text-[#C8BCB0] hover:border-[#B86F52]"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* Playable Garden Canvas */}
      <div className="relative overflow-hidden rounded-xl border-2 border-[#CBBBA8] dark:border-[#4A3B31] bg-[#8F966B]">
        <canvas
          ref={canvasRef}
          width={620}
          height={370}
          onClick={handleCanvasTap}
          className="w-full h-auto block cursor-pointer touch-none"
        />

        {/* Quick Talk Button when near a spirit */}
        {nearbyNpc && !activeNpc && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10">
            <button
              type="button"
              onClick={() => {
                soundFx.click(settings.soundEnabled);
                setActiveNpc(nearbyNpc);
              }}
              className="rounded-xl border-2 border-[#FAF6EF] bg-[#B86F52] px-4 py-2 font-pixel text-[10px] text-[#FAF6EF] shadow-lg"
            >
              TALK TO {nearbyNpc.name.toUpperCase()}
            </button>
          </div>
        )}

        {/* Dialogue Puzzle Overlay */}
        {activeNpc && (
          <div className="absolute inset-x-3 bottom-3 z-20 rounded-xl border-2 border-[#B86F52] bg-[#FAF6EF]/95 dark:bg-[#30251D]/95 p-4 shadow-xl backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2">
              <p className="font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
                {activeNpc.name}
              </p>
              <button
                type="button"
                onClick={() => setActiveNpc(null)}
                className="text-xs text-[#817467]"
              >
                Close
              </button>
            </div>
            <p className="mt-1.5 text-sm font-medium text-[#352820] dark:text-[#F3EBDD]">
              “{activeNpc.question}”
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2">
              {activeNpc.options.map((opt) => (
                <button
                  key={opt.text}
                  type="button"
                  onClick={() => handleDialogueOption(activeNpc, opt.kind)}
                  className="rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3 py-2 text-left text-xs font-medium text-[#352820] dark:text-[#F3EBDD] hover:border-[#747A52] hover:bg-[#E5D6C3] dark:hover:bg-[#3A2E25]"
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Feedback Banner */}
      <p className="rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
        {feedback}
      </p>

      {/* Mobile Touch Controls */}
      {settings.showTouchControls !== 'off' && (
        <div className="sm:hidden pt-1">
          <VirtualJoystick
            onVectorChange={(dx, dy) => {
              joyRef.current = { dx, dy };
            }}
            actionLabel={nearbyNpc ? 'TALK' : 'WALK'}
            actionDisabled={!nearbyNpc}
            onAction={() => {
              if (nearbyNpc) setActiveNpc(nearbyNpc);
            }}
          />
        </div>
      )}
    </div>
  );
}
