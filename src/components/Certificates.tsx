"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certificates } from "@/lib/data";

const accents: Record<string, { bg: string; text: string; ring: string }> = {
  amber: {
    bg: "bg-amber-400/10",
    text: "text-amber-300",
    ring: "rgba(251,191,36,0.3)",
  },
  violet: {
    bg: "bg-violet-500/10",
    text: "text-violet-300",
    ring: "rgba(139,92,246,0.3)",
  },
};

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="04 — Credentials" title="Certified & verified." />

        <div className="grid sm:grid-cols-2 gap-4">
          {certificates.map((c, i) => {
            const a = accents[c.accent];
            return (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative p-6 rounded-2xl glass glass-hover overflow-hidden"
              >
                <div
                  className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-40 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${a.ring} 0%, transparent 70%)`,
                  }}
                />
                <div className="relative flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${a.bg} ${a.text} flex-shrink-0`}>
                    <Award size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <h3 className="text-lg font-semibold text-zinc-100">
                        {c.name}
                      </h3>
                      <BadgeCheck size={15} className={a.text} />
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {c.issuer}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
