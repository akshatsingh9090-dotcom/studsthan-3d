"use client";

import * as THREE from "three"; // Added for smooth math
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF, Center } from "@react-three/drei";
import { useRef } from "react";
import ProductCard from "../components/ProductCard";

// --- PART 1: THE MAGNETIC AI MODEL ---
function CustomModel() {
  const { scene } = useGLTF("/horseshoe.glb");
  const meshRef = useRef<any>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // 1. Constant slow rotation (The "Jewelry Display" spin)
      meshRef.current.rotation.y += 0.005;

      // 2. Magnetic Mouse Tilt (Smoothly looks at cursor)
      // We use 'lerp' (linear interpolation) to make the movement buttery smooth
      const mouseX = state.mouse.x * 0.5; // Scale down intensity
      const mouseY = state.mouse.y * 0.5;

      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -mouseY, 0.1);
      meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, mouseX, 0.1);
    }
  });

  return (
    <Center>
      <primitive 
        ref={meshRef} 
        object={scene} 
        scale={5} 
        position={[0, 0, 0]} 
      />
    </Center>
  );
}

// --- PART 2: NAVBAR ---
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex items-center justify-between text-white mix-blend-difference">
      <div className="text-2xl font-bold tracking-tighter uppercase">Studsthan</div>
      <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-[0.2em] uppercase">
        <a href="#vault" className="hover:text-yellow-500 transition-colors">Shop</a>
        <span className="cursor-pointer hover:text-yellow-500 transition-colors">About</span>
        <button className="uppercase">Cart (0)</button>
      </div>
    </nav>
  );
}

// --- PART 3: MAIN PAGE ---
export default function Home() {
  const products = [
    { name: "The Monarch", price: "₹4,999", image: "" },
    { name: "Obsidian Hoop", price: "₹3,499", image: "" },
    { name: "Solar Stud", price: "₹2,999", image: "" },
    { name: "Eclipse Band", price: "₹5,499", image: "" },
  ];

  return (
    <main className="bg-black min-h-screen text-white">
      
      <Navbar />

      {/* SECTION 1: 3D HERO */}
      <section className="relative w-full h-screen overflow-hidden">
        
        {/* 3D Canvas */}
        <div className="absolute inset-0 z-0 w-full h-full">
          <Canvas camera={{ position: [0, 0, 9], fov: 45 }}>
            <ambientLight intensity={2} />
            <pointLight position={[10, 10, 10]} intensity={4} color="white" />
            <pointLight position={[-10, -5, -5]} intensity={4} color="#ffaa00" />
            <spotLight position={[0, 10, 0]} intensity={3} />
            
            <CustomModel />
            
            <OrbitControls enableZoom={false} enablePan={false} />
            <Environment preset="city" />
          </Canvas>
        </div>

        {/* Text Overlay */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full pointer-events-none">
          <h1 className="text-8xl md:text-[13rem] font-black text-white tracking-tighter drop-shadow-2xl mix-blend-difference leading-none">
            STUDSTHAN
          </h1>
          <p className="text-gray-400 mt-6 tracking-[0.6em] uppercase text-xs md:text-sm mix-blend-difference font-bold">
            Men's Jewelry Redefined
          </p>
          
          <div className="mt-12 pointer-events-auto">
             <a href="#vault" className="border border-white/30 bg-white/5 backdrop-blur-md px-10 py-4 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
               Enter The Vault
             </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE VAULT */}
      <section id="vault" className="relative z-20 bg-black py-32 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase text-white">
              The Collection
            </h2>
            <div className="w-12 h-0.5 bg-yellow-600 mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {products.map((product, index) => (
              <ProductCard key={index} name={product.name} price={product.price} image={product.image} />
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/10 text-center text-gray-600 text-[10px] uppercase tracking-widest">
        © 2025 Studsthan. All Rights Reserved.
      </footer>
    </main>
  );
}