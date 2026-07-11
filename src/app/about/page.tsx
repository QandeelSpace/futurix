"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { imageAssets } from "@/lib/assets";
import { useLang } from "@/lib/LanguageContext";
import { t, tx } from "@/lib/translations";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22,1,0.36,1] as [number,number,number,number] },
  }),
};

export default function AboutPage() {
  const { lang } = useLang();

  return (
    <>
      <Navbar />
      <main className="flex-grow">

        {/* ── Page Hero ── */}
        <section className="relative pt-[10.5rem] pb-24 bg-[#050b13] overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,#000_72%,transparent_100%)] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <motion.p custom={0} variants={fadeUp} initial="hidden" animate="visible"
              className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-5">
              {tx(t.about.label, lang)}
            </motion.p>
            <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="text-6xl md:text-8xl font-black text-white tracking-tight leading-tight mb-6 max-w-3xl">
              {tx(t.about.answer_title, lang)}
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="text-base md:text-lg text-slate-400 font-light leading-relaxed max-w-2xl">
              {tx(t.about.answer_body, lang)}
            </motion.p>
          </div>
        </section>

        {/* ── Vision + Mission ── */}
        <section className="py-20 bg-[#07111c]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="p-8 md:p-12 rounded-2xl bg-glass border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-teal-500 mb-5">{tx(t.about.vision_label, lang)}</p>
                <p className="text-xl md:text-2xl font-semibold text-white leading-snug">{tx(t.about.vision, lang)}</p>
              </motion.div>
              <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="p-8 md:p-12 rounded-2xl bg-glass border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent" />
                <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-teal-500 mb-5">{tx(t.about.mission_label, lang)}</p>
                <p className="text-xl md:text-2xl font-semibold text-white leading-snug mb-4">{tx(t.about.mission, lang)}</p>
                <p className="text-sm text-slate-400 font-light leading-relaxed">{tx(t.about.mission_sub, lang)}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Visual + What is FUTURIX? ── */}
        <section className="py-20 bg-[#050b13] overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-20">
              <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/5">
                <Image src={imageAssets.about} alt="About FUTURIX" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
              </motion.div>
              <div>
                <motion.h2 custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="text-3xl md:text-4xl font-bold text-white mb-8">{tx(t.about.what_title, lang)}</motion.h2>
                <div className="flex flex-col">
                  {(isAr(lang) ? t.about.not_just.ar : t.about.not_just.en).map((item: string, i: number) => (
                    <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                      className="group flex items-center gap-4 py-4 border-b border-white/5 last:border-0">
                      <span className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-600 w-8 shrink-0">0{i + 1}</span>
                      <p className="text-xl font-semibold text-slate-300 group-hover:text-white transition-colors">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Answer block */}
            <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="relative p-10 md:p-14 rounded-2xl bg-teal-500/5 border border-glass-teal overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-teal-500 mb-5">{tx(t.about.answer_label, lang)}</p>
              <p className="text-3xl md:text-4xl font-bold text-white mb-5 max-w-2xl">{tx(t.about.answer_title, lang)}</p>
              <p className="text-slate-300 font-light leading-relaxed max-w-2xl">{tx(t.about.answer_body, lang)}</p>
              <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{tx(t.about.footer_label, lang)}</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="py-20 bg-[#07111c]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.p custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-4">{tx(t.about.values_title, lang)}</motion.p>
            <div className="flex flex-wrap gap-3 mt-4">
              {t.about.values.map((v, i) => (
                <motion.span key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="px-5 py-2.5 rounded-full bg-white/5 border border-white/8 text-[13px] font-semibold text-slate-300 hover:text-white hover:border-white/15 hover:bg-white/8 transition-all">
                  {tx(v, lang)}
                </motion.span>
              ))}
            </div>
            <motion.div custom={6} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="mt-10 p-7 rounded-2xl bg-glass border border-white/5 max-w-xl">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">{tx(t.about.tone_title, lang)}</p>
              <p className="text-base font-semibold text-white">{tx(t.about.tone, lang)}</p>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}

function isAr(lang: string) { return lang === "ar"; }
