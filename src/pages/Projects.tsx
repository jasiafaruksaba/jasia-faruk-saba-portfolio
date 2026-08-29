import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <main className="px-6 pb-24 pt-36 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="My Work"
          title="All Projects"
          description="Explore some of the applications and projects I have built while learning and working with modern web technologies."
        />

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </main>
  );
}