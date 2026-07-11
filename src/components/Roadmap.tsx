"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    tagline: "We listen and define the challenge.",
    description:
      "Every engagement starts with a deep conversation. We take time to understand your context, your constraints, and where you want to go — before proposing anything.",
  },
  {
    number: "02",
    title: "Strategise",
    tagline: "We design a tailored approach.",
    description:
      "We develop a clear plan — whether that's a technology roadmap, a training curriculum, or a consulting framework. No generic templates. Every approach is purpose-built.",
  },
  {
    number: "03",
    title: "Build",
    tagline: "We execute with precision.",
    description:
      "Our team delivers — engineering products, running programmes, advising teams. We are hands-on, accountable, and focused on quality at every stage.",
  },
  {
    number: "04",
    title: "Deliver",
    tagline: "We measure and refine.",
    description:
      "Delivery is not the end. We evaluate outcomes against what was agreed, gather feedback, and refine what's needed. Measurable value is the standard.",
  },
  {
    number: "05",
    title: "Scale",
    tagline: "We grow together.",
    description:
      "The best partnerships evolve. Once foundations are solid, we help you scale — expanding capability, entering new areas, and building for the long term.",
  },
];

export default function Roadmap() {
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="relative py-28 md:py-36 bg-navy-950 overflow-hidden">

      <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-[260px] bg-teal-500/5 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="mb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-4">
            How We Work
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            A clear process. Measurable outcomes.
          </h2>
        </div>

        {/* Step navigator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left: step list */}
          <div className="lg:col-span-4 flex flex-col">
            {steps.map((step, idx) => (
              <button
                key={step.number}
                onClick={() => setActive(idx)}
                className={`text-left group flex items-center gap-5 py-5 border-b transition-all duration-250 ${
                  idx === active
                    ? "border-teal-500/40"
                    : "border-white/5 hover:border-white/10"
                }`}
              >
                <span
                  className={`text-[11px] font-black tracking-wider shrink-0 transition-colors duration-250 ${
                    idx === active ? "text-teal-400" : "text-slate-600 group-hover:text-slate-400"
                  }`}
                >
                  {step.number}
                </span>
                <div>
                  <p
                    className={`text-base font-bold transition-colors duration-250 ${
                      idx === active ? "text-white" : "text-slate-400 group-hover:text-white"
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-[12px] text-slate-600 font-light mt-0.5">{step.tagline}</p>
                </div>
                {idx === active && (
                  <ArrowRight className="w-4 h-4 text-teal-400 ml-auto shrink-0" />
                )}
              </button>
            ))}
          </div>

          {/* Right: detail panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative p-10 md:p-14 rounded-2xl bg-glass border border-white/5 min-h-[320px] flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-teal-500 block mb-4">
                    Phase {steps[active].number}
                  </span>
                  <h3 className="text-4xl md:text-5xl font-black text-white mb-6">
                    {steps[active].title}
                  </h3>
                  <p className="text-base text-slate-300 font-light leading-relaxed max-w-xl">
                    {steps[active].description}
                  </p>
                </div>
                <div className="mt-10 pt-6 border-t border-white/5">
                  <button
                    onClick={() => setActive((prev) => (prev + 1) % steps.length)}
                    className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-teal-400 hover:text-teal-300 transition-colors"
                  >
                    {active < steps.length - 1 ? "Next Phase" : "Start Over"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
