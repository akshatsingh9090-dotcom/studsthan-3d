"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, PresentationControls, Stage } from "@react-three/drei";
import * as THREE from "three";

// 1. The Model Component (Handles loading & rotation)
function Model({ path, autoRotate }: { path: string; autoRotate?: boolean }) {
  const { scene } = useGLTF(path);
  // We use a Group Reference for reliable rotation
  const groupRef = useRef<THREE.Group>(null);

  // 2. The Animation Loop
  useFrame((state, delta) => {
    // If autoRotate is true, spin the group on the Y-axis
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 1.5; // Adjust number for speed (1.5 = medium speed)
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

// 3. The Main Viewer Component
export default function View3D({ 
  path, 
  autoRotate = false // Default is false (static)
}: { 
  path: string; 
  autoRotate?: boolean; 
}) {
  return (
    <Canvas dpr={[1, 2]} camera={{ fov: 45 }} style={{ touchAction: 'none' }}>
      {/* If autoRotate is ON, we disable 'enabled' so user mouse clicks 
         don't fight against the automatic spinning.
      */}
      <PresentationControls 
        speed={1.5} 
        global 
        zoom={0.7} 
        polar={[-0.1, Math.PI / 4]}
        enabled={!autoRotate} 
      >
        <Stage environment="city" intensity={0.6}>
          <Model path={path} autoRotate={autoRotate} />
        </Stage>
      </PresentationControls>
    </Canvas>
  );
}