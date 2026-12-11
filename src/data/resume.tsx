import { Icons } from "@/components/icons";
import { Braces, Cloud, Database, FileText, GitBranch, HomeIcon, Network, Route, ShieldCheck } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Java } from "@/components/ui/svgs/java";
import { Javascript } from "@/components/ui/svgs/javascript";
import { TailwindCss } from "@/components/ui/svgs/tailwindcss";
import { Firebase } from "@/components/ui/svgs/firebase";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";

export const DATA = {
  name: "Om Yogesh Patil",
  url: "https://ompatil.dev",
  location: "Pune, Maharashtra, India",
  locationLink: "https://www.google.com/maps/place/pune",
  description: "Full Stack Developer and Software Engineer building scalable, end-to-end web applications.",
  summary: "I build and ship end-to-end web applications with React, Next.js, Node.js, and TypeScript. My work spans responsive interfaces, REST APIs with Express and Zod validation, relational data modeling with PostgreSQL and Prisma, and secure authentication with Firebase. I'm also interested in system design and in making reliable, scalable products that people enjoy using.",
  skills: [
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript", icon: Javascript },
    { name: "Java", icon: Java },
    { name: "SQL", icon: Database },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Node.js", icon: Nodejs },
    { name: "Express.js", icon: Braces },
    { name: "Tailwind CSS", icon: TailwindCss },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Neon", icon: Cloud },
    { name: "Prisma ORM", icon: Database },
    { name: "Zod", icon: ShieldCheck },
    { name: "REST APIs", icon: Route },
    { name: "Firebase", icon: Firebase },
    { name: "Vercel", icon: Cloud },
    { name: "Git", icon: GitBranch },
    { name: "GitHub", icon: Icons.github },
    { name: "System Design", icon: Network },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  education: {
    school: "D. Y. Patil College of Engineering, Akurdi, Pune",
    dates: "2023–2027",
    logoUrl: "/dypcoe-logo.jpeg",
  },
  contact: {
    email: "ompatil.0545@gmail.com",
    social: {
      GitHub: { name: "GitHub", url: "https://github.com/Ompatil45", icon: Icons.github, navbar: true },
      LinkedIn: { name: "LinkedIn", url: "https://www.linkedin.com/in/om-patil-5269742a4/", icon: Icons.linkedin, navbar: true },
      X: { name: "X", url: "https://x.com/OmPatil10625209", icon: Icons.x, navbar: true },
      Resume: { name: "Resume", url: "/Om_Yogesh_Patil_Resume.pdf", icon: FileText, navbar: true },
      email: { name: "Send Email", url: "mailto:ompatil.0545@gmail.com", icon: Icons.email, navbar: false },
    },
  },
  projects: [
    {
      title: "BookMe",
      href: "https://github.com/Ompatil45/BookMe",
      dates: "",
      active: true,
      description: "A booking and scheduling SaaS where authenticated tenants publish available slots and guests book without an account. Built an Express 5 and TypeScript REST API with Zod validation, plus a PostgreSQL database on Neon managed with Prisma migrations. A unique constraint prevents double bookings.",
      technologies: ["React", "Node.js", "Express.js", "TypeScript", "PostgreSQL", "Neon", "Prisma", "Zod"],
      links: [
        { icon: <Icons.github className="size-3" />, type: "GitHub", href: "https://github.com/Ompatil45/BookMe" },
      ],
      image: "",
      video: "",
    },
    {
      title: "Moodle",
      href: "https://moodle-fawn-rho.vercel.app/",
      dates: "2025",
      active: true,
      description: "A mood tracking web app for logging and reviewing daily moods. Built a responsive interface with Next.js and Tailwind CSS, using Firebase authentication and real-time storage for secure, persistent mood history. Deployed on Vercel.",
      technologies: ["Next.js", "Tailwind CSS", "Firebase", "Vercel"],
      links: [
        { icon: <Icons.github className="size-3" />, type: "GitHub", href: "https://github.com/Ompatil45/Moodle" },
        { icon: <Icons.globe className="size-3" />, type: "Live Demo", href: "https://moodle-fawn-rho.vercel.app/" },
      ],
      image: "",
      video: "",
    },
  ],
} as const;
