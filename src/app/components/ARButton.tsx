"use client";

// 1. IMPORT REACT to fix the 'UMD Global' red error
import React, { useEffect } from "react";

const ARButton = () => {
  useEffect(() => {
    // This loads the 3D engine only when the browser is ready
    import("@google/model-viewer");
  }, []);

  return (
    <div className="mt-8">
      {/* 2. SILENCE THE ERROR: This comment tells Cursor to ignore the red line below */}
      {/* @ts-ignore */}
      <model-viewer
        src="https://modelviewer.dev/shared-assets/models/Astronaut.glb"
        ios-src="https://modelviewer.dev/shared-assets/models/Astronaut.usdz"
        ar
        ar-modes="webxr scene-viewer quick-look"
        camera-controls
        auto-rotate
        style={{ width: "0px", height: "0px" }} // Hidden, we only want the button
        reveal="manual"
      >
        <button
          slot="ar-button"
          className="border border-white/20 bg-white/5 backdrop-blur-md px-6 py-3 text-white uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2"
        >
          View in AR
        </button>
      </model-viewer>
      
      <p className="text-[10px] text-gray-500 mt-4 text-center md:hidden uppercase tracking-widest opacity-60">
        Tap to place in your room
      </p>
    </div>
  );
};

export default ARButton;