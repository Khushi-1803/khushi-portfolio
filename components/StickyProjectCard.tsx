"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Magnet } from "@/components/Magnet";
import { cn } from "@/lib/utils";

type Project = {
  number: string;
  name: string;
  description: string;
  stack: string[];
  achievements: string[];
  github: string;
  demo: string;
};

export function StickyProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9 - index * 0.015]);
  const y = useTransform(scrollYProgress, [0, 1], [60, -20]);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <motion.article
      ref={ref}
      className={cn(
        "relative min-h-0 overflow-hidden rounded-[18px] border border-white/12 p-4 shadow-glass lg:sticky lg:top-24 lg:min-h-[68vh] lg:rounded-[28px] lg:p-10",
        index % 2 === 0 ? "bg-[#d7e2ea] text-carbon" : "bg-[#121212] text-bone",
      )}
      style={isDesktop ? { scale, y, zIndex: 20 + index } : { zIndex: 20 + index }}
    >
      <div className="grid h-full gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
        <div className="flex min-h-0 flex-col justify-between gap-6 lg:min-h-[52vh]">
          <div>
            <div className="mb-4 text-sm uppercase tracking-[.4em] opacity-70">{project.number}</div>
            <h3 className="max-w-2xl text-[13vw] font-semibold uppercase leading-none sm:text-6xl lg:text-8xl">
              {project.name}
            </h3>
          </div>
          <p className="max-w-xl text-base leading-relaxed opacity-80 sm:text-xl lg:text-2xl">{project.description}</p>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-[16px] border border-current/10 bg-carbon text-bone lg:min-h-[440px] lg:rounded-[20px]">
          <div className="absolute inset-0 bg-aurora opacity-80" />
          <div className="absolute left-6 right-6 top-6 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-ember" />
            <span className="h-3 w-3 rounded-full bg-volt" />
            <span className="h-3 w-3 rounded-full bg-aqua" />
          </div>
          <div className="relative z-10 flex h-full flex-col justify-end p-6 lg:p-8">
            <div className="mb-8 grid gap-3">
              {project.achievements.map((item) => (
                <div
                  key={item}
                  className="rounded-[8px] border border-white/10 bg-white/10 px-3 py-3 text-xs uppercase tracking-[.12em] backdrop-blur-xl sm:px-4 sm:text-sm sm:tracking-[.16em]"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="mb-8 flex flex-wrap gap-2 sm:gap-3">
              {project.stack.map((tech) => (
                <span key={tech} className="rounded-full bg-bone px-3 py-2 text-xs uppercase tracking-[.1em] text-carbon sm:px-4 sm:text-sm sm:tracking-[.12em]">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Magnet>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm uppercase tracking-[.12em] transition hover:bg-white hover:text-carbon sm:px-5 sm:tracking-[.16em]"
                >
                  <Github size={18} /> GitHub
                </a>
              </Magnet>
              <Magnet>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-volt px-4 py-3 text-sm uppercase tracking-[.12em] text-carbon transition hover:bg-bone sm:px-5 sm:tracking-[.16em]"
                >
                  <ExternalLink size={18} /> Demo
                </a>
              </Magnet>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
