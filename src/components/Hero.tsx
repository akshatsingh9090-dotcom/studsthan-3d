"use client";

import dynamic from "next/dynamic";
import StudCanvas from "./StudCanvas";

// This loads the AR button (Client Side Only)
const ARButton = dynamic(() => import("./ARButton"), { 
  ssr: false, 
  loading: () => null 
});

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">
      
      {/* LAYER 1: The 3D World (This was missing in your screenshot!) */}
      <div className="absolute inset-0 z-0">
        <StudCanvas />
      </div>

      {/* LAYER 2: The Text Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full pointer-events-none">
        <h1 className="text-6xl md:text-9xl font-bold text-white drop-shadow-2xl mix-blend-difference">
          STUDSTHAN
        </h1>
        <p className="text-gray-400 mt-4 tracking-[0.5em] uppercase text-sm font-medium">
          Wear the Details
        </p>
      </div>

      {/* LAYER 3: The AR Button */}
      <div className="absolute bottom-20 w-full flex justify-center z-20 pointer-events-auto">
        <ARButton />
      </div>

    </section>
  );
}