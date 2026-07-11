"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { imageAssets } from "@/lib/assets";
import { useLang } from "@/lib/LanguageContext";
import { t, tx } from "@/lib/translations";
import { IconEcosystem, IconArrowUpRight, IconProgramming } from "@/components/icons";
import { Layers, Zap, BookOpen, Code2, Users, Compass } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22,1,0.36,1] as [number,number,number,number] },
  }),
};

const categoryIcons = [Layers, Zap, BookOpen, Code2, Users, Compass];

export default function AcademyPage() {
  const { lang } = useLang();
  const eco = t.ecosystem;

  return (
    <>
      <Navbar />
      <main className="flex-grow">

        {/* Header */}
        <section className="relative pt-[10.5rem] pb-24 bg-[#050b13] overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,#000_72%,transparent_100%)] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <motion.p custom={0} variants={fadeUp} initial="hidden" animate="visible"
              className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-5">{tx(eco.label, lang)}</motion.p>
            <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="text-5xl md:text-7xl font-black text-white tracking-tight mb-6 max-w-3xl leading-tight">{tx(eco.title, lang)}</motion.h1>
            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="text-base md:text-lg text-slate-400 font-light leading-relaxed max-w-2xl">{tx(eco.sub, lang)}</motion.p>
          </div>
        </section>

        {/* Ecosystem Feature */}
        <section className="py-20 bg-[#07111c]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">

              {/* Ecosystem large card */}
              <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="lg:col-span-7 relative p-8 md:p-12 rounded-2xl bg-glass border border-white/5 hover:border-white/10 transition-all duration-350 group overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(20,184,166,0.03)_0%,transparent_60%)] pointer-events-none" />

                {/* Image strip inside card */}
                <div className="relative rounded-xl overflow-hidden h-48 mb-8 border border-white/5">
                  <Image src={imageAssets.ecosystem} alt="FUTURIX ecosystem" fill className="object-cover opacity-70" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-500/25 text-[10px] font-bold uppercase tracking-widest text-teal-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
                      {tx(eco.lavq_badge, lang)}
                    </span>
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                      <IconProgramming className="w-5 h-5" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight group-hover:text-teal-300 transition-colors">
                      {lang === "en" ? "FUTURIX Ecosystem" : "منظومة FUTURIX"}
                    </h2>
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-4">{tx(eco.lavq_sub, lang)}</p>
                  <p className="text-sm text-slate-300 font-light leading-relaxed mb-6 max-w-lg">{tx(eco.lavq_body, lang)}</p>
                  <Link href="/services"
                    className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-teal-400 hover:text-teal-300 transition-colors">
                    {tx(eco.lavq_cta, lang)} <IconArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>

              {/* Philosophy card */}
              <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="lg:col-span-5 p-8 md:p-10 rounded-2xl bg-glass border border-white/5 flex flex-col justify-between hover:border-white/10 transition-all">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6">
                    <IconEcosystem className="w-5 h-5" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-5">{tx(eco.philo_label, lang)}</p>
                  <p className="text-lg font-semibold text-white leading-snug mb-5">{tx(eco.philo_quote, lang)}</p>
                  <p className="text-sm text-slate-400 font-light leading-relaxed">{tx(eco.philo_body, lang)}</p>
                </div>
                <div className="mt-8 pt-6 border-t border-white/5">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-600">FUTURIX Ecosystem Strategy</p>
                </div>
              </motion.div>
            </div>

            {/* Category tiles */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {eco.categories.map((cat, idx) => {
                const CatIcon = categoryIcons[idx];
                return (
                  <motion.div key={idx} custom={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                    className="group p-5 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 hover:bg-white/5 transition-all duration-250 flex flex-col gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-500 group-hover:scale-110 transition-transform">
                      <CatIcon className="w-4 h-4" />
                    </div>
                    <p className="text-[12px] font-semibold text-slate-400 group-hover:text-white transition-colors leading-snug">
                      {tx(cat, lang)}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#050b13]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="relative p-12 md:p-16 rounded-2xl bg-glass border border-white/5 text-center overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent pointer-events-none" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {lang === "en" ? "Ready to launch your career?" : "هل أنت مستعد لبدء مستقبلك المهني؟"}
                </h2>
                <p className="text-slate-400 font-light max-w-lg mx-auto mb-8">
                  {lang === "en"
                    ? "Tell us whether you want training, consulting, or collaboration around a FUTURIX platform or company project."
                    : "أخبرنا هل تحتاج تدريبًا، أو استشارة، أو تعاونًا حول منصة أو مشروع من FUTURIX."}
                </p>
                <Link href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-[13px] font-semibold uppercase tracking-wider bg-teal-500 hover:bg-teal-400 text-white hover:shadow-[0_0_28px_rgba(20,184,166,0.35)] transition-all">
                  {lang === "en" ? "Start a Conversation" : "ابدأ محادثة"} <IconArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
