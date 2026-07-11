"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { imageAssets } from "@/lib/assets";
import { useLang } from "@/lib/LanguageContext";
import { t, tx } from "@/lib/translations";
import { IconEducation, IconHandshake, IconProgramming, IconEcosystem, IconArrowUpRight, IconCheck } from "@/components/icons";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const serviceIcons = [IconEducation, IconHandshake, IconProgramming, IconEcosystem];

export default function ServicesPage() {
  const { lang, isAr } = useLang();
  const services = t.services.areas;

  return (
    <>
      <Navbar />
      <main className="flex-grow bg-[#050b13]">

        <section className="relative overflow-hidden bg-[#050b13] pt-[10.5rem] pb-20">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,#000_70%,transparent_100%)] pointer-events-none" />
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 md:px-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className={isAr ? "text-right" : "text-left"}
            >
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-400">{tx(t.services.label, lang)}</p>
              <h1 className="max-w-4xl text-5xl font-black leading-tight text-white md:text-7xl">{tx(t.services.title, lang)}</h1>
              <p className="mt-6 max-w-2xl text-base font-light leading-relaxed text-slate-400 md:text-lg">
                {lang === "ar"
                  ? "خدمات FUTURIX تربط بين التعليم المهني، والاستشارات، ومنصات وتطبيقات الشركة، ومشاريعها الرقمية الخاصة ضمن منظومة واحدة."
                  : "FUTURIX connects professional learning, consulting, company-owned platforms, applications, and digital projects within one practical ecosystem."}
              </p>
            </motion.div>

            <motion.div
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-[#081827]"
            >
              <div className="relative aspect-[16/11]">
                <Image src={imageAssets.technology} alt="FUTURIX programs" fill priority className="object-cover opacity-72" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b13]/90 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {services.map((service, index) => (
                  <div key={service.id} className="rounded-xl border border-white/8 bg-[#06111d]/85 p-3 backdrop-blur">
                    <p className="text-lg font-black text-white">{String(index + 1).padStart(2, "0")}</p>
                    <p className="mt-1 truncate text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{tx(service.title, lang)}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#07111c] py-[4.5rem] md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service, idx) => {
                const Icon = serviceIcons[idx];
                const accent = idx === 0 ? "text-teal-200 bg-teal-400/8 border-teal-300/16" : "text-slate-200 bg-white/5 border-white/10";
                return (
                  <motion.div
                    key={service.id}
                    custom={idx}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className={`group flex min-h-[390px] flex-col rounded-2xl border border-white/7 bg-[#0a1724] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/22 hover:shadow-[0_20px_54px_rgba(0,0,0,0.24)] ${isAr ? "text-right" : "text-left"}`}
                  >
                    <div className="mb-8 flex items-center justify-between">
                      <span className={`flex h-[52px] w-[52px] items-center justify-center rounded-2xl border ${accent}`}>
                        <Icon className="h-7 w-7" />
                      </span>
                      <span className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-600">{String(idx + 1).padStart(2, "0")}</span>
                    </div>
                    <h2 className="text-2xl font-black text-white transition-colors group-hover:text-teal-300">{tx(service.title, lang)}</h2>
                    <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.08em] text-teal-300/75">{tx(service.tagline, lang)}</p>
                    <p className="mt-6 flex-grow text-sm font-light leading-relaxed text-slate-400">{tx(service.desc, lang)}</p>
                    <Link href={`/services/${service.id}`} className="mt-8 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-teal-300 transition-colors hover:text-white">
                      {tx(t.services.readMore, lang)}
                      <IconArrowUpRight className={`h-3.5 w-3.5 ${isAr ? "-rotate-90" : ""}`} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#050b13] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className={`mb-12 max-w-3xl ${isAr ? "text-right" : "text-left"}`}>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-200">{tx(t.process.label, lang)}</p>
              <h2 className="text-4xl font-black leading-tight text-white md:text-5xl">{tx(t.process.title, lang)}</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
              {t.process.steps.map((step, idx) => (
                <motion.div
                  key={step.number}
                  custom={idx}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className={`rounded-2xl border border-white/8 bg-white/[0.035] p-5 ${isAr ? "text-right" : "text-left"}`}
                >
                  <p className="text-[11px] font-black text-teal-400">{step.number}</p>
                  <h3 className="mt-4 text-lg font-black text-white">{tx(step.title, lang)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">{tx(step.tagline, lang)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#07111c] py-[4.5rem] md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className={`rounded-[2rem] border border-teal-400/15 bg-teal-400/8 p-8 md:p-12 ${isAr ? "text-right" : "text-left"}`}>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">{tx(t.principles.cta_title, lang)}</p>
                  <h2 className="text-3xl font-black text-white md:text-4xl">{tx(t.principles.cta_body, lang)}</h2>
                </div>
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-7 py-3.5 text-[13px] font-bold uppercase tracking-wider text-white transition-all hover:bg-teal-400">
                  {tx(t.principles.cta, lang)}
                  <IconCheck className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
