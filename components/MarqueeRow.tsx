"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { techIcons } from "@/lib/content";
import { cn } from "@/lib/utils";

type MarqueeRowProps = {
  items: string[];
  reverse?: boolean;
  className?: string;
};

export function MarqueeRow({ items, reverse = false, className }: MarqueeRowProps) {
  const { scrollYProgress } = useScroll();
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ["-20%", "8%"] : ["4%", "-24%"]);
  const doubled = [...items, ...items];

  return (
    <div className={cn("hide-scrollbar overflow-hidden py-3", className)}>
      <motion.div className="flex w-max max-w-none gap-3 sm:gap-4" style={{ x }}>
        {doubled.map((item, index) => {
          const Icon = techIcons[item as keyof typeof techIcons];
          return (
            <motion.div
              key={`${item}-${index}`}
              whileHover={{ y: -8, scale: 1.03 }}
              className="glass flex min-w-40 items-center gap-3 rounded-[8px] px-4 py-3 text-sm uppercase tracking-[.12em] sm:min-w-56 sm:gap-4 sm:px-5 sm:py-4 sm:text-lg sm:tracking-[.18em]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] bg-bone text-carbon sm:h-12 sm:w-12">
                <Icon size={22} />
              </span>
              <span>{item}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
