import { RESUME_DATA } from "../app/data/resume-data";

export function Experience() {
  return (
    <section
      className="py-[4rem] sm:py-[5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto border-t border-[#EDEAE8]/[0.06]"
      id="experience"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start gap-[0.5rem] mb-[2.5rem]">
        <span className="text-[0.8125rem] font-medium text-[#F26446]">
          Track record
        </span>
        <h2 className="section-heading">Experience</h2>
      </div>

      <div className="flex flex-col gap-[1.25rem]">
        {RESUME_DATA.experience.map((exp) => (
          <div
            key={exp.company}
            className="surface-card flex flex-col md:flex-row gap-[1.25rem] md:gap-[2.5rem] p-[1.5rem] md:p-[2rem] rounded-[0.875rem]"
          >
            <div className="md:w-1/3 shrink-0 flex flex-col gap-[0.375rem]">
              <h3 className="text-[1.0625rem] font-semibold text-[#EDEAE8]">
                {exp.role}
              </h3>
              <span className="text-[0.875rem] font-medium text-[#B8ABA6]">
                {exp.company}
              </span>
              <span className="text-[0.8125rem] text-[#8C746E] tabular-nums">
                {exp.start} – {exp.end}
              </span>
            </div>

            <div className="md:w-2/3">
              <ul className="space-y-[0.5rem] text-[0.9375rem] text-[#B8ABA6] leading-[1.6] list-disc list-outside ml-[1rem]">
                {exp.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
