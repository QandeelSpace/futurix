"use client";

import { motion, type Variants } from "framer-motion";
import { Globe, Lightbulb, Users, Cpu, ArrowRight } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const services = [
  {
    id: "technology",
    icon: <Globe className="w-5 h-5" />,
    title: "Technology Solutions",
    tagline: "Web · Mobile · SaaS · Enterprise · Cloud · AI",
    description:
      "We design, build, and scale technology products — from web and mobile applications to complex enterprise systems and AI-integrated platforms. Every solution is built for long-term performance.",
    items: [
      "Web & Mobile Applications",
      "SaaS Platform Engineering",
      "Enterprise Systems",
      "Cloud Architecture",
      "API Development",
      "AI Integration & Automation",
      "Digital Transformation",
      "System Architecture",
    ],
  },
  {
    id: "consulting",
    icon: <Lightbulb className="w-5 h-5" />,
    title: "Professional Consulting",
    tagline: "Strategy · Architecture · Innovation · Transformation",
    description:
      "We work directly with founders, product teams, and executives to clarify direction, solve hard problems, and build systems that scale. Practical advice, not generic frameworks.",
    items: [
      "Technology Consulting",
      "Startup & Product Strategy",
      "Technical Architecture Review",
      "Business Innovation",
      "Digital Transformation Consulting",
    ],
  },
  {
    id: "development",
    icon: <Users className="w-5 h-5" />,
    title: "Professional Development",
    tagline: "Training · Mentorship · Career · Engineering",
    description:
      "We prepare developers, engineers, and professionals to operate at a higher level — through structured training, mentorship, and career-readiness programmes.",
    items: [
      "Full Stack Development",
      "Frontend & Backend Engineering",
      "DevOps & Cloud Computing",
      "Artificial Intelligence",
      "Interview & Career Preparation",
      "Technical Mentorship",
    ],
  },
  {
    id: "innovation",
    icon: <Cpu className="w-5 h-5" />,
    title: "Innovation & Research",
    tagline: "AI Products · R&D · Emerging Tech · Ventures",
    description:
      "We invest in building original products, exploring emerging technologies, and identifying what's next. FUTURIX is an expanding platform — innovation is not a department, it's the default.",
    items: [
      "AI Products & Systems",
      "Product Innovation",
      "Research & Development",
      "Emerging Technologies",
      "Future Ventures",
    ],
  },
];

export default function Divisions() {
  return (
    <section id="services" className="relative py-28 md:py-36 bg-navy-950 overflow-hidden">

      {/* Ambient */}
      <div className="absolute left-0 bottom-0 w-[450px] h-[450px] bg-teal-500/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <motion.p
            custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-[11px] font-bold uppercase tracking-[0.4em] text-teal-500 mb-4"
          >
            Core Services
          </motion.p>
          <motion.h2
            custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Four areas. One ecosystem.
          </motion.h2>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((s, idx) => (
            <motion.div
              key={s.id}
              custom={idx}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group relative p-8 md:p-10 rounded-2xl bg-glass border border-white/5 hover:border-white/10 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-350 flex flex-col gap-6 overflow-hidden"
            >
              {/* Hover accent line */}
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/0 to-transparent group-hover:via-teal-500/40 transition-all duration-500" />

              {/* Icon + label */}
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 group-hover:scale-110 transition-transform duration-300">
                  {s.icon}
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Title + tagline */}
              <div>
                <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-teal-400 transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-[11px] uppercase tracking-wider text-teal-500/70 font-semibold">
                  {s.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                {s.description}
              </p>

              {/* Items */}
              <ul className="grid grid-cols-2 gap-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[12px] text-slate-400">
                    <span className="h-1 w-1 rounded-full bg-teal-500/60 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <a
                  href={`/services/${s.id}`}
                  className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-teal-400 group-hover:text-teal-300 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
