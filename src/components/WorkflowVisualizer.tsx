"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WORKFLOW_STAGES } from "@/data/portfolio";
import { EASE_EXECUTIVE } from "@/lib/motion";

export function WorkflowVisualizer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = WORKFLOW_STAGES[activeIndex];

  return (
    <div className="border border-[#E4E4E7] bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Stage Selector */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#E4E4E7] divide-y divide-[#E4E4E7]">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative w-full text-left px-6 py-5 transition-colors duration-200 flex items-start gap-4 ${
                  isActive ? "bg-[#F8F8F6]" : "bg-white hover:bg-[#FAFAFA]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="workflow-active-bar"
                    transition={{ duration: 0.35, ease: EASE_EXECUTIVE }}
                    className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1E3A8A]"
                  />
                )}
                <span
                  className={`text-xs font-mono pt-1 ${
                    isActive ? "text-[#1E3A8A] font-semibold" : "text-[#71717A]"
                  }`}
                >
                  {stage.step}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#111111]">
                    {stage.title}
                  </p>
                  <p className="text-xs text-[#52525B] mt-0.5">{stage.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Animated Stage Detail */}
        <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_EXECUTIVE }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-[#1E3A8A]">
                  Phase {current.step} · Execution Blueprint
                </span>
                <span className="text-xs font-mono text-[#71717A]">
                  {activeIndex + 1} / {WORKFLOW_STAGES.length}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-semibold tracking-tight text-[#111111]">
                  {current.title}
                </h3>
                <p className="text-[#52525B] leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="border-l-2 border-[#111111] pl-4 py-1 bg-[#F8F8F6] pr-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#71717A]">
                  Production Benchmark
                </p>
                <p className="text-sm font-medium text-[#111111] mt-1">
                  {current.example}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress Dots */}
          <div className="flex items-center gap-2 pt-8">
            {WORKFLOW_STAGES.map((stage, idx) => (
              <button
                key={stage.step}
                type="button"
                aria-label={`Select ${stage.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-8 bg-[#1E3A8A]"
                    : "w-3 bg-[#E4E4E7] hover:bg-[#A1A1AA]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
