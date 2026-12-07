"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { ENGAGEMENT_MODELS, SITE_META } from "@/data/portfolio";
import { DividerLine, Reveal } from "@/components/MotionPrimitives";
import { EASE_EXECUTIVE } from "@/lib/motion";

export default function ContactPage() {
  const [selectedModel, setSelectedModel] = useState(ENGAGEMENT_MODELS[0].name);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [timeline, setTimeline] = useState("Immediate (2–4 weeks)");
  const [scope, setScope] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const formattedBrief = `Executive Consultation Brief | moohit.in
----------------------------------------
From: ${name || "[Your Name]"} (${company || "[Company]"})
Reply Email: ${email || "[Your Email]"}
Engagement Model: ${selectedModel}
Target Timeline: ${timeline}

Objective & Scope:
${scope || "[Describe your technical bottleneck, AI workflow goal, or product scope]"}
`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);
    try {
      const istDate = new Date().toLocaleDateString("en-CA", {
        timeZone: "Asia/Kolkata",
      });
      const token = btoa(`mohit@worksnet.in${istDate}`);

      const res = await fetch("https://form-submissions.moohit.in/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": token,
        },
        body: JSON.stringify({
          website: "moohit.in",
          form: "consultation-brief",
          values: {
            name,
            company,
            email,
            engagementModel: selectedModel,
            timeline,
            scope,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", message: data.error || "Unable to send inquiry." });
      } else {
        setStatus({
          type: "success",
          message: "Brief sent directly to Mohit Gupta. Expect a response within 24 hours.",
        });
        setName("");
        setCompany("");
        setEmail("");
        setScope("");
      }
    } catch {
      setStatus({ type: "error", message: "Network error. Please use Copy Brief or email directly." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(formattedBrief);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
          Consult &amp; Engage
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_EXECUTIVE }}
          className="text-4xl md:text-5xl font-semibold tracking-tight text-[#111111] max-w-3xl leading-[1.1]"
        >
          Initiate an executive consultation.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_EXECUTIVE }}
          className="mt-6 text-lg text-[#52525B] max-w-2xl leading-relaxed"
        >
          Share your objective, system bottleneck, or AI automation scope below. You can send the structured brief directly via email or copy it to share with your team.
        </motion.p>
      </section>

      <div className="max-w-6xl mx-auto px-6">
        <DividerLine />
      </div>

      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Interactive Brief Builder */}
          <Reveal className="lg:col-span-7 border border-[#E4E4E7] bg-white p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1 border-b border-[#E4E4E7] pb-4">
              <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
                Engagement Brief Builder
              </p>
              <h2 className="text-xl font-semibold text-[#111111]">
                Define Your Scope
              </h2>
            </div>

            {/* Engagement Model Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-mono uppercase tracking-wider text-[#52525B]">
                Engagement Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {ENGAGEMENT_MODELS.map((model) => {
                  const active = selectedModel === model.name;
                  return (
                    <button
                      key={model.name}
                      type="button"
                      onClick={() => setSelectedModel(model.name)}
                      className={`px-3 py-2.5 text-left text-xs font-medium border transition-colors ${
                        active
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-[#E4E4E7] bg-[#F8F8F6] text-[#111111] hover:border-[#111111]"
                      }`}
                    >
                      {model.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#52525B]">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E4E4E7] bg-[#F8F8F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#52525B]">
                  Company / Organization
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company or organization"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E4E4E7] bg-[#F8F8F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#52525B]">
                  Work Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E4E4E7] bg-[#F8F8F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-mono uppercase tracking-wider text-[#52525B]">
                  Target Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E4E4E7] bg-[#F8F8F6] focus:bg-white focus:border-[#111111] outline-none transition-colors"
                >
                  <option>Immediate (2–4 weeks)</option>
                  <option>This Quarter (1–3 months)</option>
                  <option>Exploratory / Strategic Planning</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-mono uppercase tracking-wider text-[#52525B]">
                Problem Statement &amp; Desired Outcome
              </label>
              <textarea
                rows={4}
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                placeholder="Example: We need to automate our internal CRM & reporting workflows with AI agents, or refactor our backend APIs before scaling to 50K+ users."
                className="w-full px-3.5 py-2.5 text-sm border border-[#E4E4E7] bg-[#F8F8F6] focus:bg-white focus:border-[#111111] outline-none transition-colors resize-none"
              />
            </div>

            {status && (
              <div
                className={`p-3.5 text-xs border ${
                  status.type === "success"
                    ? "border-[#1E3A8A] bg-[#F8F8F6] text-[#111111]"
                    : "border-red-600 bg-red-50 text-red-700"
                }`}
              >
                {status.message}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#111111] text-white text-xs font-mono uppercase tracking-wider hover:bg-[#1E3A8A] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? "Sending..." : "Send Brief"}</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#E4E4E7] bg-white text-[#111111] text-xs font-mono uppercase tracking-wider hover:border-[#111111] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1E3A8A]" />
                    <span>Brief Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Brief</span>
                  </>
                )}
              </button>
            </div>
            </form>
          </Reveal>

          {/* Right: Direct Executive Channels */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
            <div className="border border-[#E4E4E7] bg-white p-8 space-y-6">
              <p className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
                Direct Channels
              </p>

              <div className="space-y-4">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="flex items-start gap-3 p-4 border border-[#E4E4E7] bg-[#F8F8F6] hover:border-[#111111] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1E3A8A] mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#71717A]">Personal Advisory</p>
                    <p className="text-sm font-medium text-[#111111]">{SITE_META.email}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_META.businessEmail}`}
                  className="flex items-start gap-3 p-4 border border-[#E4E4E7] bg-[#F8F8F6] hover:border-[#111111] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1E3A8A] mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#71717A]">WorksNet Tech Innovation</p>
                    <p className="text-sm font-medium text-[#111111]">{SITE_META.businessEmail}</p>
                  </div>
                </a>

                <a
                  href={`tel:${SITE_META.phone}`}
                  className="flex items-start gap-3 p-4 border border-[#E4E4E7] bg-[#F8F8F6] hover:border-[#111111] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#1E3A8A] mt-0.5" />
                  <div>
                    <p className="text-xs font-mono text-[#71717A]">Direct Line</p>
                    <p className="text-sm font-medium text-[#111111]">{SITE_META.phone}</p>
                  </div>
                </a>
              </div>

              <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between text-xs font-mono">
                <a
                  href={SITE_META.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#111111] hover:text-[#1E3A8A]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SITE_META.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#111111] hover:text-[#1E3A8A]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="border border-[#111111] bg-[#111111] text-white p-8 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#A1A1AA]">
                Operating Cadence
              </p>
              <p className="text-sm text-[#D4D4D8] leading-relaxed">
                Working with teams across the United States, UK, Europe, and India. Direct response within 24 hours.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
