"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#journey" },
  { label: "Services", href: "#services" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-5 py-4 md:px-12 md:py-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-ivory/15 bg-obsidian/80 px-5 py-3 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.65)]">
        <a
          href="#"
          className="flex items-center gap-2.5 font-serif text-2xl tracking-wider text-ivory hover:opacity-90 transition-opacity"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-ember shadow-[0_0_12px_#D5360C]" />
          <span>
            NIKHIL MOHITE<span className="text-ember">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.22em] text-ivory-muted hover:text-ivory transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Magnetic strength={0.25}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-ember px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-ember-hover transition-all duration-300 shadow-[0_0_24px_rgba(213,54,12,0.4)]"
            >
              Contact
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-ivory p-1"
          aria-label="Toggle Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mt-3 rounded-3xl border border-ivory/15 bg-obsidian-card/95 p-6 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-3xl text-ivory hover:text-ember hover:pl-2 transition-all"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-ember px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-ivory"
              >
                Hire Me <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
