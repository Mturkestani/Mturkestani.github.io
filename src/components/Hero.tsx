"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "@/lib/data";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-24 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto w-full relative z-10">
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2 mb-8"
        >
          <span className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono text-zinc-400 glass">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <MapPin size={11} className="text-cyan-300" />
            {profile.location}
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6"
        >
          <span className="block text-zinc-100">Mohammed</span>
          <span className="block gradient-text">Turkestani</span>
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl sm:text-2xl text-zinc-300 max-w-2xl mb-3 font-light"
        >
          {profile.title}
        </motion.p>

        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-zinc-400 max-w-2xl mb-10 leading-relaxed"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-3 mb-12"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-400" />
            <span className="absolute inset-0 bg-gradient-to-r from-violet-400 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative">View Projects</span>
            <ArrowRight
              size={16}
              className="relative transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-zinc-200 glass glass-hover"
          >
            <Mail size={15} />
            Get in touch
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-5"
        >
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-500 hover:text-violet-400 transition-colors"
          >
            <GithubIcon size={20} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-500 hover:text-cyan-400 transition-colors"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-zinc-500 hover:text-amber-400 transition-colors"
          >
            <Mail size={20} />
          </a>
          <span className="text-zinc-700">·</span>
          <span className="font-mono text-xs text-zinc-500 tracking-wider">
            AWS CCP · CS@IAU · 2026
          </span>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute left-1/2 bottom-8 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-600 uppercase">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-zinc-600 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
