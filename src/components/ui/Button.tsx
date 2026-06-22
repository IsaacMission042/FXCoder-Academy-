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
    primary: "bg-primary text-black hover:bg-white",
    outline: "border border-primary text-primary hover:bg-primary hover:text-black",
    ghost: "bg-transparent text-white hover:bg-white/10",
  };

  const sizes = {
    sm: "px-4 py-3 text-xs min-h-[44px]", // Enhanced mobile touch target
    md: "px-6 py-3 text-sm min-h-[44px]", // Enhanced mobile touch target
    lg: "px-8 py-4 text-base min-h-[48px]", // Larger touch target for primary actions
    xl: "px-12 py-6 text-xl min-h-[52px]", // Even larger for key CTAs
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "font-bold uppercase tracking-widest transition-all duration-300 mobile-text-wrap",
        "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-black",
        "active:transition-none", // Faster response for mobile taps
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
