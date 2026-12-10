import { ProjectCard } from "./ProjectCard";
import { RESUME_DATA } from "../app/data/resume-data";

function Projects() {
  return (
    <section
      className="py-[4rem] sm:py-[5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto border-t border-[#EDEAE8]/[0.06]"
      id="projects"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start gap-[0.5rem] mb-[2.5rem]">
        <span className="text-[0.8125rem] font-medium text-[#F26446]">
          Selected work
        </span>
        <h2 className="section-heading">Production & AI Systems</h2>
        <p className="text-[#8C746E] max-w-[38rem] text-[0.9375rem] sm:text-[1rem] leading-[1.6]">
          Client deliverables and applied AI systems—covering the problem, architecture, and working implementation.
        </p>
      </div>

      {/* Top 6 Real Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1.5rem]">
        {RESUME_DATA.projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
