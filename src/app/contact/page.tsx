"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLang } from "@/lib/LanguageContext";
import { t, tx } from "@/lib/translations";
import { IconMail, IconWhatsApp, IconCheck } from "@/components/icons";
import confetti from "canvas-confetti";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

export default function ContactPage() {
  const { lang } = useLang();
  const c = t.contact;

  const [form, setForm]           = useState({ name: "", email: "", organisation: "", service: "", message: "" });
  const [errors, setErrors]       = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const e = { name: "", email: "" };
    let ok = true;
    if (!form.name.trim()) {
      e.name = tx(c.err_name, lang);
      ok = false;
    }
    if (!form.email.trim()) {
      e.email = tx(c.err_email_req, lang);
      ok = false;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      e.email = tx(c.err_email_valid, lang);
      ok = false;
    }
    setErrors(e);
    return ok;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.message || (lang === "ar" ? "تعذر إرسال رسالتك. يرجى استخدام البريد المباشر." : "We could not send your message. Please email us directly."));
      }

      confetti({ particleCount: 120, spread: 72, origin: { y: 0.65 }, colors: ["#14b8a6", "#5eead4", "#0d9488"] });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", email: "", organisation: "", service: "", message: "" });
      }, 5000);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : lang === "ar"
            ? "تعذر إرسال رسالتك. يرجى استخدام البريد المباشر."
            : "We could not send your message. Please email us directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = "w-full px-4 py-3 rounded-xl bg-white/5 border text-sm text-white placeholder:text-slate-650 focus:outline-none transition-colors";
  const ok    = "border-white/10 focus:border-teal-500";
  const err   = "border-red-500/40 focus:border-red-400";

  return (
    <>
      <Navbar />
      <main className="flex-grow pt-[10.5rem] pb-24 bg-[#050b13] relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:linear-gradient(to_bottom,#000_42%,transparent_72%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-2xl mb-16">
            <motion.p custom={0} variants={fadeUp} initial="hidden" animate="visible"
              className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-4">
              {tx(c.label, lang)}
            </motion.p>
            <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="text-5xl md:text-7xl font-black text-white tracking-tight mb-5 leading-tight">
              {tx(c.title, lang)}
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="text-base md:text-lg text-slate-400 font-light leading-relaxed">
              {tx(c.sub, lang)}
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Info */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="p-7 rounded-2xl bg-glass border border-white/5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-5">{tx(c.channels_label, lang)}</p>
                <div className="flex flex-col gap-4">
                  <a href="mailto:contact@futurixgroup.com"
                    className="flex items-center gap-3 text-sm text-slate-300 hover:text-teal-400 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-teal-500 shrink-0">
                      <IconMail className="w-4 h-4" />
                    </div>
                    contact@futurixgroup.com
                  </a>
                  <a href="https://wa.me" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-slate-300 hover:text-teal-400 transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-teal-500 shrink-0">
                      <IconWhatsApp className="w-4 h-4" />
                    </div>
                    {tx(c.whatsapp, lang)}
                  </a>
                </div>
              </motion.div>

              <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="p-7 rounded-2xl bg-glass border border-white/5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">{tx(c.response_label, lang)}</p>
                <p className="text-sm text-slate-400 font-light leading-relaxed">
                  {tx(c.response_body, lang)}
                </p>
              </motion.div>
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-8">
              <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                className="p-8 md:p-10 rounded-2xl bg-glass border border-white/5">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center text-center py-16 gap-5">
                    <div className="w-14 h-14 rounded-full bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-400">
                      <IconCheck className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{tx(c.success_title, lang)}</h3>
                    <p className="text-sm text-slate-400 max-w-sm font-light leading-relaxed">
                      {tx(c.success_body, lang)}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{tx(c.name_label, lang)}</label>
                        <input
                          type="text" placeholder={tx(c.name_ph, lang)}
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={`${field} ${errors.name ? err : ok}`}
                        />
                        {errors.name && <span className="text-[11px] text-red-400">{errors.name}</span>}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{tx(c.email_label, lang)}</label>
                        <input
                          type="email" placeholder={tx(c.email_ph, lang)}
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className={`${field} ${errors.email ? err : ok}`}
                        />
                        {errors.email && <span className="text-[11px] text-red-400">{errors.email}</span>}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{tx(c.org_label, lang)}</label>
                      <input
                        type="text" placeholder={tx(c.org_ph, lang)}
                        value={form.organisation}
                        onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                        className={`${field} ${ok}`}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{tx(c.service_label, lang)}</label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className={`${field} ${ok} appearance-none cursor-pointer bg-[#07111c]`}
                      >
                        <option value="" className="bg-[#07111c] text-slate-400">{tx(c.service_ph, lang)}</option>
                        {c.services_opts[lang].map((s: string) => (
                          <option key={s} value={s} className="bg-[#07111c]">{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{tx(c.msg_label, lang)}</label>
                      <textarea
                        rows={5} placeholder={tx(c.msg_ph, lang)}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={`${field} ${ok} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-[13px] font-semibold uppercase tracking-wider bg-teal-500 hover:bg-teal-400 text-white hover:shadow-[0_0_24px_rgba(20,184,166,0.3)] transition-all duration-250 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (lang === "ar" ? "جارٍ الإرسال..." : "Sending...") : tx(c.submit, lang)}
                    </button>
                    {submitError && (
                      <p className="text-center text-xs text-red-400">
                        {submitError}
                      </p>
                    )}
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
