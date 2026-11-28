import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export function PixelCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 520, damping: 38, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 520, damping: 38, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      document.documentElement.classList.remove('pixel-cursor-active');
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const updateSupport = () => {
      const supported = mediaQuery.matches;
      setEnabled(supported);
      if (supported) {
        document.documentElement.classList.add('pixel-cursor-active');
      } else {
        document.documentElement.classList.remove('pixel-cursor-active');
      }
    };

    updateSupport();
    mediaQuery.addEventListener('change', updateSupport);

    return () => {
      mediaQuery.removeEventListener('change', updateSupport);
      document.documentElement.classList.remove('pixel-cursor-active');
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, [data-cursor="interactive"]')
      );
      setIsInteractive(interactive);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden lg:block"
    >
      {/* Outer vintage terracotta reticle */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.78 : isInteractive ? 1.45 : 1,
        }}
        transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 -ml-3 -mt-3 h-6 w-6 rounded-[3px] border border-[#B86F52]/80 dark:border-[#C98264]/85"
      >
        <span className="absolute -top-0.5 -left-0.5 h-1 w-1 bg-[#747A52] dark:bg-[#9BA378]" />
        <span className="absolute -top-0.5 -right-0.5 h-1 w-1 bg-[#747A52] dark:bg-[#9BA378]" />
        <span className="absolute -bottom-0.5 -left-0.5 h-1 w-1 bg-[#747A52] dark:bg-[#9BA378]" />
        <span className="absolute -bottom-0.5 -right-0.5 h-1 w-1 bg-[#747A52] dark:bg-[#9BA378]" />
      </motion.div>

      {/* Center crisp pixel dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isInteractive ? 0.65 : 1,
        }}
        transition={{ duration: 0.08 }}
        className="fixed top-0 left-0 -ml-0.5 -mt-0.5 h-1.5 w-1.5 bg-[#B86F52] dark:bg-[#C98264]"
      />
    </div>
  );
}
