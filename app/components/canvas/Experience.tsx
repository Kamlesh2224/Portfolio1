"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const count = 1200; // Total nodes inside the cluster

// Pre-calculated system vectors mapping execution loop once on file imports
const [positions, distances] = (() => {
  const pos = new Float32Array(count * 3);
  const dist = new Float32Array(count);
  for (let i = 0; i < count * 3; i += 3) {
    pos[i] = (Math.random() - 0.5) * 12;     // X axis range
    pos[i + 1] = (Math.random() - 0.5) * 12; // Y axis range
    pos[i + 2] = (Math.random() - 0.5) * 8;  // Z axis range
    dist[i / 3] = Math.sqrt(pos[i] ** 2 + pos[i + 1] ** 2 + pos[i + 2] ** 2);
  }
  return [pos, dist];
})();

export default function Experience() {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();
    const currentPositions = pointsRef.current.geometry.attributes.position.array as Float32Array;

    // Wave turbulence and cursor tracking math calculations
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const waveX = Math.sin(time * 0.2 + distances[i]) * 0.02;
      const waveY = Math.cos(time * 0.3 + distances[i]) * 0.02;

      // Cursor displacement calculations
      const mouseXFactor = (state.pointer.x * 2 - currentPositions[i3]) * 0.01;
      const mouseYFactor = (state.pointer.y * 2 - currentPositions[i3 + 1]) * 0.01;

      currentPositions[i3] += waveX + mouseXFactor * 0.05;
      currentPositions[i3 + 1] += waveY + mouseYFactor * 0.05;
    }

    // Flag Three.js that the array changes need to pass down to the GPU
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    pointsRef.current.rotation.y = time * 0.03; // Rotatory rotation speed baseline
  });

  return (
    <>
      {/* Ambient lighting adjusted to softly catch light green elements */}
      <ambientLight intensity={0.4} color="#E3F0A3" />
      
      {/* Directional light emitting a pistachio tint highlight */}
      <directionalLight 
        position={[5, 5, 5]} 
        intensity={1.2} 
        color="#80EF80"
      />
      
      {/* Dynamic particles using the vibrant mint accents */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#42D674" // Vivid Mint vector highlight
          sizeAttenuation={true}
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}