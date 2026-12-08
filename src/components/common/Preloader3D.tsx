import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface Preloader3DProps {
  onComplete: () => void;
}

export const Preloader3D: React.FC<Preloader3DProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Check if user visited in session
    const hasVisited = sessionStorage.getItem('portfoliyo_visited');
    if (hasVisited) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFading(true);
          sessionStorage.setItem('portfoliyo_visited', 'true');
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[10000] bg-zinc-950 text-white flex flex-col items-center justify-center p-6 transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="text-center space-y-6 max-w-sm">
        {/* Animated 3D Emblem Symbol */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-3xl bg-gradient-accent animate-spin opacity-40 blur-xl" />
          <div className="w-20 h-20 rounded-2xl glass-card border border-white/20 flex items-center justify-center font-black text-2xl font-heading text-white shadow-2xl animate-pulse">
            TS
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono font-bold text-indigo-400 tracking-widest uppercase flex items-center justify-center gap-2">
            <Sparkles size={14} className="animate-spin" /> LOADING DIGITAL EXPERIENCE
          </div>

          <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-accent h-full rounded-full transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="text-right text-[10px] font-mono text-gray-500">
            {progress}% COMPLETED
          </div>
        </div>
      </div>
    </div>
  );
};
