"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ADVISORY_PILLARS, ENGAGEMENT_MODELS } from "@/data/portfolio";
import {
  DividerLine,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { EASE_EXECUTIVE } from "@/lib/motion";

export default function ServicesPage() {
  return (
    <div className="bg-[#F8F8F6]">
      {/* Page Header */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-24 md:pb-20">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EXECUTIVE }}
          className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A] mb-4"
        >
          Advisory &amp; Architecture
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_EXECUTIVE }}
          className="text-4xl md:text-5xl font-semibold tracking-tight text-[#111111] max-w-3xl leading-[1.1]"
        >
          Executive consulting built around measurable business outcomes.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_EXECUTIVE }}
          className="mt-6 text-lg text-[#52525B] max-w-2xl leading-relaxed"
        >
          I work directly with founders, COOs, and engineering leaders as a Fractional CTO, AI Workflow Architect, or Principal Systems Consultant through WorksNet Tech Innovation.
        </motion.p>
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <DividerLine />
      </div>

      {/* Four Advisory Pillars */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <StaggerGroup className="space-y-6">
          {ADVISORY_PILLARS.map((pillar) => (
            <StaggerItem key={pillar.code}>
              <div className="border border-[#E4E4E7] bg-white p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 hover:border-[#111111] transition-colors duration-300">
                <div className="lg:col-span-5 space-y-3">
                  <span className="text-xs font-mono text-[#1E3A8A]">
                    PRACTICE {pillar.code}
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight text-[#111111]">
                    {pillar.title}
                  </h2>
                  <p className="text-sm font-medium text-[#52525B]">
                    {pillar.tagline}
                  </p>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <p className="text-sm md:text-base text-[#52525B] leading-relaxed">
                    {pillar.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E4E4E7]">
                    {pillar.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#111111]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Engagement Models */}
      <section className="bg-white border-t border-[#E4E4E7]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <Reveal className="space-y-3 max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
              How We Work Together
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111111]">
              Structured Engagement Models
            </h2>
            <p className="text-sm text-[#52525B]">
              Clear scope, transparent Git-linked execution, and zero agency bloat.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ENGAGEMENT_MODELS.map((model) => (
              <StaggerItem key={model.name}>
                <div className="h-full border border-[#E4E4E7] bg-[#F8F8F6] p-8 flex flex-col justify-between hover:border-[#111111] hover:bg-white transition-all duration-300">
                  <div>
                    <p className="text-xs font-mono text-[#1E3A8A] uppercase tracking-wider">
                      {model.cadence}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-[#111111]">
                      {model.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                      {model.idealFor}
                    </p>

                    <ul className="mt-6 pt-6 border-t border-[#E4E4E7] space-y-2.5">
                      {model.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-start gap-2 text-xs text-[#111111]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/contact?model=${encodeURIComponent(model.name)}`}
                    className="mt-8 inline-flex items-center justify-between w-full px-4 py-3 bg-[#111111] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#1E3A8A] transition-colors"
                  >
                    <span>Request Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </div>
  );
}
