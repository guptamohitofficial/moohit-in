"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { ENGAGEMENTS, type Engagement } from "@/data/portfolio";
import { DividerLine, Reveal } from "@/components/MotionPrimitives";
import { EASE_EXECUTIVE } from "@/lib/motion";

const CATEGORIES = [
  "All",
  "AI & Automation",
  "Enterprise & SaaS",
  "Ventures",
  "IoT & Real-Time",
] as const;

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedId, setExpandedId] = useState<string>("worksnet");

  const filtered: Engagement[] =
    selectedCategory === "All"
      ? ENGAGEMENTS
      : ENGAGEMENTS.filter((item) => item.category === selectedCategory);

  return (
    <div className="bg-[#F8F8F6]">
      {/* Header */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-16">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EXECUTIVE }}
          className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A] mb-4"
        >
          Engagements &amp; Ventures
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_EXECUTIVE }}
          className="text-4xl md:text-5xl font-semibold tracking-tight text-[#111111] max-w-3xl leading-[1.1]"
        >
          Systems architected, teams led, and measurable outcomes delivered.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_EXECUTIVE }}
          className="mt-6 text-lg text-[#52525B] max-w-2xl leading-relaxed"
        >
          Selected advisory engagements, 2x founder ventures, and high-scale platform architectures across AI, EdTech, Eldercare, IoT telemetry, and enterprise SaaS.
        </motion.p>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-colors duration-200 ${
                  isActive
                    ? "border-[#111111] text-white"
                    : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#111111] hover:text-[#111111]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ duration: 0.3, ease: EASE_EXECUTIVE }}
                    className="absolute inset-0 bg-[#111111] -z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <DividerLine />
      </div>

      {/* Case Studies List */}
      <section className="max-w-6xl mx-auto px-6 py-14 md:py-20 space-y-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => {
            const isExpanded = expandedId === item.id;

            return (
              <motion.article
                key={item.id}
                id={item.slug}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: EASE_EXECUTIVE }}
                className="border border-[#E4E4E7] bg-white hover:border-[#111111] transition-colors duration-300"
              >
                <div
                  onClick={() => setExpandedId(isExpanded ? "" : item.id)}
                  className="p-7 md:p-9 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#71717A]">
                      <span className="text-[#1E3A8A] font-medium">
                        {item.category}
                      </span>
                      <span>·</span>
                      <span>{item.role}</span>
                      <span>·</span>
                      <span>{item.period}</span>
                    </div>
                    <h2 className="text-2xl font-semibold tracking-tight text-[#111111]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#52525B] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between md:flex-col md:items-end gap-3 shrink-0">
                    <span className="px-3 py-1.5 bg-[#F8F8F6] border border-[#E4E4E7] text-xs font-mono font-medium text-[#111111]">
                      {item.headlineMetric}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[#52525B]">
                      <span>{isExpanded ? "Collapse" : "Architecture"}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE_EXECUTIVE }}
                      className="overflow-hidden border-t border-[#E4E4E7] bg-[#FAFAFA]"
                    >
                      <div className="p-7 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-4 space-y-3">
                          <p className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
                            The Challenge
                          </p>
                          <p className="text-sm text-[#52525B] leading-relaxed">
                            {item.challenge}
                          </p>
                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 pt-2 text-xs font-mono text-[#1E3A8A] hover:underline"
                            >
                              <span>Visit Platform</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>

                        <div className="lg:col-span-4 space-y-3">
                          <p className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
                            Architecture &amp; Execution
                          </p>
                          <ul className="space-y-2.5 text-sm text-[#111111]">
                            {item.architecture.map((point) => (
                              <li key={point} className="leading-relaxed pl-3 border-l border-[#E4E4E7]">
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-4 space-y-4">
                          <div className="space-y-2">
                            <p className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
                              Measured Outcomes
                            </p>
                            <ul className="space-y-2 text-sm font-medium text-[#111111]">
                              {item.outcomes.map((out) => (
                                <li key={out} className="leading-relaxed pl-3 border-l-2 border-[#1E3A8A]">
                                  {out}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-3 border-t border-[#E4E4E7]">
                            <p className="text-[11px] font-mono uppercase tracking-widest text-[#71717A] mb-2">
                              Stack
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {item.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2 py-1 text-[11px] font-mono bg-white border border-[#E4E4E7] text-[#52525B]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </AnimatePresence>

        <Reveal className="pt-8 text-center">
          <p className="text-xs font-mono text-[#71717A]">
            Additional freelance &amp; enterprise architecture deliveries across IoT, ETL, AI, and EdTech impacting 2,000,000+ end users.
          </p>
        </Reveal>
      </section>
    </div>
  );
}
