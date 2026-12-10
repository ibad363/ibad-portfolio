import { ArrowUpRight, Play } from "lucide-react";
import { BsGithub } from "react-icons/bs";
import type { ProjectItem } from "../app/data/resume-data";

interface Props {
  project: ProjectItem;
}

export function ProjectCard({ project }: Props) {
  const {
    title,
    category,
    problem,
    built,
    techStack,
    liveUrl,
    githubUrl,
    demoVideoUrl,
  } = project;

  const primaryUrl = liveUrl || githubUrl;
  const hasDemoVideo = Boolean(demoVideoUrl && demoVideoUrl.trim().length > 0);

  return (
    <article
      className="group relative flex flex-col rounded-[1rem] overflow-hidden glass-card
        border-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]
        transition-all duration-200 hover:-translate-y-0.5 text-left"
    >
      {/* Top accent line — slides in on hover */}
      <div className="absolute top-0 inset-x-0 h-[0.125rem] section-divider scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />

      {/* Card Content */}
      <div className="flex flex-col gap-[0.875rem] p-[1.5rem] flex-1">
        {/* Category */}
        <span className="text-[0.6875rem] font-semibold uppercase tracking-wider text-zinc-400">
          {category}
        </span>

        {/* Title */}
        <h3 className="text-[1.0625rem] font-bold text-white leading-snug group-hover:text-zinc-200 transition-colors duration-150">
          {primaryUrl ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-[0.375rem] hover:underline"
            >
              <span>{title}</span>
              <ArrowUpRight
                size={15}
                className="text-zinc-400 group-hover:text-white transition-colors duration-150 flex-shrink-0 mt-[0.2rem]"
              />
            </a>
          ) : (
            title
          )}
        </h3>

        {/* Problem & What I Built */}
        <div className="space-y-[0.625rem] flex-1 text-[0.875rem] leading-[1.55]">
          <p className="text-zinc-400">
            <span className="font-semibold text-zinc-200">Problem: </span>
            {problem}
          </p>
          <p className="text-zinc-300">
            <span className="font-semibold text-white">Built: </span>
            {built}
          </p>
        </div>

        {/* Technical Architecture / Stack Tags */}
        <div className="flex flex-wrap gap-[0.4375rem] pt-[0.25rem]">
          {techStack.map((tag) => (
            <span
              key={tag}
              className="theme-pill inline-flex items-center rounded-full px-[0.625rem] py-[0.1875rem] text-[0.6875rem] font-semibold tracking-wide cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-[0.5rem] pt-[0.875rem] border-t border-white/[0.06] mt-auto">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.4375rem] rounded-[0.5rem] text-[0.75rem] font-semibold bg-white text-black hover:bg-zinc-200 transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-[0.8125rem] h-[0.8125rem]" />
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.4375rem] rounded-[0.5rem] text-[0.75rem] font-semibold border border-white/15 bg-white/[0.05] text-zinc-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              <BsGithub className="w-[0.8125rem] h-[0.8125rem]" />
              <span>GitHub</span>
            </a>
          )}

          {/* 45s Loom / Video Demo Slot */}
          {hasDemoVideo ? (
            <a
              href={demoVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.4375rem] rounded-[0.5rem] text-[0.75rem] font-semibold border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 transition-colors"
            >
              <Play className="w-[0.75rem] h-[0.75rem] fill-current" />
              <span>Watch 45s Demo</span>
            </a>
          ) : (
            <span
              title="Add Loom video URL in app/data/resume-data.tsx"
              className="inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.4375rem] rounded-[0.5rem] text-[0.75rem] font-medium border border-white/[0.07] bg-white/[0.02] text-zinc-500 cursor-default"
            >
              <Play className="w-[0.75rem] h-[0.75rem]" />
              <span>45s Demo (Soon)</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
