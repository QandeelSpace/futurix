"use client";

import { motion, type Variants } from "framer-motion";
import { User, Building2, ArrowUpRight } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const individuals = [
  "Students & Graduates",
  "Software Developers",
  "Engineers",
  "Career Changers",
];

const organisations = [
  "Startups & SMEs",
  "Enterprises",
  "Government Entities",
  "Universities",
  "Organisations",
];

export default function Corporate() {
  return (
    <section id="solutions" className="relative py-28 md:py-36 bg-navy-900 overflow-hidden">

      <div className="absolute right-0 bottom-1/4 w-[400px] h-[400px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <motion.p
            custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-4"
          >
            Who We Serve
          </motion.p>
          <motion.h2
            custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Built for those who are building.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Individuals */}
          <motion.div
            custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="group p-8 md:p-10 rounded-2xl bg-glass border border-white/5 hover:border-white/10 hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] transition-all duration-350"
          >
            <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-8 group-hover:scale-110 transition-transform duration-300">
              <User className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Individuals</h3>
            <p className="text-sm text-slate-400 font-light leading-relaxed mb-8 max-w-sm">
              Whether you are starting your career, deepening your technical skills, or looking to pivot — FUTURIX equips you with real capabilities and a clear path forward.
            </p>
            <ul className="flex flex-wrap gap-2">
              {individuals.map((item) => (
                <li
                  key={item}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/8 text-[12px] text-slate-300 font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Organisations */}
          <motion.div
            custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="group p-8 md:p-10 rounded-2xl bg-glass border border-white/5 hover:border-white/10 hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] transition-all duration-350"
          >
            <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-8 group-hover:scale-110 transition-transform duration-300">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Organisations</h3>
            <p className="text-sm text-slate-400 font-light leading-relaxed mb-8 max-w-sm">
              From early-stage startups to established enterprises and public institutions — we partner with organisations that want to move forward with confidence and capability.
            </p>
            <ul className="flex flex-wrap gap-2">
              {organisations.map((item) => (
                <li
                  key={item}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/8 text-[12px] text-slate-300 font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* CTA row */}
        <motion.div
          custom={2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="mt-6 p-7 rounded-2xl bg-teal-500/5 border border-glass-teal flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
          <p className="text-base text-slate-200 font-medium max-w-xl">
            Not sure which service fits your situation? Let&apos;s have a conversation.
          </p>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[13px] font-semibold uppercase tracking-wider bg-teal-500 hover:bg-teal-400 text-white transition-all duration-250"
          >
            Talk to Us <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
