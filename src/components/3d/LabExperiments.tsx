import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { ThreeSettings } from '../../types';
import { SafeCanvas, seededRandom } from './SafeCanvas';
import { TechLogo, getTechBrandColor } from '../common/TechLogo';

export type LabExperimentType = 'languages' | 'network' | 'architecture';

export interface LanguageStat {
  name: string;
  count: number;
  projects: string[];
  color: string;
}

interface LabExperimentsProps {
  activeExperiment: LabExperimentType;
  languageStats: LanguageStat[];
  totalProjects: number;
  selectedLanguage?: string | null;
  onSelectLanguage?: (lang: string) => void;
  threeSettings?: ThreeSettings;
}

// Experiment 1: Interactive 3D Language & Project Matrix
const LanguageProjectMatrix: React.FC<{
  stats: LanguageStat[];
  selectedLanguage?: string | null;
  onSelectLanguage?: (lang: string) => void;
}> = ({ stats, selectedLanguage, onSelectLanguage }) => {
  const groupRef = useRef<THREE.Group>(null!);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const topStats = useMemo(() => stats.slice(0, 7), [stats]);
  const maxCount = Math.max(...topStats.map((s) => s.count), 1);

  useFrame((state) => {
    if (!groupRef.current) return;
    const { x } = state.pointer;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      x * 0.25 + Math.sin(state.clock.elapsedTime * 0.35) * 0.12,
      0.04
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.6, 0]}>
      {/* Base Grid Platform */}
      <gridHelper args={[10, 12, '#8065FF', '#1f1f2b']} position={[0, -0.8, 0]} />

      {topStats.map((item, idx) => {
        const spread = 1.25;
        const x = (idx - (topStats.length - 1) / 2) * spread;
        const height = 0.8 + (item.count / maxCount) * 2.6;
        const isHovered = hoveredName === item.name || selectedLanguage === item.name;

        return (
          <group key={item.name} position={[x, -0.8, 0]}>
            {/* Animated 3D Pillar */}
            <mesh
              position={[0, height / 2, 0]}
              onPointerOver={() => setHoveredName(item.name)}
              onPointerOut={() => setHoveredName(null)}
              onClick={() => onSelectLanguage?.(item.name)}
              scale={isHovered ? [1.18, 1.06, 1.18] : [1, 1, 1]}
            >
              <boxGeometry args={[0.62, height, 0.62]} />
              <meshStandardMaterial
                color={item.color}
                emissive={item.color}
                emissiveIntensity={isHovered ? 1.0 : 0.35}
                roughness={0.2}
                metalness={0.6}
                transparent
                opacity={selectedLanguage && selectedLanguage !== item.name ? 0.35 : 0.88}
              />
            </mesh>

            {/* Floating Tech Logo + Project Count */}
            <Html position={[0, height + 0.55, 0]} center distanceFactor={9.5}>
              <div
                onMouseEnter={() => setHoveredName(item.name)}
                onMouseLeave={() => setHoveredName(null)}
                onClick={() => onSelectLanguage?.(item.name)}
                data-cursor="OPEN"
                className={`flex flex-col items-center cursor-pointer select-none transition-transform duration-200 ${
                  isHovered ? 'scale-125 z-30' : ''
                }`}
              >
                <div
                  className="w-9 h-9 rounded-xl bg-zinc-950/90 border flex items-center justify-center shadow-lg"
                  style={{
                    borderColor: isHovered ? item.color : 'rgba(255,255,255,0.18)',
                    boxShadow: isHovered ? `0 0 18px ${item.color}88` : undefined,
                  }}
                >
                  <TechLogo name={item.name} size={19} brandColor={item.color} />
                </div>
                <span className="mt-1 px-2 py-0.5 rounded-full bg-zinc-950/90 border border-white/10 text-[9px] font-mono font-bold text-white whitespace-nowrap">
                  {item.count} {item.count === 1 ? 'proj' : 'projs'}
                </span>

                {isHovered && (
                  <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-44 p-2.5 rounded-xl bg-zinc-950/95 border border-white/20 shadow-2xl text-left">
                    <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase">
                      {item.name} ({item.count})
                    </div>
                    <div className="text-[9px] text-gray-300 mt-1 line-clamp-3">
                      {item.projects.join(' • ')}
                    </div>
                  </div>
                )}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};

// Experiment 2: Tech-to-Project Force Field
const TechForceNetwork: React.FC<{
  stats: LanguageStat[];
  onSelectLanguage?: (lang: string) => void;
}> = ({ stats, onSelectLanguage }) => {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 900;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorA = new THREE.Color('#8065FF');
    const colorB = new THREE.Color('#18D7E5');
    const rand = seededRandom(101);

    for (let i = 0; i < count; i++) {
      const u = rand();
      const v = rand();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.6 + rand() * 0.9;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const mixedColor = colorA.clone().lerp(colorB, rand());
      col[i * 3] = mixedColor.r;
      col[i * 3 + 1] = mixedColor.g;
      col[i * 3 + 2] = mixedColor.b;
    }
    return { positions: pos, colors: col };
  }, []);

  const nodes = useMemo(() => {
    const top = stats.slice(0, 6);
    return top.map((s, i) => {
      const angle = (i / Math.max(top.length, 1)) * Math.PI * 2;
      return {
        ...s,
        pos: [Math.cos(angle) * 2.4, Math.sin(angle * 2) * 0.8, Math.sin(angle) * 2.4] as [
          number,
          number,
          number,
        ],
      };
    });
  }, [stats]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.25;
      const { x, y } = state.pointer;
      pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, x * 0.8, 0.04);
      pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, y * 0.8, 0.04);
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          vertexColors
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {nodes.map((n, i) => (
        <React.Fragment key={n.name}>
          <Line points={[[0, 0, 0], n.pos]} color={n.color} transparent opacity={0.45} lineWidth={1.5} />
          <Float speed={1.5 + i * 0.15} floatIntensity={0.4}>
            <group position={n.pos}>
              <Html center distanceFactor={9}>
                <button
                  type="button"
                  onClick={() => onSelectLanguage?.(n.name)}
                  className="px-2.5 py-1.5 rounded-xl bg-zinc-950/90 border border-white/15 hover:border-cyan-400 flex items-center gap-1.5 shadow-xl whitespace-nowrap transition-transform hover:scale-110"
                >
                  <TechLogo name={n.name} size={15} brandColor={n.color} />
                  <span className="text-[10px] font-mono font-bold text-white">{n.name}</span>
                  <span className="text-[9px] font-mono text-cyan-400">({n.count})</span>
                </button>
              </Html>
            </group>
          </Float>
        </React.Fragment>
      ))}
    </group>
  );
};

