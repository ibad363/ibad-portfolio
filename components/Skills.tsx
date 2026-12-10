"use client";

import { useState } from "react";
import { RESUME_DATA } from "../app/data/resume-data";

const CATEGORIES = [
  "All",
  "AI & Agents",
  "Backend & APIs",
  "Databases",
  "Frontend",
  "Delivery",
  "Working Style",
] as const;

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredSkills =
    activeCategory === "All"
      ? RESUME_DATA.skills
      : RESUME_DATA.skills.filter((skill) => skill.category === activeCategory);

  return (
    <section
      className="py-[4rem] sm:py-[5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto border-t border-[#EDEAE8]/[0.06]"
      id="skills"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start gap-[0.5rem] mb-[2rem]">
        <span className="text-[0.8125rem] font-medium text-[#F26446]">
          Technical stack
        </span>
        <h2 className="section-heading">Skills & Tooling</h2>
        <p className="text-[#8C746E] max-w-[38rem] text-[0.9375rem] sm:text-[1rem] leading-[1.6]">
          Core technologies and tools I use to ship production Next.js apps, backend APIs, and business workflow automations.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-[0.5rem] mb-[2rem]">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-[0.875rem] py-[0.375rem] rounded-[0.5rem] text-[0.8125rem] font-medium transition-colors duration-150 ${
              activeCategory === cat
                ? "bg-[#F26446] text-[#0C0A0A] font-semibold"
                : "surface-chip hover:text-[#EDEAE8] hover:border-[#EDEAE8]/[0.18]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-[0.875rem]">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="flex flex-col items-center justify-center gap-[0.625rem]
              h-[6.5rem] rounded-[0.75rem] text-center px-[0.75rem] surface-card cursor-default"
          >
            <div className="flex items-center justify-center w-[2.25rem] h-[2.25rem] rounded-[0.5rem] surface-chip">
              {skill.icon}
            </div>
            <p className="text-[0.75rem] font-medium text-[#B8ABA6] leading-tight">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
