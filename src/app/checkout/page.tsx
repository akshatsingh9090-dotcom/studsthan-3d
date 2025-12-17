"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/store/useCart";
import confetti from "canvas-confetti"; 

export default function CheckoutSuccess() {
  const clearCart = useCart((state) => state.clearCart);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    clearCart();

    // Fire Confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#000000', '#FFD700', '#ffffff'],
        zIndex: 1 // Keep confetti behind the text
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#000000', '#FFD700', '#ffffff'],
        zIndex: 1
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, [clearCart]);

  if (!mounted) return null;

  return (
    <div style={{ 
      height: "80vh", 
      display: "flex", 
      flexDirection: "column", 
      alignItems: "center", 
      justifyContent: "center", 
      fontFamily: "sans-serif",
      textAlign: "center",
      background: "#fff",
      // SAFETY FIX: Ensure this content is above confetti and overlays
      position: "relative",
      zIndex: 50 
    }}>
      <div style={{ 
        fontSize: "5rem", 
        color: "#4BB543", 
        marginBottom: "20px",
        animation: "popIn 0.5s ease-out" 
      }}>
        ✓
      </div>

      <h1 style={{ fontSize: "3rem", marginBottom: "20px", fontWeight: "900" }}>
        Order Confirmed!
      </h1>
      
      <p style={{ fontSize: "1.2rem", color: "#666", marginBottom: "40px", lineHeight: "1.6" }}>
        Thank you for choosing Studsthan.<br/>
        Your <b>Surya Studs</b> are being polished and packed.
      </p>
      
      <Link href="/" style={{ 
        padding: "15px 40px", 
        background: "black", 
        color: "white", 
        textDecoration: "none", 
        borderRadius: "8px",
        fontSize: "1.1rem",
        fontWeight: "bold",
        boxShadow: "0 4px 14px rgba(0,0,0,0.2)",
        cursor: "pointer",
        display: "inline-block" // Ensures the link area is clickable
      }}>
        Continue Shopping
      </Link>
    </div>
  );
}