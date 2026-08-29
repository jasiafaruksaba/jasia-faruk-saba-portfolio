import { motion } from "motion/react";
import { GraduationCap, Code2, Target } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

export default function About() {
  return (
    <main className="px-6 pb-24 pt-36 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="About Me"
          title="A little more about me"
          description="My journey, interests and approach to software development."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
          >
            <h3 className="text-2xl font-bold">Who I Am</h3>

            <p className="mt-5 leading-8 text-gray-400">
              I'm Jasia Faruk Saba, a MERN Stack Developer focused on building
              modern web applications. I enjoy working with React and
              TypeScript on the frontend and Node.js, Express.js and databases
              on the backend.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              I care about clean code, responsive interfaces, good user
              experience and learning technologies that help me build better
              products.
            </p>
          </motion.div>

          <div className="grid gap-5">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <GraduationCap className="text-purple-400" size={30} />

              <h3 className="mt-5 text-xl font-bold">Education</h3>

              <p className="mt-2 text-gray-400">
                Honours in English — National University
              </p>

              <p className="mt-1 text-sm text-gray-600">
                Session: 2023–2024
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <Code2 className="text-purple-400" size={30} />

              <h3 className="mt-5 text-xl font-bold">Development</h3>

              <p className="mt-2 leading-7 text-gray-400">
                Focused on React, TypeScript, Node.js, Express.js, PostgreSQL,
                Prisma and modern web development.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <Target className="text-purple-400" size={30} />

              <h3 className="mt-5 text-xl font-bold">Career Goal</h3>

              <p className="mt-2 leading-7 text-gray-400">
                To grow as a software developer by building useful products
                and working with a collaborative engineering team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}