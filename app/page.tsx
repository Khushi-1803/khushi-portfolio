import type { Metadata } from "next";
import { ArrowUp, Mail } from "lucide-react";
import { AnimatedText } from "@/components/AnimatedText";
import { ContactForm } from "@/components/ContactForm";
import { FadeIn } from "@/components/FadeIn";
import { FloatingIcons } from "@/components/FloatingIcons";
import { MarqueeRow } from "@/components/MarqueeRow";
import { RevealText } from "@/components/RevealText";
import { StickyProjectCard } from "@/components/StickyProjectCard";
import {
  certifications,
  counters,
  experiences,
  navItems,
  profile,
  projects,
  skills,
  socialLinks,
  techStack,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Khushi | Full Stack MERN Developer",
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://khushi-portfolio.vercel.app",
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: techStack,
  };

  return (
    <main className="relative overflow-hidden bg-carbon text-bone">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <Hero />
      <TechMarquee />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section id="home" className="section-pad relative flex min-h-[100svh] flex-col overflow-hidden bg-aurora pb-10 pt-[90px] lg:min-h-screen lg:pt-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(216,255,96,.18),transparent_24%),radial-gradient(circle_at_12%_48%,rgba(108,242,255,.12),transparent_24%),linear-gradient(180deg,rgba(12,12,12,.06),#0c0c0c_92%)]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[54rem] w-[54rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 opacity-50" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-volt/20 opacity-70" />

      <nav className="relative z-20 hidden items-center justify-between gap-5 lg:flex">
        <a href="#home" className="text-xl font-semibold uppercase tracking-[.2em]">
          Khushi
        </a>
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[.045] p-1 backdrop-blur-xl lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm uppercase tracking-[.16em] text-bone/70 transition hover:bg-bone hover:text-carbon"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="relative z-10 grid flex-1 place-items-center text-center">
        <FadeIn>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[.28em] text-volt/85 sm:tracking-[.45em] md:mb-7 md:text-lg md:tracking-[.55em]">
            Full Stack MERN Developer
          </p>
          <h1 className="text-gradient text-[22vw] font-bold uppercase leading-[.78] drop-shadow-[0_35px_90px_rgba(187,204,215,.16)] sm:text-[21vw] md:text-[19vw] md:leading-[.72]">
            Khushi
          </h1>
        </FadeIn>
      </div>
    </section>
  );
}
function TechMarquee() {
  return (
    <section className="section-pad py-16 md:py-20">
      <FadeIn className="mb-8 flex items-end justify-between gap-4">
        <h2 className="text-4xl font-semibold uppercase sm:text-5xl md:text-8xl">Tech Stack</h2>
      </FadeIn>
      <MarqueeRow items={techStack.slice(0, 7)} />
      <MarqueeRow items={techStack.slice(7)} reverse />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-pad relative min-h-screen overflow-hidden py-20 md:py-28">
      <FloatingIcons />
      <h2 className="text-gradient mb-10 text-[18vw] font-semibold uppercase leading-none md:text-[13vw]">
        <AnimatedText text="ABOUT ME" />
      </h2>
      <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
        <RevealText className="max-w-4xl text-2xl leading-tight text-bone sm:text-3xl md:text-6xl">
          {profile.summary}
        </RevealText>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {counters.map((counter) => (
            <FadeIn key={counter.label} className="glass rounded-[8px] p-5">
              <div className="text-4xl font-semibold text-volt md:text-6xl">{counter.value}</div>
              <div className="mt-3 text-sm uppercase tracking-[.2em] text-bone/60">{counter.label}</div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-pad rounded-t-[28px] bg-bone py-20 text-carbon md:rounded-t-[44px] md:py-28">
      <FadeIn>
        <h2 className="mb-16 text-[16vw] font-semibold uppercase leading-none md:text-[12vw]">Experience</h2>
      </FadeIn>
      <div className="mx-auto max-w-6xl">
        {experiences.map((item, index) => (
          <FadeIn key={item.company} delay={index * 0.1}>
            <article className="grid gap-6 border-t border-carbon/15 py-10 md:grid-cols-[.7fr_1fr]">
              <div>
                <div className="text-sm uppercase tracking-[.28em] text-carbon/50">{item.period}</div>
                <h3 className="mt-4 text-3xl font-semibold uppercase sm:text-4xl md:text-6xl">{item.company}</h3>
              </div>
              <div>
                <p className="text-xl font-medium sm:text-2xl md:text-4xl">{item.role}</p>
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-carbon/70">{item.details}</p>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-pad py-20 md:py-28">
      <FadeIn>
        <h2 className="text-gradient mb-14 text-[18vw] font-semibold uppercase leading-none md:text-[13vw]">Skills</h2>
      </FadeIn>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <FadeIn key={skill.category} delay={index * 0.06}>
              <div className="glass group min-h-72 rounded-[8px] p-6 transition duration-500 hover:border-volt/50 hover:shadow-glow">
                <div className="mb-10 flex items-center justify-between">
                  <Icon className="text-volt" size={34} />
                  <span className="text-sm uppercase tracking-[.24em] text-bone/50">{skill.level}%</span>
                </div>
                <h3 className="text-3xl font-semibold uppercase sm:text-4xl">{skill.category}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-sm text-bone/70">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-volt transition-all duration-700 group-hover:bg-aqua" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-pad py-20 md:py-28">
      <FadeIn className="mb-10 md:mb-16">
        <h2 className="text-gradient text-[17vw] font-semibold uppercase leading-none md:text-[12vw]">Projects</h2>
      </FadeIn>
      <div className="space-y-10">
        {projects.map((project, index) => (
          <StickyProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="section-pad relative py-20 md:py-28">
      <FadeIn>
        <h2 className="mb-10 text-[13vw] font-semibold uppercase leading-none md:mb-14 md:text-9xl">Certifications</h2>
      </FadeIn>
      <div className="grid gap-4 md:grid-cols-3">
        {certifications.map((cert, index) => {
          const Icon = cert.icon;
          return (
            <FadeIn key={cert.title} delay={index * 0.1}>
              <div className="glass min-h-64 rounded-[8px] p-6">
                <Icon className="mb-12 text-volt" size={38} />
                <h3 className="text-3xl font-semibold uppercase">{cert.title}</h3>
                <p className="mt-4 text-bone/60">{cert.issuer}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-pad grid min-h-screen items-center py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_.9fr] lg:items-center">
        <FadeIn>
          <h2 className="text-gradient text-[14vw] font-semibold uppercase leading-none sm:text-6xl md:text-8xl xl:text-9xl">
            LET&apos;S BUILD SOMETHING AMAZING
          </h2>
          <a href={`mailto:${profile.email}`} className="mt-8 inline-flex min-h-11 max-w-full items-center gap-3 break-all text-base text-bone/70 hover:text-volt sm:text-xl">
            <Mail size={22} /> {profile.email}
          </a>
        </FadeIn>
        <FadeIn delay={0.1}>
          <ContactForm />
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="section-pad border-t border-white/10 py-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-2xl font-semibold uppercase tracking-[.18em]">Khushi</div>
          <p className="mt-2 text-sm text-bone/50">Copyright &copy; 2026 Khushi. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-bone/70 transition hover:border-volt hover:text-volt"
                aria-label={link.label}
                title={link.label}
              >
                <Icon size={18} />
              </a>
            );
          })}
          <a
            href="#home"
            className="grid h-11 w-11 place-items-center rounded-full bg-bone text-carbon transition hover:bg-volt"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}





