"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, MapPin, Briefcase, Code2, CheckCircle2 } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import Magnetic from "./Magnetic";

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-ember-radial pt-28 pb-16 px-6 md:px-14 flex flex-col justify-between border-b border-ivory/10">
      {/* Subtle Burnt-Orange Ambient Spotlight */}
      <div
        className="pointer-events-none absolute -top-24 right-[-8%] h-[480px] w-[480px] rounded-full bg-ember/20 blur-[150px]"
        aria-hidden="true"
      />

      {/* Main Split Recruiter-First Hero Container */}
      <div className="relative z-20 mx-auto w-full max-w-7xl my-auto py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT COLUMN: High-Impact Profession Framing & Scannable Value */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Availability Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-ember/45 bg-ember/15 px-4 py-1.5 mb-7"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ember opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ember" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-ivory">
                {PERSONAL_INFO.availability}
              </span>
            </motion.div>

            {/* Name + Eye-Catching Profession Lockup */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.72 }}
              className="text-xs md:text-sm uppercase tracking-[0.34em] text-ivory-muted mb-2"
            >
              {PERSONAL_INFO.fullName}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-light tracking-[-0.025em] leading-[0.94] text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] ivory-glow"
            >
              {PERSONAL_INFO.primaryTitle}
              <span className="block text-ember italic font-normal mt-1">
                &amp; {PERSONAL_INFO.secondaryTitle}.
              </span>
            </motion.h1>

            {/* Concise Recruiter Pitch */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-6 max-w-2xl text-base md:text-lg text-ivory/85 leading-relaxed font-light"
            >
              {PERSONAL_INFO.headlineSummary}
            </motion.p>

            {/* Scannable Proof Points */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.98 }}
              className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-xs uppercase tracking-[0.18em] text-ivory-muted"
            >
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-ember" />
                Next.js • React • TypeScript
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-ember" />
                Python Flask • AI / LLM
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-ember" />
                3+ Live Client &amp; AI Builds
              </span>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 1.06 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Magnetic strength={0.25}>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-all duration-300 hover:bg-ember-hover shadow-[0_12px_36px_rgba(213,54,12,0.42)]"
                >
                  View Live Projects
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>

              <Magnetic strength={0.25}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 rounded-full border border-ivory/30 bg-obsidian-card/80 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-ivory hover:border-ember hover:text-ember transition-colors"
                >
                  Let's Connect
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Framed Editorial Portrait Showcase (Replaces 3D Object) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[420px]">
              {/* Offset Architectural Frame Accent */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2.2rem] border border-ember/45 translate-x-2.5 translate-y-2.5"
                aria-hidden="true"
              />

              {/* Main Portrait Card */}
              <div className="relative overflow-hidden rounded-[2rem] border border-ivory/20 bg-obsidian-card shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
                {/* Top Card Header Bar */}
                <div className="flex items-center justify-between border-b border-ivory/10 bg-obsidian/90 px-5 py-3 text-[10px] uppercase tracking-[0.24em] text-ivory-muted">
                  <span className="inline-flex items-center gap-2">
                    <Code2 className="h-3.5 w-3.5 text-ember" />
                    DEV // 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ivory">
                    <MapPin className="h-3 w-3 text-ember" />
                    {PERSONAL_INFO.location}
                  </span>
                </div>

                {/* Portrait Image Container (4:5 Editorial Aspect Ratio) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-obsidian-elevated to-obsidian">
                  {!imgError ? (
                    <img
                      src={PERSONAL_INFO.profilePhoto}
                      alt="Nikhil Mohite — Full-Stack Web Developer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    /* Clean fallback only if /public/nikhil-photo.jpg hasn't been dropped in yet */
                    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-ember/50 bg-ember/15 font-serif text-4xl text-ivory mb-4">
                        NM
                      </div>
                      <p className="font-serif text-2xl text-ivory">Nikhil Mohite</p>
                      <p className="mt-2 text-xs text-ivory-muted leading-relaxed">
                        Save your photo as{" "}
                        <code className="text-ember">public/nikhil-photo.jpg</code>{" "}
                        to display it here automatically.
                      </p>
                    </div>
                  )}

                  {/* Subtle Bottom Vignette for Caption Legibility */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />

                  {/* Floating Credential Pill on Portrait */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-ivory/15 bg-obsidian/85 p-3.5 backdrop-blur-md">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-ivory">
                          {PERSONAL_INFO.fullName}
                        </p>
                        <p className="text-[11px] text-ivory-muted">
                          Computer Engineering Diploma • Full-Stack
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-ember px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory shrink-0">
                        <Briefcase className="h-3 w-3" />
                        Ready
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Quick-Scan Recruiter Bar */}
      <div className="relative z-20 mx-auto w-full max-w-7xl pt-6 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.24em] text-ivory-muted">
        <span className="inline-flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-ember" />
          {PERSONAL_INFO.tagline}
        </span>
        <span>SCROLL TO EXPLORE CASE STUDIES ↓</span>
      </div>
    </section>
  );
}
