import type {
  AccessoryType,
  AvatarConfig,
  HairStyle,
  OutfitPalette,
  SkinTone,
} from '../types/game';

export const OUTFIT_COLORS: Record<
  OutfitPalette,
  { main: string; shade: string; trim: string; label: string }
> = {
  terracotta: { main: '#B86F52', shade: '#8E5038', trim: '#F3EBDD', label: 'Terracotta' },
  olive: { main: '#747A52', shade: '#545A3A', trim: '#F3EBDD', label: 'Olive' },
  espresso: { main: '#4A372B', shade: '#352820', trim: '#C98264', label: 'Espresso' },
  sand: { main: '#C4A582', shade: '#9B7D5B', trim: '#352820', label: 'Sandstone' },
  sage: { main: '#8A9A86', shade: '#637360', trim: '#FAF6EF', label: 'Sage' },
};

export const SKIN_TONES: Record<
  SkinTone,
  { main: string; shade: string; label: string }
> = {
  warm: { main: '#E4B896', shade: '#C99672', label: 'Warm' },
  golden: { main: '#D49E72', shade: '#B57F54', label: 'Golden' },
  deep: { main: '#9C6948', shade: '#7A4E33', label: 'Deep' },
};

export type AvatarAnimState = 'idle' | 'walk' | 'interact';

interface PixelAvatarProps {
  config: AvatarConfig;
  animState?: AvatarAnimState;
  size?: number;
  className?: string;
}

export function PixelAvatar({
  config,
  animState = 'idle',
  size = 88,
  className = '',
}: PixelAvatarProps) {
  const skin = SKIN_TONES[config.skinTone];
  const outfit = OUTFIT_COLORS[config.outfit];
  const hairColor = '#2E221B';
  const hairHighlight = '#47362C';

  const animClass =
    animState === 'walk'
      ? 'animate-bounce'
      : animState === 'interact'
      ? 'scale-105'
      : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`select-none transition-transform duration-200 ${animClass} ${className}`}
      aria-label="Playable pixel character avatar"
    >
      {/* Ground shadow */}
      <rect x="4" y="15" width="8" height="1" fill="#352820" opacity="0.28" />

      {/* Back Hair for wavy / bob */}
      {config.hairStyle === 'wavy' && (
        <>
          <rect x="3" y="3" width="10" height="7" fill={hairColor} />
          <rect x="2" y="5" width="1" height="5" fill={hairColor} />
          <rect x="13" y="5" width="1" height="5" fill={hairColor} />
        </>
      )}
      {config.hairStyle === 'bob' && (
        <rect x="3" y="3" width="10" height="6" fill={hairColor} />
      )}
      {config.hairStyle === 'bun' && (
        <>
          <rect x="6" y="0" width="4" height="2" fill={hairColor} />
          <rect x="7" y="0" width="2" height="1" fill={hairHighlight} />
          <rect x="4" y="2" width="8" height="5" fill={hairColor} />
        </>
      )}
      {config.hairStyle === 'spiky' && (
        <>
          <rect x="4" y="1" width="2" height="2" fill={hairColor} />
          <rect x="7" y="1" width="2" height="2" fill={hairColor} />
          <rect x="10" y="1" width="2" height="2" fill={hairColor} />
          <rect x="4" y="2" width="8" height="4" fill={hairColor} />
        </>
      )}

      {/* Head / Face */}
      <rect x="4" y="3" width="8" height="6" fill={skin.main} />
      <rect x="4" y="8" width="8" height="1" fill={skin.shade} />

      {/* Top Hair Fringe */}
      <rect x="4" y="2" width="8" height="2" fill={hairColor} />
      <rect x="5" y="2" width="3" height="1" fill={hairHighlight} />
      <rect x="4" y="4" width="1" height="2" fill={hairColor} />
      <rect x="11" y="4" width="1" height="2" fill={hairColor} />

      {/* Eyes & Smile */}
      <rect x="5" y="5" width="1" height="2" fill="#211A16" />
      <rect x="10" y="5" width="1" height="2" fill="#211A16" />
      {/* Rosy earthy cheeks */}
      <rect x="4" y="7" width="1" height="1" fill="#C98264" opacity="0.7" />
      <rect x="11" y="7" width="1" height="1" fill="#C98264" opacity="0.7" />
      <rect x="7" y="7" width="2" height="1" fill="#8E5038" />

      {/* Accessories */}
      {config.accessory === 'glasses' && (
        <>
          <rect x="4" y="5" width="3" height="2" fill="#FAF6EF" opacity="0.35" />
          <rect x="9" y="5" width="3" height="2" fill="#FAF6EF" opacity="0.35" />
          <rect x="4" y="5" width="3" height="1" fill="#352820" />
          <rect x="9" y="5" width="3" height="1" fill="#352820" />
          <rect x="7" y="5" width="2" height="1" fill="#352820" />
        </>
      )}
      {config.accessory === 'crown' && (
        <>
          <rect x="5" y="1" width="6" height="1" fill="#D9A05B" />
          <rect x="5" y="0" width="1" height="1" fill="#D9A05B" />
          <rect x="7" y="0" width="2" height="1" fill="#D9A05B" />
          <rect x="10" y="0" width="1" height="1" fill="#D9A05B" />
        </>
      )}
      {config.accessory === 'beret' && (
        <>
          <rect x="3" y="1" width="9" height="2" fill="#B86F52" />
          <rect x="4" y="1" width="4" height="1" fill="#C98264" />
        </>
      )}
      {config.accessory === 'headset' && (
        <>
          <rect x="4" y="1" width="8" height="1" fill="#747A52" />
          <rect x="3" y="4" width="1" height="3" fill="#747A52" />
          <rect x="12" y="4" width="1" height="3" fill="#747A52" />
        </>
      )}

      {/* Torso / Tunic */}
      <rect x="4" y="9" width="8" height="4" fill={outfit.main} />
      <rect x="5" y="9" width="6" height="1" fill={outfit.trim} />
      <rect x="4" y="12" width="8" height="1" fill={outfit.shade} />

      {/* Arms (raised when interacting!) */}
      {animState === 'interact' ? (
        <>
          <rect x="2" y="7" width="2" height="3" fill={outfit.main} />
          <rect x="2" y="6" width="2" height="1" fill={skin.main} />
          <rect x="12" y="7" width="2" height="3" fill={outfit.main} />
          <rect x="12" y="6" width="2" height="1" fill={skin.main} />
          {/* Little golden sparkle */}
          <rect x="14" y="3" width="1" height="1" fill="#D9A05B" />
          <rect x="1" y="3" width="1" height="1" fill="#D9A05B" />
        </>
      ) : (
        <>
          <rect x="3" y="9" width="1" height="3" fill={outfit.shade} />
          <rect x="12" y="9" width="1" height="3" fill={outfit.shade} />
          <rect x="3" y="12" width="1" height="1" fill={skin.main} />
          <rect x="12" y="12" width="1" height="1" fill={skin.main} />
        </>
      )}

      {/* Legs & Boots */}
      <rect x="5" y="13" width="2" height="2" fill="#352820" />
      <rect x="9" y="13" width="2" height="2" fill="#352820" />
    </svg>
  );
}

