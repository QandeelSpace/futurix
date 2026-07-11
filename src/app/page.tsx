"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { imageAssets } from "@/lib/assets";
import { useLang } from "@/lib/LanguageContext";
import { t, tx } from "@/lib/translations";
import { IconEducation, IconHandshake, IconProgramming, IconEcosystem, IconArrow, IconArrowUpRight, IconCheck } from "@/components/icons";

const ThreeCanvas = dynamic(() => import("@/components/ThreeCanvas"), { ssr: false });

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const serviceIcons = [IconEducation, IconHandshake, IconProgramming, IconEcosystem];

export default function Home() {
  const { lang, isAr } = useLang();
  const services = t.services.areas;

  const stats = [
    { value: "04", label: lang === "ar" ? "ركائز عمل" : "Core areas" },
    { value: "360°", label: lang === "ar" ? "منظومة متكاملة" : "Full ecosystem" },
    { value: "B2B", label: lang === "ar" ? "أفراد وشركات" : "People & teams" },
  ];

  const outcomes = [
    lang === "ar"
      ? "برامج تدريبية عملية تؤهل الأفراد لسوق العمل التقني والتعليمي"
      : "Hands-on training programs that prepare learners for technology and education careers",

    lang === "ar"
      ? "ورش عمل واستشارات تعليمية لتطوير المدارس والمعلمين والمؤسسات"
      : "Educational workshops and consulting for schools, educators, and institutions",

    lang === "ar"
      ? "مسارات تعلم حديثة مبنية على مشاريع حقيقية ومهارات مطلوبة في السوق"
      : "Modern learning pathways built around real-world projects and in-demand skills",
  ];

  return (
    <>
      <Navbar />
      <main className="flex-grow bg-[#050b13]">

        <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#07101a] px-5 pt-28 pb-10 sm:px-6 md:pt-32 lg:pt-34">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,#000_58%,transparent_100%)] pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-teal-500/7 to-transparent pointer-events-none" />
          <div className={`absolute inset-0 hero-canvas-container opacity-70 transition-all duration-500 ${isAr ? "scale-x-[-1]" : ""}`}>
            <ThreeCanvas />
          </div>
          <div
            className="absolute inset-0 pointer-events-none transition-all duration-500"
            style={{
              backgroundImage: "radial-gradient(circle at 72% 42%, transparent 0%, var(--hero-radial-blend-mid) 31%, var(--hero-radial-blend) 70%)"
            }}
          />

          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-[1.04fr_0.96fr]">
            <div className={`flex flex-col ${isAr ? "items-end text-right" : "items-start text-left"}`}>
              <motion.div
                custom={0}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mb-5 inline-flex items-center gap-3 rounded-full border border-teal-400/16 bg-teal-400/6 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-200"
              >
                <span className="h-2 w-2 rounded-full bg-teal-300" />
                {tx(t.hero.eyebrow, lang)}
              </motion.div>

              <motion.h1
                custom={1}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="max-w-4xl text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[76px]"
              >
                {tx(t.hero.headline1, lang)}
                {" "}
                <span className="block text-gradient-teal">{tx(t.hero.headline2, lang)}</span>
              </motion.h1>

              <motion.p
                custom={2}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mt-5 max-w-2xl text-base font-light leading-relaxed text-slate-300 md:text-[17px]"
              >
                {tx(t.hero.sub, lang)}
              </motion.p>

              <motion.div
                custom={3}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
              >
                <Link
                  href="/services"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-7 py-3.5 text-[13px] font-bold uppercase tracking-wider text-white transition-all duration-250 hover:bg-teal-500 hover:shadow-[0_0_22px_rgba(13,148,136,0.22)]"
                >
                  {tx(t.hero.cta1, lang)}
                  <IconArrow className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${isAr ? "rotate-180 group-hover:-translate-x-1" : ""}`} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 text-[13px] font-bold uppercase tracking-wider text-slate-200 transition-all duration-250 hover:bg-white/10 hover:text-white"
                >
                  {tx(t.hero.cta2, lang)}
                </Link>
              </motion.div>

              <motion.div
                custom={4}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="mt-8 grid w-full max-w-2xl grid-cols-3 divide-x divide-white/8 overflow-hidden rounded-2xl border border-white/7 bg-white/[0.028] rtl:divide-x-reverse"
              >
                {stats.map((stat) => (
                  <div key={stat.label} className="p-4 sm:p-5">
                    <p className="text-2xl font-black text-white sm:text-3xl">{stat.value}</p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="relative"
            >
              <div className="relative overflow-hidden rounded-[1.5rem] border !border-white/8 bg-[#0a1725]/88 shadow-[0_22px_70px_rgba(0,0,0,0.28)] backdrop-blur-sm">
                <div className="relative h-[360px] sm:h-[410px] lg:h-[min(58vh,500px)]">
                  <Image src={imageAssets.hero} alt="FUTURIX learning environment" fill priority className="object-cover opacity-72" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07101b] via-[#07101b]/28 to-transparent" />
                  <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-teal-400/10 to-transparent" />
                </div>
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-black border !border-white/10">
                      <Image src={imageAssets.logo} alt="FUTURIX logo" width={56} height={56} className="h-full w-full object-contain" />
                    </span>
                    <div>
                      <p className="text-sm font-black tracking-[0.16em] !text-white">FUTURIX</p>
                      <p className="text-[11px] font-semibold !text-teal-100">{lang === "ar" ? "منظومة نمو ومنصات" : "Growth & platform ecosystem"}</p>
                    </div>
                  </div>
                  <span className="rounded-full !bg-white/10 px-3 py-1 text-[11px] font-bold !text-slate-200">
                    {lang === "ar" ? "تعلم · انمو · تحوّل" : "Learn · Grow · Transform"}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="grid gap-2.5">
                    {outcomes.map((item) => (
                      <div key={item} className="flex items-center gap-3 rounded-xl border !border-white/8 bg-[#07101b]/82 px-4 py-2.5 text-[13px] !text-slate-200 backdrop-blur">
                        <IconCheck className="h-4 w-4 shrink-0 !text-teal-300" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#07111c] py-[4.5rem] md:py-24">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className={`mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${isAr ? "text-right" : "text-left"}`}>
              <div>
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-400">{tx(t.services.label, lang)}</p>
                <h2 className="max-w-2xl text-3xl font-black leading-tight text-white md:text-5xl">{tx(t.services.title, lang)}</h2>
              </div>
              <Link href="/services" className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-teal-300 transition-colors hover:text-white">
                {tx(t.common.view_all, lang)} <IconArrowUpRight className={`h-3.5 w-3.5 ${isAr ? "-rotate-90" : ""}`} />
              </Link>
            </div>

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
                    className={`group flex min-h-[340px] flex-col rounded-2xl border border-white/7 bg-[#0a1724] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300/22 hover:shadow-[0_20px_54px_rgba(0,0,0,0.24)] ${isAr ? "text-right" : "text-left"}`}
                  >
                    <div className="mb-8 flex items-center justify-between">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${accent}`}>
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-600">{String(idx + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="text-2xl font-black text-white transition-colors group-hover:text-teal-300">{tx(service.title, lang)}</h3>
                    <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.08em] text-teal-300/75">{tx(service.tagline, lang)}</p>
                    <p className="mt-5 flex-grow text-sm font-light leading-relaxed text-slate-400">{tx(service.desc, lang)}</p>
                    <Link href={`/services/${service.id}`} className="mt-8 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-teal-200 transition-colors hover:text-white">
                      {tx(t.services.readMore, lang)}
                      <IconArrowUpRight className={`h-3.5 w-3.5 ${isAr ? "-rotate-90" : ""}`} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#07101a] py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-2">
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/8 ${isAr ? "lg:order-2" : ""}`}
            >
              <Image src={imageAssets.about} alt="About FUTURIX" fill className="object-cover opacity-82" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b13]/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">{tx(t.about.label, lang)}</p>
              </div>
            </motion.div>
            <motion.div
              custom={1}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={isAr ? "text-right lg:order-1" : "text-left"}
            >
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-400">{tx(t.about.label, lang)}</p>
              <h2 className="text-4xl font-black leading-tight text-white md:text-5xl">{tx(t.about.answer_title, lang)}</h2>
              <p className="mt-6 text-base font-light leading-relaxed text-slate-400">{tx(t.about.answer_body, lang)}</p>
              <Link href="/about" className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-[13px] font-bold uppercase tracking-wider text-slate-200 transition-all hover:bg-white/10 hover:text-white">
                {tx(t.nav.about, lang)} <IconArrowUpRight className={`h-4 w-4 ${isAr ? "-rotate-90" : ""}`} />
              </Link>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#0a1724] py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-[0.92fr_1.08fr]">
            <div className={isAr ? "text-right lg:order-2" : "text-left"}>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-200">{tx(t.ecosystem.label, lang)}</p>
              <h2 className="text-4xl font-black leading-tight text-white md:text-5xl">{tx(t.ecosystem.title, lang)}</h2>
              <p className="mt-6 text-base font-light leading-relaxed text-slate-400">{tx(t.ecosystem.sub, lang)}</p>
              <Link href="/academy" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-[13px] font-bold uppercase tracking-wider text-white transition-all hover:bg-teal-500">
                {tx(t.common.explore, lang)} <IconArrowUpRight className={`h-4 w-4 ${isAr ? "-rotate-90" : ""}`} />
              </Link>
            </div>
            <div className={`relative overflow-hidden rounded-[2rem] border border-white/8 bg-[#081827] ${isAr ? "lg:order-1" : ""}`}>
              <div className="relative aspect-[16/11]">
                <Image src={imageAssets.ecosystem} alt="FUTURIX ecosystem" fill className="object-cover opacity-78" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b13]/85 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-teal-300/18 bg-teal-400/8 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-teal-100">
                  {tx(t.ecosystem.lavq_badge, lang)}
                </span>
                <span className="text-2xl font-black text-white">{lang === "ar" ? "منصات FUTURIX" : "FUTURIX PLATFORMS"}</span>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
