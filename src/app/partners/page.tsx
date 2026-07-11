"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLang } from "@/lib/LanguageContext";
import { t, tx } from "@/lib/translations";
import { IconHandshake, IconArrowUpRight } from "@/components/icons";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22,1,0.36,1] as [number,number,number,number] },
  }),
};

export default function PartnersPage() {
  const { lang } = useLang();
  const p = t.partners;

  return (
    <>
      <Navbar />
      <main className="flex-grow">

        {/* Header */}
        <section className="relative pt-[10.5rem] pb-24 bg-[#050b13] overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,#000_72%,transparent_100%)] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <motion.p custom={0} variants={fadeUp} initial="hidden" animate="visible"
              className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-5">{tx(p.label, lang)}</motion.p>
            <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="text-5xl md:text-7xl font-black text-white tracking-tight mb-6 max-w-3xl leading-tight">{tx(p.title, lang)}</motion.h1>
            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="text-base md:text-lg text-slate-400 font-light leading-relaxed max-w-2xl">{tx(p.sub, lang)}</motion.p>
          </div>
        </section>

        {/* Partner types */}
        <section className="py-20 bg-[#07111c]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
              {p.types.map((pt, idx) => (
                <motion.div key={idx} custom={idx} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="group p-8 md:p-10 rounded-2xl bg-glass border border-white/5 hover:border-white/10 transition-all duration-250">
                  <span className="text-[10px] font-black uppercase tracking-widest text-teal-400 block mb-3">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">{tx(pt.label, lang)}</h3>
                  <p className="text-sm text-slate-400 font-light leading-relaxed">{tx(pt.desc, lang)}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div custom={4} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="relative p-8 md:p-12 rounded-2xl bg-teal-500/5 border border-glass-teal flex flex-col md:flex-row items-start md:items-center justify-between gap-6 overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" />
              <div className="flex items-start gap-5">
                <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
                  <IconHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{tx(p.cta_title, lang)}</h3>
                  <p className="text-sm text-slate-400 font-light">{tx(p.cta_body, lang)}</p>
                </div>
              </div>
              <Link href="/contact"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[13px] font-semibold uppercase tracking-wider bg-teal-500 hover:bg-teal-400 text-white transition-all">
                {tx(p.cta, lang)} <IconArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Partnership values */}
        <section className="py-20 bg-[#050b13]">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { en: "Mutual alignment", ar: "التوافق المتبادل", body: { en: "We look for partners who share the same commitment to quality and long-term thinking.", ar: "نبحث عن شركاء يشاركون نفس الالتزام بالجودة والتفكير بعيد المدى." } },
                { en: "Clear value exchange", ar: "تبادل قيمة واضح", body: { en: "Every partnership should create tangible value on both sides — clearly defined from the start.", ar: "يجب أن تُنتج كل شراكة قيمة ملموسة على كلا الجانبين — محددة بوضوح منذ البداية." } },
                { en: "Long-term intent", ar: "نية طويلة الأمد", body: { en: "We are not interested in one-off collaborations. We build relationships that evolve and grow.", ar: "لسنا مهتمين بتعاونات عابرة. نبني علاقات تتطور وتنمو." } },
              ].map((v, i) => (
                <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                  className="p-7 rounded-2xl bg-glass border border-white/5 hover:border-white/10 transition-all">
                  <p className="text-base font-bold text-white mb-3">{lang === "en" ? v.en : v.ar}</p>
                  <p className="text-sm text-slate-400 font-light leading-relaxed">{tx(v.body, lang)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
