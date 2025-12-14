"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react"; // Icon library we installed earlier

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex items-center justify-between mix-blend-difference text-white">

      {/* LEFT: The Logo */}
      <Link href="/" className="text-2xl font-bold tracking-tighter uppercase">
        Studsthan
      </Link>

      {/* RIGHT: The Menu */}
      <div className="flex items-center gap-8 text-xs font-medium tracking-[0.2em] uppercase">
        <Link href="/shop" className="hover:text-gray-400 transition-colors hidden md:block">
          Collections
        </Link>
        <Link href="/about" className="hover:text-gray-400 transition-colors hidden md:block">
          The Atelier
        </Link>

        {/* Cart Button */}
        <button className="flex items-center gap-2 hover:text-gray-400 transition-colors">
          <span className="hidden md:block">Cart</span>
          <ShoppingBag size={20} />
          <span>(0)</span>
        </button>
      </div>
    </nav>
  );
}