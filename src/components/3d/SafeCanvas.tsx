import React, { Component, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import type { CanvasProps } from '@react-three/fiber';
import type { ThreeSettings } from '../../types';
import { Box, Sparkles } from 'lucide-react';

let cachedWebGLSupport: boolean | null = null;

export function isWebGLAvailable(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

/** Deterministic pseudo-random generator for pure render-safe 3D distributions */
export function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('3D Canvas fallback triggered:', error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SafeCanvasProps extends Omit<CanvasProps, 'frameloop'> {
  threeSettings?: ThreeSettings;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  className?: string;
  alwaysActive?: boolean;
}

export const SafeCanvas: React.FC<SafeCanvasProps> = ({
  threeSettings,
  fallbackTitle = 'Interactive 3D Scene',
  fallbackSubtitle = 'WebGL accelerated graphics',
  className = 'w-full h-full',
  alwaysActive = false,
  children,
  ...canvasProps
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener('change', onMotionChange);

    const onVisibilityChange = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (alwaysActive || !containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '120px' }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [alwaysActive]);

  const webglOk = isWebGLAvailable();
  const enabled3D = threeSettings ? threeSettings.enable3D : true;
  const mobileAllowed = threeSettings ? (isMobile ? threeSettings.mobile3D : true) : true;
  const reducedMotionBlocked =
    (threeSettings?.reducedMotionFallback ?? true) && prefersReducedMotion;

  const shouldRenderCanvas = webglOk && enabled3D && mobileAllowed && !reducedMotionBlocked;

  const qualityDpr: [number, number] = isMobile
    ? [1, 1.5]
    : threeSettings?.desktopQuality === 'low'
      ? [1, 1]
      : threeSettings?.desktopQuality === 'ultra'
        ? [1, 2]
        : [1, 1.75];

  const fallbackUI = (
    <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center rounded-3xl glass-card border border-white/10 bg-gradient-to-br from-indigo-950/30 via-zinc-950/80 to-cyan-950/20">
      <div className="w-14 h-14 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-3">
        <Box size={26} />
      </div>
      <div className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
        <Sparkles size={12} className="text-cyan-400" />
        {fallbackTitle}
      </div>
      <p className="text-[11px] text-gray-400 mt-1 max-w-xs">{fallbackSubtitle}</p>
    </div>
  );

  return (
    <div ref={containerRef} className={className}>
      {shouldRenderCanvas ? (
        <CanvasErrorBoundary fallback={fallbackUI}>
          <Canvas
            dpr={qualityDpr}
            frameloop={tabVisible && (inView || alwaysActive) ? 'always' : 'demand'}
            gl={{ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' }}
            {...canvasProps}
          >
            {children}
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        fallbackUI
      )}
    </div>
  );
};
