"use client";

import Link from "next/link";
import Image from "next/image"; // We will use Next.js Image for better performance if possible, but standard img is fine for now.

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
}

export default function ProductCard({ name, price, image }: ProductCardProps) {
  // Create a URL-friendly slug
  const slug = name.toLowerCase().replace(/ /g, "-");

  return (
    <Link href={`/product/${slug}`} className="group block cursor-pointer">
      {/* 1. IMAGE CONTAINER (Tall Portrait Ratio 3:4) */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-900 mb-6">
        {/* The Image zooms slightly on hover */}
        {image ? (
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100" 
          />
        ) : (
          <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
             <span className="text-white/20 text-xs uppercase tracking-widest">No Image</span>
          </div>
        )}

        {/* Optional: "Quick Add" appears on hover */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <button className="w-full py-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-yellow-500 transition-colors">
                View Piece
            </button>
        </div>
      </div>

      {/* 2. MINIMAL INFO (Clean Typography) */}
      <div className="text-center">
        <h3 className="text-lg font-serif text-white tracking-wide group-hover:text-yellow-600 transition-colors duration-300">
          {name}
        </h3>
        <p className="text-xs text-gray-500 uppercase tracking-widest mt-2 font-medium">
          {price}
        </p>
      </div>
    </Link>
  );
}