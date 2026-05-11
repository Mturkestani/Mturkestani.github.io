"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "@/lib/data";

const categoryAccents: Record<string, string> = {
  Languages: "from-violet-500/40 to-violet-500/0",
  "Mobile & Frontend": "from-cyan-400/40 to-cyan-400/0",
  "Backend & Databases": "from-amber-400/40 to-amber-400/0",
  "Cloud (AWS)": "from-pink-400/40 to-pink-400/0",
};

const dotColors: Record<string, string> = {
  Languages: "bg-violet-400",
  "Mobile & Frontend": "bg-cyan-400",
  "Backend & Databases": "bg-amber-400",
  "Cloud (AWS)": "bg-pink-400",
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="02 — Skills"
          title="The tools I reach for."
          description="Languages, frameworks and cloud services I've used to ship real systems."
        />

        <div className="grid sm:grid-cols-2 gap-4">
          {skills.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative p-6 rounded-2xl glass glass-hover overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${
                  categoryAccents[group.category]
                } opacity-50 pointer-events-none`}
              />
              <div className="relative">
                <div className="flex items-center gap-2.5 mb-5">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      dotColors[group.category]
                    }`}
                  />
                  <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-sm bg-white/[0.04] border border-white/[0.06] text-zinc-200 hover:border-white/20 hover:bg-white/[0.07] transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
