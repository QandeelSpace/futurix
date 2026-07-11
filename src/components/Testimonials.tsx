"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const principles = [
  {
    label: "Practical over theoretical",
    body: "Real skills, applied in real contexts — not just frameworks or slides.",
  },
  {
    label: "Measurable over vague",
    body: "We define success clearly before we start, and hold ourselves to it.",
  },
  {
    label: "Long-term over transactional",
    body: "We build relationships, not one-off engagements.",
  },
  {
    label: "Quality over volume",
    body: "We prefer to do fewer things exceptionally well.",
  },
];

export default function Testimonials() {
  return (
    <section id="principles" className="relative py-28 md:py-36 bg-navy-950 overflow-hidden">

      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <motion.p
            custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-4"
          >
            Our Principles
          </motion.p>
          <motion.h2
            custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            How we think about our work.
          </motion.h2>
        </div>

        {/* Principles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
          {principles.map((p, idx) => (
            <motion.div
              key={p.label}
              custom={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group p-8 rounded-2xl bg-glass border border-white/5 hover:border-white/10 transition-all duration-250"
            >
              <span className="text-[10px] font-black uppercase tracking-widest text-teal-500 block mb-3">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">
                {p.label}
              </h3>
              <p className="text-sm text-slate-400 font-light leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          custom={4} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="relative p-10 md:p-14 rounded-2xl bg-glass border border-white/5 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(20,184,166,0.06),transparent)] pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to work with us?
            </h3>
            <p className="text-slate-400 font-light max-w-lg mx-auto mb-8 leading-relaxed">
              Whether you have a clear brief or an open question — we are the right place to start that conversation.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[13px] font-semibold uppercase tracking-wider bg-teal-500 hover:bg-teal-400 text-white hover:shadow-[0_0_28px_rgba(20,184,166,0.35)] transition-all duration-250"
            >
              Start a Conversation <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
