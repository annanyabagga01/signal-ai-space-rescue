import { useEffect, useRef, useState } from 'react';
import { Camera, Download, RotateCcw } from 'lucide-react';
import type { AvatarConfig, GameSettings } from '../../types/game';
import { AvatarCustomizer, drawPixelHeroOnCanvas } from '../PixelAvatar';
import { soundFx } from '../../utils/soundFx';

interface World03Props {
  avatar: AvatarConfig;
  settings: GameSettings;
  onUpdateAvatar: (patch: Partial<AvatarConfig>) => void;
  onComplete: (score: number) => void;
}

type StudioBackdrop = 'terracotta' | 'botanical' | 'starlight' | 'parchment';
type StudioPose = 'smile' | 'jump' | 'wave';

const BACKDROPS: Array<{
  id: StudioBackdrop;
  label: string;
  bg: string;
  arch: string;
  accent: string;
}> = [
  { id: 'terracotta', label: 'Terracotta Arch', bg: '#E5D6C3', arch: '#B86F52', accent: '#FAF6EF' },
  { id: 'botanical', label: 'Botanical Loft', bg: '#D9DFCE', arch: '#747A52', accent: '#F3EBDD' },
  { id: 'starlight', label: 'Coffee Night', bg: '#211A16', arch: '#3A2D24', accent: '#D9A05B' },
  { id: 'parchment', label: 'Cream Atelier', bg: '#FAF6EF', arch: '#CBBBA8', accent: '#B86F52' },
];

