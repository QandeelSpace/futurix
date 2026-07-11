"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLang } from "@/lib/LanguageContext";
import { IconArrowUpRight, IconCheck } from "@/components/icons";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22,1,0.36,1] as [number,number,number,number] },
  }),
};

interface Module { heading: { en: string; ar: string }; items: { en: string; ar: string }[] }
interface ServiceDetailProps {
  id: string;
  label: { en: string; ar: string };
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  image: string;
  modules: Module[];
  outcomes: { en: string; ar: string }[];
  Icon: React.ComponentType<{ className?: string }>;
}

export default function ServiceDetailLayout({
  label, title, description, image, modules, outcomes, Icon
}: ServiceDetailProps) {
  const { lang } = useLang();
  const tx = (o: { en: string; ar: string }) => o[lang as "en" | "ar"];

  return (
    <>
      <Navbar />
      <main className="flex-grow">

        {/* ── Hero ── */}
        <section className="relative pt-48 pb-0 bg-navy-950 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_30%,#000_50%,transparent_100%)] pointer-events-none" />
          <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <Link href="/services"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 hover:text-white mb-10 transition-colors group">
              <svg className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M10 4L6 8l4 4" /></svg>
              {lang === "en" ? "All Services" : "جميع الخدمات"}
            </Link>

            <motion.span custom={0} variants={fadeUp} initial="hidden" animate="visible"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-[10px] font-bold uppercase tracking-widest text-teal-400 mb-6">
              <Icon className="w-3.5 h-3.5" />
              {tx(label)}
            </motion.span>

            <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="text-5xl md:text-7xl font-black text-white tracking-tight leading-tight mb-6 max-w-3xl">
              {tx(title)}
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="text-base md:text-lg text-slate-400 font-light leading-relaxed max-w-2xl mb-0">
              {tx(description)}
            </motion.p>
          </div>

          {/* Full-width image strip */}
          <div className="relative mt-14 h-[320px] md:h-[420px] overflow-hidden">
            <Image src={image} alt={tx(title)} fill className="object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-950/30 via-transparent to-navy-950" />
          </div>
        </section>

        {/* ── Content ── */}
        <section className="py-20 bg-navy-950">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

              {/* Modules */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <h2 className="text-xl font-bold text-white mb-2">
                  {lang === "en" ? "What this covers" : "ما يشمله هذا"}
                </h2>
                {modules.map((m, idx) => (
                  <motion.div key={idx} custom={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                    className="group p-7 md:p-9 rounded-2xl bg-glass border border-white/5 hover:border-white/10 transition-all duration-250 relative overflow-hidden">
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/0 to-transparent group-hover:via-teal-500/30 transition-all duration-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-teal-400 block mb-3">
                      {lang === "en" ? "Area" : "مجال"} {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-5">{tx(m.heading)}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {m.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-[13px] text-slate-300">
                          <IconCheck className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                          {tx(item)}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-32">
                <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="p-7 rounded-2xl bg-glass border border-white/5">
                  <h2 className="text-base font-bold text-white mb-5">
                    {lang === "en" ? "What you can expect" : "ما يمكنك توقعه"}
                  </h2>
                  <div className="flex flex-col gap-4">
                    {outcomes.map((o, i) => (
                      <div key={i} className="flex items-start gap-3 text-[13px] text-slate-300">
                        <IconCheck className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{tx(o)}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="p-7 rounded-2xl bg-teal-500/5 border border-glass-teal text-center relative overflow-hidden">
                  <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/35 to-transparent" />
                  <h3 className="text-base font-bold text-white mb-3">
                    {lang === "en" ? "Have a specific situation?" : "لديك موقف محدد؟"}
                  </h3>
                  <p className="text-[13px] text-slate-400 font-light leading-relaxed mb-5">
                    {lang === "en"
                      ? "Tell us what you want to learn, improve, explore, or collaborate on."
                      : "أخبرنا ماذا تريد أن تتعلم، أو تطور، أو تستكشف، أو تتعاون عليه."}
                  </p>
                  <Link href="/contact"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-[12px] font-semibold uppercase tracking-wider text-white bg-teal-500 hover:bg-teal-400 transition-all">
                    {lang === "en" ? "Start a Conversation" : "ابدأ محادثة"}
                    <IconArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
