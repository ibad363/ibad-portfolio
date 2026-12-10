import { RESUME_DATA } from "../app/data/resume-data";

const About = () => {
  return (
    <section
      className="py-[4rem] sm:py-[5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto border-t border-[#EDEAE8]/[0.06]"
      id="about"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[2.5rem] lg:gap-[3.5rem] items-start">

        {/* ── Left Column: Heading & Actions (4 cols) ──────────────── */}
        <div className="lg:col-span-4 flex flex-col items-start gap-[1rem]">
          <div className="flex flex-col items-start gap-[0.5rem]">
            <span className="text-[0.8125rem] font-medium text-[#F26446]">
              Background
            </span>
            <h2 className="section-heading">About Me</h2>
          </div>

          <p className="text-[0.9375rem] text-[#8C746E] leading-[1.6]">
            Based in {RESUME_DATA.location}, working remotely with founders, startups, and business owners.
          </p>

          <div className="flex flex-wrap items-center gap-[0.75rem] pt-[0.25rem]">
            <a
              href={RESUME_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-[1.25rem] py-[0.625rem] text-[0.875rem] inline-flex items-center rounded-[0.5rem]"
            >
              View CV
            </a>
            <a
              href={RESUME_DATA.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* ── Right Column: 4 Structured Pillars (8 cols) ──────────── */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-[1.25rem]">
          {RESUME_DATA.about.map((para, idx) => {
            const colonIndex = para.indexOf(":");
            const heading = colonIndex !== -1 ? para.slice(0, colonIndex) : `Point ${idx + 1}`;
            const content = colonIndex !== -1 ? para.slice(colonIndex + 1).trim() : para;

            return (
              <div
                key={idx}
                className="surface-card rounded-[0.875rem] p-[1.25rem] sm:p-[1.5rem] flex flex-col gap-[0.5rem]"
              >
                <h3 className="text-[0.9375rem] font-semibold text-[#EDEAE8]">
                  {heading}
                </h3>
                <p className="text-[0.875rem] text-[#B8ABA6] leading-[1.6]">
                  {content}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default About;
