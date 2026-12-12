"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO, STATS } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6 md:px-14">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Header + Compact Portrait Badge & Stats */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[11px] uppercase tracking-[0.32em] text-ember font-semibold mb-3">
              01 / Recruiter Snapshot
            </p>
            <h2 className="font-serif text-5xl md:text-6xl font-light ivory-glow leading-[0.98]">
              Built to Ship,
              <br />
              <span className="text-ember italic">Not Just Prototype.</span>
            </h2>

            {/* Compact Photo + Direct Contact Card */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-ivory/15 bg-obsidian-card p-4">
              <img
                src={PERSONAL_INFO.profilePhoto}
                alt={PERSONAL_INFO.fullName}
                className="h-16 w-16 rounded-xl object-cover object-top border border-ember/50 shrink-0 bg-obsidian-elevated"
              />
              <div className="min-w-0">
                <p className="font-serif text-2xl text-ivory truncate">
                  {PERSONAL_INFO.fullName}
                </p>
                <p className="text-xs text-ember uppercase tracking-[0.18em] truncate">
                  {PERSONAL_INFO.primaryTitle}
                </p>
                <a
                  href="#contact"
                  className="mt-1 inline-flex items-center gap-1 text-[11px] text-ivory-muted hover:text-ivory transition-colors"
                >
                  {PERSONAL_INFO.email} <ArrowUpRight className="h-3 w-3 text-ember" />
                </a>
              </div>
            </div>

            {/* 2x2 Key Metrics */}
            <div className="mt-5 grid grid-cols-2 gap-3.5">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-ivory/15 bg-obsidian-card/90 p-4 hover:border-ember/40 transition-colors"
                >
                  <p className="font-serif text-3xl text-ember">{stat.value}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ivory-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Scannable Bullet Cards (Replaces Dense Wall of Text) */}
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base md:text-lg text-ivory/90 leading-relaxed mb-6">
              {PERSONAL_INFO.headlineSummary}
            </p>

            <div className="grid grid-cols-1 gap-4">
              {PERSONAL_INFO.aboutBullets.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group rounded-2xl border border-ivory/15 bg-obsidian-card/90 p-6 hover:border-ember/50 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ember/15 border border-ember/40 text-ember">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl text-ivory group-hover:text-ember transition-colors">
                        {item.label}
                      </h3>
                      <p className="mt-1.5 text-sm text-ivory-muted leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
