import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { RESUME_DATA } from "../app/data/resume-data";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-4.5rem)] flex items-center py-[2.5rem] sm:py-[3rem] lg:py-[3.5rem] px-[1.5rem] sm:px-[2rem] lg:px-[3rem] max-w-[76rem] mx-auto">
      {/* Subtle Ambient Glow */}
      <div className="glow-orb w-[24rem] h-[24rem] theme-glow-orb-1 -top-[6rem] -left-[6rem] opacity-30" />
      <div className="glow-orb w-[20rem] h-[20rem] theme-glow-orb-2 top-[2rem] -right-[4rem] opacity-20" />

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-[2.5rem] lg:gap-[3rem]">

        {/* ── Left Column: Problem-First Messaging & Dual Availability ── */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start gap-[1.25rem] sm:gap-[1.5rem] text-center lg:text-left">

          {/* Tag + Location */}
          <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-[0.625rem]">
            <span className="theme-pill px-[0.75rem] py-[0.25rem] rounded-full text-[0.75rem] font-semibold tracking-wide">
              {RESUME_DATA.role}
            </span>
            <span className="inline-flex items-center gap-[0.3rem] text-[0.8125rem] font-medium text-zinc-400">
              <MapPin className="w-[0.875rem] h-[0.875rem] text-zinc-400 flex-shrink-0" />
              {RESUME_DATA.location}
            </span>
          </div>

          {/* Primary Headline */}
          <h1 className="text-[2rem] sm:text-[2.625rem] lg:text-[3.125rem] font-extrabold tracking-tight leading-[1.12] text-white max-w-[42rem]">
            {RESUME_DATA.heroHeadline}
          </h1>

          {/* Sub-line */}
          <p className="text-zinc-300 text-[1rem] sm:text-[1.125rem] leading-[1.6] max-w-[38rem]">
            {RESUME_DATA.heroSubline}
          </p>

          {/* Subtle Availability Line */}
          <div className="inline-flex items-center gap-[0.5rem] rounded-full px-[0.875rem] py-[0.375rem] text-[0.75rem] sm:text-[0.8125rem] font-medium theme-badge">
            <span className="relative flex h-[0.5rem] w-[0.5rem] flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-[0.5rem] w-[0.5rem] bg-emerald-400" />
            </span>
            <span>{RESUME_DATA.heroAvailability}</span>
          </div>

          {/* Simple Primary CTAs */}
          <div className="flex flex-wrap items-center gap-[0.875rem] justify-center lg:justify-start pt-[0.25rem]">
            <Link
              href="/#projects"
              className="btn-primary px-[1.5rem] py-[0.75rem] text-[0.875rem] inline-flex items-center justify-center gap-[0.5rem] rounded-[0.75rem]"
            >
              <span>View Selected Work</span>
              <ArrowRight className="w-[1rem] h-[1rem]" />
            </Link>
            <Link
              href="/#contact"
              className="btn-ghost px-[1.5rem] py-[0.75rem] text-[0.875rem] inline-flex items-center justify-center rounded-[0.75rem]"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* ── Right Column: Clean Portrait ────────────────────────────── */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-[15rem] h-[15rem] sm:w-[17.5rem] sm:h-[17.5rem] lg:w-[20.5rem] lg:h-[20.5rem]">
            {/* Subtle glow halo */}
            <div className="absolute inset-0 rounded-full theme-photo-glow blur-2xl scale-105" />

            {/* Circular Border */}
            <div className="relative p-[0.1875rem] rounded-full theme-photo-border w-full h-full shadow-2xl">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-zinc-950">
                <Image
                  src={RESUME_DATA.profilePicPath}
                  alt={RESUME_DATA.name}
                  fill
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
