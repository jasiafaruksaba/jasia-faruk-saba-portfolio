import { Link, useParams } from "react-router";
import { ExternalLink } from "lucide-react";
import { projects } from "../data/portfolioData";

function ArrowLeftIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18A10.9 10.9 0 0 1 12 6.15c.97 0 1.94.13 2.85.38 2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.35.77 1.05.77 2.12v3.04c0 .3.21.65.79.54A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.3 2.3 4.7-5" />
    </svg>
  );
}

export default function ProjectDetails() {
  const { projectId } = useParams<{ projectId: string }>();

  const project = projects.find(
    (item) => item.id === projectId
  );

  /* ========================================================
     Project Not Found
  ======================================================== */

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 pt-24">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-purple-400">
            404
          </p>

          <h1 className="mt-4 text-4xl font-black text-white">
            Project Not Found
          </h1>

          <p className="mt-4 text-gray-500">
            Sorry, the project you are looking for does not exist.
          </p>

          <Link
            to="/projects"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-black transition hover:bg-purple-200"
          >
            <ArrowLeftIcon />
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  const isFullStack =
    Boolean(project.githubClientUrl) ||
    Boolean(project.githubServerUrl);

  return (
    <main className="px-6 pb-24 pt-32 lg:px-10">
      <div className="mx-auto max-w-6xl">

        {/* ====================================================
            Back Button
        ==================================================== */}

        <Link
          to="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-white"
        >
          <ArrowLeftIcon />
          Back to Projects
        </Link>

        {/* ====================================================
            Main Project Card
        ==================================================== */}

        <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-purple-950/20">

          {/* Project Image */}

          <div className="relative overflow-hidden">
            <img
              src={project.image}
              alt={`${project.title} project screenshot`}
              className="h-[280px] w-full object-cover sm:h-[420px] lg:h-[500px]"
            />

            {/* Image Overlay */}

            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0616] via-transparent to-transparent" />

            {/* Project Type */}

            <div className="absolute bottom-6 left-6">
              <span className="rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                {isFullStack
                  ? "Full Stack Project"
                  : "Frontend Project"}
              </span>
            </div>
          </div>

          {/* ==================================================
              Project Content
          ================================================== */}

          <div className="p-7 sm:p-10 lg:p-12">

            {/* Small Heading */}

            <p className="text-sm font-bold uppercase tracking-[0.3em] text-purple-400">
              Project Details
            </p>

            {/* Project Title */}

            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            {/* Description */}

            <p className="mt-6 max-w-4xl text-base leading-8 text-gray-400 sm:text-lg">
              {project.longDescription}
            </p>

            {/* ==================================================
                Technologies
            ================================================== */}

            <section className="mt-10">
              <h2 className="text-xl font-bold text-white">
                Technologies Used
              </h2>

              <div className="mt-5 flex flex-wrap gap-3">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300 transition hover:border-purple-400/40 hover:bg-purple-500/20"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </section>

            {/* ==================================================
                Features
            ================================================== */}

            <section className="mt-12">
              <h2 className="text-2xl font-bold text-white">
                Key Features
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-purple-400/20 hover:bg-purple-500/[0.04]"
                  >
                    <span className="shrink-0 text-purple-400">
                      <CheckIcon />
                    </span>

                    <span className="text-sm leading-6 text-gray-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* ==================================================
                Buttons
            ================================================== */}

            <section className="mt-12 flex flex-wrap gap-4">

              {/* Live Demo */}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black transition hover:scale-105 hover:bg-purple-200"
                >
                  Live Demo
                  <ExternalLink size={17} />
                </a>
              )}

              {/* =================================================
                  Full Stack: Frontend GitHub
              ================================================= */}

              {project.githubClientUrl && (
                <a
                  href={project.githubClientUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-purple-400 hover:bg-purple-500/10"
                >
                  <GithubIcon />
                  Frontend GitHub
                </a>
              )}

              {/* =================================================
                  Full Stack: Backend GitHub
              ================================================= */}

              {project.githubServerUrl && (
                <a
                  href={project.githubServerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-purple-400 hover:bg-purple-500/10"
                >
                  <GithubIcon />
                  Backend GitHub
                </a>
              )}

              {/* =================================================
                  Frontend Only: GitHub
              ================================================= */}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-purple-400 hover:bg-purple-500/10"
                >
                  <GithubIcon />
                  View on GitHub
                </a>
              )}
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}