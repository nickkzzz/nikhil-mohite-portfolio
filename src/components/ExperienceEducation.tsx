"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EXPERIENCE, EDUCATION } from "@/data/portfolio";

export default function ExperienceEducation() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.6"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="relative py-24 md:py-28 px-6 md:px-14 border-t border-ivory/10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14">
          <p className="text-[11px] uppercase tracking-[0.32em] text-ember font-semibold mb-3">
            04 / Track Record
          </p>
          <h2 className="font-serif text-5xl md:text-7xl font-light ivory-glow leading-[0.95]">
            Experience &amp; Education
          </h2>
        </div>

        <div ref={timelineRef} className="relative pl-8 md:pl-14">
          {/* Background Line */}
          <div className="absolute left-2 md:left-4 top-2 bottom-2 w-[1px] bg-ivory/15" />
          {/* Scroll-Animated Burnt-Orange Progress Line */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute left-2 md:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-ember via-ivory to-ember shadow-[0_0_16px_rgba(213,54,12,0.65)]"
          />

          <div className="space-y-10">
            {/* Experience Items */}
            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl border border-ivory/15 bg-obsidian-card/90 p-7 md:p-9 hover:border-ember/45 transition-colors"
              >
                <span className="absolute -left-[31px] md:-left-[47px] top-9 h-3.5 w-3.5 rounded-full border-2 border-ember bg-obsidian" />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] uppercase tracking-[0.26em] text-ember font-semibold">
                    Experience • {item.period}
                  </span>
                  <span className="text-xs text-ivory-muted">{item.organization}</span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-ivory mb-4">
                  {item.role}
                </h3>
                <ul className="space-y-2 text-sm text-ivory/85 leading-relaxed">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-ember shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Education Items */}
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl border border-ember/35 bg-gradient-to-br from-obsidian-elevated to-obsidian p-7 md:p-9"
              >
                <span className="absolute -left-[31px] md:-left-[47px] top-9 h-3.5 w-3.5 rounded-full border-2 border-ivory bg-ember" />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] uppercase tracking-[0.26em] text-ember font-semibold">
                    Education • {edu.period}
                  </span>
                  <span className="text-xs text-ivory-muted">{edu.institute}</span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-ivory mb-4">
                  {edu.degree}
                </h3>
                <ul className="space-y-2 text-sm text-ivory/85 leading-relaxed">
                  {edu.details.map((d) => (
                    <li key={d} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-ivory shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
