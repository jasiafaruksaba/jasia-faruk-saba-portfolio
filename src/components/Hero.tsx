import { ArrowRight, Download } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";

import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
} from "react-icons/si";

import profileImage from "../assets/profile.jpg";

/* =========================
   SKILLS
========================= */

const skills = [
  {
    name: "React.js",
    icon: SiReact,
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
  },
  {
    name: "Express.js",
    icon: SiExpress,
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
  },
  {
    name: "Prisma",
    icon: SiPrisma,
  },
];

/* =========================
   GITHUB ICON
========================= */

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.866-.014-1.7-2.782.604-3.369-1.34-3.369-1.34-.455-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.004.071 1.532 1.03 1.532 1.03.892 1.53 2.341 1.088 2.91.832.091-.646.349-1.088.635-1.338-2.221-.253-4.555-1.111-4.555-4.944 0-1.091.39-1.984 1.029-2.682-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.6 9.6 0 0 1 2.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.698 1.028 1.591 1.028 2.682 0 3.842-2.337 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.744 0 .267.18.578.688.48A10.001 10.001 0 0 0 22 12c0-5.523-4.477-10-10-10Z" />
    </svg>
  );
}

/* =========================
   LINKEDIN ICON
========================= */

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V8.998h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.604 0 4.267 2.37 4.267 5.455v6.288ZM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126ZM3.555 20.452h3.56V8.998h-3.56v11.454ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0Z" />
    </svg>
  );
}

/* =========================
   SKILL ITEM
========================= */

function SkillItem({
  skill,
}: {
  skill: {
    name: string;
    icon: React.ComponentType<{
      className?: string;
    }>;
  };
}) {
  const Icon = skill.icon;

  return (
    <div className="flex shrink-0 items-center gap-4">
      {/* Icon */}
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] shadow-lg transition duration-300 group-hover:border-purple-400/40 group-hover:bg-purple-500/10">
        <Icon className="h-6 w-6 text-purple-300" />
      </div>

      {/* Skill name */}
      <span className="whitespace-nowrap text-base font-bold text-gray-300 transition duration-300 group-hover:text-white">
        {skill.name}
      </span>

      {/* Separator */}
      <span className="mx-5 h-8 w-px bg-white/10" />
    </div>
  );
}

export default function Hero() {
  return (
    <>
      {/* =====================================================
          HERO SECTION
      ====================================================== */}

      <section className="relative overflow-hidden px-6 pb-0 pt-32 lg:px-10 lg:pt-40">
        {/* Background Glow */}
        <div className="absolute left-[-100px] top-20 -z-10 h-[350px] w-[350px] rounded-full bg-purple-600/20 blur-[120px]" />

        <div className="absolute right-[-100px] top-40 -z-10 h-[400px] w-[400px] rounded-full bg-fuchsia-600/20 blur-[140px]" />

        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 lg:grid-cols-2">
          {/* =================================================
              LEFT CONTENT
          ================================================== */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="pb-16 lg:pb-24"
          >
            {/* Small Heading */}
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-purple-400">
              Hello there, I'm
            </p>

            {/* Name */}
            <h1 className="mt-5 text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Jasia Faruk{" "}
              <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                Saba
              </span>
            </h1>

            {/* Designation */}
            <h2 className="mt-6 text-2xl font-bold text-gray-200 sm:text-3xl">
              I'm a{" "}
              <span className="text-purple-400">
                MERN Stack Developer
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              I build modern, responsive and user-friendly web applications
              using React, TypeScript, Node.js, Express.js and modern database
              technologies.
            </p>

            {/* =================================================
                BUTTONS
            ================================================== */}

            <div className="mt-9 flex flex-wrap items-center gap-4">
              {/* View Projects */}
              <Link
                to="/projects"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 px-7 py-3.5 font-bold text-white shadow-lg shadow-purple-900/30 transition duration-300 hover:-translate-y-1"
              >
                View My Work

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              {/* View Resume */}
              <Link
                to="/resume"
                className="flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-7 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-purple-400 hover:bg-purple-500/20"
              >
                <Download size={18} />

                View Resume
              </Link>
            </div>

            {/* =================================================
                SOCIAL ICONS
            ================================================== */}

            <div className="mt-8 flex items-center gap-3">
              {/* GitHub */}
              <a
                href="https://github.com/jasiafaruksaba"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-400 transition duration-300 hover:border-purple-400 hover:bg-purple-500/10 hover:text-white"
              >
                <GithubIcon />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/jasia-faruk-saba/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-400 transition duration-300 hover:border-purple-400 hover:bg-purple-500/10 hover:text-white"
              >
                <LinkedinIcon />
              </a>
            </div>
          </motion.div>

          {/* =================================================
              RIGHT PROFILE IMAGE
          ================================================== */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="relative mx-auto w-full max-w-[480px] pb-16 lg:pb-24"
          >
            {/* Glow */}
            <div className="absolute inset-10 rounded-full bg-fuchsia-600/30 blur-[100px]" />

            {/* Decorative Circle */}
            <div className="absolute left-1/2 top-1/2 h-[85%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-purple-400/30" />

            {/* Image */}
            <div className="relative mx-auto w-[75%] overflow-hidden rounded-[45%] border border-purple-400/30 bg-gradient-to-b from-purple-500/20 to-fuchsia-500/10 p-3 shadow-2xl shadow-purple-950/50">
              <img
                src={profileImage}
                alt="Jasia Faruk Saba"
                className="aspect-[4/5] w-full rounded-[42%] object-cover"
              />
            </div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-16 left-0 rounded-2xl border border-white/10 bg-[#190c29]/90 px-5 py-4 shadow-xl backdrop-blur-xl"
            >
              <p className="text-xs text-gray-500">
                Specialized in
              </p>

              <p className="mt-1 font-bold text-white">
                Full Stack Development
              </p>
            </motion.div>

            {/* Floating Tech Card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-0 top-20 rounded-2xl border border-purple-400/20 bg-[#190c29]/90 px-5 py-4 shadow-xl backdrop-blur-xl"
            >
              <p className="text-sm font-bold text-purple-300">
                React + TypeScript
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          MOVING SKILLS BANNER
      ====================================================== */}

      <section className="group relative overflow-hidden border-y border-purple-400/10 bg-gradient-to-r from-[#160b22] via-[#261035] to-[#160b22]">
        {/* Background Glow */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-purple-500/5 via-fuchsia-500/10 to-purple-500/5" />

        {/* Soft top/bottom glow */}
        <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[500px] -translate-x-1/2 bg-purple-500/5 blur-[100px]" />

        {/* =================================================
            MARQUEE
        ================================================== */}

        <div className="relative flex min-h-[105px] items-center overflow-hidden">
          <div className="flex w-max animate-skill-marquee hover:[animation-play-state:paused]">
            {/* First Set */}
            <div className="flex shrink-0 items-center">
              {skills.map((skill) => (
                <SkillItem
                  key={`first-${skill.name}`}
                  skill={skill}
                />
              ))}
            </div>

            {/* Duplicate Set
                This creates a seamless infinite loop */}
            <div className="flex shrink-0 items-center">
              {skills.map((skill) => (
                <SkillItem
                  key={`second-${skill.name}`}
                  skill={skill}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MARQUEE CSS
      ====================================================== */}

      <style>{`
        @keyframes skill-marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        .animate-skill-marquee {
          animation: skill-marquee 35s linear infinite;
        }
      `}</style>
    </>
  );
}