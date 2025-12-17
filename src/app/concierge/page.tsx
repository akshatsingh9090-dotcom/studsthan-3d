"use client";

import Navbar from "@/components/Navbar";
import { motion } from "motion/react";
import { Phone, Mail, Calendar, MessageCircle } from "lucide-react";

export default function ConciergePage() {
  return (
    <main className="bg-black min-h-screen text-white font-sans selection:bg-yellow-900 selection:text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto pt-40 px-6 md:px-12 pb-20">
        
        {/* HEADER */}
        <div className="text-center mb-24">
          <span className="text-yellow-600 text-[10px] font-bold uppercase tracking-[0.4em] mb-6 block">
            At Your Service
          </span>
          <h1 className="text-5xl md:text-7xl font-serif mb-6">
            The Concierge
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed font-light">
            Whether you require guidance on a gemstone, a custom sizing request, 
            or a private viewing, our specialists are available to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          
          {/* OPTION 1: INSTANT COMMUNICATION */}
          <div className="bg-neutral-900/30 border border-white/10 p-12 flex flex-col items-center text-center hover:border-yellow-600/50 transition-colors duration-500 group">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-8 text-white group-hover:text-yellow-500 transition-colors">
              <MessageCircle size={32} />
            </div>
            <h2 className="text-2xl font-serif mb-4">Priority WhatsApp</h2>
            <p className="text-sm text-gray-500 mb-8 max-w-xs">
              Direct line to our senior stylists. Best for quick sizing questions and image requests.
            </p>
            <button className="border-b border-white pb-1 text-[10px] uppercase tracking-[0.2em] hover:text-yellow-500 hover:border-yellow-500 transition-colors">
              Start Chat
            </button>
          </div>

          {/* OPTION 2: CUSTOM COMMISSION */}
          <div className="bg-neutral-900/30 border border-white/10 p-12 flex flex-col items-center text-center hover:border-yellow-600/50 transition-colors duration-500 group">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-8 text-white group-hover:text-yellow-500 transition-colors">
              <Calendar size={32} />
            </div>
            <h2 className="text-2xl font-serif mb-4">Book Appointment</h2>
            <p className="text-sm text-gray-500 mb-8 max-w-xs">
              Schedule a video consultation to view pieces up close or discuss custom engravings.
            </p>
            <button className="border-b border-white pb-1 text-[10px] uppercase tracking-[0.2em] hover:text-yellow-500 hover:border-yellow-500 transition-colors">
              Request Time
            </button>
          </div>

        </div>

        {/* CONTACT DETAILS FOOTER */}
        <div className="mt-24 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
           <div>
             <h3 className="text-white font-serif text-lg mb-2">Jaipur Atelier</h3>
             <p className="text-gray-500 text-xs leading-relaxed">
               C-Scheme, Ashok Nagar<br />
               Jaipur, Rajasthan 302001
             </p>
           </div>
           
           <div>
             <h3 className="text-white font-serif text-lg mb-2">Direct Line</h3>
             <p className="text-gray-500 text-xs leading-relaxed">
               +91 98765 43210<br />
               Mon-Sat, 10am - 7pm IST
             </p>
           </div>

           <div>
             <h3 className="text-white font-serif text-lg mb-2">Email</h3>
             <p className="text-gray-500 text-xs leading-relaxed">
               vip@studsthan.com<br />
               Responses within 2 hours
             </p>
           </div>
        </div>

      </div>
    </main>
  );
}