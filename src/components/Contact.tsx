"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Github, Linkedin, Mail, Phone, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import Magnetic from "./Magnetic";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-ivory/15 bg-ember-radial pt-24 pb-12 px-6 md:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] uppercase tracking-[0.34em] text-ember font-semibold mb-5">
          07 / Ready For Your Team
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl font-light ivory-glow leading-[0.94] max-w-5xl"
        >
          Let&apos;s Build High-Impact Web Products Together.
        </motion.h2>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Magnetic strength={0.25}>
            <button
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-3 rounded-full bg-ember px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-all hover:bg-ember-hover shadow-[0_12px_36px_rgba(213,54,12,0.4)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Email Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {PERSONAL_INFO.email}
                </>
              )}
            </button>
          </Magnetic>

          <Magnetic strength={0.25}>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-obsidian-card/85 px-6 py-4 text-xs uppercase tracking-[0.22em] text-ivory hover:border-ember hover:text-ember transition-colors"
            >
              <Mail className="h-4 w-4 text-ember" />
              Email Me
            </a>
          </Magnetic>

          <Magnetic strength={0.25}>
            <a
              href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-obsidian-card/85 px-6 py-4 text-xs uppercase tracking-[0.22em] text-ivory hover:border-ember hover:text-ember transition-colors"
            >
              <Phone className="h-4 w-4 text-ember" />
              {PERSONAL_INFO.phone}
            </a>
          </Magnetic>

          <Magnetic strength={0.25}>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-obsidian-card/85 px-6 py-4 text-xs uppercase tracking-[0.22em] text-ivory hover:border-ember hover:text-ember transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Magnetic>

          <Magnetic strength={0.25}>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-obsidian-card/85 px-6 py-4 text-xs uppercase tracking-[0.22em] text-ivory hover:border-ember hover:text-ember transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Magnetic>
        </div>

        <div className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-ivory/15 pt-8 text-[11px] uppercase tracking-[0.25em] text-ivory-muted">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All Rights Reserved.</p>
          <p>Next.js • TypeScript • Tailwind CSS • Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
