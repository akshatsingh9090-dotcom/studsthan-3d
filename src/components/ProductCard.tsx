"use client";

import Image from "next/image";

interface ProductProps {
  name: string;
  price: string;
  image: string;
}

export default function ProductCard({ name, price, image }: ProductProps) {
  return (
    <div className="group relative cursor-pointer">
      {/* Image Box */}
      <div className="aspect-square w-full overflow-hidden bg-gray-900 border border-white/10 relative">
        {/* Placeholder for real image, using a gray div for now if no image */}
        <div className="absolute inset-0 bg-gray-800 flex items-center justify-center text-white/20 text-xs uppercase tracking-widest group-hover:bg-gray-700 transition-colors duration-500">
          [Product Image]
        </div>
        
        {/* Hover Effect: "Quick Add" */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-black/80 backdrop-blur-md border-t border-white/10">
          <button className="w-full text-white text-[10px] uppercase tracking-[0.2em] py-2 border border-white/20 hover:bg-white hover:text-black transition-colors">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 flex justify-between items-start">
        <h3 className="text-white text-xs font-bold uppercase tracking-widest">{name}</h3>
        <span className="text-gray-400 text-xs font-mono">{price}</span>
      </div>
    </div>
  );
}