"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";

const ThreeCanvas = dynamic(() => import("./ThreeCanvas"), { ssr: false });

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-navy-950 px-6">

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_50%,transparent_100%)] pointer-events-none" />

      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-teal-500/8 rounded-full blur-[140px] pointer-events-none animate-glow" />
      <div className="absolute bottom-0 right-1/4 w-[380px] h-[380px] bg-navy-700/30 rounded-full blur-[100px] pointer-events-none" />

      {/* 3D Canvas — background */}
      <ThreeCanvas />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-8 pt-24">

        {/* Eyebrow chip */}
        <motion.div
          custom={0} variants={fadeUp} initial="hidden" animate="visible"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/8 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400 select-none"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
          futurixgroup.com
        </motion.div>

        {/* Main headline */}
        <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible">
          <h1 className="text-6xl md:text-8xl lg:text-[96px] font-black tracking-tight leading-[0.92] text-white select-none">
            Building<br />
            <span className="text-gradient-teal">the Future.</span>
          </h1>
        </motion.div>

        {/* Descriptor line */}
        <motion.p
          custom={2} variants={fadeUp} initial="hidden" animate="visible"
          className="text-sm md:text-base text-slate-400 tracking-[0.18em] uppercase font-medium max-w-xl"
        >
          Technology&nbsp;&nbsp;·&nbsp;&nbsp;Consulting&nbsp;&nbsp;·&nbsp;&nbsp;Education&nbsp;&nbsp;·&nbsp;&nbsp;AI&nbsp;&nbsp;·&nbsp;&nbsp;Digital Transformation
        </motion.p>

        {/* Sub-copy */}
        <motion.p
          custom={3} variants={fadeUp} initial="hidden" animate="visible"
          className="text-base md:text-lg text-slate-400 font-light leading-relaxed max-w-2xl"
        >
          An innovation ecosystem that helps individuals, startups, and enterprises grow through practical knowledge, precise technology, and long-term strategic value.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={4} variants={fadeUp} initial="hidden" animate="visible"
          className="flex flex-col sm:flex-row items-center gap-4 mt-2"
        >
          <Link
            href="/#services"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[13px] font-semibold uppercase tracking-wider text-white bg-teal-500 hover:bg-teal-400 hover:shadow-[0_0_28px_rgba(20,184,166,0.35)] transition-all duration-250"
          >
            Explore Our Work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[13px] font-semibold uppercase tracking-wider text-slate-300 hover:text-white bg-white/5 border border-white/8 hover:bg-white/10 transition-all duration-250"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        custom={5} variants={fadeUp} initial="hidden" animate="visible"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 pointer-events-none select-none"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </motion.div>
    </section>
  );
}
