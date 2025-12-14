"use client";

import dynamic from "next/dynamic";
import StudCanvas from "./StudCanvas";

// Temporarily disable the AR button to isolate the problem
const ARButton = () => <button className="text-white border p-2">AR Placeholder</button>;

export default function Hero() {
  return (
    <section className="relative w-full h-screen bg-black">
      
      {/* LAYER 1: The 3D Canvas (Background) */}
      <div className="absolute inset-0 z-0">
        <StudCanvas />
      </div>

      {/* LAYER 2: The Text (Foreground) */}
      {/* 'pointer-events-none' allows clicking through the text to spin the cube */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
        <h1 className="text-6xl md:text-9xl font-bold text-white drop-shadow-md">
          STUDSTHAN
        </h1>
        <p className="text-white mt-4 tracking-widest bg-black/50 px-4 py-1">
          DEBUG MODE: RED CUBE
        </p>
      </div>

    </section>
  );
}