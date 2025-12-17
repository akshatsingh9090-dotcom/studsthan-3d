import React from "react";
import Link from "next/link";
import { products } from "@/data/products";
import View3D from "@/components/View3D"; 

export default function HomePage() {
  return (
    <main style={{ fontFamily: "sans-serif" }}>
      
      {/* --- HERO SECTION --- */}
      <section style={{ 
        position: "relative", 
        height: "90vh",       
        background: "#f4f4f4", 
        overflow: "hidden", // Ensures the 3D model doesn't stick out
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>

        {/* === LAYER 1: THE ROTATING LOGO (Background) === */}
        <div style={{ 
          position: "absolute", 
          width: "100%",
          height: "100%",
          zIndex: 0,           // Behind the text
          opacity: 0.8,        // Slight transparency
        }}>
          {/* 1. Points to public/models/horseshoe.glb 
             2. autoRotate={true} makes it spin forever 
          */}
          <View3D path="/models/horseshoe.glb" autoRotate={true} />
        </div>

        {/* === LAYER 2: THE TEXT (Foreground) === */}
        <div style={{ 
          position: "relative", 
          zIndex: 10,          // In front of the logo
          textAlign: "center",
          pointerEvents: "none" // Lets clicks pass through to the model if needed
        }}>
          <h1 style={{ 
            fontSize: "clamp(5rem, 15vw, 12rem)", // Giant, responsive text
            margin: 0, 
            letterSpacing: "-5px", 
            fontWeight: "900",
            lineHeight: "0.85",
            color: "#000",
            textShadow: "0 0 30px rgba(255,255,255,0.9)" // White glow to read text over model
          }}>
            STUDSTHAN
          </h1>

          <div style={{ marginTop: "50px" }}>
            <p style={{ fontSize: "1rem", fontWeight: "bold", letterSpacing: "2px", color: "#333" }}>
              SCROLL TO EXPLORE ↓
            </p>
          </div>
        </div>
      </section>


      {/* --- PRODUCT GRID --- */}
      <section style={{ maxWidth: "1200px", margin: "80px auto", padding: "0 20px", position: "relative", zIndex: 20, background: "white" }}>
        <h2 style={{ marginBottom: "40px", borderBottom: "1px solid #eee", paddingBottom: "10px", fontSize: "2rem" }}>
          Shop Collection
        </h2>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
          gap: "40px" 
        }}>
          {products.map((product) => (
            <Link 
              href={`/product/${product.id}`} 
              key={product.id}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div style={{ 
                border: "1px solid #eee", 
                borderRadius: "12px", 
                overflow: "hidden", 
                cursor: "pointer", 
                background: "white", 
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                transition: "transform 0.2s"
              }}>
                {/* Product 3D Preview (Static, no autoRotate) */}
                <div style={{ height: "300px", background: "#fafafa" }}>
                   <View3D path={product.path} />
                </div>

                <div style={{ padding: "25px" }}>
                  <h3 style={{ margin: "0 0 10px 0", fontSize: "1.4rem" }}>{product.name}</h3>
                  <p style={{ color: "#666", fontSize: "1rem", marginBottom: "15px" }}>
                    {product.description}
                  </p>
                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center", 
                    fontWeight: "bold", 
                    fontSize: "1.2rem" 
                  }}>
                    <span>₹{product.price.toLocaleString()}</span>
                    <span style={{ fontSize: "0.9rem", textDecoration: "underline" }}>View Details</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </main>
  );
}