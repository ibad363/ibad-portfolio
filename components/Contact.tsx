"use client";

import { useState } from "react";
import { ArrowUpRight, Briefcase, Check, Copy, ExternalLink, Mail, MapPin, MessageSquare, Wrench } from "lucide-react";
import { BsLinkedin } from "react-icons/bs";
import { RESUME_DATA } from "../app/data/resume-data";

type ContactIntent = "hiring" | "freelance";

export default function Contact() {
  const [intent, setIntent] = useState<ContactIntent>("freelance");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${RESUME_DATA.contact.email}`;
    }
  };

  const whatsappPrefillUrl = `${RESUME_DATA.whatsappUrl}?text=${encodeURIComponent(
    "Hi Ibad, I'd like to discuss an automation or Next.js project."
  )}`;

  const linkedinUrl =
    RESUME_DATA.contact.social.find((s) => s.name === "LinkedIn")?.url ||
    "https://www.linkedin.com/in/ibad363";

  return (
    <section
      className="py-[4rem] sm:py-[5rem] px-[1.5rem] lg:px-[3rem] max-w-[76rem] mx-auto border-t border-[#EDEAE8]/[0.06]"
      id="contact"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[2.5rem] lg:gap-[3.5rem] items-start">

        {/* ── Left Column: Direct Details (5 cols) ───────────────── */}
        <div className="lg:col-span-5 flex flex-col gap-[1.25rem]">
          <div className="flex flex-col items-start gap-[0.5rem]">
            <span className="text-[0.8125rem] font-medium text-[#F26446]">
              Connect
            </span>
            <h2 className="section-heading">Start a Conversation</h2>
          </div>

          <p className="text-[#B8ABA6] text-[0.9375rem] sm:text-[1rem] leading-[1.6]">
            Skip the contact form. Choose what you are reaching out about and connect directly via WhatsApp, LinkedIn, or email.
          </p>

          {/* Direct Info */}
          <div className="space-y-[0.75rem] pt-[0.25rem] text-[0.875rem]">
            <div className="flex items-center gap-[0.625rem] text-[#B8ABA6]">
              <MapPin className="w-[1rem] h-[1rem] text-[#8C746E] flex-shrink-0" strokeWidth={1.5} />
              <span>{RESUME_DATA.location} · Remote Worldwide</span>
            </div>
            <div className="flex items-center gap-[0.625rem] text-[#B8ABA6]">
              <Mail className="w-[1rem] h-[1rem] text-[#8C746E] flex-shrink-0" strokeWidth={1.5} />
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                className="hover:text-[#EDEAE8] transition-colors duration-150"
              >
                {RESUME_DATA.contact.email}
              </a>
            </div>
            <div className="flex items-center gap-[0.625rem] text-[#B8ABA6]">
              <MessageSquare className="w-[1rem] h-[1rem] text-[#8C746E] flex-shrink-0" strokeWidth={1.5} />
              <a
                href={RESUME_DATA.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#EDEAE8] transition-colors duration-150 tabular-nums"
              >
                {RESUME_DATA.phone}
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap gap-[0.5rem] pt-[0.5rem]">
            {RESUME_DATA.contact.social.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex items-center justify-center w-[2.5rem] h-[2.5rem] rounded-[0.5rem]
                  surface-chip text-[#8C746E] hover:text-[#EDEAE8] hover:border-[#EDEAE8]/[0.2]
                  transition-colors duration-150"
              >
                <social.icon className="h-[1.0625rem] w-[1.0625rem]" />
              </a>
            ))}
          </div>
        </div>

        {/* ── Right Column: Interactive Intent Switcher (7 cols) ─── */}
        <div className="lg:col-span-7">
          <div className="surface-card rounded-[1rem] overflow-hidden">
            {/* Intent Toggle Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-[#EDEAE8]/[0.08] bg-[#0C0A0A]/50 p-[0.375rem] gap-[0.375rem]">
              <button
                type="button"
                onClick={() => setIntent("freelance")}
                className={`flex items-center justify-center gap-[0.5rem] px-[1rem] py-[0.625rem] rounded-[0.5rem] text-[0.875rem] font-medium transition-colors duration-150 ${
                  intent === "freelance"
                    ? "bg-[#1C1C22] text-[#EDEAE8] border border-[#EDEAE8]/[0.12]"
                    : "text-[#8C746E] hover:text-[#EDEAE8] border border-transparent"
                }`}
              >
                <Wrench className="w-[1rem] h-[1rem] text-[#F26446]" strokeWidth={1.5} />
                <span>Automation / Next.js Build</span>
              </button>

              <button
                type="button"
                onClick={() => setIntent("hiring")}
                className={`flex items-center justify-center gap-[0.5rem] px-[1rem] py-[0.625rem] rounded-[0.5rem] text-[0.875rem] font-medium transition-colors duration-150 ${
                  intent === "hiring"
                    ? "bg-[#1C1C22] text-[#EDEAE8] border border-[#EDEAE8]/[0.12]"
                    : "text-[#8C746E] hover:text-[#EDEAE8] border border-transparent"
                }`}
              >
                <Briefcase className="w-[1rem] h-[1rem] text-[#F26446]" strokeWidth={1.5} />
                <span>Hiring for a Remote Role</span>
              </button>
            </div>

            {/* Active Intent Panel */}
            <div className="p-[1.5rem] sm:p-[2rem] space-y-[1.5rem]">
              {intent === "freelance" ? (
                <>
                  <div className="space-y-[0.5rem]">
                    <h3 className="text-[1.1875rem] font-semibold text-[#EDEAE8]">
                      Need an AI workflow or production Next.js app
                    </h3>
                    <p className="text-[0.9375rem] text-[#B8ABA6] leading-[1.6]">
                      Message me directly on WhatsApp with a short summary of what you are automating or taking from prototype to production. I reply quickly with clear next steps.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-[0.75rem]">
                    <a
                      href={whatsappPrefillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-[1.25rem] py-[0.625rem] rounded-[0.5rem] text-[0.875rem] inline-flex items-center gap-[0.5rem]"
                    >
                      <MessageSquare className="w-[1rem] h-[1rem]" strokeWidth={1.75} />
                      <span>Chat on WhatsApp</span>
                      <ArrowUpRight className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.75} />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="btn-ghost"
                    >
                      {copied ? (
                        <>
                          <Check className="w-[1rem] h-[1rem] text-emerald-400" strokeWidth={1.75} />
                          <span>Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.5} />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>

                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.625rem] text-[0.875rem] font-medium text-[#B8ABA6] hover:text-[#EDEAE8] transition-colors duration-150"
                    >
                      <BsLinkedin className="w-[0.9375rem] h-[0.9375rem]" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </>
              ) : (
                <>
                  <div className="space-y-[0.5rem]">
                    <h3 className="text-[1.1875rem] font-semibold text-[#EDEAE8]">
                      Evaluating me for an AI or Full-Stack engineering role
                    </h3>
                    <p className="text-[0.9375rem] text-[#B8ABA6] leading-[1.6]">
                      Connect directly on LinkedIn, inspect my CV, or copy my email to schedule a technical chat. Available for remote engineering teams across time zones.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-[0.75rem]">
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary px-[1.25rem] py-[0.625rem] rounded-[0.5rem] text-[0.875rem] inline-flex items-center gap-[0.5rem]"
                    >
                      <BsLinkedin className="w-[0.9375rem] h-[0.9375rem]" />
                      <span>Message on LinkedIn</span>
                      <ArrowUpRight className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.75} />
                    </a>

                    <a
                      href={RESUME_DATA.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost"
                    >
                      <span>View CV</span>
                      <ExternalLink className="w-[0.875rem] h-[0.875rem]" strokeWidth={1.5} />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-[0.375rem] px-[0.75rem] py-[0.625rem] text-[0.875rem] font-medium text-[#B8ABA6] hover:text-[#EDEAE8] transition-colors duration-150"
                    >
                      {copied ? (
                        <>
                          <Check className="w-[1rem] h-[1rem] text-emerald-400" strokeWidth={1.75} />
                          <span className="text-emerald-400">Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-[0.9375rem] h-[0.9375rem]" strokeWidth={1.5} />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
