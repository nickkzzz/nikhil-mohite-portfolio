"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export default function Skills() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section
      id="skills"
      className="relative py-24 md:py-28 px-6 md:px-14 border-t border-ivory/10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-ember font-semibold mb-3">
              02 / Technical Arsenal
            </p>
            <h2 className="font-serif text-5xl md:text-7xl font-light ivory-glow leading-[0.95]">
              Tech Stack &amp; Tools
            </h2>
          </div>
          <p className="max-w-md text-sm text-ivory-muted leading-relaxed">
            Hover or tap any panel to inspect my production frontend, Python/AI
            backend, and cloud deployment stack.
          </p>
        </div>

        {/* Interactive Horizontal Expanding Accordion (Desktop) + Stacked Cards (Mobile) */}
        <div className="flex flex-col lg:flex-row gap-4 lg:h-[410px]">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isActive = activeIdx === idx;

            return (
              <motion.div
                key={cat.id}
                layout
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                data-cursor="pointer"
                transition={{
                  layout: { type: "spring", stiffness: 260, damping: 28 },
                }}
                className={`group relative overflow-hidden rounded-3xl border transition-colors duration-500 ${
                  isActive
                    ? "lg:flex-[4.2] border-ember/60 bg-gradient-to-br from-obsidian-card via-obsidian-elevated to-obsidian shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
                    : "lg:flex-[0.75] border-ivory/15 bg-obsidian-card/70 hover:border-ember/40 hover:bg-obsidian-card"
                }`}
              >
                {/* Ambient Burnt-Orange Glow on Active Card */}
                {isActive && (
                  <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-ember/20 blur-3xl" />
                )}

                {/* COLLAPSED SPINE VIEW (Desktop only when inactive) */}
                {!isActive && (
                  <div className="hidden lg:flex h-full w-full flex-col items-center justify-between py-8 px-3 select-none">
                    <span className="font-mono text-xs tracking-widest text-ember">
                      {cat.id}
                    </span>

                    <div className="my-auto flex items-center justify-center">
                      <span
                        style={{ writingMode: "vertical-rl" }}
                        className="rotate-180 font-serif text-2xl tracking-wide text-ivory-muted group-hover:text-ivory transition-colors whitespace-nowrap"
                      >
                        {cat.title}
                      </span>
                    </div>

                    <ArrowUpRight className="h-4 w-4 text-ivory-muted group-hover:text-ember group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                )}

                {/* EXPANDED FULL CONTENT */}
                <div
                  className={`${
                    isActive ? "flex" : "flex lg:hidden"
                  } h-full w-full flex-col justify-between p-7 md:p-10`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="font-mono text-xs tracking-widest text-ember font-semibold">
                        {cat.id}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.26em] text-ivory-muted">
                        {cat.subtitle}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl md:text-5xl font-light text-ivory leading-tight mb-6">
                      {cat.title}
                    </h3>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={cat.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.08 }}
                      className="flex flex-wrap gap-2.5"
                    >
                      {cat.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-ivory/20 bg-obsidian/90 px-4 py-2 text-xs md:text-sm tracking-wide text-ivory transition-all duration-300 hover:border-ember hover:bg-ember hover:text-ivory"
                        >
                          {skill}
                        </span>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
