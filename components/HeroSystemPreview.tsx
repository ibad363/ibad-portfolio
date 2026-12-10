"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, Check, Database, Layers, Mail, MessageSquare, ShieldCheck, Server } from "lucide-react";

type PreviewTab = "agents" | "production";

export default function HeroSystemPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("agents");

  return (
    <div className="surface-card rounded-[1rem] overflow-hidden w-full">
      {/* Tab Header */}
      <div className="flex items-center border-b border-[#EDEAE8]/[0.08] bg-[#0C0A0A]/50 p-[0.375rem] gap-[0.375rem]">
        <button
          type="button"
          onClick={() => setActiveTab("agents")}
          className={`flex-1 flex items-center justify-center gap-[0.5rem] px-[0.75rem] py-[0.5rem] rounded-[0.5rem] text-[0.8125rem] font-medium transition-colors duration-150 ${
            activeTab === "agents"
              ? "bg-[#1C1C22] text-[#EDEAE8] border border-[#EDEAE8]/[0.12]"
              : "text-[#8C746E] hover:text-[#EDEAE8] border border-transparent"
          }`}
        >
          <Bot className="w-[0.9375rem] h-[0.9375rem] text-[#F26446]" strokeWidth={1.5} />
          <span>AI Agents & Automation</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("production")}
          className={`flex-1 flex items-center justify-center gap-[0.5rem] px-[0.75rem] py-[0.5rem] rounded-[0.5rem] text-[0.8125rem] font-medium transition-colors duration-150 ${
            activeTab === "production"
              ? "bg-[#1C1C22] text-[#EDEAE8] border border-[#EDEAE8]/[0.12]"
              : "text-[#8C746E] hover:text-[#EDEAE8] border border-transparent"
          }`}
        >
          <Layers className="w-[0.9375rem] h-[0.9375rem] text-[#F26446]" strokeWidth={1.5} />
          <span>Vibe-Code to Prod</span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="p-[1.25rem] sm:p-[1.5rem]">
        {activeTab === "agents" ? (
          <div className="space-y-[1rem]">
            <div className="flex items-center justify-between text-[0.75rem] text-[#8C746E]">
              <span>Example architecture · TaskVault CRM</span>
              <span className="font-mono text-[#B8ABA6]">Multi-channel</span>
            </div>

            {/* Step 1: Inbound Channels */}
            <div className="rounded-[0.625rem] bg-[#1C1C22] border border-[#EDEAE8]/[0.08] p-[0.875rem]">
              <span className="text-[0.6875rem] font-medium text-[#8C746E] block mb-[0.5rem]">
                1. Inbound channels
              </span>
              <div className="flex flex-wrap gap-[0.5rem]">
                <span className="inline-flex items-center gap-[0.375rem] px-[0.625rem] py-[0.25rem] rounded-[0.375rem] bg-[#130D0F] border border-[#EDEAE8]/[0.08] text-[0.75rem] text-[#EDEAE8]">
                  <Mail className="w-[0.8125rem] h-[0.8125rem] text-[#B8ABA6]" strokeWidth={1.5} />
                  Gmail
                </span>
                <span className="inline-flex items-center gap-[0.375rem] px-[0.625rem] py-[0.25rem] rounded-[0.375rem] bg-[#130D0F] border border-[#EDEAE8]/[0.08] text-[0.75rem] text-[#EDEAE8]">
                  <MessageSquare className="w-[0.8125rem] h-[0.8125rem] text-[#B8ABA6]" strokeWidth={1.5} />
                  WhatsApp
                </span>
                <span className="inline-flex items-center gap-[0.375rem] px-[0.625rem] py-[0.25rem] rounded-[0.375rem] bg-[#130D0F] border border-[#EDEAE8]/[0.08] text-[0.75rem] text-[#EDEAE8]">
                  Web Forms
                </span>
              </div>
            </div>

            {/* Step 2: Routing & Grounded Reasoning */}
            <div className="rounded-[0.625rem] bg-[#1C1C22] border border-[#EDEAE8]/[0.08] p-[0.875rem]">
              <span className="text-[0.6875rem] font-medium text-[#8C746E] block mb-[0.5rem]">
                2. Routing & grounded retrieval
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-[0.5rem]">
                <div className="flex items-center gap-[0.5rem] px-[0.625rem] py-[0.375rem] rounded-[0.375rem] bg-[#130D0F] border border-[#EDEAE8]/[0.08] text-[0.75rem] text-[#EDEAE8]">
                  <Server className="w-[0.875rem] h-[0.875rem] text-[#F26446] flex-shrink-0" strokeWidth={1.5} />
                  <span>Kafka + FastAPI</span>
                </div>
                <div className="flex items-center gap-[0.5rem] px-[0.625rem] py-[0.375rem] rounded-[0.375rem] bg-[#130D0F] border border-[#EDEAE8]/[0.08] text-[0.75rem] text-[#EDEAE8]">
                  <Database className="w-[0.875rem] h-[0.875rem] text-[#F26446] flex-shrink-0" strokeWidth={1.5} />
                  <span>PostgreSQL + pgvector</span>
                </div>
              </div>
            </div>

            {/* Step 3: Safe Execution */}
            <div className="rounded-[0.625rem] bg-[#1C1C22] border border-[#EDEAE8]/[0.08] p-[0.875rem] flex items-center justify-between gap-[0.75rem]">
              <div>
                <span className="text-[0.6875rem] font-medium text-[#8C746E] block">
                  3. Verified output
                </span>
                <p className="text-[0.8125rem] text-[#EDEAE8] mt-[0.125rem]">
                  OpenAI Agents SDK dispatches grounded reply or escalates ticket
                </p>
              </div>
            </div>

            <div className="pt-[0.25rem] flex justify-end">
              <a
                href="https://github.com/ibad363/TaskVault-CRM-Multi-Channel-AI-Customer-Support-Agent"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-[0.375rem] text-[0.75rem] font-medium text-[#B8ABA6] hover:text-[#F26446] transition-colors duration-150"
              >
                <span>Inspect TaskVault CRM on GitHub</span>
                <ArrowUpRight className="w-[0.875rem] h-[0.875rem]" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        ) : (
          <div className="space-y-[1rem]">
            <div className="flex items-center justify-between text-[0.75rem] text-[#8C746E]">
              <span>Production hardening checklist</span>
              <span className="font-mono text-[#B8ABA6]">Next.js / SaaS</span>
            </div>

            <div className="space-y-[0.5rem]">
              {[
                {
                  title: "Prototype audit & cleanup",
                  detail: "Structure Cursor, Lovable, Bolt, or v0 code into typed TypeScript",
                },
                {
                  title: "Auth & security hardening",
                  detail: "Protected routes, session validation, and role-based access",
                },
                {
                  title: "Database architecture",
                  detail: "Normalized PostgreSQL / MongoDB schemas and API validation",
                },
                {
                  title: "Production deployment",
                  detail: "Environment configuration, error handling, and Vercel release",
                },
              ].map((step) => (
                <div
                  key={step.title}
                  className="flex items-start gap-[0.625rem] rounded-[0.625rem] bg-[#1C1C22] border border-[#EDEAE8]/[0.08] p-[0.75rem]"
                >
                  <div className="w-[1.25rem] h-[1.25rem] rounded-[0.375rem] bg-[#130D0F] border border-[#F26446]/40 flex items-center justify-center flex-shrink-0 mt-[0.125rem]">
                    <Check className="w-[0.75rem] h-[0.75rem] text-[#F26446]" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[0.8125rem] font-semibold text-[#EDEAE8] leading-snug">
                      {step.title}
                    </p>
                    <p className="text-[0.75rem] text-[#8C746E] mt-[0.125rem]">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-[0.25rem] flex justify-end">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-[0.375rem] text-[0.75rem] font-medium text-[#B8ABA6] hover:text-[#F26446] transition-colors duration-150"
              >
                <span>See live client systems</span>
                <ArrowUpRight className="w-[0.875rem] h-[0.875rem]" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
