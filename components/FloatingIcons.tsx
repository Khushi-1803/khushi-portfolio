"use client";

import { motion } from "framer-motion";
import { Code2, Database, GitBranch, Server, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const icons = [Code2, Server, Database, GitBranch, Sparkles];

export function FloatingIcons({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {icons.map((Icon, index) => (
        <motion.div
          key={index}
          className="absolute rounded-2xl border border-white/10 bg-white/[.045] p-4 text-bone/60 shadow-glass backdrop-blur-xl"
          style={{
            left: `${12 + index * 18}%`,
            top: `${18 + (index % 3) * 24}%`,
          }}
          animate={{
            y: [0, -22, 0],
            rotate: [0, index % 2 ? 7 : -7, 0],
          }}
          transition={{
            duration: 5 + index,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon size={26} />
        </motion.div>
      ))}
    </div>
  );
}