export function World03SoAnStudio({
  avatar,
  settings,
  onUpdateAvatar,
  onComplete,
}: World03Props) {
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const completedRef = useRef(false);

  const [backdrop, setBackdrop] = useState<StudioBackdrop>('terracotta');
  const [pose, setPose] = useState<StudioPose>('smile');
  const [flash, setFlash] = useState(false);
  const [snapshots, setSnapshots] = useState<string[]>([]);

  // Render live 16-bit studio viewfinder
  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const renderFrame = () => {
      t += 0.03;
      const w = canvas.width;
      const h = canvas.height;
      const themeBg = BACKDROPS.find((b) => b.id === backdrop) ?? BACKDROPS[0];

      // Backdrop wall
      ctx.fillStyle = themeBg.bg;
      ctx.fillRect(0, 0, w, h);

      // Decorative studio arch & wooden floor
      ctx.fillStyle = themeBg.arch;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.56, 86, Math.PI, 0);
      ctx.lineTo(w / 2 + 86, h * 0.8);
      ctx.lineTo(w / 2 - 86, h * 0.8);
      ctx.closePath();
      ctx.fill();

      // Floor
      ctx.fillStyle = '#CBBBA8';
      ctx.fillRect(0, h * 0.78, w, h * 0.22);

      // Cozy studio plants / sparkles
      ctx.fillStyle = themeBg.accent;
      ctx.fillRect(28, 34, 6, 6);
      ctx.fillRect(w - 42, 46, 8, 8);
      ctx.fillRect(w - 64, 24, 5, 5);

      // Subject pixel sprite with pose animation
      const jumpOffset = pose === 'jump' ? -Math.abs(Math.sin(t * 2.5)) * 18 : 0;
      drawPixelHeroOnCanvas(
        ctx,
        w / 2,
        h * 0.77 + jumpOffset,
        avatar,
        5.5,
        pose === 'wave' ? t * 2 : t * 0.6,
        pose === 'jump' || pose === 'wave'
      );

      // Viewfinder corner brackets
      ctx.strokeStyle = '#352820';
      ctx.lineWidth = 3;
      ctx.strokeRect(12, 12, w - 24, h - 24);

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [avatar, backdrop, pose]);

  const takeSnapshot = () => {
    const canvas = previewCanvasRef.current;
    if (!canvas) return;
    soundFx.cameraShutter(settings.soundEnabled);
    setFlash(true);
    window.setTimeout(() => setFlash(false), 180);

    const dataUrl = canvas.toDataURL('image/png');
    setSnapshots((prev) => {
      const next = [...prev, dataUrl].slice(-3);
      if (next.length === 3 && !completedRef.current) {
        completedRef.current = true;
        window.setTimeout(() => onComplete(100), 450);
      }
      return next;
    });
  };

  const downloadStrip = () => {
    if (snapshots.length === 0) return;
    const strip = document.createElement('canvas');
    strip.width = 340;
    strip.height = 44 + snapshots.length * 235;
    const ctx = strip.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FAF6EF';
    ctx.fillRect(0, 0, strip.width, strip.height);
    ctx.strokeStyle = '#CBBBA8';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, strip.width - 8, strip.height - 8);

    const imgs = snapshots.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    window.setTimeout(() => {
      imgs.forEach((img, i) => {
        ctx.drawImage(img, 20, 20 + i * 230, 300, 215);
      });
      ctx.fillStyle = '#352820';
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SOAN DREAM STUDIO · ANNANYA.UNV', strip.width / 2, strip.height - 16);

      const link = document.createElement('a');
      link.download = 'soan-pixel-strip.png';
      link.href = strip.toDataURL('image/png');
      link.click();
    }, 60);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-pixel text-[10px] text-[#B86F52] dark:text-[#C98264]">
          PHOTO STRIP {snapshots.length}/3 SHOTS
        </span>
        <div className="flex items-center gap-2">
          {snapshots.length > 0 && (
            <button
              type="button"
              onClick={downloadStrip}
              className="inline-flex items-center gap-1 rounded-lg bg-[#747A52] px-2.5 py-1 text-xs font-medium text-[#FAF6EF]"
            >
              <Download className="h-3 w-3" /> Save Strip
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              completedRef.current = false;
              setSnapshots([]);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-[#CBBBA8] dark:border-[#4A3B31] px-2.5 py-1 text-xs text-[#66584D] dark:text-[#C8BCB0]"
          >
            <RotateCcw className="h-3 w-3" /> Clear
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        {/* Studio Viewfinder + Snap Button */}
        <div className="md:col-span-6 space-y-3">
          <div className="relative overflow-hidden rounded-xl border-2 border-[#CBBBA8] dark:border-[#4A3B31]">
            <canvas
              ref={previewCanvasRef}
              width={320}
              height={230}
              className="w-full h-auto block [image-rendering:pixelated]"
            />
            {flash && (
              <div className="pointer-events-none absolute inset-0 bg-[#FAF6EF]/85 transition-opacity" />
            )}
          </div>

          <button
            type="button"
            onClick={takeSnapshot}
            className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#B86F52] dark:bg-[#C98264] px-4 py-2.5 font-pixel text-xs text-[#FAF6EF] dark:text-[#211A16] shadow-[0_3px_0_#8F5139] hover:bg-[#A66045] active:translate-y-[1px]"
          >
            <Camera className="h-4 w-4" />
            <span>SNAP PHOTO ({snapshots.length}/3)</span>
          </button>

          {/* Printed Strip Preview */}
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/65 dark:bg-[#292019] p-2.5">
            {[0, 1, 2].map((slot) => (
              <div
                key={slot}
                className="aspect-[4/3] overflow-hidden rounded-lg border border-dashed border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#211A16] flex items-center justify-center"
              >
                {snapshots[slot] ? (
                  <img
                    src={snapshots[slot]}
                    alt={`Studio frame ${slot + 1}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-pixel text-[9px] text-[#817467]">
                    #{slot + 1}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Backdrop, Pose & Avatar Styling Controls */}
        <div className="md:col-span-6 space-y-4 rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD]/80 dark:bg-[#292019] p-4">
          <div>
            <p className="font-pixel text-[10px] text-[#817467] dark:text-[#B8AA9B] mb-1.5">
              STUDIO BACKDROP
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {BACKDROPS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    soundFx.click(settings.soundEnabled);
                    setBackdrop(b.id);
                  }}
                  className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-xs font-medium ${
                    backdrop === b.id
                      ? 'border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:bg-[#C98264] dark:text-[#211A16]'
                      : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-pixel text-[10px] text-[#817467] dark:text-[#B8AA9B] mb-1.5">
              CAMERA POSE
            </p>
            <div className="flex gap-1.5">
              {(['smile', 'jump', 'wave'] as StudioPose[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    soundFx.click(settings.soundEnabled);
                    setPose(p);
                  }}
                  className={`flex-1 min-h-[34px] rounded-lg border px-2 py-1 text-xs font-medium capitalize ${
                    pose === p
                      ? 'border-[#747A52] bg-[#747A52] text-[#FAF6EF] dark:bg-[#9BA378] dark:text-[#211A16]'
                      : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#30251D] text-[#352820] dark:text-[#F3EBDD]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#CBBBA8]/70 dark:border-[#4A3B31] pt-3">
            <AvatarCustomizer avatar={avatar} onChange={onUpdateAvatar} />
          </div>
        </div>
      </div>
    </div>
  );
}
