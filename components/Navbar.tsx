"use client";

import Link from "next/link";
import { ExternalLink, Menu, X } from "lucide-react";
import { RESUME_DATA } from "../app/data/resume-data";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Connect", href: "/#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#0C0A0A]/95 border-b border-[#EDEAE8]/[0.08]"
          : "bg-[#0C0A0A] border-b border-transparent"
      }`}
    >
      <header className="flex items-center justify-between gap-[1rem] px-[1.5rem] lg:px-[3rem] h-[4rem] mx-auto max-w-[76rem]">
        {/* Quiet Wordmark */}
        <Link href="/" className="flex-shrink-0 text-[1.0625rem] font-semibold tracking-tight text-[#EDEAE8]">
          Ibad<span className="text-[#F26446]">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-[0.25rem]">
          {NAV_ITEMS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="px-[0.625rem] py-[0.375rem] text-[0.875rem] text-[#8C746E] hover:text-[#EDEAE8] rounded-[0.375rem] transition-colors duration-150 whitespace-nowrap"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Quiet Link + Single Primary Button */}
        <div className="hidden md:flex items-center gap-[1rem] flex-shrink-0">
          <a
            href={RESUME_DATA.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[0.875rem] font-medium text-[#B8ABA6] hover:text-[#EDEAE8] transition-colors duration-150"
          >
            WhatsApp
          </a>
          <a
            href={RESUME_DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-[0.8125rem] py-[0.4375rem] px-[1rem] inline-flex items-center gap-[0.375rem] rounded-[0.5rem]"
          >
            <span>View CV</span>
            <ExternalLink className="w-[0.875rem] h-[0.875rem]" strokeWidth={1.75} />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-[0.5rem] rounded-[0.5rem] text-[#EDEAE8] hover:bg-[#1C1C22] transition-colors duration-150"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <X className="w-[1.25rem] h-[1.25rem]" strokeWidth={1.5} />
          ) : (
            <Menu className="w-[1.25rem] h-[1.25rem]" strokeWidth={1.5} />
          )}
        </button>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0C0A0A] border-b border-[#EDEAE8]/[0.08]">
          <nav className="flex flex-col px-[1.5rem] py-[1rem] gap-[0.25rem]">
            {NAV_ITEMS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-[0.875rem] text-[#B8ABA6] hover:text-[#EDEAE8] hover:bg-[#1C1C22] px-[0.75rem] py-[0.5rem] rounded-[0.5rem] transition-colors duration-150"
              >
                {label}
              </Link>
            ))}
            <div className="flex items-center justify-between gap-[0.75rem] mt-[0.75rem] pt-[0.75rem] border-t border-[#EDEAE8]/[0.08]">
              <a
                href={RESUME_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.875rem] font-medium text-[#B8ABA6] hover:text-[#EDEAE8] px-[0.5rem] py-[0.5rem]"
              >
                WhatsApp
              </a>
              <a
                href={RESUME_DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-[0.875rem] py-[0.5rem] px-[1.125rem] inline-flex items-center justify-center gap-[0.375rem] rounded-[0.5rem]"
              >
                <span>View CV</span>
                <ExternalLink className="w-[0.875rem] h-[0.875rem]" strokeWidth={1.75} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

export default Navbar;
