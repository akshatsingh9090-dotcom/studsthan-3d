"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type MenuItem = {
  label: string;
  href: string;
};

interface MenuVerticalProps {
  menuItems: MenuItem[];
  color?: string;
  skew?: number;
  onLinkClick?: () => void;
}

const MotionLink = motion.create(Link);

export const MenuVertical = ({
  menuItems = [],
  color = "#ca8a04", // Gold color for hover
  skew = 0,
  onLinkClick,
}: MenuVerticalProps) => {
  return (
    <div className="flex flex-col gap-6 items-start"> 
      {menuItems.map((item, index) => (
        <motion.div
          key={`${item.href}-${index}`}
          className="group/nav flex items-center gap-4 cursor-pointer"
          initial="initial"
          whileHover="hover"
          onClick={onLinkClick}
        >
          {/* Arrow Icon */}
          <motion.div
            variants={{
              initial: { x: "-50%", opacity: 0 },
              hover: { x: 0, opacity: 1, color: color },
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <ArrowRight strokeWidth={3} className="w-8 h-8 text-yellow-600" />
          </motion.div>

          {/* The Link Text (Forcing White) */}
          <MotionLink
            href={item.href}
            variants={{
              initial: { x: -20, color: "#ffffff" }, // Force White
              hover: { x: 0, color: color, skewX: skew },
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="font-black text-4xl md:text-6xl uppercase tracking-tighter no-underline !text-white"
          >
            {item.label}
          </MotionLink>
        </motion.div>
      ))}
    </div>
  );
};