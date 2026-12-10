import { ProjectCard } from "./ProjectCard";
import { RESUME_DATA } from "../app/data/resume-data";

function Projects() {
  return (
    <section
      className="relative overflow-hidden py-[4rem] sm:py-[5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto"
      id="projects"
    >
      {/* Background orb */}
      <div className="glow-orb w-[20rem] h-[20rem] theme-glow-orb-1 -top-[3rem] -right-[5rem] opacity-20" />

      {/* Section Header */}
      <div className="relative z-10 flex flex-col items-center gap-[0.75rem] mb-[3rem] text-center">
        <span className="theme-badge px-[0.875rem] py-[0.3rem] rounded-full text-[0.75rem] font-semibold tracking-wider uppercase">
          Selected Work
        </span>
        <h2 className="section-heading text-center">Production Systems & AI Projects</h2>
        <div className="w-[3rem] h-[0.1875rem] rounded-full section-divider" />
        <p className="text-zinc-400 text-center max-w-[38rem] text-[0.9375rem] sm:text-[1rem] leading-[1.6] mt-[0.25rem]">
          Six shipped client applications, AI agent workflows, and full-stack systems built for real-world use.
        </p>
      </div>

      {/* Top 6 Real Projects Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1.5rem]">
        {RESUME_DATA.projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
