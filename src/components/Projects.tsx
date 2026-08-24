"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Lock, Smartphone, Server } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/data";

const accentMap: Record<string, { ring: string; text: string; bg: string }> = {
  violet: {
    ring: "from-violet-500/60 to-violet-500/0",
    text: "text-violet-300",
    bg: "bg-violet-500/10",
  },
  cyan: {
    ring: "from-cyan-400/60 to-cyan-400/0",
    text: "text-cyan-300",
    bg: "bg-cyan-400/10",
  },
};

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="03 — Projects"
          title="What I'm building."
          description="Two production systems I'm shipping right now — one solo, one with a team."
        />

        <div className="grid lg:grid-cols-2 gap-6">
          {projects.map((p, idx) => {
            const accent = accentMap[p.accent];
            const Icon = p.name === "Midad" ? Server : Smartphone;
            const isLocked = p.status === "Private";

            return (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative p-8 rounded-3xl glass glass-hover overflow-hidden"
              >
                {/* corner glow */}
                <div
                  className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-radial ${accent.ring} opacity-40 group-hover:opacity-60 transition-opacity pointer-events-none`}
                  style={{
                    background: `radial-gradient(circle, ${
                      p.accent === "violet"
                        ? "rgba(139,92,246,0.35)"
                        : "rgba(34,211,238,0.3)"
                    } 0%, transparent 70%)`,
                  }}
                />

                <div className="relative flex items-start justify-between mb-6">
                  <div
                    className={`p-3 rounded-2xl ${accent.bg} ${accent.text}`}
                  >
                    <Icon size={22} />
                  </div>
                  {isLocked ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-zinc-800/50 text-zinc-400 border border-white/10">
                      <Lock size={10} />
                      {p.status}
                    </span>
                  ) : (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 hover:bg-cyan-400/20 transition-colors"
                    >
                      {p.status}
                      <ArrowUpRight size={11} />
                    </a>
                  )}
                </div>

                <div className="relative">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                    {p.period}
                  </p>
                  <h3 className="text-3xl font-bold text-zinc-100 mb-1">
                    {p.name}
                  </h3>
                  <p className={`text-sm font-medium ${accent.text} mb-1`}>
                    {p.subtitle}
                  </p>
                  <p className="text-xs text-zinc-500 mb-5">{p.role}</p>

                  <p className="text-zinc-300 leading-relaxed text-sm mb-5">
                    {p.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {p.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-zinc-400"
                      >
                        <span
                          className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${
                            p.accent === "violet"
                              ? "bg-violet-400"
                              : "bg-cyan-400"
                          }`}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-5 border-t border-white/[0.06]">
                    {p.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] text-zinc-400 border border-white/[0.06]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
