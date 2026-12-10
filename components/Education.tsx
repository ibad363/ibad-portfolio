import { RESUME_DATA } from "../app/data/resume-data";
import { GraduationCap } from "lucide-react";

export function Education() {
  return (
    <section
      className="py-[4rem] sm:py-[5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto border-t border-[#EDEAE8]/[0.06]"
      id="education"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start gap-[0.5rem] mb-[2.5rem]">
        <span className="text-[0.8125rem] font-medium text-[#F26446]">
          Academic & training
        </span>
        <h2 className="section-heading">Education</h2>
      </div>

      <div className="grid gap-[1.5rem] sm:grid-cols-2">
        {RESUME_DATA.education.map((edu) => (
          <div
            key={edu.school}
            className="surface-card p-[1.5rem] sm:p-[1.75rem] rounded-[0.875rem] flex flex-col gap-[0.75rem]"
          >
            <div className="flex items-center justify-between gap-[0.75rem]">
              <div className="w-[2.25rem] h-[2.25rem] rounded-[0.5rem] surface-chip flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-[1.125rem] h-[1.125rem] text-[#B8ABA6]" strokeWidth={1.5} />
              </div>
              <span className="text-[0.8125rem] text-[#8C746E] tabular-nums">
                {edu.start} – {edu.end}
              </span>
            </div>

            <div>
              <h3 className="text-[1.0625rem] font-semibold text-[#EDEAE8] leading-snug">
                {edu.school}
              </h3>
              <p className="mt-[0.375rem] text-[0.9375rem] text-[#B8ABA6] leading-[1.55]">
                {edu.degree}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
