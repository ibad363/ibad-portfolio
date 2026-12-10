import Link from "next/link";
import { Bot, Layers, Check, ArrowRight } from "lucide-react";
import { RESUME_DATA } from "../app/data/resume-data";

const OFFER_ICONS = {
  "ai-automation": Bot,
  "vibe-to-prod": Layers,
} as const;

export default function HowICanHelp() {
  return (
    <section
      className="py-[4rem] sm:py-[5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto border-t border-[#EDEAE8]/[0.06]"
      id="services"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start gap-[0.5rem] mb-[2.5rem]">
        <span className="text-[0.8125rem] font-medium text-[#F26446]">
          Core offers
        </span>
        <h2 className="section-heading">How I Can Help</h2>
        <p className="text-[#8C746E] max-w-[38rem] text-[0.9375rem] sm:text-[1rem] leading-[1.6]">
          Focused engineering support for teams automating internal operations or shipping Next.js products to production.
        </p>
      </div>

      {/* 2 Core Offer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.5rem]">
        {RESUME_DATA.services.map((service) => {
          const Icon = OFFER_ICONS[service.id as keyof typeof OFFER_ICONS] || Bot;
          return (
            <div
              key={service.id}
              className="surface-card rounded-[0.875rem] p-[1.5rem] sm:p-[2rem] flex flex-col gap-[1.25rem] text-left"
            >
              {/* Icon + Title */}
              <div className="flex items-center gap-[0.75rem]">
                <div className="w-[2.25rem] h-[2.25rem] rounded-[0.5rem] surface-chip flex items-center justify-center flex-shrink-0">
                  <Icon className="w-[1.125rem] h-[1.125rem] text-[#B8ABA6]" strokeWidth={1.5} />
                </div>
                <h3 className="text-[1.125rem] sm:text-[1.25rem] font-semibold text-[#EDEAE8] leading-snug">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-[0.9375rem] text-[#B8ABA6] leading-[1.6]">
                {service.description}
              </p>

              {/* Deliverables */}
              <ul className="space-y-[0.5rem] flex-1">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-[0.625rem] text-[0.875rem] text-[#B8ABA6] leading-[1.55]"
                  >
                    <Check className="w-[1rem] h-[1rem] text-[#F26446] flex-shrink-0 mt-[0.2rem]" strokeWidth={1.75} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Stack Tags */}
              <div className="flex flex-wrap gap-[0.375rem] pt-[1rem] border-t border-[#EDEAE8]/[0.06]">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="surface-chip inline-flex items-center rounded-[0.375rem] px-[0.5rem] py-[0.1875rem] text-[0.75rem] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle CTA below offers */}
      <div className="flex justify-start mt-[2rem]">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-[0.5rem] text-[0.875rem] font-medium text-[#EDEAE8] hover:text-[#F26446] transition-colors duration-150"
        >
          <span>Discuss a project or engineering role</span>
          <ArrowRight className="w-[1rem] h-[1rem]" strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
