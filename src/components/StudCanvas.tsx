"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import { Mesh } from "three";

function GoldStud() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.rotation.x = 0.5;
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* Simple Shape */}
      <octahedronGeometry args={[1.3, 0]} /> 
      {/* Bright Gold Material */}
      <meshStandardMaterial 
        color="#FFD700" 
        metalness={0.6} 
        roughness={0.2} 
        emissive="#FFAA00"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

export default function StudCanvas() {
  return (
    <div className="w-full h-full absolute inset-0 z-0 bg-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={2} />
        <pointLight position={[10, 10, 10]} intensity={3} color="white" />
        <pointLight position={[-10, -10, -10]} intensity={3} color="blue" />
        
        <GoldStud />
        
        <OrbitControls enableZoom={false} enablePan={false} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}