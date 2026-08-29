import { motion } from "motion/react";
import SectionTitle from "../components/SectionTitle";
import { skills } from "../data/portfolioData";

const categories = [
  {
    title: "Frontend",
    items: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Vite",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST API",
      "JWT",
      "Firebase",
    ],
  },
  {
    title: "Database",
    items: ["MongoDB", "PostgreSQL", "Prisma"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Vercel", "Render"],
  },
];

export default function Skills() {
  return (
    <main className="px-6 pb-24 pt-36 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="My Skills"
          title="Technologies I work with"
          description="Tools and technologies I use to design, build and deploy web applications."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
            >
              <h3 className="text-2xl font-bold">{category.title}</h3>

              <div className="mt-7 flex flex-wrap gap-3">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-purple-400/10 bg-purple-500/10 px-4 py-2 text-sm text-purple-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <h3 className="text-2xl font-bold">Complete Skill Set</h3>

          <div className="mt-7 flex flex-wrap gap-4">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-2xl border border-white/10 px-5 py-3 text-sm text-gray-300 transition hover:border-purple-400 hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}