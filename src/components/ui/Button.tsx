"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
}

export const Button = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) => {
  const variants = {
    primary:
      "relative bg-primary text-black overflow-hidden " +
      "before:absolute before:inset-0 before:translate-x-[-110%] before:bg-gradient-to-r " +
      "before:from-transparent before:via-white/30 before:to-transparent " +
      "before:transition-transform before:duration-700 hover:before:translate-x-[110%] " +
      "hover:shadow-[0_0_28px_rgba(255,193,7,0.45)] hover:bg-amber-400 transition-all duration-300",
    outline:
      "relative border-2 border-primary text-primary overflow-hidden " +
      "before:absolute before:inset-0 before:bg-primary/0 before:transition-all before:duration-300 " +
      "hover:before:bg-primary/10 hover:shadow-[0_0_20px_rgba(255,193,7,0.25)] " +
      "hover:border-primary hover:text-primary transition-all duration-300",
    ghost:
      "bg-transparent text-white border border-white/20 " +
      "hover:bg-white/10 hover:border-white/40 transition-all duration-300",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-xs tracking-[0.15em] min-h-[40px]",
    md: "px-7 py-3 text-sm tracking-[0.18em] min-h-[44px]",
    lg: "px-9 py-4 text-sm tracking-[0.2em] min-h-[50px]",
    xl: "px-14 py-5 text-base tracking-[0.22em] min-h-[56px]",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-bold uppercase",
        "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-black",
        "cursor-pointer select-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};
