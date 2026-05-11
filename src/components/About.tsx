"use client";

import { motion } from "framer-motion";
import { GraduationCap, Cloud, Code2, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile, education } from "@/lib/data";

const facts = [
  {
    icon: GraduationCap,
    label: "Education",
    value: "BSc Computer Science",
    sub: "IAU · 2022 – Present",
    color: "from-violet-500 to-violet-300",
  },
  {
    icon: Cloud,
    label: "Specialization",
    value: "Cloud Engineering",
    sub: "AWS Cloud Practitioner",
    color: "from-cyan-400 to-cyan-200",
  },
  {
    icon: Code2,
    label: "Focus",
    value: "Full-stack & SaaS",
    sub: "Production-grade systems",
    color: "from-amber-400 to-amber-200",
  },
  {
    icon: Sparkles,
    label: "Currently",
    value: "Open to opportunities",
    sub: "Cloud & backend roles",
    color: "from-pink-400 to-pink-200",
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionHeading label="01 — About" title="A builder, by training and by choice." />

        <div className="grid md:grid-cols-5 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3 space-y-5 text-zinc-300 leading-relaxed text-lg"
          >
            <p>{profile.blurb}</p>
            <p className="text-zinc-400 text-base">
              Beyond code, I lead — directing a team of 20+ scouts, organizing
              hackathons that draw 200+ participants, and mentoring 50+ students
              in coding and career development. I bring both engineering rigor
              and people-first leadership to every team I join.
            </p>
            <div className="pt-4 flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="text-zinc-500">{education.school}</span>
              <span className="text-zinc-700">·</span>
              <span className="text-zinc-500">{education.location}</span>
              <span className="text-zinc-700">·</span>
              <span className="text-zinc-500">{education.period}</span>
            </div>
          </motion.div>

          <div className="md:col-span-2 grid grid-cols-2 gap-3">
            {facts.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative p-4 rounded-2xl glass glass-hover overflow-hidden group"
                >
                  <div
                    className={`absolute -top-10 -right-10 w-24 h-24 rounded-full bg-gradient-to-br ${f.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`}
                  />
                  <Icon size={18} className="text-zinc-300 mb-3" />
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-1">
                    {f.label}
                  </p>
                  <p className="text-sm font-semibold text-zinc-100 leading-tight mb-1">
                    {f.value}
                  </p>
                  <p className="text-xs text-zinc-500">{f.sub}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
