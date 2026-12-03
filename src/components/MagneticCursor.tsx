import { useEffect, useRef, useState } from 'react';

interface CursorState {
  visible: boolean;
  label: string;
  mode: 'default' | 'cta' | 'interactive';
}

export function MagneticCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>({
    visible: false,
    label: '',
    mode: 'default',
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer || reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const rawTarget = e.target;
      const elementTarget =
        rawTarget instanceof Element
          ? rawTarget
          : rawTarget instanceof Node
          ? rawTarget.parentElement
          : null;

      const safeClosest =
        elementTarget && typeof elementTarget.closest === 'function'
          ? (selector: string) => elementTarget.closest<HTMLElement>(selector)
          : () => null;

      const labeled = safeClosest('[data-cursor-label]');
      const ctaTarget = safeClosest('[data-cursor="cta"]');
      const interactiveTarget = safeClosest(
        'a, button, input, textarea, select, [role="button"]'
      );

      const label = labeled?.dataset.cursorLabel ?? '';
      const mode: CursorState['mode'] = ctaTarget
        ? 'cta'
        : interactiveTarget || labeled
        ? 'interactive'
        : 'default';

      setCursorState((prev) => {
        if (prev.visible && prev.label === label && prev.mode === mode) {
          return prev;
        }
        return { visible: true, label, mode };
      });
    };

    const handleLeave = () => {
      setCursorState((prev) => ({ ...prev, visible: false }));
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled || !cursorState.visible) return null;

  const isCta = cursorState.mode === 'cta';
  const isInteractive = cursorState.mode === 'interactive';
  const hasLabel = cursorState.label.length > 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-4 -mt-4 flex items-center justify-center rounded-full border-2 transition-[width,height,margin,border-color,background-color] duration-150 ease-out ${
          hasLabel
            ? 'h-14 w-14 -ml-7 -mt-7 border-[#0B0B0F] bg-[#FFC900]'
            : isCta
            ? 'h-11 w-11 -ml-[22px] -mt-[22px] border-[#0B0B0F] bg-[#FF90E8]/45'
            : isInteractive
            ? 'h-10 w-10 -ml-5 -mt-5 border-[#0B0B0F] bg-[#90E8FF]/35'
            : 'h-8 w-8 -ml-4 -mt-4 border-[#0B0B0F]/45 bg-transparent'
        }`}
      >
        {hasLabel ? (
          <span className="font-mono text-[10px] font-bold tracking-wider text-[#0B0B0F]">
            {cursorState.label}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full transition-colors duration-150 ${
          isCta ? 'bg-[#0B0B0F]' : 'bg-[#0B0B0F]'
        }`}
      />
    </div>
  );
}
