import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isHovered, setIsHovered] = useState(false);
  const [isTouch] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  useEffect(() => {
    if (isTouch) return;

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check hovered elements for cursor attributes
      const target = e.target as HTMLElement | null;
      if (target) {
        const cursorAttrEl = target.closest('[data-cursor]') as HTMLElement | null;
        if (cursorAttrEl) {
          const label = cursorAttrEl.getAttribute('data-cursor') || '';
          setCursorLabel(label);
          setIsHovered(true);
        } else {
          setCursorLabel('');
          setIsHovered(false);
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [isTouch]);

  // Smooth easing loop for trailing ring
  useEffect(() => {
    if (isTouch) return;
    let animId: number;

    const loop = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.18,
        y: prev.y + (position.y - prev.y) * 0.18,
      }));
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [position, isTouch]);

  if (isTouch) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Central Dot */}
      <div
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 bg-white rounded-full transition-transform duration-75 ease-out shadow-[0_0_10px_rgba(255,255,255,0.8)]"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${isHovered ? 0.5 : 1})`,
        }}
      />

      {/* Outer Spring Ring with dynamic label */}
      <div
        className={`fixed top-0 left-0 rounded-full border border-white/40 flex items-center justify-center transition-all duration-300 ease-out backdrop-blur-[1px] ${
          isHovered
            ? 'w-20 h-20 -ml-10 -mt-10 bg-indigo-500/20 border-indigo-400 scale-100 shadow-[0_0_25px_rgba(99,102,241,0.4)]'
            : 'w-10 h-10 -ml-5 -mt-5 bg-white/5 border-white/20'
        }`}
        style={{
          transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0)`,
        }}
      >
        {cursorLabel && (
          <span className="text-[10px] font-black font-mono tracking-widest text-white uppercase animate-in fade-in zoom-in-75 duration-200">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
};
