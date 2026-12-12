"use client";

import { motion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";
import { SERVICES, CERTIFICATES } from "@/data/portfolio";

export default function ServicesCertificates() {
  return (
    <section id="services" className="relative py-24 md:py-28 px-6 md:px-14 border-t border-ivory/10">
      <div className="mx-auto max-w-7xl">
        {/* Services */}
        <div className="mb-12">
          <p className="text-[11px] uppercase tracking-[0.32em] text-ember font-semibold mb-3">
            05 / How I Add Value
          </p>
          <h2 className="font-serif text-5xl md:text-7xl font-light ivory-glow leading-[0.95]">
            Core Capabilities
          </h2>
        </div>

        <div className="divide-y divide-ivory/15 border-y border-ivory/15">
          {SERVICES.map((srv) => (
            <motion.div
              key={srv.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 items-center py-7 transition-colors duration-300 hover:bg-obsidian-card/80 md:px-6 rounded-xl"
            >
              <span className="md:col-span-1 font-mono text-xs text-ember font-semibold">
                {srv.num}
              </span>
              <h3 className="md:col-span-5 font-serif text-3xl md:text-4xl font-light text-ivory group-hover:text-ember group-hover:translate-x-2 transition-all duration-300">
                {srv.title}
              </h3>
              <p className="md:col-span-5 text-sm text-ivory-muted leading-relaxed">
                {srv.description}
              </p>
              <div className="md:col-span-1 flex md:justify-end">
                <ArrowUpRight className="h-5 w-5 text-ivory-muted group-hover:text-ember group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Credentials */}
        <div className="mt-20">
          <div className="flex items-end justify-between mb-9">
            <div>
              <p className="text-[11px] uppercase tracking-[0.32em] text-ember font-semibold mb-2">
                06 / Verified Highlights
              </p>
              <h3 className="font-serif text-4xl md:text-5xl font-light text-ivory">
                Credentials &amp; Milestones
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATES.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rounded-2xl border border-ivory/15 bg-obsidian-card p-6 hover:border-ember/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <Award className="h-5 w-5 text-ember" />
                  <span className="text-xs font-mono text-ivory-muted">{cert.year}</span>
                </div>
                <h4 className="font-serif text-2xl text-ivory mb-2">{cert.title}</h4>
                <p className="text-xs uppercase tracking-[0.18em] text-ember">
                  {cert.issuer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
