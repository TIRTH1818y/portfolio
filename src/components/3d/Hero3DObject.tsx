import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import type { ThreeSettings } from '../../types';
import { SafeCanvas } from './SafeCanvas';
import { TechLogo, getTechBrandColor } from '../common/TechLogo';

interface Hero3DObjectInnerProps {
  primaryColor?: string;
  accentColor?: string;
  threeSettings?: ThreeSettings;
}

const HERO_TECHS: { name: string; pos: [number, number, number] }[] = [
  { name: 'Flutter', pos: [-2.4, 1.4, 0.8] },
  { name: 'Python', pos: [2.4, 1.3, 0.6] },
  { name: 'Gemini', pos: [0, 2.5, -0.5] },
  { name: 'React', pos: [-2.5, -1.2, 0.5] },
  { name: 'Firebase', pos: [2.5, -1.2, 0.7] },
  { name: 'n8n', pos: [0, -2.4, 0.9] },
  { name: 'Dart', pos: [-1.4, 0.1, 2.2] },
  { name: 'Docker', pos: [1.5, 0.2, 2.1] },
];

function toThreeColor(val: string | undefined, fallback: string): string {
  if (!val) return fallback;
  const trimmed = val.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('rgb')) return trimmed;
  if (/^\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}$/.test(trimmed)) return `rgb(${trimmed})`;
  return fallback;
}

const CoreStructure: React.FC<Hero3DObjectInnerProps> = ({
  primaryColor = '#8065FF',
  accentColor = '#18D7E5',
  threeSettings,
}) => {
  const groupRef = useRef<THREE.Group>(null!);
  const ring1Ref = useRef<THREE.Mesh>(null!);
  const ring2Ref = useRef<THREE.Mesh>(null!);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const primaryColObj = useMemo(() => new THREE.Color(toThreeColor(primaryColor, '#8065FF')), [primaryColor]);
  const accentColObj = useMemo(() => new THREE.Color(toThreeColor(accentColor, '#18D7E5')), [accentColor]);
  const intensity = threeSettings?.animationIntensity ?? 1.0;
  const mouseEnabled = threeSettings?.mouseInteraction ?? true;

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (mouseEnabled) {
        const { x, y } = state.pointer;
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          state.clock.elapsedTime * 0.16 * intensity + x * 0.45,
          0.04
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          -y * 0.35,
          0.04
        );
      } else {
        groupRef.current.rotation.y += delta * 0.2 * intensity;
      }
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.25 * intensity;
    if (ring2Ref.current) ring2Ref.current.rotation.x -= delta * 0.2 * intensity;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial wireframe color={primaryColObj} transparent opacity={0.22} />
      </mesh>

      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.75, 0.014, 16, 100]} />
        <meshStandardMaterial color={primaryColObj} emissive={primaryColObj} emissiveIntensity={0.45} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[3.15, 0.012, 16, 100]} />
        <meshStandardMaterial color={accentColObj} emissive={accentColObj} emissiveIntensity={0.45} />
      </mesh>

      {(threeSettings?.enableFloatingLogos ?? true) &&
        HERO_TECHS.map((tech) => {
          const color = getTechBrandColor(tech.name);
          const isHovered = hoveredTech === tech.name;
          return (
            <Float key={tech.name} speed={1.5 * intensity} floatIntensity={0.45} rotationIntensity={0}>
              <group position={tech.pos}>
                <Html center distanceFactor={9.5}>
                  <div
                    onMouseEnter={() => setHoveredTech(tech.name)}
                    onMouseLeave={() => setHoveredTech(null)}
                    data-cursor="EXPLORE"
                    className={`flex flex-col items-center transition-all duration-200 cursor-pointer select-none ${
                      isHovered ? 'scale-125' : ''
                    }`}
                  >
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md border"
                      style={{
                        backgroundColor: 'rgba(12, 12, 16, 0.88)',
                        borderColor: isHovered ? color : 'rgba(255,255,255,0.16)',
                        boxShadow: isHovered ? `0 0 24px ${color}88` : '0 8px 20px rgba(0,0,0,0.5)',
                      }}
                    >
                      <TechLogo name={tech.name} size={26} brandColor={color} />
                    </div>
                    <span className="mt-1 px-2 py-0.5 rounded-full bg-zinc-950/85 border border-white/10 text-[9px] font-mono font-bold text-gray-200 uppercase whitespace-nowrap">
                      {tech.name}
                    </span>
                  </div>
                </Html>
              </group>
            </Float>
          );
        })}
    </group>
  );
};

export const Hero3DObject: React.FC<Hero3DObjectInnerProps> = (props) => {
  return (
    <div className="w-full h-full min-h-[300px] sm:min-h-[460px]">
      <SafeCanvas
        threeSettings={props.threeSettings}
        fallbackTitle="Interactive Technology Stack"
        fallbackSubtitle="Flutter • Python • Gemini AI • React • Firebase • n8n"
        camera={{ position: [0, 0, 8.6], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[5, 5, 5]} intensity={1.4} color="#F5F5F7" />
        <pointLight position={[-5, -5, 5]} intensity={1.8} color={toThreeColor(props.primaryColor, '#8065FF')} />
        <pointLight position={[5, -5, -5]} intensity={1.8} color={toThreeColor(props.accentColor, '#18D7E5')} />

        <CoreStructure {...props} />
      </SafeCanvas>
    </div>
  );
};
