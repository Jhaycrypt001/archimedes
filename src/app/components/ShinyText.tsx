"use client";

import { motion } from "framer-motion";

export function ShinyText({ text }: { text: string }) {
  return (
    <motion.span
      className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#64CEFB] via-white to-[#64CEFB] bg-[length:200%_auto]"
      animate={{
        backgroundPosition: ["0% center", "-200% center"],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      {text}
    </motion.span>
  );
}