"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/store/useCart";
import View3D from "@/components/View3D"; // We re-use your robust 3D viewer

export default function Navbar() {
  const cart = useCart((state) => state.cart);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const totalItems = mounted 
    ? (cart || []).reduce((acc, item) => acc + item.quantity, 0) 
    : 0;

  return (
    <nav style={{ 
      display: "flex", 
      justifyContent: "space-between", 
      padding: "10px 40px", 
      borderBottom: "1px solid #eee",
      alignItems: "center",
      background: "white",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      
      {/* --- LOGO SECTION --- */}
      <Link href="/" style={{ display: "flex", alignItems: "center", gap: "15px", textDecoration: "none" }}>
        
        {/* 3D LOGO CONTAINER */}
        <div style={{ width: "60px", height: "60px" }}>
           {/* CRITICAL FIX: You must provide a 'path'. 
              We use 'horseshoe.glb' and 'autoRotate' for a nice spinning effect.
           */}
           <View3D path="/models/horseshoe.glb" autoRotate={true} />
        </div>

        {/* BRAND NAME */}
        <span style={{ fontSize: "1.5rem", fontWeight: "900", color: "black", letterSpacing: "-1px" }}>
          STUDSTHAN
        </span>
      </Link>

      {/* --- MENU SECTION --- */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link href="/" style={{ textDecoration: "none", color: "#666" }}>
          Collection
        </Link>
        
        <Link href="/cart" style={{ textDecoration: "none", color: "black", fontWeight: "bold" }}>
          Cart ({totalItems})
        </Link>
      </div>
    </nav>
  );
}