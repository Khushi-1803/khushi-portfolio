"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function RevealText({ children, className }: { children: string; className?: string }) {
  const words = children.split(" ");

  return (
    <p className={cn("flex flex-wrap gap-x-2 overflow-hidden", className)}>
      {words.map((word, index) => (
        <motion.span
          className="inline-block"
          key={`${word}-${index}`}
          initial={{ y: "110%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: index * 0.035, ease: [0.16, 1, 0.3, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
