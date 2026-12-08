import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { SafeCanvas } from '../3d/SafeCanvas';

const BrokenStructure: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <Float speed={3} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef}>
        <dodecahedronGeometry args={[2, 0]} />
        <meshStandardMaterial
          color="#FF4D4D"
          wireframe
          roughness={0.2}
          emissive="#FF4D4D"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
};

export const NotFound3D: React.FC = () => {
  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6 text-center space-y-8 relative overflow-hidden">
      {/* 3D Canvas Box */}
      <div className="w-full max-w-md h-72 relative">
        <SafeCanvas
          fallbackTitle="404 // Node Not Found"
          fallbackSubtitle="Requested route does not exist"
          camera={{ position: [0, 0, 6], fov: 50 }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#FF4D4D" />
          <BrokenStructure />
        </SafeCanvas>
      </div>

      <div className="space-y-3 max-w-md">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 text-rose-400 font-mono text-xs border border-rose-500/30">
          <AlertTriangle size={14} /> ERROR 404 // DISCONNECTED NODE
        </div>

        <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white font-heading">
          PAGE NOT FOUND.
        </h1>

        <p className="text-xs sm:text-sm text-gray-400 font-mono leading-relaxed">
          The requested matrix coordinate does not exist or has been relocated within the digital environment.
        </p>
      </div>

      <a
        href="/"
        className="px-8 py-4 rounded-full bg-white text-black font-extrabold text-xs uppercase tracking-widest hover:bg-indigo-400 hover:text-white transition-all transform hover:scale-105 flex items-center gap-2 shadow-2xl"
      >
        <ArrowLeft size={16} />
        <span>RETURN TO SYSTEM HOME</span>
      </a>
    </div>
  );
};
