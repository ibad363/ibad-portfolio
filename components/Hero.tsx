import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { RESUME_DATA } from "../app/data/resume-data";
import HeroSystemPreview from "./HeroSystemPreview";

export default function Hero() {
  return (
    <section className="min-h-[calc(100vh-4rem)] flex items-center py-[2.5rem] sm:py-[3.5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto">
      <div className="animate-fade-in-up w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-[2.5rem] lg:gap-[3rem]">

        {/* ── Left Column: Avatar + Problem-First Messaging ────────────── */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start gap-[1.25rem] text-center lg:text-left">

          {/* Compact Avatar + Name + Role Tag */}
          <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-[0.75rem]">
            <div className="relative w-[3rem] h-[3rem] rounded-full overflow-hidden border border-[#EDEAE8]/[0.18] bg-[#130D0F] flex-shrink-0">
              <Image
                src={RESUME_DATA.profilePicPath}
                alt={RESUME_DATA.name}
                fill
                priority
                className="object-cover"
              />
            </div>
            <div className="flex flex-col items-start text-left">
              <div className="flex items-center gap-[0.5rem]">
                <span className="text-[0.9375rem] font-semibold text-[#EDEAE8]">
                  {RESUME_DATA.name}
                </span>
                <span className="surface-chip px-[0.5rem] py-[0.125rem] rounded-[0.375rem] text-[0.75rem] font-medium text-[#EDEAE8]">
                  {RESUME_DATA.role}
                </span>
              </div>
              <span className="inline-flex items-center gap-[0.3rem] text-[0.75rem] text-[#8C746E] mt-[0.125rem]">
                <MapPin className="w-[0.8125rem] h-[0.8125rem] text-[#8C746E] flex-shrink-0" strokeWidth={1.5} />
                {RESUME_DATA.location}
              </span>
            </div>
          </div>

          {/* Primary Headline */}
          <h1 className="text-[2rem] sm:text-[2.5rem] lg:text-[2.875rem] font-semibold tracking-tight leading-[1.14] text-[#EDEAE8] max-w-[40rem]">
            {RESUME_DATA.heroHeadline}
          </h1>

          {/* Sub-line */}
          <p className="text-[#B8ABA6] text-[1rem] sm:text-[1.0625rem] leading-[1.6] max-w-[36rem]">
            {RESUME_DATA.heroSubline}
          </p>

          {/* Subtle Availability Line */}
          <div className="status-badge inline-flex items-center gap-[0.5rem] rounded-[0.5rem] px-[0.75rem] py-[0.375rem] text-[0.8125rem]">
            <span className="w-[0.4375rem] h-[0.4375rem] rounded-full bg-emerald-500 flex-shrink-0" />
            <span>{RESUME_DATA.heroAvailability}</span>
          </div>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center gap-[0.75rem] justify-center lg:justify-start pt-[0.25rem]">
            <Link
              href="/#projects"
              className="btn-primary px-[1.25rem] py-[0.625rem] text-[0.875rem] inline-flex items-center justify-center gap-[0.5rem] rounded-[0.5rem]"
            >
              <span>View Selected Work</span>
              <ArrowRight className="w-[1rem] h-[1rem]" strokeWidth={1.75} />
            </Link>
            <Link
              href="/#contact"
              className="btn-ghost"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* ── Right Column: Interactive 2-Tab System Preview ──────────── */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <HeroSystemPreview />
        </div>

      </div>
    </section>
  );
}
