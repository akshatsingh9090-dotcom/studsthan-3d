import React from "react";
import { notFound } from "next/navigation";
import { getProductById } from "@/data/products";
import View3D from "@/components/View3D"; 
import AddToCartButton from "@/components/AddToCartButton"; // <--- Import the new button
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: Props) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const product = getProductById(id);

  if (!product) {
    return notFound();
  }

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <Link href="/" style={{ textDecoration: "none", color: "#666" }}>
        ← Back to Collection
      </Link>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "40px", marginTop: "20px" }}>
        
        {/* LEFT: 3D Viewer */}
        <div style={{ flex: "1 1 400px", height: "500px", background: "#f9f9f9", borderRadius: "12px", overflow: 'hidden' }}>
           <View3D path={product.path} />
        </div>

        {/* RIGHT: Product Info */}
        <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>{product.name}</h1>
          <p style={{ fontSize: "1.2rem", color: "#555", marginBottom: "20px" }}>
            {product.description}
          </p>
          <h2 style={{ fontSize: "2rem", color: "#000", marginBottom: "30px" }}>
            ₹{product.price.toLocaleString()}
          </h2>
          
          {/* We now use the interactive button component */}
          <AddToCartButton 
            id={product.id} 
            name={product.name} 
            price={product.price} 
          />
          
        </div>
      </div>
    </div>
  );
}