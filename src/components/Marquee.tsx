"use client";

import { BRAND_KEYWORDS, ROLE_TAGS } from "@/data/portfolio";

export default function Marquee() {
  const row1 = [...BRAND_KEYWORDS, ...BRAND_KEYWORDS];
  const row2 = [...ROLE_TAGS, ...ROLE_TAGS];

  return (
    <section className="relative overflow-hidden border-b border-ivory/15 bg-obsidian-card/90 py-7 select-none">
      {/* Row 1 */}
      <div className="flex w-max animate-marquee-left items-center gap-10 mb-3.5">
        {row1.map((word, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-serif text-3xl md:text-5xl font-light tracking-wide text-ivory">
              {word}
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-ember" />
          </div>
        ))}
      </div>

      {/* Row 2 */}
      <div className="flex w-max animate-marquee-right items-center gap-8">
        {row2.map((role, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="text-xs md:text-sm uppercase tracking-[0.32em] text-ivory-muted">
              {role}
            </span>
            <span className="text-ember">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
