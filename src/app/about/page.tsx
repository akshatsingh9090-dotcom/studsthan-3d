"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { motion } from "motion/react";

export default function AboutPage() {
  return (
    <main className="bg-black min-h-screen text-white font-sans selection:bg-yellow-900 selection:text-white">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="pt-40 pb-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-yellow-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6"
        >
          The Manifesto
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif leading-tight mb-12"
        >
          For The Modern <br /> 
          <span className="italic text-gray-400">Maharaja.</span>
        </motion.h1>

        <motion.div 
           initial={{ scaleX: 0 }}
           animate={{ scaleX: 1 }}
           transition={{ duration: 1.5, delay: 0.5 }}
           className="w-24 h-0.5 bg-white/20 mb-12"
        />
      </section>

      {/* 2. THE PHILOSOPHY (Two Column) */}
      <section className="px-6 md:px-12 pb-32 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
        
        {/* Left: Big Text */}
        <div className="font-serif text-3xl md:text-5xl leading-tight">
          <p>
            We don't design jewelry. <br />
            We forge <span className="text-yellow-600">armor</span> for the soul.
          </p>
        </div>

        {/* Right: Detailed Text */}
        <div className="text-gray-400 leading-relaxed text-sm md:text-base tracking-wide space-y-6">
          <p>
            <strong className="text-white uppercase tracking-widest text-xs block mb-2">The Name</strong>
            "Studsthan" is a portmanteau of <em>Studs</em> and <em>Sthan</em> (Place/Land). 
            It is the land of adornment. A digital kingdom where heritage meets 
            futurism.
          </p>
          <p>
            <strong className="text-white uppercase tracking-widest text-xs block mb-2">The Mythology</strong>
            Inspired by the solar deities (Surya) and the unbridled power of the horse (Ashva), 
            our pieces are talismans. They are designed not just to be seen, but to be felt.
          </p>
        </div>
      </section>

      {/* 3. THE CRAFT (Full Width) */}
      <section className="bg-neutral-900/30 border-t border-b border-white/5 py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-gray-500 mb-8">
            The Craftsmanship
          </h2>
          <p className="text-2xl md:text-4xl font-serif leading-normal">
            Every piece is cast in solid Sterling Silver or 18k Gold Vermeil. 
            Embedded with raw Obsidian, Onyx, and celestial meteorites. 
            <br /><br />
            <span className="text-white/50">
              No hollows. No plating that fades. Just solid weight.
            </span>
          </p>
        </div>
      </section>

      {/* 4. FOOTER CTA */}
      <section className="h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-4xl md:text-7xl font-serif mb-8">
          Enter The Vault
        </h2>
        <Link href="/#collection" className="border border-white/20 px-12 py-5 text-xs font-bold uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-all duration-500">
          Shop The Collection
        </Link>
      </section>

      <footer className="py-12 border-t border-white/10 text-center text-gray-600 text-[10px] uppercase tracking-widest">
        © 2025 Studsthan. Heritage of the Future.
      </footer>
    </main>
  );
}