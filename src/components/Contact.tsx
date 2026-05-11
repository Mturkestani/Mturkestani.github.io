"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import SectionHeading from "./SectionHeading";
import { profile } from "@/lib/data";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    accent: "text-amber-300",
    bg: "bg-amber-400/10",
  },
  {
    label: "LinkedIn",
    value: profile.linkedinHandle,
    href: profile.linkedin,
    icon: LinkedinIcon,
    accent: "text-cyan-300",
    bg: "bg-cyan-400/10",
    external: true,
  },
  {
    label: "GitHub",
    value: profile.githubHandle,
    href: profile.github,
    icon: GithubIcon,
    accent: "text-violet-300",
    bg: "bg-violet-500/10",
    external: true,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone}`,
    icon: Phone,
    accent: "text-pink-300",
    bg: "bg-pink-400/10",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section pb-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="06 — Contact"
          title="Let's build something."
          description="Open to cloud and backend engineering roles, internships, and collaboration on ambitious projects."
        />

        <div className="grid md:grid-cols-2 gap-3 mb-12">
          {channels.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative flex items-center gap-4 p-5 rounded-2xl glass glass-hover"
              >
                <div className={`p-3 rounded-xl ${c.bg} ${c.accent}`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 mb-0.5">
                    {c.label}
                  </p>
                  <p className="text-sm font-medium text-zinc-100 truncate">
                    {c.value}
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-zinc-600 group-hover:text-zinc-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                />
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center pt-8"
        >
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight gradient-text hover:opacity-90 transition-opacity"
          >
            Say hello
            <ArrowUpRight
              size={28}
              className="text-violet-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
