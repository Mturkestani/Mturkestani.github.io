"use client";

import { motion } from "framer-motion";
import { Tent, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { leadership } from "@/lib/data";

const accents: Record<string, { bg: string; text: string; line: string }> = {
  cyan: {
    bg: "bg-cyan-400/10",
    text: "text-cyan-300",
    line: "from-cyan-400 to-cyan-400/0",
  },
  violet: {
    bg: "bg-violet-500/10",
    text: "text-violet-300",
    line: "from-violet-400 to-violet-400/0",
  },
};

export default function Leadership() {
  return (
    <section id="leadership" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="05 — Leadership"
          title="Beyond the keyboard."
          description="Volunteer hours, hackathons, scout camps — the work that built the soft skills code reviews can't teach."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {leadership.map((l, i) => {
            const a = accents[l.accent];
            const Icon = i === 0 ? Tent : Users;
            return (
              <motion.div
                key={l.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative p-7 rounded-2xl glass glass-hover"
              >
                <div
                  className={`absolute top-0 left-7 h-px w-12 bg-gradient-to-r ${a.line}`}
                />
                <div className="flex items-start gap-4 mb-5">
                  <div className={`p-2.5 rounded-xl ${a.bg} ${a.text}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100 mb-0.5">
                      {l.title}
                    </h3>
                    <p className="text-xs text-zinc-500">{l.org}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-600 mt-1">
                      {l.period}
                    </p>
                  </div>
                </div>
                <ul className="space-y-2.5">
                  {l.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-zinc-400 leading-relaxed"
                    >
                      <span
                        className={`mt-2 w-1 h-1 rounded-full flex-shrink-0 ${
                          l.accent === "cyan" ? "bg-cyan-400" : "bg-violet-400"
                        }`}
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
