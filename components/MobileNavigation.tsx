"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";

const mobileNavItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const socialItems = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

const menuVariants: Variants = {
  closed: {
    y: "-100%",
    opacity: 0,
    transition: { duration: 0.32, ease: [0.76, 0, 0.24, 1] as const },
  },
  open: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] as const, staggerChildren: 0.055, delayChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  closed: { y: 26, opacity: 0 },
  open: { y: 0, opacity: 1, transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const } },
};

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#about");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const sections = mobileNavItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-88px 0px -55% 0px", threshold: [0.18, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[999] h-[70px] border-b border-white/10 bg-[#0c0c0c]/70 backdrop-blur-2xl lg:hidden">
        <div className="flex h-full items-center justify-between px-4 pt-[env(safe-area-inset-top)]">
          <a
            href="#home"
            onClick={closeMenu}
            className="flex min-h-11 items-center text-lg font-semibold uppercase tracking-[.22em] text-bone"
            aria-label="Khushi home"
          >
            KHUSHI
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="relative grid min-h-11 min-w-11 place-items-center rounded-full border border-white/12 bg-white/[.055] text-bone backdrop-blur-xl"
          >
            <span className="relative block h-5 w-6">
              <motion.span
                className="absolute left-0 top-1/2 h-0.5 w-6 rounded-full bg-current"
                animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
              />
              <motion.span
                className="absolute left-0 top-1/2 h-0.5 w-6 rounded-full bg-current"
                animate={open ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              />
              <motion.span
                className="absolute left-0 top-1/2 h-0.5 w-6 rounded-full bg-current"
                animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[998] bg-black/45 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeMenu}
          >
            <motion.nav
              className="min-h-[100svh] bg-[#0C0C0C] px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[calc(70px+1.75rem)] text-bone shadow-[0_32px_90px_rgba(0,0,0,.6)]"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={closeMenu}
              aria-label="Mobile navigation"
            >
              <motion.div className="grid gap-2" variants={itemVariants} onClick={(event) => event.stopPropagation()}>
                {mobileNavItems.map((item) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    variants={itemVariants}
                    onClick={closeMenu}
                    className={cn(
                      "flex min-h-14 items-center justify-between border-b border-white/10 py-3 text-[clamp(1.85rem,10.5vw,4.7rem)] font-semibold uppercase leading-none tracking-normal transition",
                      activeSection === item.href ? "text-volt" : "text-bone hover:text-volt",
                    )}
                  >
                    {item.label}
                    <span className="text-sm font-medium tracking-[.22em] text-bone/40">0{mobileNavItems.indexOf(item) + 1}</span>
                  </motion.a>
                ))}
              </motion.div>

              <motion.div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3" variants={itemVariants} onClick={(event) => event.stopPropagation()}>
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                      onClick={closeMenu}
                      className="flex min-h-11 items-center justify-center gap-1.5 rounded-[8px] border border-white/12 bg-white/[.055] px-2 text-xs uppercase tracking-[.08em] text-bone/75 transition hover:border-volt/50 hover:text-volt sm:gap-2 sm:px-3 sm:text-sm sm:tracking-[.14em]"
                    >
                      <Icon size={17} />
                      {item.label}
                    </a>
                  );
                })}
              </motion.div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