/**
 * Draws the exact customized 16-bit hero sprite onto an HTML5 Canvas 2D context.
 */
export function drawPixelHeroOnCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  config: AvatarConfig,
  scale: number,
  walkPhase: number,
  isMoving: boolean
) {
  const skin = SKIN_TONES[config.skinTone];
  const outfit = OUTFIT_COLORS[config.outfit];
  const hair = '#2E221B';

  const px = (gx: number, gy: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(
      Math.round(x + (gx - 8) * scale),
      Math.round(y + (gy - 14) * scale),
      Math.ceil(w * scale),
      Math.ceil(h * scale)
    );
  };

  const bob = isMoving ? Math.sin(walkPhase * 10) * 0.6 : Math.sin(walkPhase * 2.6) * 0.35;
  const legOffset = isMoving ? Math.round(Math.sin(walkPhase * 10)) : 0;

  // Ground shadow
  ctx.fillStyle = 'rgba(33, 26, 22, 0.3)';
  ctx.beginPath();
  ctx.ellipse(x, y + 1.5 * scale, 5.5 * scale, 2.2 * scale, 0, 0, Math.PI * 2);
  ctx.fill();

  const oy = bob;

  // Back hair
  if (config.hairStyle === 'wavy') {
    px(3, 3 + oy, 10, 7, hair);
    px(2, 5 + oy, 1, 5, hair);
    px(13, 5 + oy, 1, 5, hair);
  } else if (config.hairStyle === 'bob') {
    px(3, 3 + oy, 10, 6, hair);
  } else if (config.hairStyle === 'bun') {
    px(6, 0 + oy, 4, 2, hair);
    px(4, 2 + oy, 8, 5, hair);
  } else {
    px(4, 1 + oy, 2, 2, hair);
    px(7, 1 + oy, 2, 2, hair);
    px(10, 1 + oy, 2, 2, hair);
  }

  // Face
  px(4, 3 + oy, 8, 6, skin.main);
  px(4, 2 + oy, 8, 2, hair);
  px(5, 5 + oy, 1, 2, '#211A16');
  px(10, 5 + oy, 1, 2, '#211A16');
  px(7, 7 + oy, 2, 1, '#8E5038');

  // Accessory
  if (config.accessory === 'glasses') {
    px(4, 5 + oy, 3, 1, '#352820');
    px(9, 5 + oy, 3, 1, '#352820');
    px(7, 5 + oy, 2, 1, '#352820');
  } else if (config.accessory === 'crown') {
    px(5, 1 + oy, 6, 1, '#D9A05B');
    px(7, 0 + oy, 2, 1, '#D9A05B');
  } else if (config.accessory === 'beret') {
    px(3, 1 + oy, 9, 2, '#B86F52');
  } else if (config.accessory === 'headset') {
    px(4, 1 + oy, 8, 1, '#747A52');
    px(3, 4 + oy, 1, 3, '#747A52');
    px(12, 4 + oy, 1, 3, '#747A52');
  }

  // Tunic
  px(4, 9 + oy, 8, 4, outfit.main);
  px(5, 9 + oy, 6, 1, outfit.trim);
  px(3, 9 + oy, 1, 3, outfit.shade);
  px(12, 9 + oy, 1, 3, outfit.shade);

  // Animated legs
  px(5, 13 + (legOffset > 0 ? -0.5 : 0), 2, 2, '#352820');
  px(9, 13 + (legOffset < 0 ? -0.5 : 0), 2, 2, '#352820');
}

