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
      className="relative overflow-hidden py-[4rem] sm:py-[5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto"
      id="services"
    >
      {/* Subtle Ambient Glow */}
      <div className="glow-orb w-[22rem] h-[22rem] theme-glow-orb-2 -top-[4rem] -left-[4rem] opacity-20 pointer-events-none" />

      {/* Section Header */}
      <div className="relative z-10 flex flex-col items-center gap-[0.75rem] mb-[3rem] text-center">
        <span className="theme-badge px-[0.875rem] py-[0.3rem] rounded-full text-[0.75rem] font-semibold tracking-wider uppercase">
          Core Offers
        </span>
        <h2 className="section-heading text-center">How I Can Help</h2>
        <div className="w-[3rem] h-[0.1875rem] rounded-full section-divider" />
        <p className="text-zinc-400 text-center max-w-[38rem] text-[0.9375rem] sm:text-[1rem] leading-[1.6] mt-[0.25rem]">
          Focused engineering support for teams automating internal operations or shipping Next.js products to production.
        </p>
      </div>

      {/* 2 Core Offer Cards */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-[1.5rem] lg:gap-[2rem]">
        {RESUME_DATA.services.map((service) => {
          const Icon = OFFER_ICONS[service.id as keyof typeof OFFER_ICONS] || Bot;
          return (
            <div
              key={service.id}
              className="group relative overflow-hidden glass-card rounded-[1.25rem] p-[1.75rem] sm:p-[2.25rem] flex flex-col gap-[1.25rem]
                border-white/[0.1] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]
                transition-all duration-200 hover:-translate-y-0.5 text-left"
            >
              {/* Top accent line on hover */}
              <div className="absolute top-0 inset-x-0 h-[0.125rem] rounded-t-[1.25rem] section-divider scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Icon + Title */}
              <div className="flex items-start gap-[1rem]">
                <div className="w-[2.75rem] h-[2.75rem] rounded-[0.75rem] stat-icon-box border flex items-center justify-center flex-shrink-0">
                  <Icon className="w-[1.25rem] h-[1.25rem] stat-icon-color" />
                </div>
                <div>
                  <h3 className="text-[1.1875rem] sm:text-[1.25rem] font-bold text-white leading-snug">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-[0.9375rem] text-zinc-300 leading-[1.6]">
                {service.description}
              </p>

              {/* Deliverables */}
              <ul className="space-y-[0.625rem] pt-[0.25rem] flex-1">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-[0.625rem] text-[0.875rem] text-zinc-300 leading-[1.5]"
                  >
                    <Check className="w-[1rem] h-[1rem] text-emerald-400 flex-shrink-0 mt-[0.2rem]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Stack Tags */}
              <div className="flex flex-wrap gap-[0.5rem] pt-[0.75rem] border-t border-white/[0.06]">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="theme-pill inline-flex items-center rounded-full px-[0.625rem] py-[0.1875rem] text-[0.6875rem] font-semibold tracking-wide"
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
      <div className="relative z-10 flex justify-center mt-[2.5rem]">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-[0.5rem] text-[0.875rem] font-semibold text-zinc-300 hover:text-white transition-colors"
        >
          <span>Discuss a project or engineering role</span>
          <ArrowRight className="w-[1rem] h-[1rem]" />
        </Link>
      </div>
    </section>
  );
}
