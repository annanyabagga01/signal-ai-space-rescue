import { useRef, useState } from 'react';

interface VirtualJoystickProps {
  onVectorChange: (dx: number, dy: number) => void;
  actionLabel?: string;
  onAction?: () => void;
  actionDisabled?: boolean;
}

export function VirtualJoystick({
  onVectorChange,
  actionLabel,
  onAction,
  actionDisabled = false,
}: VirtualJoystickProps) {
  const baseRef = useRef<HTMLDivElement>(null);
  const pointerIdRef = useRef<number | null>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const maxRadius = 32;

  const updateFromClient = (clientX: number, clientY: number) => {
    const el = baseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);

    if (dist > maxRadius) {
      dx = (dx / dist) * maxRadius;
      dy = (dy / dist) * maxRadius;
    }

    setKnob({ x: dx, y: dy });
    onVectorChange(dx / maxRadius, dy / maxRadius);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerIdRef.current = e.pointerId;
    updateFromClient(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== e.pointerId) return;
    updateFromClient(e.clientX, e.clientY);
  };

  const resetStick = () => {
    pointerIdRef.current = null;
    setKnob({ x: 0, y: 0 });
    onVectorChange(0, 0);
  };

  return (
    <div className="pointer-events-none flex w-full items-end justify-between px-3 pb-3 sm:px-5 sm:pb-4">
      {/* Touch Joystick Pad */}
      <div
        ref={baseRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={resetStick}
        onPointerCancel={resetStick}
        aria-label="Movement joystick"
        className="pointer-events-auto relative flex h-24 w-24 touch-none select-none items-center justify-center rounded-full border-2 border-[#CBBBA8] dark:border-[#4A3B31] bg-[#FAF6EF]/85 dark:bg-[#30251D]/85 shadow-lg backdrop-blur-sm"
      >
        <div className="pointer-events-none h-10 w-10 rounded-full border border-dashed border-[#B86F52]/40 dark:border-[#C98264]/40" />
        <div
          style={{
            transform: `translate3d(${knob.x}px, ${knob.y}px, 0)`,
          }}
          className="pointer-events-none absolute h-10 w-10 rounded-full border-2 border-[#FAF6EF] dark:border-[#211A16] bg-[#B86F52] dark:bg-[#C98264] shadow-md"
        />
      </div>

      {/* Optional Action / Enter Button */}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          disabled={actionDisabled}
          className={`pointer-events-auto flex min-h-[52px] items-center justify-center rounded-2xl border-2 px-4 py-3 font-pixel text-[11px] tracking-wider shadow-lg transition-all active:scale-95 ${
            actionDisabled
              ? 'border-[#CBBBA8] bg-[#E5D6C3]/80 text-[#817467] dark:border-[#4A3B31] dark:bg-[#292019]/80 dark:text-[#817467]'
              : 'border-[#FAF6EF]/70 bg-[#747A52] text-[#FAF6EF] dark:border-[#211A16]/70 dark:bg-[#9BA378] dark:text-[#211A16]'
          }`}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
