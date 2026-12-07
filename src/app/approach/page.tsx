"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TECH_MATRIX } from "@/data/portfolio";
import {
  DividerLine,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { EASE_EXECUTIVE } from "@/lib/motion";

const OPERATING_PRINCIPLES = [
  {
    index: "01",
    title: "Clarity Before Execution",
    body: "Before writing a single line of code or deploying an AI agent, I separate the underlying business objective from surface-level tech trends. Direct alignment prevents months of wasted engineering cycles.",
  },
  {
    index: "02",
    title: "Connect Intelligence to Real Workflows",
    body: "Enterprise AI is not measured by how sophisticated a model looks—it is measured by what the organization accomplishes with it. Agents only deliver ROI when wired into real databases, permissions, and human oversight.",
  },
  {
    index: "03",
    title: "Speed Without Fragility",
    body: "Delivering in weeks what previously took months requires disciplined Low-Level Design, modular microservice boundaries, automated testing (TDD/BDD/ATDD), and zero-friction CI/CD pipelines.",
  },
  {
    index: "04",
    title: "High-Ownership Partnership",
    body: "As a 2x founder and consultant, I operate with owner-level accountability—owning outcomes, mentoring teams of 4–15+ engineers, and communicating transparently without corporate fluff.",
  },
];

const AI_PERSPECTIVES = [
  {
    topic: "Agentic AI & Bounded Autonomy",
    insight:
      "Not every business needs an autonomous agent for every task. The real leverage comes from specialized agents operating within defined permissions, error-recovery paths, and human-in-the-loop checkpoints.",
  },
  {
    topic: "60-Day Operational Context",
    insight:
      "Moving beyond stateless chatbots means giving AI systems persistent memory across customer history, CRM records, and internal tools—turning reactive support into proactive execution.",
  },
  {
    topic: "Measuring Real ROI",
    insight:
      "AI adoption is easy to measure by licenses purchased; impact is measured by processing time reduced, error rates dropped, and engineering or operational hours returned to the business.",
  },
];

export default function ApproachPage() {
  return (
    <div className="bg-[#F8F8F6]">
      {/* Header */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-24 md:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EXECUTIVE }}
          className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A] mb-4"
        >
          Operating Philosophy &amp; Stack
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_EXECUTIVE }}
          className="text-4xl md:text-5xl font-semibold tracking-tight text-[#111111] max-w-3xl leading-[1.1]"
        >
          How I think, architect, and lead technical execution.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_EXECUTIVE }}
          className="mt-6 text-lg text-[#52525B] max-w-2xl leading-relaxed"
        >
          Direct, outcome-driven, and systems-minded. Built on 4+ years of founding startups, leading engineering teams, and shipping production platforms across industries.
        </motion.p>
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <DividerLine />
      </div>

      {/* Operating Principles */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <Reveal className="mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
            Working Style
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#111111]">
            Operating Principles
          </h2>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OPERATING_PRINCIPLES.map((item) => (
            <StaggerItem key={item.index}>
              <div className="h-full border border-[#E4E4E7] bg-white p-8 space-y-3 hover:border-[#111111] transition-colors duration-300">
                <span className="text-xs font-mono text-[#1E3A8A]">
                  {item.index}
                </span>
                <h3 className="text-xl font-semibold text-[#111111]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {item.body}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* AI Thought Leadership */}
      <section className="bg-white border-y border-[#E4E4E7]">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
          <Reveal className="mb-10 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
              Enterprise AI Perspective
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#111111]">
              From Experimentation to Production Execution
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {AI_PERSPECTIVES.map((item) => (
              <StaggerItem key={item.topic}>
                <div className="h-full border border-[#E4E4E7] bg-[#F8F8F6] p-7 space-y-3">
                  <h3 className="text-base font-semibold text-[#111111]">
                    {item.topic}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {item.insight}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Technical Stack Matrix */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <Reveal className="mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
            Production Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#111111]">
            Technical Stack &amp; Infrastructure
          </h2>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TECH_MATRIX.map((group) => (
            <StaggerItem key={group.domain}>
              <div className="h-full border border-[#E4E4E7] bg-white p-7 space-y-4">
                <p className="text-xs font-mono uppercase tracking-widest text-[#111111] border-b border-[#E4E4E7] pb-3">
                  {group.domain}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-xs font-mono bg-[#F8F8F6] border border-[#E4E4E7] text-[#111111]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Credentials & Background Note */}
        <Reveal className="mt-10 border border-[#E4E4E7] bg-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
              Foundations
            </p>
            <p className="text-sm text-[#111111] font-medium">
              B.Tech in Computer Science Engineering · Red Hat Certified Engineer (RHCE) &amp; System Administrator (RHCSA)
            </p>
            <p className="text-xs text-[#52525B]">
              Languages: English (Professional) · Hindi (Native)
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#1E3A8A] transition-colors shrink-0"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
