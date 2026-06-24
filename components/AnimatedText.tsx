"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function AnimatedText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("inline-flex flex-wrap", className)} aria-label={text}>
      {text.split("").map((char, index) => (
        <motion.span
          aria-hidden="true"
          key={`${char}-${index}`}
          initial={{ opacity: 0, y: 40, rotateX: -70 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: index * 0.025, ease: [0.16, 1, 0.3, 1] }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}