// Experiment 3: Architecture Pulse Rings
const ArchitecturePulse: React.FC<{ totalProjects: number }> = ({ totalProjects }) => {
  const groupRef = useRef<THREE.Group>(null!);
  const layers = [
    { label: 'MOBILE / FLUTTER', color: '#02569B', radius: 1.4 },
    { label: 'AI & LLM SYSTEMS', color: '#8065FF', radius: 2.0 },
    { label: 'AUTOMATION / n8n', color: '#18D7E5', radius: 2.6 },
    { label: 'FULL-STACK / API', color: '#00C994', radius: 3.2 },
  ];

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, idx) => {
      child.rotation.z += delta * (idx % 2 === 0 ? 0.35 : -0.25);
      child.rotation.x = Math.sin(state.clock.elapsedTime * 0.4 + idx) * 0.35;
    });
  });

  return (
    <group>
      <group ref={groupRef}>
        {layers.map((layer) => (
          <mesh key={layer.label}>
            <torusGeometry args={[layer.radius, 0.035, 16, 80]} />
            <meshStandardMaterial
              color={layer.color}
              emissive={layer.color}
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}
      </group>

      <Html center distanceFactor={9}>
        <div className="px-4 py-2 rounded-2xl bg-zinc-950/90 border border-cyan-500/40 text-center backdrop-blur-md shadow-2xl">
          <div className="text-xl font-black text-white font-heading">{totalProjects}</div>
          <div className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest">
            ACTIVE SYSTEMS
          </div>
        </div>
      </Html>
    </group>
  );
};

export const LabExperiments: React.FC<LabExperimentsProps> = ({
  activeExperiment,
  languageStats,
  totalProjects,
  selectedLanguage,
  onSelectLanguage,
  threeSettings,
}) => {
  return (
    <div className="w-full h-[360px] sm:h-[480px] rounded-3xl overflow-hidden glass-card border border-white/10 relative">
      <SafeCanvas
        threeSettings={threeSettings}
        fallbackTitle="Digital Lab Telemetry"
        fallbackSubtitle="Language & Project architecture distribution"
        camera={{ position: [0, 0.4, 7.6], fov: 50 }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#8065FF" />
        <pointLight position={[-10, -10, 10]} intensity={1.5} color="#18D7E5" />

        {activeExperiment === 'languages' && (
          <LanguageProjectMatrix
            stats={languageStats}
            selectedLanguage={selectedLanguage}
            onSelectLanguage={onSelectLanguage}
          />
        )}
        {activeExperiment === 'network' && (
          <TechForceNetwork stats={languageStats} onSelectLanguage={onSelectLanguage} />
        )}
        {activeExperiment === 'architecture' && <ArchitecturePulse totalProjects={totalProjects} />}

        <OrbitControls enableZoom={false} enablePan={false} />
      </SafeCanvas>
    </div>
  );
};

export function computeLanguageStats(
  projects: { title: string; technologies?: string[]; language?: string; published: boolean; archived?: boolean }[]
): LanguageStat[] {
  const map = new Map<string, { count: number; projects: Set<string> }>();
  const active = projects.filter((p) => p.published && !p.archived);

  active.forEach((proj) => {
    const items = new Set<string>([...(proj.technologies || []), ...(proj.language ? [proj.language] : [])]);
    items.forEach((raw) => {
      const name = raw.trim();
      if (!name) return;
      const entry = map.get(name) || { count: 0, projects: new Set<string>() };
      entry.count += 1;
      entry.projects.add(proj.title);
      map.set(name, entry);
    });
  });

  return Array.from(map.entries())
    .map(([name, val]) => ({
      name,
      count: val.count,
      projects: Array.from(val.projects),
      color: getTechBrandColor(name),
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
