"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, HandshakeIcon } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const partnerTypes = [
  { label: "Technology Partners",      desc: "Companies and platforms we integrate or collaborate with on technical delivery." },
  { label: "Academic Partners",        desc: "Universities and institutions we work with to develop talent and curriculum." },
  { label: "Corporate Partners",       desc: "Businesses that engage us for consulting, training, and digital transformation." },
  { label: "Strategic Alliances",      desc: "Organisations with shared long-term goals in innovation and regional growth." },
];

export default function Partners() {
  return (
    <section id="partners" className="relative py-28 md:py-36 bg-navy-900 overflow-hidden">

      <div className="absolute right-0 bottom-1/4 w-[400px] h-[400px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <motion.p
            custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-4"
          >
            Partnerships
          </motion.p>
          <motion.h2
            custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-5"
          >
            Built on strategic relationships.
          </motion.h2>
          <motion.p
            custom={2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-slate-400 font-light leading-relaxed"
          >
            FUTURIX builds partnerships with organisations that share a commitment to quality, long-term thinking, and real impact. We are currently building our partner network.
          </motion.p>
        </div>

        {/* Partner type grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {partnerTypes.map((pt, idx) => (
            <motion.div
              key={pt.label}
              custom={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="p-7 rounded-2xl bg-glass border border-white/5 hover:border-white/10 transition-all duration-250 group"
            >
              <h3 className="text-base font-bold text-white mb-2 group-hover:text-teal-400 transition-colors">
                {pt.label}
              </h3>
              <p className="text-sm text-slate-400 font-light leading-relaxed">{pt.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Partnership CTA */}
        <motion.div
          custom={4} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="relative p-8 md:p-10 rounded-2xl bg-teal-500/5 border border-glass-teal flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/35 to-transparent" />
          <div className="flex items-start gap-5">
            <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 mt-0.5">
              <HandshakeIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Interested in partnering with FUTURIX?</h3>
              <p className="text-sm text-slate-400 font-light">
                We are open to exploring partnerships with aligned organisations. Reach out and let&apos;s see if there&apos;s a fit.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[13px] font-semibold uppercase tracking-wider bg-teal-500 hover:bg-teal-400 text-white transition-all duration-250"
          >
            Get in Touch <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