interface AvatarCustomizerProps {
  avatar: AvatarConfig;
  onChange: (patch: Partial<AvatarConfig>) => void;
}

const HAIR_OPTIONS: Array<{ value: HairStyle; label: string }> = [
  { value: 'wavy', label: 'Wavy' },
  { value: 'bun', label: 'Bun' },
  { value: 'bob', label: 'Bob' },
  { value: 'spiky', label: 'Spiky' },
];

const OUTFIT_OPTIONS: OutfitPalette[] = [
  'terracotta',
  'olive',
  'espresso',
  'sand',
  'sage',
];

const ACCESSORY_OPTIONS: Array<{ value: AccessoryType; label: string }> = [
  { value: 'glasses', label: 'Glasses' },
  { value: 'beret', label: 'Beret' },
  { value: 'crown', label: 'Crown' },
  { value: 'headset', label: 'Headset' },
  { value: 'none', label: 'None' },
];

const SKIN_OPTIONS: SkinTone[] = ['warm', 'golden', 'deep'];

export function AvatarCustomizer({ avatar, onChange }: AvatarCustomizerProps) {
  return (
    <div className="space-y-3.5 text-left">
      <div>
        <p className="font-pixel text-[10px] tracking-wider text-[#817467] dark:text-[#B8AA9B] mb-1.5">
          HAIR STYLE
        </p>
        <div className="flex flex-wrap gap-1.5">
          {HAIR_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange({ hairStyle: opt.value })}
              className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                avatar.hairStyle === opt.value
                  ? 'border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:border-[#C98264] dark:bg-[#C98264] dark:text-[#211A16]'
                  : 'border-[#CBBBA8] bg-[#FAF6EF] text-[#352820] hover:border-[#B86F52] dark:border-[#4A3B31] dark:bg-[#292019] dark:text-[#F3EBDD]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="font-pixel text-[10px] tracking-wider text-[#817467] dark:text-[#B8AA9B] mb-1.5">
          OUTFIT COLOR
        </p>
        <div className="flex flex-wrap gap-2">
          {OUTFIT_OPTIONS.map((key) => {
            const c = OUTFIT_COLORS[key];
            const active = avatar.outfit === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onChange({ outfit: key })}
                title={c.label}
                aria-label={`Select ${c.label} outfit`}
                className={`flex h-8 items-center gap-1.5 rounded-lg border px-2 text-xs transition-all ${
                  active
                    ? 'border-[#352820] dark:border-[#F3EBDD] bg-[#E5D6C3] dark:bg-[#3A2E25] font-semibold'
                    : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#292019]'
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-sm border border-[#352820]/30"
                  style={{ backgroundColor: c.main }}
                />
                <span className="text-[#352820] dark:text-[#F3EBDD]">{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <p className="font-pixel text-[10px] tracking-wider text-[#817467] dark:text-[#B8AA9B] mb-1.5">
            ACCESSORY
          </p>
          <div className="flex flex-wrap gap-1.5">
            {ACCESSORY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ accessory: opt.value })}
                className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  avatar.accessory === opt.value
                    ? 'border-[#747A52] bg-[#747A52] text-[#FAF6EF] dark:border-[#9BA378] dark:bg-[#9BA378] dark:text-[#211A16]'
                    : 'border-[#CBBBA8] bg-[#FAF6EF] text-[#352820] hover:border-[#747A52] dark:border-[#4A3B31] dark:bg-[#292019] dark:text-[#F3EBDD]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-pixel text-[10px] tracking-wider text-[#817467] dark:text-[#B8AA9B] mb-1.5">
            TONE
          </p>
          <div className="flex flex-wrap gap-1.5">
            {SKIN_OPTIONS.map((tone) => {
              const t = SKIN_TONES[tone];
              return (
                <button
                  key={tone}
                  type="button"
                  onClick={() => onChange({ skinTone: tone })}
                  className={`flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                    avatar.skinTone === tone
                      ? 'border-[#352820] dark:border-[#F3EBDD] bg-[#E5D6C3] dark:bg-[#3A2E25] font-semibold'
                      : 'border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF] dark:bg-[#292019]'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-[#352820]/30"
                    style={{ backgroundColor: t.main }}
                  />
                  <span className="text-[#352820] dark:text-[#F3EBDD]">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
