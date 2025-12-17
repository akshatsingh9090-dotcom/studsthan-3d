"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, PresentationControls, Stage } from "@react-three/drei";
import * as THREE from "three";

// 1. The Model Component (Handles loading & rotation)
function Model({ path, autoRotate }: { path: string; autoRotate?: boolean }) {
  const { scene } = useGLTF(path);
  const ref = useRef<THREE.Group>(null);

  // 2. The Rotation Logic
  useFrame((state, delta) => {
    if (autoRotate && ref.current) {
      // Adjust '0.5' to change speed (Higher = Faster)
      ref.current.rotation.y += delta * 0.5; 
    }
  });

  return <primitive object={scene} ref={ref} />;
}

// 3. The Main Viewer Component
export default function View3D({ 
  path, 
  autoRotate = false // Default is false (don't spin)
}: { 
  path: string; 
  autoRotate?: boolean; 
}) {
  return (
    <Canvas dpr={[1, 2]} camera={{ fov: 45 }}>
      {/* If autoRotate is ON, we disable user controls (snap={false}) 
         so it spins smoothly without fighting the mouse.
      */}
      <PresentationControls 
        speed={1.5} 
        global 
        zoom={0.7} 
        polar={[-0.1, Math.PI / 4]}
        enabled={!autoRotate} // Disable mouse grab if it's auto-rotating
      >
        <Stage environment="city" intensity={0.6}>
          <Model path={path} autoRotate={autoRotate} />
        </Stage>
      </PresentationControls>
    </Canvas>
  );
}