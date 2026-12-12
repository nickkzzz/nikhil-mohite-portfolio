"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Github, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-28 px-6 md:px-14 border-t border-ivory/10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 md:mb-18 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-ember font-semibold mb-3">
              03 / Proof of Work
            </p>
            <h2 className="font-serif text-5xl md:text-7xl font-light ivory-glow leading-[0.95]">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-ivory-muted leading-relaxed">
            Production client sites and full-stack AI applications—each live,
            deployed, and built from scratch.
          </p>
        </div>

        {/* Sticky Stacking on Desktop (lg:sticky), Natural Scroll on Mobile */}
        <div className="relative flex flex-col gap-8 lg:gap-12">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.index}
              data-cursor="view"
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65 }}
              style={{
                top: `${96 + idx * 28}px`,
              }}
              className="relative lg:sticky rounded-[2rem] border border-ivory/20 bg-gradient-to-br from-obsidian-elevated via-obsidian-card to-obsidian p-6 sm:p-8 md:p-11 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Left Details */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div className="flex items-center gap-3.5 text-xs uppercase tracking-[0.24em] text-ivory-muted mb-4">
                    <span className="text-ember font-mono font-semibold">{project.index}</span>
                    <span className="h-[1px] w-7 bg-ember/50" />
                    <span>{project.category}</span>
                    <span>•</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-serif text-4xl md:text-5xl font-light text-ivory leading-[1.04] mb-3">
                    {project.title}
                  </h3>

                  {/* One-Line Recruiter Impact Callout */}
                  <p className="text-sm md:text-base font-medium text-ember mb-5">
                    {project.impact}
                  </p>

                  {/* Concise Scannable Bullet Highlights */}
                  <ul className="space-y-2.5 mb-7">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs md:text-sm text-ivory/85 leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-ember shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-ivory/15 bg-obsidian px-3.5 py-1.5 text-[11px] tracking-wide text-ivory"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3.5">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-all hover:bg-ember-hover shadow-[0_8px_28px_rgba(213,54,12,0.35)]"
                    >
                      <Globe className="h-4 w-4" />
                      Live Demo
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-obsidian px-5 py-3 text-xs uppercase tracking-[0.2em] text-ivory hover:border-ember hover:text-ember transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </div>
                </div>

                {/* Right Widescreen Clickable Visual Showcase */}
                <div className="lg:col-span-6">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="block relative w-full overflow-hidden rounded-2xl border border-ivory/20 bg-obsidian shadow-2xl group hover:border-ember/70 transition-colors"
                  >
                    <div className="flex flex-col">
                      {/* Minimal Browser Top Bar */}
                      <div className="flex items-center justify-between gap-2 border-b border-ivory/10 bg-obsidian-card px-4 py-2.5">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="h-2.5 w-2.5 rounded-full bg-ember" />
                          <span className="h-2.5 w-2.5 rounded-full bg-ivory/35" />
                          <span className="h-2.5 w-2.5 rounded-full bg-ivory/20" />
                        </div>
                        <span className="truncate text-[10px] uppercase tracking-[0.2em] text-ivory-muted group-hover:text-ember transition-colors">
                          {project.title}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ember transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>

                      {/* Full Uncropped Screenshot */}
                      <div className="relative aspect-[16/10] w-full bg-obsidian flex items-center justify-center overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
