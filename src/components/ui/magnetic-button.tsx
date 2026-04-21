"use client";

import { motion } from "framer-motion";
import { CSSProperties, ReactNode } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  style?: CSSProperties;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  target,
  style,
}: MagneticButtonProps) {
  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      target={target}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition-colors ${className}`}
      style={style}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      {children}
    </Component>
  );
}
