import { ArrowUpRight, PlayCircle } from "lucide-react";
import { BsGithub } from "react-icons/bs";
import type { ProjectItem } from "../app/data/resume-data";

interface Props {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: Props) {
  const { title, category, problem, built, techStack, liveUrl, githubUrl, demoVideoUrl } = project;
  const primaryUrl = liveUrl || githubUrl;

  return (
    <article
      className="group flex flex-col rounded-[0.875rem] surface-card surface-card-interactive text-left"
    >
      {/* Card Content */}
      <div className="flex flex-col gap-[1rem] p-[1.5rem] flex-1">
        {/* Header: Category + Index */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <span className="text-[0.75rem] font-medium text-[#8C746E]">
            {category}
          </span>
          <span className="text-[0.75rem] font-mono tabular-nums text-[#8C746E]">
            0{index + 1}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[1.0625rem] font-semibold text-[#EDEAE8] leading-snug">
          {primaryUrl ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-[0.375rem] hover:text-[#F26446] transition-colors duration-150"
            >
              <span>{title}</span>
              <ArrowUpRight
                className="w-[0.9375rem] h-[0.9375rem] text-[#8C746E] group-hover:text-[#F26446] transition-colors duration-150 flex-shrink-0 mt-[0.2rem]"
                strokeWidth={1.5}
              />
            </a>
          ) : (
            title
          )}
        </h3>

        {/* Structured Problem & Solution */}
        <div className="space-y-[0.625rem] flex-1 text-[0.875rem] leading-[1.6]">
          <p className="text-[#8C746E]">
            <span className="font-medium text-[#B8ABA6]">Problem: </span>
            {problem}
          </p>
          <p className="text-[#B8ABA6]">
            <span className="font-medium text-[#EDEAE8]">Built: </span>
            {built}
          </p>
        </div>

        {/* Technical Architecture / Stack Tags */}
        <div className="flex flex-wrap gap-[0.375rem] pt-[0.25rem]">
          {techStack.map((tag) => (
            <span
              key={tag}
              className="surface-chip inline-flex items-center rounded-[0.375rem] px-[0.5rem] py-[0.1875rem] text-[0.75rem] font-medium cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons: Live Demo / GitHub + 45s Loom Video Slot */}
        <div className="flex flex-wrap items-center gap-[0.5rem] pt-[0.875rem] border-t border-[#EDEAE8]/[0.06] mt-auto">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.375rem] rounded-[0.5rem] text-[0.75rem]"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-[0.875rem] h-[0.875rem]" strokeWidth={1.75} />
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.375rem] rounded-[0.5rem] text-[0.75rem] font-medium
                border border-[#EDEAE8]/[0.14] bg-[#1C1C22] text-[#EDEAE8] hover:border-[#EDEAE8]/[0.28] transition-colors duration-150"
            >
              <BsGithub className="w-[0.875rem] h-[0.875rem]" />
              <span>GitHub</span>
              <ArrowUpRight className="w-[0.8125rem] h-[0.8125rem] text-[#8C746E]" strokeWidth={1.5} />
            </a>
          )}

          {/* Watch 45s Demo — only shown when demoVideoUrl is provided */}
          {demoVideoUrl && (
            <a
              href={demoVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.375rem] rounded-[0.5rem] text-[0.75rem] font-medium
                border border-[#EDEAE8]/[0.14] bg-transparent text-[#B8ABA6] hover:text-[#EDEAE8] hover:border-[#EDEAE8]/[0.28] transition-colors duration-150"
            >
              <PlayCircle className="w-[0.875rem] h-[0.875rem]" strokeWidth={1.5} />
              <span>Watch 45s Demo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
