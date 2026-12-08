import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import type { Project, Skill, ThreeSettings } from '../../types';
import { SafeCanvas } from './SafeCanvas';
import { TechLogo, getTechBrandColor } from '../common/TechLogo';

interface About3DNetworkProps {
  skills: Skill[];
  projects: Project[];
  threeSettings?: ThreeSettings;
}

interface NodeData {
  id: string;
  name: string;
  position: [number, number, number];
  color: string;
  category: string;
  projectCount: number;
}

const NetworkGraph: React.FC<{ skills: Skill[]; projects: Project[] }> = ({ skills, projects }) => {
  const groupRef = useRef<THREE.Group>(null!);
  const [activeNode, setActiveNode] = useState<NodeData | null>(null);

  // Generate nodes from top technologies or CMS skills
  const nodes: NodeData[] = useMemo(() => {
    const defaultTechs = [
      { name: 'Flutter', cat: 'Mobile', col: getTechBrandColor('Flutter') },
      { name: 'Python', cat: 'Languages', col: getTechBrandColor('Python') },
      { name: 'Generative AI', cat: 'AI & ML', col: getTechBrandColor('Generative AI') },
      { name: 'Firebase', cat: 'Backend & Cloud', col: getTechBrandColor('Firebase') },
      { name: 'n8n', cat: 'Tools & Automation', col: getTechBrandColor('n8n') },
      { name: 'REST API', cat: 'Backend & Cloud', col: getTechBrandColor('REST API') },
    ];

    const posOffsets: [number, number, number][] = [
      [-1.55, 0.95, 0],
      [1.55, 0.85, 0.4],
      [0, 1.35, -0.5],
      [-1.45, -0.95, 0.3],
      [1.45, -0.85, -0.4],
      [0, -1.35, 0.45],
    ];

    return defaultTechs.map((tech, idx) => {
      const matchSkill = skills.find((s) => s.name.toLowerCase().includes(tech.name.toLowerCase()));
      const matchingProjects = projects.filter((p) =>
        p.technologies?.some((t) => t.toLowerCase().includes(tech.name.toLowerCase()))
      ).length;

      return {
        id: matchSkill?.id || `tech-${idx}`,
        name: tech.name,
        position: posOffsets[idx] || [0, 0, 0],
        color: tech.col,
        category: matchSkill?.category || tech.cat,
        projectCount: matchingProjects || (idx + 1) * 2,
      };
    });
  }, [skills, projects]);

  // Generate connecting line paths between nodes
  const connectionLines = useMemo(() => {
    const lines: [number, number, number][][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        lines.push([nodes[i].position, nodes[j].position]);
      }
    }
    return lines;
  }, [nodes]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Connecting Network Lines */}
      {connectionLines.map((pts, i) => (
        <Line
          key={i}
          points={pts}
          color="#ffffff"
          opacity={0.15}
          transparent
          lineWidth={1}
        />
      ))}

      {/* Nodes */}
      {nodes.map((node) => {
        const isSelected = activeNode?.id === node.id;
        return (
          <Float key={node.id} speed={1.5} floatIntensity={0.5}>
            <group position={node.position}>
              <mesh
                onPointerOver={() => setActiveNode(node)}
                onPointerOut={() => setActiveNode(null)}
                scale={isSelected ? 1.4 : 1}
              >
                <sphereGeometry args={[0.26, 28, 28]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={isSelected ? 0.8 : 0.3}
                  roughness={0.2}
                />
              </mesh>

              {/* Node Title Label with Brand Logo */}
              <Html position={[0, 0.42, 0]} center distanceFactor={8.5}>
                <div
                  onMouseEnter={() => setActiveNode(node)}
                  onMouseLeave={() => setActiveNode(null)}
                  className="px-2.5 py-1 rounded-full bg-zinc-950/90 text-white font-mono text-[9px] font-bold border border-white/15 backdrop-blur-sm shadow-lg whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
                >
                  <TechLogo name={node.name} size={13} brandColor={node.color} />
                  <span>{node.name.toUpperCase()}</span>
                </div>
              </Html>
            </group>
          </Float>
        );
      })}

      {/* Active Node Detail Tooltip */}
      {activeNode && (
        <Html position={[0, 0, 0]} center distanceFactor={10}>
          <div className="p-4 rounded-2xl glass-card border border-indigo-500/50 bg-zinc-950/95 text-white max-w-xs shadow-2xl backdrop-blur-xl animate-in fade-in zoom-in-90 duration-200">
            <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest mb-1">
              CMS TECH NODE
            </div>
            <div className="text-sm font-bold text-white mb-1">{activeNode.name}</div>
            <div className="text-xs text-gray-300 mb-2">
              Integrated across <span className="text-indigo-400 font-bold">{activeNode.projectCount}</span> dynamic portfolio projects.
            </div>
            <div className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-gray-300 inline-block">
              {activeNode.category}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
};

export const About3DNetwork: React.FC<About3DNetworkProps> = (props) => {
  return (
    <div className="w-full h-[320px] sm:h-[420px] rounded-3xl overflow-hidden glass-card border border-white/10">
      <SafeCanvas
        threeSettings={props.threeSettings}
        fallbackTitle="3D Tech Node Matrix"
        fallbackSubtitle="Flutter • Python • Generative AI • Firebase • REST APIs"
        camera={{ position: [0, 0, 7.2], fov: 46 }}
      >
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#7C5CFF" />
        <pointLight position={[-5, -5, 5]} intensity={1.5} color="#00D9FF" />

        <NetworkGraph {...props} />
      </SafeCanvas>
    </div>
  );
};
