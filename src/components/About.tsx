"use client";

import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const NotJustRow = ({
  label,
  index,
}: {
  label: string;
  index: number;
}) => (
  <motion.div
    custom={index}
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="group flex items-center gap-4 py-5 border-b border-white/5 last:border-0"
  >
    <span className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-600 w-10 shrink-0 select-none">
      0{index + 1}
    </span>
    <p className="text-xl md:text-2xl font-semibold text-slate-300 group-hover:text-white transition-colors duration-300">
      {label}
    </p>
  </motion.div>
);

export default function About() {
  const notJust = [
    "Not just a software company.",
    "Not just a training centre.",
    "Not just a consulting firm.",
  ];

  return (
    <section id="about" className="relative py-28 md:py-36 bg-navy-900 overflow-hidden">

      {/* Ambient */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* ── Section label ── */}
        <motion.p
          custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-4"
        >
          About FUTURIX
        </motion.p>

        {/* ── Top grid: vision + mission ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
          <motion.div
            custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="p-8 md:p-10 rounded-2xl bg-glass border border-white/5"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-teal-500 mb-4">Vision</p>
            <p className="text-xl md:text-2xl font-semibold text-white leading-snug">
              To build one of the region&apos;s leading innovation companies — combining technology, consulting, education, AI, and digital transformation under one ecosystem.
            </p>
          </motion.div>

          <motion.div
            custom={2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="p-8 md:p-10 rounded-2xl bg-glass border border-white/5"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-teal-500 mb-4">Mission</p>
            <p className="text-xl md:text-2xl font-semibold text-white leading-snug mb-4">
              Building the future through technology, consulting, and professional development.
            </p>
            <p className="text-sm text-slate-400 font-light leading-relaxed">
              Helping individuals, startups, businesses, and organisations grow by delivering practical knowledge, innovative technology, and measurable business value.
            </p>
          </motion.div>
        </div>

        {/* ── What is FUTURIX? ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: "Not just…" list */}
          <div>
            <motion.h2
              custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-2"
            >
              What is FUTURIX?
            </motion.h2>
            <motion.div
              custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="mt-8"
            >
              {notJust.map((label, i) => (
                <NotJustRow key={label} label={label} index={i} />
              ))}
            </motion.div>
          </div>

          {/* Right: The answer */}
          <motion.div
            custom={2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="relative p-8 md:p-10 rounded-2xl bg-teal-500/5 border border-glass-teal"
          >
            <div className="absolute -top-px inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-teal-500 mb-5">
              It is —
            </p>
            <p className="text-2xl md:text-3xl font-bold text-white leading-snug mb-6">
              A future-focused innovation ecosystem.
            </p>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              One brand. One ecosystem. Unlimited potential. FUTURIX combines technology, consulting, education, artificial intelligence, and digital transformation to help individuals and organisations build what&apos;s next.
            </p>
            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-slate-500">
                FUTURIX Group — futurixgroup.com
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
