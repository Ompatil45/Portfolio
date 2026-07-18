import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Java } from "@/components/ui/svgs/java";
import { Javascript } from "@/components/ui/svgs/javascript";
import { TailwindCss } from "@/components/ui/svgs/tailwindcss";
import { Firebase } from "@/components/ui/svgs/firebase";

export const DATA = {
  name: "Om Patil",
  initials: "OP",
  url: "https://ompatil.dev",
  location: "Pune, Maharashtra, India",
  locationLink: "https://www.google.com/maps/place/pune",
  description:
    "Frontend Developer who loves building clean, fast UIs and cleaner web experiences.",
  summary:
   "I'm a 4th year B.E. student. I've always loved building UIs — there's something satisfying about turning an idea into something people can actually click through and use. I care a lot about making interfaces clean, fast, and intuitive, and I'm always looking for small ways to make an experience feel a little more polished. Alongside that, I enjoy solving problems, which is what got me into learning DSA.",
  avatarUrl: "/me.jpg",
  skills: [
    { name: "JavaScript", icon: Javascript },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Tailwind CSS", icon: TailwindCss },
    { name: "Java", icon: Java },
    { name: "Firebase", icon: Firebase },
  ],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "patil.oy2005@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Ompatil45",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/om-patil-5269742a4",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/OmPatil10625209",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:patil.oy2005@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  education: [
    {
      school: "D Y Patil College of Engineering, Akurdi, Pune",
      href: "#",
      degree: "Bachelor of Engineering (B.E.)",
      logoUrl: "/logo.png",
      start: "2023",
      end: "2027",
    },
  ],
  projects: [
    {
      title: "Moodle",
      href: "#",
      dates: "2025",
      active: true,
      description:
        "A mood tracking website where you can log and keep track of your daily mood over time.",
      technologies: [
        "React",
        "Next.js",
        "Tailwind CSS",
        "Firebase",
      ],
      links: [],
      image: "",
      video: "",
    },
    // {
    //   title: "Cinelab",
    //   href: "#",
    //   dates: "2025",
    //   active: true,
    //   description:
    //     "A movie reviewing website where cinema lovers can keep track of movies they've watched and want to watch, and write reviews.",
    //   technologies: [
    //     "React",
    //     "Next.js",
    //     "Tailwind CSS",
    //     "Firebase",
    //   ],
    //   links: [],
    //   image: "",
    //   video: "",
    // },
  ],

} as const;
