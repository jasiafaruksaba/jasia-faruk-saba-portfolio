import { ExternalLink, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import type { Project } from "../data/portfolioData";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const hasClientRepo = Boolean(project.githubClientUrl);
  const hasServerRepo = Boolean(project.githubServerUrl);
  const hasSingleRepo = Boolean(project.githubUrl);

  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:border-purple-400/30"
    >
      {/* Project Image */}
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} project screenshot`}
          className="h-60 w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#12081e] via-transparent to-transparent" />
      </div>

      {/* Project Content */}
      <div className="p-7">
        <h3 className="text-2xl font-bold text-white">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-gray-400">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 5).map((technology) => (
            <span
              key={technology}
              className="rounded-full bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-7 flex flex-wrap gap-3">
          {/* Details */}
          <Link
            to={`/projects/${project.id}`}
            className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#160b22] transition hover:bg-purple-200"
          >
            Details
            <ArrowRight size={16} />
          </Link>

          {/* Live Demo */}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-purple-400 hover:text-white"
            >
              Live
              <ExternalLink size={15} />
            </a>
          )}

          {/* =================================================
              FULL STACK PROJECTS
              Frontend + Backend
          ================================================= */}
          {hasClientRepo && (
            <a
              href={project.githubClientUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-purple-400 hover:text-white"
            >
              <GithubIcon />
              Frontend
            </a>
          )}

          {hasServerRepo && (
            <a
              href={project.githubServerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-purple-400 hover:text-white"
            >
              <GithubIcon />
              Backend
            </a>
          )}

          {/* =================================================
              FRONTEND-ONLY PROJECTS
          ================================================= */}
          {!hasClientRepo && !hasServerRepo && hasSingleRepo && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:border-purple-400 hover:text-white"
            >
              <GithubIcon />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* =========================================================
   GitHub Icon
========================================================= */

function GithubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.88-1.54-3.88-1.54-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.95.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.27 1.19-3.07-.12-.29-.52-1.45.11-3.02 0 0 .97-.31 3.18 1.17a11.1 11.1 0 0 1 5.8 0c2.2-1.48 3.17-1.17 3.17-1.17.63 1.57.23 2.73.11 3.02.74.8 1.19 1.82 1.19 3.07 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.08.78 2.18v3.23c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}