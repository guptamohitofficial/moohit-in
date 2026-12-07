"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { EASE_EXECUTIVE, VIEWPORT_DEFAULT } from "@/lib/motion";

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white border-t border-[#27272A]">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#27272A]">
          {/* Principal Portrait + Executive Summary (Bottom Footer Only) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_DEFAULT}
            transition={{ duration: 0.6, ease: EASE_EXECUTIVE }}
            className="lg:col-span-6 flex flex-col sm:flex-row items-start gap-6"
          >
            <div className="relative w-28 h-32 sm:w-32 sm:h-36 shrink-0 overflow-hidden border border-[#27272A] bg-[#18181B] group">
              <Image
                src="/images/mohit-gupta.jpg"
                alt="Mohit Gupta, Fractional CTO & Technology Consultant"
                fill
                className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500 ease-out group-hover:scale-105"
                sizes="128px"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A1A1AA]">
                <span className="w-1.5 h-1.5 bg-[#1E3A8A] inline-block" />
                <span>Principal Consultant</span>
              </div>
              <h2 className="text-xl font-semibold tracking-tight text-white">
                {SITE_META.name}
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-md">
                {SITE_META.title}. Founder & CEO at {SITE_META.company}. Partnering with founders and executive teams to architect AI agents, automated workflows, and scalable SaaS platforms.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-mono text-[#D4D4D8]">
                <a
                  href={`mailto:${SITE_META.businessEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#A1A1AA]" />
                  <span>{SITE_META.businessEmail}</span>
                </a>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#A1A1AA]" />
                  <span>{SITE_META.email}</span>
                </a>
                <a
                  href={`tel:${SITE_META.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A1A1AA]" />
                  <span>{SITE_META.phone}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Navigation Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
                Practice
              </p>
              <ul className="space-y-2.5 text-sm text-[#D4D4D8]">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    Advisory & Services
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-white transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/approach" className="hover:text-white transition-colors">
                    Approach & Stack
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
                Connect
              </p>
              <ul className="space-y-2.5 text-sm text-[#D4D4D8]">
                <li>
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_META.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_META.businessEmail}`}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>WorksNet</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#71717A]">
                Engage
              </p>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                Available for Fractional CTO retainers, AI workflow audits, and architecture sprints.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono uppercase tracking-wider bg-white text-[#111111] hover:bg-[#1E3A8A] hover:text-white transition-colors duration-200"
              >
                <span>Start a Brief</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#71717A]">
          <p>© {new Date().getFullYear()} {SITE_META.name} · {SITE_META.domain}</p>
          <p>{SITE_META.location}</p>
        </div>
      </div>
    </footer>
  );
}
