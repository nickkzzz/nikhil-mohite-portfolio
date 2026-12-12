"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 220);
          return 100;
        }
        return prev + Math.floor(Math.random() * 14) + 8;
      });
    }, 35);

    return () => clearInterval(interval);
  }, []);

  const displayCount = Math.min(count, 100).toString().padStart(2, "0");

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-obsidian px-6 py-8 md:px-14 md:py-12 border-b border-ivory/15"
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.28em] text-ivory-muted">
            <span>Nikhil Mohite</span>
            <span className="text-ember font-semibold">Full-Stack Developer</span>
          </div>

          <div className="flex flex-col items-center justify-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] uppercase tracking-[0.35em] text-ivory-muted mb-3"
            >
              Loading Portfolio
            </motion.p>
            <div className="font-serif text-7xl md:text-9xl font-light ivory-glow tabular-nums">
              {displayCount}
              <span className="text-ember">%</span>
            </div>
          </div>

          <div className="w-full h-[2px] bg-ivory/10 overflow-hidden">
            <motion.div
              className="h-full bg-ember"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min(count, 100)}%` }}
              transition={{ ease: "easeOut", duration: 0.12 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
