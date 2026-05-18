"use client";

import { motion } from "framer-motion";

interface ShinyTextProps {
  text: string;
}

export function ShinyText({ text }: ShinyTextProps) {
  return (
    <motion.span
      className="inline-block text-transparent bg-clip-text bg-[linear-gradient(100deg,#64CEFB_15%,#ffffff_50%,#64CEFB_85%)] bg-size-[200%_100%]"
      animate={{
        backgroundPosition: ["-140% center", "140% center"],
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
