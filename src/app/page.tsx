"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { useRef } from "react";

// --- PART 1: THE GOLD STUD COMPONENT ---
function GoldStud() {
  const meshRef = useRef<any>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5; // Spin speed
      meshRef.current.rotation.x = 0.4; // Tilt
    }
  });

  return (
    <mesh ref={meshRef}>
      {/* 1.8 Size makes it big and impressive */}
     {/* args: [radius, tubeThickness, radialSegments, tubularSegments] */}
<torusGeometry args={[1.2, 0.4, 16, 100]} />
      <meshStandardMaterial 
        color="#FFD700" 
        metalness={0.9} 
        roughness={0.1}
        emissive="#B8860B"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

// --- PART 2: THE NAVBAR ---
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex items-center justify-between text-white mix-blend-difference pointer-events-none">
      <div className="text-2xl font-bold tracking-tighter uppercase">Studsthan</div>
      <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-[0.2em] uppercase">
        <span>Shop</span>
        <span>About</span>
        <span>Cart (0)</span>
      </div>
    </nav>
  );
}

// --- PART 3: THE MAIN PAGE ---
export default function Home() {
  return (
    <main className="relative w-full h-screen bg-black overflow-hidden">
      
      <Navbar />

      {/* LAYER A: 3D Canvas - WE ADDED 'w-full h-full' TO FIX THE CORNER ISSUE */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
          
          <ambientLight intensity={1.5} />
          <pointLight position={[10, 10, 10]} intensity={2} color="white" />
          <pointLight position={[-10, -10, -5]} intensity={5} color="#444" />
          
          <GoldStud />
          
          <OrbitControls enableZoom={false} enablePan={false} />
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* LAYER B: Text Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full pointer-events-none">
        <h1 className="text-5xl md:text-9xl font-black text-white tracking-tighter drop-shadow-2xl">
          STUDSTHAN
        </h1>
        <p className="text-gray-400 mt-6 tracking-[0.6em] uppercase text-xs md:text-sm">
          Men's Jewelry Redefined
        </p>
        
        <div className="mt-12 pointer-events-auto">
          <button className="border border-white/20 bg-white/5 backdrop-blur-md px-8 py-3 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
            Enter The Vault
          </button>
        </div>
      </div>

    </main>
  );
}