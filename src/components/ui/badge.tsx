"use client";

import { motion } from "framer-motion";

interface BadgeProps {
  label: string;
  className?: string;
}

export default function Badge({ label, className = "" }: BadgeProps) {
  return (
    <motion.span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm transition-all duration-300 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-violet-400 ${className}`}
      style={{
        border: "1px solid var(--badge-border)",
        backgroundColor: "var(--badge-bg)",
        color: "var(--badge-text)",
      }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {label}
    </motion.span>
  );
}
