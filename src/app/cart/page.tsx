"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/store/useCart";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  
  // Fix hydration mismatch (wait for client load)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Prevent flash of empty content while loading
  if (!mounted) return null; 

  // Calculate Total Price
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // --- EMPTY CART STATE ---
  if (cart.length === 0) {
    return (
      <div style={{ padding: "80px", textAlign: "center", fontFamily: "sans-serif" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>Your Cart is Empty</h1>
        <p style={{ color: "#666", marginBottom: "20px" }}>
          Looks like you haven't added any jewelry yet.
        </p>
        <Link href="/" style={{ 
          background: "black", color: "white", padding: "12px 24px", 
          textDecoration: "none", borderRadius: "5px", display: "inline-block"
        }}>
          Browse Collection
        </Link>
      </div>
    );
  }

  // --- CART WITH ITEMS ---
  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px", fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: "30px" }}>Shopping Cart</h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {cart.map((item) => (
          <div key={item.id} style={{ 
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "20px", border: "1px solid #eee", borderRadius: "8px",
            background: "#fff"
          }}>
            <div>
              <h3 style={{ margin: "0 0 5px 0", fontSize: "1.2rem" }}>{item.name}</h3>
              <p style={{ margin: 0, color: "#666" }}>
                ₹{item.price.toLocaleString()} x {item.quantity}
              </p>
            </div>
            
            <button 
              onClick={() => removeFromCart(item.id)}
              style={{
                background: "transparent", border: "1px solid #ff4444", 
                color: "#ff4444", padding: "8px 16px", borderRadius: "4px", cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* --- FOOTER: TOTAL & CHECKOUT --- */}
      <div style={{ marginTop: "40px", borderTop: "2px solid #eee", paddingTop: "20px", textAlign: "right" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>
          Total: ₹{total.toLocaleString()}
        </h2>
        
        <div style={{ display: "flex", gap: "15px", justifyContent: "flex-end" }}>
          <button 
            onClick={clearCart}
            style={{ 
              padding: "15px 30px", background: "white", border: "1px solid #ccc", 
              cursor: "pointer", borderRadius: "8px", color: "#666"
            }}
          >
            Clear Cart
          </button>
          
          <Link href="/checkout">
            <button style={{ 
              padding: "15px 40px", background: "black", color: "white", 
              border: "none", fontSize: "1.1rem", borderRadius: "8px", cursor: "pointer" 
            }}>
              Checkout
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}