"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

export default function Button({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "outline";
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className={clsx(
        "rounded-xl px-6 py-3 font-semibold transition-all duration-300",
        variant === "primary" &&
          "bg-primary text-black shadow-lg shadow-primary/40 hover:shadow-primary/70",
        variant === "outline" &&
          "border border-white/20 text-white hover:border-primary hover:text-primary"
      )}
    >
      {children}
    </motion.button>
  );
}
