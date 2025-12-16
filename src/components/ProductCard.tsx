"use client";

interface ProductCardProps {
  name: string;
  price: string;
  image: string;
}

export default function ProductCard({ name, price, image }: ProductCardProps) {
  return (
    <div className="group relative w-full cursor-pointer">
      {/* 1. The Glow Effect (Hidden by default, visible on hover) */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 to-purple-600 rounded-lg opacity-0 group-hover:opacity-75 blur transition duration-500"></div>
      
      {/* 2. The Main Card Content */}
      <div className="relative flex flex-col items-center justify-between h-[400px] bg-black border border-white/10 p-6 rounded-lg transition-transform duration-500 group-hover:-translate-y-2">
        
        {/* Placeholder for Image (Gray circle if no image) */}
        <div className="w-full h-48 bg-white/5 rounded-md flex items-center justify-center overflow-hidden mb-6 group-hover:bg-white/10 transition-colors">
            {image ? (
                <img src={image} alt={name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
            ) : (
                <div className="w-16 h-16 rounded-full bg-white/10 group-hover:scale-125 transition-transform duration-500" />
            )}
        </div>

        {/* Text Info */}
        <div className="text-center w-full">
          <h3 className="text-lg font-bold uppercase tracking-widest text-white mb-2 group-hover:text-yellow-500 transition-colors">
            {name}
          </h3>
          <p className="text-gray-500 text-xs tracking-[0.2em] mb-6">{price}</p>
          
          {/* Add to Cart Button (Slides up on hover) */}
          <button className="w-full py-3 border border-white/20 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
            View Piece
          </button>
        </div>
      </div>
    </div>
  );
}