"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export default function StudCanvas() {
  return (
    <div className="w-full h-full bg-gray-900">
      <Canvas camera={{ position: [0, 0, 5] }}>
        {/* Bright Lights */}
        <ambientLight intensity={3} />
        <pointLight position={[10, 10, 10]} intensity={2} />
        
        {/* A simple Red Cube that spins */}
        <mesh rotation={[0.5, 0.5, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="red" />
        </mesh>
        
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}