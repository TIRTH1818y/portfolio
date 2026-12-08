import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { Skill, Project, ThreeSettings } from '../../types';
import { Sparkles } from 'lucide-react';
import { SafeCanvas } from './SafeCanvas';
import { TechLogo, getTechBrandColor } from '../common/TechLogo';

interface SkillsConstellationProps {
  skills: Skill[];
  projects: Project[];
  onSelectSkill: (skill: Skill) => void;
  selectedSkillId?: string | null;
  threeSettings?: ThreeSettings;
}

interface SkillNode {
  skill: Skill;
  position: [number, number, number];
  color: string;
  projectCount: number;
}

const ConstellationScene: React.FC<SkillsConstellationProps> = ({
  skills,
  projects,
  onSelectSkill,
  selectedSkillId,
  threeSettings,
}) => {
  const groupRef = useRef<THREE.Group>(null!);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeSkills = useMemo(
    () => skills.filter((s) => s.enabled).sort((a, b) => a.displayOrder - b.displayOrder),
    [skills]
  );

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.published && !p.archived),
    [projects]
  );

  const nodes: SkillNode[] = useMemo(() => {
    const total = Math.max(activeSkills.length, 1);
    return activeSkills.map((skill, idx) => {
      const phi = Math.acos(-1 + (2 * (idx + 0.5)) / total);
      const theta = Math.sqrt(total * Math.PI) * phi;

      const radius = 3.8;
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      const matchingProjects = publishedProjects.filter((p) =>
        p.technologies?.some((t) => t.toLowerCase().includes(skill.name.toLowerCase()))
      ).length;

      return {
        skill,
        position: [x, y, z],
        color: getTechBrandColor(skill.name, skill.brandColor),
        projectCount: matchingProjects,
      };
    });
  }, [activeSkills, publishedProjects]);

  const edges = useMemo(() => {
    const result: { a: number; b: number; pts: [number, number, number][] }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].position[0] - nodes[j].position[0];
        const dy = nodes[i].position[1] - nodes[j].position[1];
        const dz = nodes[i].position[2] - nodes[j].position[2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 2.85) {
          result.push({ a: i, b: j, pts: [nodes[i].position, nodes[j].position] });
        }
      }
    }
    return result;
  }, [nodes]);

  const speedMult = (threeSettings?.floatingSpeed ?? 1) * (threeSettings?.animationIntensity ?? 1);
  const showLines = threeSettings?.connectionLines ?? true;
  const showLogos = threeSettings?.enableFloatingLogos ?? true;
  const glowIntensity = threeSettings?.glowIntensity ?? 0.7;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (threeSettings?.mouseInteraction ?? true) {
      const { x, y } = state.pointer;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.clock.elapsedTime * 0.08 * speedMult + x * 0.35,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -y * 0.25,
        0.04
      );
    } else {
      groupRef.current.rotation.y += delta * 0.1 * speedMult;
    }
  });

  return (
    <group ref={groupRef}>
      {showLines &&
        edges.map((edge, i) => {
          const aId = nodes[edge.a].skill.id;
          const bId = nodes[edge.b].skill.id;
          const activeId = hoveredId || selectedSkillId;
          const isHighlighted = Boolean(activeId && (aId === activeId || bId === activeId));
          return (
            <Line
              key={i}
              points={edge.pts}
              color={isHighlighted ? '#18D7E5' : '#8065FF'}
              opacity={isHighlighted ? 0.75 : 0.14}
              transparent
              lineWidth={isHighlighted ? 2 : 1}
            />
          );
        })}

      {nodes.map((node) => {
        const isHovered = hoveredId === node.skill.id;
        const isSelected = selectedSkillId === node.skill.id;
        const active = isHovered || isSelected;
        const floatEnabled = node.skill.floatingAnimation ?? true;

        return (
          <Float
            key={node.skill.id}
            speed={floatEnabled ? 1.4 * speedMult : 0}
            floatIntensity={floatEnabled ? 0.35 : 0}
            rotationIntensity={0}
          >
            <group position={node.position}>
              <mesh
                onPointerOver={(e) => {
                  e.stopPropagation();
                  setHoveredId(node.skill.id);
                }}
                onPointerOut={() => setHoveredId(null)}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectSkill(node.skill);
                }}
                scale={active ? 1.35 : 1}
              >
                <sphereGeometry args={[0.2, 16, 16]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={active ? 1.2 * glowIntensity : 0.35 * glowIntensity}
                  transparent
                  opacity={showLogos ? 0.35 : 0.9}
                />
              </mesh>

              {showLogos && (
                <Html center distanceFactor={9.5} zIndexRange={[10, 0]}>
                  <div
                    onMouseEnter={() => setHoveredId(node.skill.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onSelectSkill(node.skill)}
                    data-cursor="EXPLORE"
                    className={`group relative flex flex-col items-center cursor-pointer select-none transition-all duration-200 ${
                      active ? 'scale-125 z-30' : 'hover:scale-110'
                    }`}
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center backdrop-blur-md border transition-all"
                      style={{
                        backgroundColor: active ? 'rgba(21,21,26,0.95)' : 'rgba(8,8,10,0.82)',
                        borderColor: active ? node.color : 'rgba(255,255,255,0.14)',
                        boxShadow: active
                          ? `0 0 22px ${node.color}88`
                          : `0 4px 14px rgba(0,0,0,0.6)`,
                      }}
                    >
                      <TechLogo
                        name={node.skill.name}
                        size={24}
                        brandColor={node.color}
                        logoUrl={node.skill.logoUrl}
                      />
                    </div>

                    <span
                      className={`mt-1 px-2 py-0.5 rounded-full text-[9px] font-mono font-bold tracking-wider uppercase whitespace-nowrap border transition-all ${
                        active
                          ? 'bg-zinc-950 text-white border-white/30'
                          : 'bg-zinc-950/75 text-gray-400 border-white/10'
                      }`}
                    >
                      {node.skill.name}
                    </span>

                    {isHovered && (
                      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-52 p-3 rounded-2xl bg-zinc-950/95 border border-white/20 shadow-2xl text-left z-50">
                        <div className="flex items-center justify-between text-[9px] font-mono text-cyan-400 uppercase">
                          <span>{node.skill.category}</span>
                          <span>{node.projectCount} Projects</span>
                        </div>
                        <div className="text-xs font-black text-white mt-0.5">{node.skill.name}</div>
                        {node.skill.description && (
                          <p className="text-[10px] text-gray-400 line-clamp-2 mt-1 leading-snug">
                            {node.skill.description}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </Html>
              )}
            </group>
          </Float>
        );
      })}
    </group>
  );
};

export const SkillsConstellation: React.FC<SkillsConstellationProps> = (props) => {
  return (
    <div className="w-full h-[460px] sm:h-[580px] rounded-3xl overflow-hidden glass-card border border-white/10 relative">
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-950/85 border border-white/10 text-[10px] font-mono text-cyan-400 w-fit max-w-full truncate">
        <Sparkles size={12} className="shrink-0" />
        <span className="truncate">3D TECHNOLOGY CONSTELLATION :: HOVER OR CLICK ANY LOGO</span>
      </div>

      <SafeCanvas
        threeSettings={props.threeSettings}
        fallbackTitle="Technology Constellation"
        fallbackSubtitle="Select any technology to inspect projects and details."
        camera={{ position: [0, 0, 9.2], fov: 50 }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#8065FF" />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#18D7E5" />

        <ConstellationScene {...props} />
      </SafeCanvas>
    </div>
  );
};
