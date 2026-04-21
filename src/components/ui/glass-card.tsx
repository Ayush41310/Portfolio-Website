"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hoverGlow = true,
}: GlassCardProps) {
  return (
    <motion.div
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-500 ${
        hoverGlow
          ? "hover:border-violet-500/30 hover:bg-white/10 hover:shadow-[0_0_40px_rgba(139,92,246,0.1)]"
          : ""
      } ${className}`}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Gradient glow effect on hover */}
      {hoverGlow && (
        <div className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-violet-600/20 via-transparent to-cyan-600/20" />
        </div>
      )}
      {children}
    </motion.div>
  );
}
