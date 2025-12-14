"use client";

import { useEffect } from "react";
import "client-only";

const ARButton = () => {
  useEffect(() => {
    // This forces the browser to load the 3D engine
    import("@google/model-viewer");
  }, []);

  return (
    <div className="mt-8">
      {/* This is the magic component. 
        'ar' enables the camera.
        'ar-modes' tells it to try WebXR first, then Quick Look (Apple).
      */}
      <model-viewer
        src="https://modelviewer.dev/shared-assets/models/Astronaut.glb" // Placeholder NASA Astronaut until we have your earring file
        ios-src="https://modelviewer.dev/shared-assets/models/Astronaut.usdz" // For iPhones
        ar
        ar-modes="webxr scene-viewer quick-look"
        camera-controls
        auto-rotate
        style={{ width: "0px", height: "0px" }} // Hidden, we only want the button to trigger it
        reveal="manual"
        id="ar-model"
      >
        <button
          slot="ar-button"
          className="glass-panel px-6 py-3 text-white uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 12h20" />
            <path d="M12 2v20" />
            <path d="m4.93 4.93 14.14 14.14" />
            <path d="m4.93 19.07 14.14-14.14" />
          </svg>
          View in AR Space
        </button>
      </model-viewer>
      
      {/* Since the model-viewer is hidden, we use a custom button to trigger it.
         Note: In a real deploy, we style the default slot button.
         For now, the button inside the 'slot="ar-button"' will appear when on Mobile.
         
         On Desktop, AR doesn't work (no rear camera), so we show a message.
      */}
     <p className="text-[10px] text-gray-500 mt-4 text-center md:hidden uppercase tracking-widest opacity-60">
  Tap to place in your room
</p>
    </div>
  );
};

export default ARButton;