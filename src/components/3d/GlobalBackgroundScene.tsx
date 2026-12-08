import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import type { ThreeSettings, ThemeSettings } from '../../types';
import { SafeCanvas, seededRandom, isWebGLAvailable } from './SafeCanvas';

interface GlobalBackgroundProps {
  threeSettings: ThreeSettings;
  themeSettings: ThemeSettings;
}

interface ScrollState {
  progress: number;
  velocity: number;
}

function toThreeColor(val: string | undefined, fallback: string): string {
  if (!val) return fallback;
  const trimmed = val.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('rgb')) return trimmed;
  if (/^\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}$/.test(trimmed)) {
    return `rgb(${trimmed})`;
  }
  return fallback;
}

function createCrispParticleTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const center = size / 2;
  const grad = ctx.createRadialGradient(center, center, 0, center, center, center);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.9)');
  grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.25)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const ScrollReactiveScene: React.FC<{
  threeSettings: ThreeSettings;
  themeSettings: ThemeSettings;
  scrollRef: React.MutableRefObject<ScrollState>;
}> = ({ threeSettings, themeSettings, scrollRef }) => {
  const pointsRef = useRef<THREE.Points>(null!);
  const meshRef1 = useRef<THREE.Mesh>(null!);
  const meshRef2 = useRef<THREE.Mesh>(null!);
  const meshRef3 = useRef<THREE.Mesh>(null!);
  const smoothedProgress = useRef(0);

  const primaryColor = toThreeColor(themeSettings?.primaryColor, '#8065FF');
  const accentColor = toThreeColor(themeSettings?.accentColor, '#18D7E5');
  const particleTexture = useMemo(() => createCrispParticleTexture(), []);

  const { positions, colors } = useMemo(() => {
    const count = Math.min(threeSettings.particleDensity || 800, 1800);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const rand = seededRandom(42);
    const colorA = new THREE.Color(primaryColor);
    const colorB = new THREE.Color(accentColor);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 36;
      pos[i * 3 + 1] = (rand() - 0.5) * 36;
      pos[i * 3 + 2] = (rand() - 0.5) * 36;

      const mixed = colorA.clone().lerp(colorB, rand());
      const factor = 0.55 + rand() * 0.45;
      col[i * 3] = mixed.r * factor;
      col[i * 3 + 1] = mixed.g * factor;
      col[i * 3 + 2] = mixed.b * factor;
    }

    return { positions: pos, colors: col };
  }, [threeSettings.particleDensity, primaryColor, accentColor]);

  const accentColObj = useMemo(() => new THREE.Color(accentColor), [accentColor]);
  const primaryColObj = useMemo(() => new THREE.Color(primaryColor), [primaryColor]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-dt * 5.5);
    const scrollEnabled = threeSettings.scrollInteraction ?? true;
    const mouseEnabled = threeSettings.mouseInteraction ?? true;
    const speed = (threeSettings.particleSpeed ?? 1) * (threeSettings.animationIntensity ?? 1);

    // Smoothly damp scroll progress & decay velocity for silky motion
    const targetProgress = scrollEnabled ? scrollRef.current.progress : 0;
    smoothedProgress.current = THREE.MathUtils.lerp(smoothedProgress.current, targetProgress, damp);
    scrollRef.current.velocity = THREE.MathUtils.lerp(scrollRef.current.velocity, 0, damp * 1.4);
    const p = smoothedProgress.current;
    const vel = scrollRef.current.velocity;

    // Smooth camera travel on scroll + subtle mouse parallax
    const targetCamY = -p * 4.8 + (mouseEnabled ? state.pointer.y * 0.6 : 0);
    const targetCamX = mouseEnabled ? state.pointer.x * 0.8 : 0;
    const targetCamZ = 15 - Math.sin(p * Math.PI) * 3.0;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, damp);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, damp);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, damp);
    state.camera.lookAt(0, -p * 3.2, 0);

    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * (0.025 * speed + vel * 0.001);
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        p * 0.75,
        damp
      );
      if (mouseEnabled) {
        pointsRef.current.position.x = THREE.MathUtils.lerp(
          pointsRef.current.position.x,
          state.pointer.x * 1.2,
          damp
        );
      }
    }

    if (meshRef1.current) {
      meshRef1.current.rotation.x += dt * 0.09 * speed;
      meshRef1.current.rotation.y = THREE.MathUtils.lerp(meshRef1.current.rotation.y, p * Math.PI * 1.2, damp);
      meshRef1.current.position.y = THREE.MathUtils.lerp(meshRef1.current.position.y, 5 - p * 8, damp);
    }

    if (meshRef2.current) {
      meshRef2.current.rotation.z += dt * 0.1 * speed;
      meshRef2.current.rotation.x = THREE.MathUtils.lerp(meshRef2.current.rotation.x, -p * Math.PI, damp);
      meshRef2.current.position.y = THREE.MathUtils.lerp(meshRef2.current.position.y, -4 - p * 4, damp);
    }

    if (meshRef3.current) {
      meshRef3.current.rotation.y -= dt * 0.08 * speed;
      meshRef3.current.rotation.z = THREE.MathUtils.lerp(meshRef3.current.rotation.z, p * Math.PI * 0.8, damp);
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} color={primaryColor} />

      {threeSettings.enableParticles && (
        <points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.18}
            map={particleTexture || undefined}
            vertexColors
            transparent
            opacity={0.9}
            alphaTest={0.01}
            depthWrite={false}
            sizeAttenuation
            blending={THREE.AdditiveBlending}
          />
        </points>
      )}

      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1}>
        <mesh ref={meshRef1} position={[-8.5, 5, -9]}>
          <octahedronGeometry args={[2.4, 1]} />
          <meshBasicMaterial wireframe color={accentColObj} transparent opacity={0.22} />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh ref={meshRef2} position={[9.5, -4, -11]}>
          <icosahedronGeometry args={[3, 1]} />
          <meshBasicMaterial wireframe color={primaryColObj} transparent opacity={0.18} />
        </mesh>
      </Float>

      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.9}>
        <mesh ref={meshRef3} position={[0, -10, -14]}>
          <torusGeometry args={[4.5, 0.05, 12, 64]} />
          <meshBasicMaterial wireframe color={accentColObj} transparent opacity={0.16} />
        </mesh>
      </Float>
    </>
  );
};

export const GlobalBackgroundScene: React.FC<GlobalBackgroundProps> = ({
  threeSettings,
  themeSettings,
}) => {
  const scrollRef = useRef<ScrollState>({ progress: 0, velocity: 0 });
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollRef.current.progress = Math.min(1, Math.max(0, y / maxScroll));
      scrollRef.current.velocity = Math.min(60, Math.abs(y - lastScrollY.current));
      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!threeSettings?.enable3D || !isWebGLAvailable()) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <SafeCanvas
        threeSettings={threeSettings}
        alwaysActive
        dpr={[1, 2]}
        camera={{ position: [0, 0, 15], fov: 60 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        style={{ width: '100vw', height: '100vh' }}
      >
        <ScrollReactiveScene
          threeSettings={threeSettings}
          themeSettings={themeSettings}
          scrollRef={scrollRef}
        />
      </SafeCanvas>
    </div>
  );
};
