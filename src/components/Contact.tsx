"use client";

import React, { useState } from "react";
import { Mail, MessageSquare, Send, Check } from "lucide-react";
import confetti from "canvas-confetti";

const services = [
  "Technology Solutions",
  "Professional Consulting",
  "Professional Development",
  "Innovation & Research",
  "Partnership Inquiry",
  "General Enquiry",
];

export default function Contact() {
  const [form, setForm]           = useState({ name: "", email: "", organisation: "", service: "", message: "" });
  const [errors, setErrors]       = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const validate = () => {
    const e = { name: "", email: "" };
    let ok = true;
    if (!form.name.trim())                     { e.name  = "Name is required."; ok = false; }
    if (!form.email.trim())                    { e.email = "Email is required."; ok = false; }
    else if (!/\S+@\S+\.\S+/.test(form.email)){ e.email = "Please enter a valid email."; ok = false; }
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
        throw new Error(result.message || "We could not send your message. Please email us directly.");
      }

      confetti({ particleCount: 120, spread: 72, origin: { y: 0.65 }, colors: ["#14b8a6", "#5eead4", "#0d9488"] });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({ name: "", email: "", organisation: "", service: "", message: "" });
      }, 5000);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We could not send your message. Please email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const field = "w-full px-4 py-3 rounded-xl bg-white/5 border text-sm text-white placeholder:text-slate-600 focus:outline-none transition-colors";
  const ok    = "border-white/10 focus:border-teal-500";
  const err   = "border-red-500/40 focus:border-red-400";

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-navy-950 overflow-hidden">

      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-teal-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-4">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-5">
            Let&apos;s start a conversation.
          </h2>
          <p className="text-slate-400 font-light leading-relaxed">
            Whether you have a specific project in mind or want to explore what&apos;s possible — we would like to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left: info + channels */}
          <div className="lg:col-span-4 flex flex-col gap-5">

            <div className="p-7 rounded-2xl bg-glass border border-white/5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-5">Direct Channels</p>
              <div className="flex flex-col gap-4">
                <a
                  href="mailto:contact@futurixgroup.com"
                  className="flex items-center gap-3 text-sm text-slate-300 hover:text-teal-400 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-teal-500 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  contact@futurixgroup.com
                </a>
                <a
                  href="https://wa.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-slate-300 hover:text-teal-400 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-teal-500 shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="p-7 rounded-2xl bg-glass border border-white/5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4">Response Time</p>
              <p className="text-sm text-slate-400 font-light leading-relaxed">
                We typically respond within one business day. For urgent matters, WhatsApp is the fastest channel.
              </p>
            </div>

          </div>

          {/* Right: form */}
          <div className="lg:col-span-8">
            <div className="p-8 md:p-10 rounded-2xl bg-glass border border-white/5">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16 gap-5">
                  <div className="w-14 h-14 rounded-full bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-400">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message received.</h3>
                  <p className="text-sm text-slate-400 max-w-sm font-light leading-relaxed">
                    Thank you for reaching out. We will be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Full Name *</label>
                      <input
                        type="text" placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={`${field} ${errors.name ? err : ok}`}
                      />
                      {errors.name && <span className="text-[11px] text-red-400">{errors.name}</span>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Email Address *</label>
                      <input
                        type="email" placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={`${field} ${errors.email ? err : ok}`}
                      />
                      {errors.email && <span className="text-[11px] text-red-400">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Organisation</label>
                    <input
                      type="text" placeholder="Company or institution (optional)"
                      value={form.organisation}
                      onChange={(e) => setForm({ ...form, organisation: e.target.value })}
                      className={`${field} ${ok}`}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Area of Interest</label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className={`${field} ${ok} appearance-none cursor-pointer bg-navy-900`}
                    >
                      <option value="" className="bg-navy-900 text-slate-400">Select an area</option>
                      {services.map((s) => (
                        <option key={s} value={s} className="bg-navy-900">{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Message</label>
                    <textarea
                      rows={5} placeholder="Tell us about your situation or what you're looking to achieve..."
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
                    {isSubmitting ? "Sending..." : "Send Message"} <Send className="w-3.5 h-3.5" />
                  </button>
                  {submitError && (
                    <p className="text-center text-xs text-red-400">
                      {submitError}
                    </p>
                  )}

                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
