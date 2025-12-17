import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ 
      background: "#111", 
      color: "white", 
      padding: "60px 20px", 
      marginTop: "auto", // Pushes footer to bottom if page is short
      fontFamily: "sans-serif"
    }}>
      <div style={{ 
        maxWidth: "1200px", 
        margin: "0 auto", 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
        gap: "40px"
      }}>
        
        {/* Column 1: Brand */}
        <div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "900", marginBottom: "20px" }}>
            STUDSTHAN
          </h2>
          <p style={{ color: "#888", lineHeight: "1.6" }}>
            Redefining men's jewelry with the power of the sun. <br />
            Handcrafted in Jaipur.
          </p>
        </div>

        {/* Column 2: Links */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "10px" }}>Shop</h3>
          <Link href="/" style={{ color: "#ccc", textDecoration: "none" }}>Collection</Link>
          <Link href="/cart" style={{ color: "#ccc", textDecoration: "none" }}>My Cart</Link>
          <Link href="/checkout" style={{ color: "#ccc", textDecoration: "none" }}>Checkout</Link>
        </div>

        {/* Column 3: Contact */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "10px" }}>Contact</h3>
          <span style={{ color: "#ccc" }}>support@studsthan.com</span>
          <span style={{ color: "#ccc" }}>+91 98765 43210</span>
          <div style={{ marginTop: "10px" }}>
             {/* Social placeholders */}
             <span style={{ marginRight: "15px", cursor: "pointer" }}>Instagram</span>
             <span style={{ cursor: "pointer" }}>Twitter</span>
          </div>
        </div>

      </div>

      <div style={{ 
        borderTop: "1px solid #333", 
        marginTop: "40px", 
        paddingTop: "20px", 
        textAlign: "center", 
        color: "#666", 
        fontSize: "0.9rem" 
      }}>
        © 2025 Studsthan. All rights reserved.
      </div>
    </footer>
  );
}