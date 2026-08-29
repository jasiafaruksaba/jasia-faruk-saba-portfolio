import {
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router";

import ProjectCard from "../components/ProjectCard";
import SectionTitle from "../components/SectionTitle";
import { projects, stats } from "../data/portfolioData";
import Hero from "../components/Hero";

import aboutImage from "../assets/about.png";
import Contact from "./Contact";

export default function Home() {
  return (
    <main>
      {/* =====================================================
          HERO
      ====================================================== */}

      <Hero />

      {/* =====================================================
          ABOUT PREVIEW
      ====================================================== */}

      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            
            {/* =================================================
                LEFT SIDE - ABOUT CONTENT
            ================================================== */}

            <div>
              <SectionTitle
                eyebrow="About Me"
                title="Building with creativity and code."
                description="I enjoy turning ideas into modern, responsive and functional web applications."
              />

              <p className="mt-6 max-w-xl leading-8 text-gray-400">
                I'm Jasia Faruk Saba, a MERN Stack Developer passionate about
                creating modern, responsive and functional web applications.
                I enjoy turning ideas into real-world products and
                continuously improving my development skills.
              </p>

              <p className="mt-4 max-w-xl leading-8 text-gray-400">
                I focus on writing clean code, building intuitive user
                interfaces and developing reliable full-stack applications
                using modern technologies.
              </p>

              {/* =================================================
                  SMALL STATS
              ================================================== */}

              <div className="mt-8 grid max-w-xl grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                {stats.slice(0, 3).map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`px-3 py-5 text-center ${
                      index !== 0 ? "border-l border-white/10" : ""
                    }`}
                  >
                    <p className="text-2xl font-black text-purple-400 sm:text-3xl">
                      {stat.number}
                    </p>

                    <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* =================================================
                  LEARN MORE
              ================================================== */}

              <Link
                to="/about"
                className="group mt-7 inline-flex items-center gap-2 font-semibold text-purple-400 transition duration-300 hover:text-purple-300"
              >
                Learn More

                <ArrowUpRight
                  size={18}
                  className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>

            {/* =================================================
                RIGHT SIDE - IMAGE (BLENDED BACKGROUND)
            ================================================== */}

            <div className="relative mx-auto w-full max-w-[500px]">
              
              {/* Background Glow */}
              <div className="absolute -inset-6 rounded-[3rem] bg-purple-600/20 blur-[80px]" />

              {/* Decorative Circle */}
              <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-purple-400/20" />

              {/* Main Image Container without box/card background */}
              <div className="relative p-3">
                <img
                  src={aboutImage}
                  alt="Jasia Faruk Saba"
                  className="h-[450px] w-full object-contain object-center drop-shadow-2xl"
                />

                {/* Text overlay positioned neatly below/over the image */}
                <div className="mt-4 px-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-300">
                    MERN Stack Developer
                  </p>

                  <h3 className="mt-2 text-2xl font-black text-white">
                    Turning ideas into digital experiences.
                  </h3>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-[#1b0d2b]/95 px-5 py-4 shadow-xl backdrop-blur-xl">
                <p className="text-xs text-gray-500">
                  Currently focused on
                </p>

                <p className="mt-1 text-sm font-bold text-white">
                  Full Stack Development
                </p>
              </div>

              {/* Small Decorative Dot */}
              <div className="absolute -right-3 bottom-20 h-6 w-6 rounded-full bg-purple-400 shadow-lg shadow-purple-500/40" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FEATURED PROJECTS
      ====================================================== */}

      <section
        id="featured"
        className="px-6 py-24 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          
          <SectionTitle
            eyebrow="My Work"
            title="Featured Projects"
            description="A selection of projects that showcase my frontend, backend and full-stack development skills."
          />

          <div className="grid gap-7 md:grid-cols-2">
            {projects.slice(0, 4).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>

          {/* View All */}
          <div className="mt-10 text-center">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 font-semibold transition duration-300 hover:border-purple-400 hover:bg-purple-500/10"
            >
              View All Projects

              <ArrowUpRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>

     <Contact></Contact>
    </main>
  );
}