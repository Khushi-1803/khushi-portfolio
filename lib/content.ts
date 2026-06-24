import {
  Award,
  Braces,
  Cloud,
  Code2,
  Database,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  Server,
  Sparkles,
  TerminalSquare,
  Wrench,
} from "lucide-react";

export const profile = {
  name: "Khushi",
  email: "khushi011504@gmail.com",
  github: "https://github.com/Khushi-1803",
  linkedin: "https://www.linkedin.com/in/khushi-verma-4020aa2aa/",
  role: "Full Stack MERN Developer",
  summary:
    "A Full Stack MERN Developer focused on building responsive, performant, and user-centered web applications with React, Next.js, Node.js, Express, MongoDB, and modern cloud tooling.",
  intro:
    "I turn product ideas into polished web experiences with clean interfaces, reliable backend logic, and the kind of details that make a digital product feel finished.",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "JavaScript",
  "Python",
  "AWS",
  "Git",
  "GitHub",
  "Tailwind CSS",
  "Firebase",
  "Postman",
  "NeonDB",
];

export const techIcons = {
  React: Sparkles,
  "Next.js": Globe2,
  "Node.js": Server,
  Express: TerminalSquare,
  MongoDB: Database,
  JavaScript: Braces,
  Python: Code2,
  AWS: Cloud,
  Git: Layers3,
  GitHub: Github,
  "Tailwind CSS": Sparkles,
  Firebase: Cloud,
  Postman: Wrench,
  NeonDB: Database,
};

export const counters = [
  { value: "2+", label: "Internships" },
  { value: "4+", label: "Projects" },
  { value: "2022-2026", label: "B.Tech Journey" },
  { value: "MERN", label: "Developer" },
];

export const experiences = [
  {
    company: "CodeTech IT Solutions",
    role: "Front-End Web Developer Intern",
    period: "Apr 2025 - May 2025",
    details:
      "Built responsive front-end interfaces, refined component behavior, and strengthened production habits around reusable UI, clean styling, and browser-ready delivery.",
  },
  {
    company: "Unified Mentor",
    role: "Full Stack Web Developer Intern",
    period: "Jun 2025 - Sep 2025",
    details:
      "Developed full-stack features across client and server concerns, connecting MERN application flows with practical APIs, data handling, and deployable user experiences.",
  },
];

export const skills = [
  { category: "Languages", icon: Code2, items: ["JavaScript", "TypeScript", "Python"], level: 88 },
  { category: "Frontend", icon: Sparkles, items: ["React", "Next.js", "Tailwind CSS"], level: 92 },
  { category: "Backend", icon: Server, items: ["Node.js", "Express", "REST APIs"], level: 86 },
  { category: "Databases", icon: Database, items: ["MongoDB", "NeonDB", "Firebase"], level: 84 },
  { category: "Cloud", icon: Cloud, items: ["AWS", "Vercel", "Firebase"], level: 78 },
  { category: "Tools", icon: Wrench, items: ["Git", "GitHub", "Postman"], level: 90 },
];

export const projects = [
  {
    number: "01",
    name: "Eduwave",
    description:
      "A learning-focused web platform shaped around clear course discovery, smooth navigation, and a modern student experience.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    achievements: ["MERN architecture", "Responsive flows", "Clean dashboard-style UI"],
    github: "https://github.com/Khushi-1803",
    demo: "https://eduwave-frontend.vercel.app/",
  },
  {
    number: "02",
    name: "Buzzly",
    description:
      "A social-style application concept for fast content sharing, engaging interaction patterns, and expressive real-time product energy.",
    stack: ["React", "Firebase", "JavaScript", "Tailwind CSS"],
    achievements: ["Interactive feed UI", "Authentication-ready structure", "Mobile-first screens"],
    github: "https://github.com/Khushi-1803",
    demo: "https://chat-app-mu-khaki-87.vercel.app/login",
  },
  {
    number: "03",
    name: "The Art Hive",
    description:
      "A visual portfolio and gallery experience for creative work, built with immersive browsing and polished presentation in mind.",
    stack: ["Next.js", "Tailwind CSS", "MongoDB", "Node.js"],
    achievements: ["Gallery composition", "Creator-led content model", "Premium visual hierarchy"],
    github: "https://github.com/Khushi-1803",
    demo: "https://virtual-gallery-2.onrender.com/",
  },
  {
    number: "04",
    name: "Grand Basket",
    description:
      "An ecommerce grocery interface centered on product discovery, cart-friendly interactions, and dependable storefront patterns.",
    stack: ["React", "Express", "MongoDB", "Node.js"],
    achievements: ["Shopping flow UI", "Product-grid system", "Backend-ready data model"],
    github: "https://github.com/Khushi-1803",
    demo: "https://grand-basket.vercel.app/",
  },
];
export const certifications = [
  { title: "JavaScript (Intermediate)", issuer: "HackerRank", icon: Award },
  {
    title: "Web Development Workshop",
    issuer: "Microsoft Learn Student Ambassador",
    icon: Globe2,
  },
  {
    title: "Amazon EBS Primer",
    issuer: "AWS Training and Certification",
    icon: Cloud,
  },
];

export const socialLinks = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];



