"use client";

import React from "react";
import { useCart } from "@/store/useCart";
import { toast } from "sonner"; // <--- Import toast function

type ProductProps = {
  id: string;
  name: string;
  price: number;
};

export default function AddToCartButton({ id, name, price }: ProductProps) {
  const addToCart = useCart((state) => state.addToCart);

  const handleAdd = () => {
    // 1. Add item to global cart state
    addToCart({ id, name, price, quantity: 1 });
    
    // 2. Show the beautiful notification
    toast.success(`${name} added to your cart!`); 
  };

  return (
    <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
      
      {/* ADD TO CART BUTTON */}
      <button 
        onClick={handleAdd}
        style={{
          padding: "15px 30px",
          fontSize: "1.1rem",
          background: "black",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          transition: "transform 0.1s"
        }}
        // Adds a small "press" animation
        onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.98)"}
        onMouseUp={(e) => e.currentTarget.style.transform = "scale(1)"}
      >
        Add to Cart
      </button>
      
      {/* BUY NOW BUTTON */}
      <button 
        onClick={() => {
           handleAdd();
           // You can redirect to checkout immediately if you want:
           // window.location.href = '/checkout'; 
        }}
        style={{
          padding: "15px 30px",
          fontSize: "1.1rem",
          background: "#f0f0f0",
          color: "black",
          border: "1px solid #ccc",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Buy Now
      </button>
    </div>
  );
}