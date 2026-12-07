"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  ADVISORY_PILLARS,
  ENGAGEMENTS,
  IMPACT_METRICS,
} from "@/data/portfolio";
import {
  AnimatedCounter,
  DividerLine,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { WorkflowVisualizer } from "@/components/WorkflowVisualizer";
import { EASE_EXECUTIVE } from "@/lib/motion";

const FEATURED_SLUGS = [
  "worksnet-tech-innovation",
  "slooze-supply-chain",
  "high-scale-iot-etl",
];

export default function HomePage() {
  const featured = ENGAGEMENTS.filter((e) => FEATURED_SLUGS.includes(e.slug));

  return (
    <div className="bg-[#F8F8F6]">
      {/* Executive Hero — Zero Face Photo, Pure Architectural Authority */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-20 md:pt-28 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_EXECUTIVE }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-[#E4E4E7] bg-white text-xs font-mono uppercase tracking-widest text-[#52525B] mb-8"
        >
          <span className="w-2 h-2 bg-[#1E3A8A] animate-pulse" />
          <span>Fractional CTO · AI &amp; Automation Practice</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE_EXECUTIVE }}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#111111] leading-[1.08] max-w-4xl"
        >
          Architecting Agentic AI, Custom Workflows &amp; Scalable Systems.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE_EXECUTIVE }}
          className="mt-7 text-lg md:text-xl text-[#52525B] max-w-2xl leading-relaxed"
        >
          I&apos;m <span className="text-[#111111] font-medium">Mohit Gupta</span>—2x founder, Fractional CTO, and Founder &amp; CEO of WorksNet Tech Innovation. I partner with leadership teams to turn fragmented operations and legacy bottlenecks into measurable, production-grade software.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: EASE_EXECUTIVE }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#111111] text-white text-sm font-medium hover:bg-[#1E3A8A] transition-colors duration-200"
          >
            <span>Discuss an Engagement</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border border-[#E4E4E7] text-[#111111] text-sm font-medium hover:border-[#111111] transition-colors duration-200"
          >
            <span>Explore Case Studies</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>

      {/* Measured Impact Strip */}
      <section className="border-y border-[#E4E4E7] bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4E4E7]">
            {IMPACT_METRICS.map((metric) => (
              <StaggerItem key={metric.label} className="py-10 sm:px-6 first:pl-0 last:pr-0">
                <p className="text-4xl md:text-5xl font-semibold tracking-tight text-[#111111]">
                  <AnimatedCounter
                    value={metric.value}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </p>
                <p className="mt-2 text-sm font-medium text-[#111111]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-[#71717A] leading-relaxed">
                  {metric.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Agentic AI & Custom Workflow Architecture */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-24">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
              01 · Agentic AI &amp; Automation
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#111111]">
              Make AI work around the business—not the other way around.
            </h2>
          </div>
          <Link
            href="/approach"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#1E3A8A] transition-colors shrink-0"
          >
            <span>Read Architecture Philosophy</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <WorkflowVisualizer />
        </Reveal>
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <DividerLine />
      </div>

      {/* Advisory Pillars */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-24">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
              02 · Advisory Practice
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#111111]">
              Executive technical ownership from 0-to-1 to enterprise scale.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#1E3A8A] transition-colors shrink-0"
          >
            <span>View Engagement Models</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ADVISORY_PILLARS.map((pillar) => (
            <StaggerItem key={pillar.code}>
              <div className="h-full border border-[#E4E4E7] bg-white p-8 flex flex-col justify-between hover:border-[#111111] transition-colors duration-300">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono text-[#1E3A8A]">
                      PILLAR {pillar.code}
                    </span>
                    <span className="w-1.5 h-1.5 bg-[#E4E4E7]" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <ul className="mt-6 pt-6 border-t border-[#E4E4E7] space-y-2">
                  {pillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[#52525B]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Selected Executive Engagements */}
      <section className="bg-white border-t border-[#E4E4E7]">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
                03 · Selected Engagements
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#111111]">
                Proven outcomes across AI, SaaS, and high-throughput systems.
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111111] hover:text-[#1E3A8A] transition-colors shrink-0"
            >
              <span>All 8 Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featured.map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  href={`/work#${item.slug}`}
                  className="group h-full border border-[#E4E4E7] bg-[#F8F8F6] p-7 flex flex-col justify-between hover:bg-white hover:border-[#111111] transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#71717A] mb-4">
                      <span>{item.category}</span>
                      <span>{item.period}</span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-[#111111] group-hover:text-[#1E3A8A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-[#52525B]">
                      {item.role}
                    </p>
                    <p className="mt-4 text-sm text-[#52525B] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E4E4E7] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#111111]">
                      {item.headlineMetric}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#111111] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Executive CTA Band */}
      <section className="border-t border-[#E4E4E7] bg-[#F8F8F6]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <Reveal className="border border-[#111111] bg-white p-8 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
                Direct Engagement
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#111111]">
                Need senior technical ownership without a 6-month hiring cycle?
              </h2>
              <p className="text-sm text-[#52525B] leading-relaxed">
                Whether you are automating core business workflows with AI agents, rescuing a slow legacy platform, or launching a multi-tenant SaaS from 0-to-1—let&apos;s align on scope and outcomes.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-4 bg-[#111111] text-white text-sm font-medium hover:bg-[#1E3A8A] transition-colors duration-200 shrink-0"
            >
              <span>Schedule a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
