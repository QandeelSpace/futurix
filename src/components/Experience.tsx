"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/LanguageContext";
import {
  bi,
  engagementModels,
  localize,
  serviceBySlug,
  services,
  teamGroups,
  technologyGroups,
  type Bi,
  type Service,
} from "@/lib/capabilities";

const copy = {
  services: bi("Services", "الخدمات"),
  capabilities: bi("Capability matrix", "مصفوفة القدرات"),
  teams: bi("Engineering teams", "الفرق الهندسية"),
  technology: bi("Technology expertise", "الخبرة التقنية"),
  partnerships: bi("Partnerships", "الشراكات"),
  contact: bi("Contact", "تواصل"),
  explore: bi("Explore our IT capabilities", "استكشف قدراتنا التقنية"),
  partner: bi("Partner with us", "كن شريكاً لنا"),
  details: bi("Explore capability", "استكشف القدرة"),
  availability: bi("Availability", "التوافر"),
  allServices: bi("All service domains", "جميع مجالات الخدمة"),
  inquire: bi("Discuss an engagement", "ناقش فرصة تعاون"),
  condition: bi(
    "Service scope, technology stack and specialist availability are confirmed during discovery. This development content is subject to business approval before publication.",
    "يُؤكَّد نطاق الخدمة والحزمة التقنية وتوافر المتخصصين خلال الاستكشاف. يخضع هذا المحتوى التطويري لاعتماد الأعمال قبل النشر.",
  ),
};

function useText() {
  const { lang } = useLang();
  return (value: Bi) => localize(value, lang);
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export function Shell({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLang();
  const T = useText();
  const [menu, setMenu] = useState(false);
  // Route links in the open menu close it before navigation.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const nav = [
    { href: "/services", label: copy.services },
    { href: "/capabilities", label: copy.capabilities },
    { href: "/teams", label: copy.teams },
    { href: "/technology", label: copy.technology },
    { href: "/partnerships", label: copy.partnerships },
  ];
  return (
    <div className="fx">
      <a className="fx-skip" href="#main">
        {lang === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
      </a>
      <header className="fx-header">
        <div className="fx-nav-wrap">
          <Link href="/" className="fx-logo">
            <Image src="/futurix-logo.png" alt="" width={44} height={44} />
            <span>
              <strong>FUTURIX</strong>
              <small>GROUP / FOR WHAT COMES NEXT</small>
            </span>
          </Link>
          <nav
            className="fx-nav"
            aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}
          >
            <Link href="/services">{T(copy.services)}</Link>
            <Link href="/capabilities">{T(copy.capabilities)}</Link>
            <Link href="/teams">{T(copy.teams)}</Link>
            <Link href="/partnerships">{T(copy.partnerships)}</Link>
          </nav>
          <div className="fx-nav-actions">
            <button
              className="fx-lang"
              type="button"
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              aria-label={
                lang === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"
              }
            >
              {lang === "en" ? "العربية" : "EN"}
            </button>
            <Link className="fx-nav-contact" href="/contact">
              {T(copy.contact)} <Arrow />
            </Link>
            <button
              className="fx-menu-toggle"
              type="button"
              aria-expanded={menu}
              aria-controls="fx-mega"
              onClick={() => setMenu(!menu)}
            >
              {menu ? "✕" : "☰"}
              <span>{lang === "ar" ? "القائمة" : "Menu"}</span>
            </button>
          </div>
        </div>
        {menu && (
          <div id="fx-mega" className="fx-mega">
            <div className="fx-mega-intro">
              <span className="fx-kicker">
                FUTURIX / {lang === "ar" ? "القدرات" : "CAPABILITIES"}
              </span>
              <h2>
                {lang === "ar"
                  ? "شريك تقني واحد. خبرات متعددة."
                  : "One partner. A complete technology view."}
              </h2>
              <Link href="/contact" onClick={() => setMenu(false)}>
                {T(copy.inquire)} <Arrow />
              </Link>
            </div>
            <div className="fx-mega-links">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenu(false)}
                >
                  {T(item.label)} <Arrow />
                </Link>
              ))}
              <Link href="/industries" onClick={() => setMenu(false)}>
                {lang === "ar" ? "حلول القطاعات" : "Industry solutions"}{" "}
                <Arrow />
              </Link>
              <Link href="/about" onClick={() => setMenu(false)}>
                {lang === "ar" ? "عن الشركة" : "About"} <Arrow />
              </Link>
              <Link href="/contact" onClick={() => setMenu(false)}>
                {T(copy.contact)} <Arrow />
              </Link>
            </div>
            <div className="fx-mega-services">
              <span className="fx-kicker">13 / {T(copy.services)}</span>
              {services.map((service, i) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={() => setMenu(false)}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {T(service.title)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>
      <div id="main">{children}</div>
      <footer className="fx-footer">
        <div className="fx-container">
          <div className="fx-footer-top">
            <div>
              <span className="fx-kicker">FUTURIX GROUP</span>
              <h2>{lang === "ar" ? "لما هو قادم." : "For what comes next."}</h2>
              <p>
                {lang === "ar"
                  ? "شريك تقني واحد. خبرات متعددة التخصصات. تسليم متكامل."
                  : "One technology partner. Multidisciplinary expertise. End-to-end delivery."}
              </p>
            </div>
            <Link className="fx-btn fx-btn-teal" href="/contact">
              {T(copy.partner)} <Arrow />
            </Link>
          </div>
          <div className="fx-footer-links">
            <Link href="/services">{T(copy.services)}</Link>
            <Link href="/capabilities">{T(copy.capabilities)}</Link>
            <Link href="/teams">{T(copy.teams)}</Link>
            <Link href="/technology">{T(copy.technology)}</Link>
            <Link href="/partnerships">{T(copy.partnerships)}</Link>
            <Link href="/industries">
              {lang === "ar" ? "القطاعات" : "Industries"}
            </Link>
            <Link href="/contact">{T(copy.contact)}</Link>
          </div>
          <p className="fx-footnote">
            © {new Date().getFullYear()} Futurix Group.{" "}
            {lang === "ar"
              ? "تخضع عروض الخدمات للنطاق والاعتماد والتوافر."
              : "Service offerings are subject to scope, approval and availability."}
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  body,
  light = false,
}: {
  eyebrow: Bi;
  title: Bi;
  body?: Bi;
  light?: boolean;
}) {
  const T = useText();
  return (
    <div className={`fx-section-head ${light ? "fx-on-light" : ""}`}>
      <span className="fx-kicker">{T(eyebrow)}</span>
      <h2>{T(title)}</h2>
      {body && <p>{T(body)}</p>}
    </div>
  );
}

export function ServiceExplorer({
  compact = false,
  initial,
}: {
  compact?: boolean;
  initial?: string;
}) {
  const { lang } = useLang();
  const T = useText();
  const [selected, setSelected] = useState(initial || services[0].slug);
  const item = serviceBySlug(selected) || services[0];
  const activeIndex = services.findIndex(
    (service) => service.slug === item.slug,
  );
  const onKeys = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const next =
      (index + (event.key === "ArrowDown" ? 1 : -1) + services.length) %
      services.length;
    setSelected(services[next].slug);
    document.getElementById(`fx-tab-${next}`)?.focus();
  };
  return (
    <div className={`fx-explorer ${compact ? "fx-explorer-compact" : ""}`}>
      <div
        className="fx-explorer-tabs"
        role="tablist"
        aria-label={lang === "ar" ? "مجالات الخدمات" : "Service domains"}
        aria-orientation="vertical"
      >
        {services.map((service, i) => (
          <button
            id={`fx-tab-${i}`}
            key={service.slug}
            type="button"
            role="tab"
            aria-selected={selected === service.slug}
            aria-controls="fx-explorer-panel"
            tabIndex={selected === service.slug ? 0 : -1}
            onClick={() => setSelected(service.slug)}
            onKeyDown={(e) => onKeys(e, i)}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            {T(service.title)}
            <Arrow />
          </button>
        ))}
      </div>
      <div
        id="fx-explorer-panel"
        className="fx-explorer-panel"
        role="tabpanel"
        aria-labelledby={`fx-tab-${activeIndex}`}
      >
        <span className="fx-kicker">
          {String(activeIndex + 1).padStart(2, "0")} / {T(item.group)}
        </span>
        <h3>{T(item.title)}</h3>
        <p>{T(item.summary)}</p>
        <div className="fx-explorer-stages">
          {item.methodology[lang]
            .split(/[,،]/)
            .slice(0, 3)
            .map((stage, i) => (
              <span key={i}>
                <small>0{i + 1}</small>
                {stage.trim()}
              </span>
            ))}
        </div>
        <div className="fx-explorer-detail">
          <div>
            <b>{lang === "ar" ? "التخصصات" : "Disciplines"}</b>
            {item.disciplines.map((d) => (
              <span key={d.en}>{T(d)}</span>
            ))}
          </div>
          <div>
            <b>{lang === "ar" ? "المخرجات" : "Typical outputs"}</b>
            {item.deliverables.map((d) => (
              <span key={d.en}>{T(d)}</span>
            ))}
          </div>
        </div>
        <Link className="fx-text-link" href={`/services/${item.slug}`}>
          {T(copy.details)} <Arrow />
        </Link>
      </div>
    </div>
  );
}

function ServiceGrid({ limit }: { limit?: number }) {
  const T = useText();
  return (
    <div className="fx-service-grid">
      {services.slice(0, limit).map((service, i) => (
        <Link
          className="fx-service-card"
          key={service.slug}
          href={`/services/${service.slug}`}
        >
          <span className="fx-service-index">
            {String(i + 1).padStart(2, "0")} / {T(service.group)}
          </span>
          <h3>{T(service.title)}</h3>
          <p>{T(service.summary)}</p>
          <span className="fx-card-arrow">
            <Arrow />
          </span>
        </Link>
      ))}
    </div>
  );
}

function TeamGrid({ limit }: { limit?: number }) {
  const T = useText();
  return (
    <div className="fx-team-grid">
      {teamGroups.slice(0, limit).map((group, i) => (
        <article className="fx-team-card" key={group.title.en}>
          <span>0{i + 1} / DISCIPLINE</span>
          <h3>{T(group.title)}</h3>
          <p>{T(group.roles)}</p>
        </article>
      ))}
    </div>
  );
}

function TechnologyGrid({ limit }: { limit?: number }) {
  const T = useText();
  return (
    <div className="fx-tech-grid">
      {technologyGroups.slice(0, limit).map((group) => (
        <article className="fx-tech-card" key={group.title.en}>
          <h3>{T(group.title)}</h3>
          <p>{T(group.detail)}</p>
          <small>{group.examples}</small>
        </article>
      ))}
    </div>
  );
}

function FinalCta() {
  const { lang } = useLang();
  return (
    <section className="fx-final">
      <div className="fx-container">
        <span className="fx-kicker">PARTNER / FUTURIX</span>
        <h2>
          {lang === "ar"
            ? "ابنِ فريقك التقني التالي."
            : "Build what comes next, together."}
        </h2>
        <p>
          {lang === "ar"
            ? "شاركنا متطلباتك لنحدد التخصصات والنطاق ونموذج التسليم المناسب."
            : "Tell us your requirements. We will define the disciplines, scope and delivery model together."}
        </p>
        <Link className="fx-btn fx-btn-teal" href="/contact?topic=partnership">
          {lang === "ar"
            ? "ابدأ محادثة شراكة"
            : "Start a partnership conversation"}{" "}
          <Arrow />
        </Link>
      </div>
    </section>
  );
}

function ResourceCard({
  href,
  label,
  title,
}: {
  href: string;
  label: string;
  title: Bi;
}) {
  const T = useText();
  const approved = process.env.NEXT_PUBLIC_CONTENT_APPROVED === "true";
  const content = (
    <>
      <span>{label}</span>
      <h3>{T(title)}</h3>
      <span>
        {approved ? <Arrow /> : T(bi("Approval pending", "بانتظار الاعتماد"))}
      </span>
    </>
  );
  return approved ? (
    <a href={href} download>
      {content}
    </a>
  ) : (
    <div className="fx-resource-pending">{content}</div>
  );
}

export function HomeExperience() {
  const { lang } = useLang();
  const T = useText();
  return (
    <Shell>
      <main>
        <section className="fx-hero">
          <div className="fx-hero-grid" aria-hidden="true" />
          <div className="fx-container fx-hero-inner">
            <div className="fx-hero-copy">
              <span className="fx-kicker">
                FUTURIX GROUP / TECHNOLOGY DELIVERY
              </span>
              <h1>
                {lang === "ar"
                  ? "شريكك التقني العالمي."
                  : "Your global technology partner."}
              </h1>
              <p>
                {lang === "ar"
                  ? "تجمع فوتوريكس جروب خبرات متعددة التخصصات في هندسة البرمجيات والأمن السيبراني وضمان الجودة والذكاء الاصطناعي والبنية السحابية وهندسة البيانات والحلول المؤسسية."
                  : "Futurix Group brings together multidisciplinary expertise across software engineering, cybersecurity, quality assurance, artificial intelligence, cloud infrastructure, data engineering, and enterprise technology solutions."}
              </p>
              <div className="fx-hero-actions">
                <Link className="fx-btn fx-btn-teal" href="/capabilities">
                  {T(copy.explore)} <Arrow />
                </Link>
                <Link className="fx-btn fx-btn-outline" href="/partnerships">
                  {T(copy.partner)} <Arrow />
                </Link>
              </div>
              {process.env.NEXT_PUBLIC_CONTENT_APPROVED === "true" && (
                <a className="fx-profile-download" href="/corporate/Futurix-Group-Corporate-Profile.pdf" download>
                  {lang === "ar" ? "حمّل ملف الشركة" : "Download company profile"} <Arrow />
                </a>
              )}
              <div className="fx-hero-meta">
                <span>
                  13 {lang === "ar" ? "مجال خدمة" : "service domains"}
                </span>
                <span>
                  07 {lang === "ar" ? "مجموعات تخصصية" : "team disciplines"}
                </span>
                <span>
                  {lang === "ar"
                    ? "حسب النطاق والتوافر"
                    : "Scoped to partner needs"}
                </span>
              </div>
            </div>
            <div className="fx-hero-art" aria-hidden="true">
              <div className="fx-orbit fx-orbit-one" />
              <div className="fx-orbit fx-orbit-two" />
              <Image
                src="/futurix-core-d.webp"
                alt=""
                width={780}
                height={780}
                priority
                unoptimized
                sizes="(max-width: 800px) 100vw, 55vw"
              />
              <span className="fx-art-label fx-art-a">01 / ENGINEER</span>
              <span className="fx-art-label fx-art-b">02 / SECURE</span>
              <span className="fx-art-label fx-art-c">03 / DELIVER</span>
            </div>
          </div>
          <div className="fx-hero-bottom">
            <span>ONE TECHNOLOGY PARTNER</span>
            <span>MULTIDISCIPLINARY EXPERTISE</span>
            <span>END-TO-END DELIVERY</span>
          </div>
        </section>
        <section className="fx-intro fx-light">
          <div className="fx-container fx-intro-grid">
            <div>
              <span className="fx-kicker">
                01 / {lang === "ar" ? "ما نقدمه" : "WHAT WE DO"}
              </span>
              <h2>
                {lang === "ar"
                  ? "قدرات متكاملة. فريق يُشكّل حسب الحاجة."
                  : "Connected capabilities. Teams shaped to the brief."}
              </h2>
            </div>
            <div>
              <p>
                {lang === "ar"
                  ? "نساعد الشركاء على تحديد التحدي التقني وتنسيق التخصصات اللازمة والتسليم عبر دورة العمل من الاستكشاف إلى التشغيل. تُراجع كل خدمة وتوافر مواردها قبل الالتزام بها."
                  : "We help partners define the technology challenge, coordinate the right disciplines and deliver across the lifecycle, from discovery through operation. Every engagement is scoped against available resources before commitment."}
              </p>
              <Link className="fx-text-link" href="/about">
                {lang === "ar" ? "تعرف على النهج" : "Explore our approach"}{" "}
                <Arrow />
              </Link>
            </div>
          </div>
        </section>
        <section className="fx-section fx-dark">
          <div className="fx-container">
            <SectionHead
              eyebrow={bi("02 / Service coverage", "02 / تغطية الخدمات")}
              title={bi(
                "The breadth to solve complex technology needs.",
                "تغطية واسعة لاحتياجات تقنية معقدة.",
              )}
              body={bi(
                "Thirteen discoverable service domains, each with a defined technical and delivery view.",
                "ثلاثة عشر مجال خدمة، لكل منها منظور تقني وتسليمي واضح.",
              )}
            />
            <ServiceGrid limit={13} />
          </div>
        </section>
        <section className="fx-section fx-deep">
          <div className="fx-container">
            <SectionHead
              eyebrow={bi("03 / Capability explorer", "03 / مستكشف القدرات")}
              title={bi(
                "Find the right capability.",
                "ابحث عن القدرة المناسبة.",
              )}
              body={bi(
                "Select a domain to see disciplines, outputs and a practical delivery path.",
                "اختر مجالاً للاطلاع على التخصصات والمخرجات ومسار التسليم.",
              )}
            />
            <ServiceExplorer />
            <Link className="fx-under-link" href="/capabilities">
              {lang === "ar"
                ? "افتح مصفوفة القدرات الكاملة"
                : "Open the complete capability matrix"}{" "}
              <Arrow />
            </Link>
          </div>
        </section>
        <section className="fx-section fx-light">
          <div className="fx-container">
            <SectionHead
              light
              eyebrow={bi(
                "04 / Multidisciplinary teams",
                "04 / فرق متعددة التخصصات",
              )}
              title={bi(
                "Multidisciplinary expertise. One technology partner.",
                "خبرات متعددة التخصصات. شريك تقني واحد.",
              )}
              body={bi(
                "Disciplines are coordinated around approved engagements, with specialist availability confirmed during scoping.",
                "تُنسَّق التخصصات حول المشاريع المعتمدة ويُؤكَّد توافر المتخصصين خلال تحديد النطاق.",
              )}
            />
            <TeamGrid limit={7} />
            <Link className="fx-under-link" href="/teams">
              {lang === "ar"
                ? "استكشف قدرات الفرق"
                : "Explore team capabilities"}{" "}
              <Arrow />
            </Link>
          </div>
        </section>
        <section className="fx-section fx-dark">
          <div className="fx-container">
            <SectionHead
              eyebrow={bi("05 / Technology expertise", "05 / الخبرة التقنية")}
              title={bi(
                "Technology selected for the work.",
                "تقنية تُختار حسب العمل.",
              )}
              body={bi(
                "Disciplines and potential stacks are connected to deliverables. Named tools remain subject to business verification.",
                "ترتبط التخصصات والحزم المحتملة بالمخرجات. تبقى الأدوات المسماة رهن التحقق التجاري.",
              )}
            />
            <TechnologyGrid limit={6} />
            <Link className="fx-under-link" href="/technology">
              {lang === "ar"
                ? "استكشف الخبرة التقنية"
                : "Explore technology expertise"}{" "}
              <Arrow />
            </Link>
          </div>
        </section>
        <section className="fx-section fx-light">
          <div className="fx-container">
            <SectionHead
              light
              eyebrow={bi("06 / Delivery method", "06 / منهجية التسليم")}
              title={bi(
                "From first question to lasting capability.",
                "من السؤال الأول إلى قدرة مستدامة.",
              )}
            />
            <div className="fx-steps">
              {[
                bi("Discover", "استكشاف"),
                bi("Architect", "تصميم البنية"),
                bi("Build", "بناء"),
                bi("Assure", "تحقق"),
                bi("Operate & evolve", "تشغيل وتطوير"),
              ].map((step, i) => (
                <div key={step.en}>
                  <span>0{i + 1}</span>
                  <h3>{T(step)}</h3>
                  <p>
                    {T(
                      [
                        bi(
                          "Define outcomes and constraints.",
                          "تحديد النتائج والقيود.",
                        ),
                        bi(
                          "Shape the solution and team.",
                          "صياغة الحل والفريق.",
                        ),
                        bi(
                          "Deliver in reviewable increments.",
                          "التسليم على دفعات قابلة للمراجعة.",
                        ),
                        bi(
                          "Verify quality and security.",
                          "التحقق من الجودة والأمن.",
                        ),
                        bi(
                          "Transfer knowledge and improve.",
                          "نقل المعرفة والتحسين.",
                        ),
                      ][i],
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="fx-section fx-partnership">
          <div className="fx-container fx-partner-layout">
            <div>
              <SectionHead
                eyebrow={bi("07 / Partnership models", "07 / نماذج الشراكة")}
                title={bi(
                  "Built to work with your model.",
                  "شراكة تناسب طريقة عملك.",
                )}
                body={bi(
                  "From a defined project to dedicated teams, white-label delivery or strategic collaboration.",
                  "من مشروع محدد إلى فرق مخصصة وتسليم بعلامة الشريك أو تعاون استراتيجي.",
                )}
              />
              <Link className="fx-btn fx-btn-teal" href="/partnerships">
                {lang === "ar"
                  ? "استكشف نماذج الشراكة"
                  : "Explore partnership models"}{" "}
                <Arrow />
              </Link>
            </div>
            <div className="fx-partner-list">
              {engagementModels.slice(0, 5).map((model, i) => (
                <div key={model.title.en}>
                  <span>0{i + 1}</span>
                  <strong>{T(model.title)}</strong>
                  <Arrow />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="fx-section fx-light">
          <div className="fx-container fx-industry">
            <div>
              <SectionHead
                light
                eyebrow={bi("08 / Industry context", "08 / سياق القطاعات")}
                title={bi(
                  "Technical work begins with business context.",
                  "يبدأ العمل التقني بسياق الأعمال.",
                )}
                body={bi(
                  "We map requirements by environment, regulation and operating model before shaping a solution. Sector offerings are scoped individually.",
                  "نربط المتطلبات بالبيئة والتنظيم ونموذج التشغيل قبل صياغة الحل. تُحدد عروض القطاعات لكل حالة.",
                )}
              />
              <Link className="fx-text-link" href="/industries">
                {lang === "ar"
                  ? "استكشف سياقات القطاعات"
                  : "Explore industry contexts"}{" "}
                <Arrow />
              </Link>
            </div>
            <div className="fx-industry-panel">
              {[
                bi("Enterprise technology", "التقنية المؤسسية"),
                bi("Digital products", "المنتجات الرقمية"),
                bi("Regulated environments", "البيئات المنظمة"),
                bi("Partner delivery", "تسليم الشركاء"),
              ].map((v, i) => (
                <span key={v.en}>
                  0{i + 1} / {T(v)}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className="fx-resources">
          <div className="fx-container">
            <SectionHead
              eyebrow={bi("09 / Corporate resources", "09 / موارد الشركة")}
              title={bi(
                "A clearer view of Futurix.",
                "نظرة أوضح إلى فوتوريكس.",
              )}
            />
            <div className="fx-resource-grid">
              <ResourceCard
                href="/corporate/Futurix-Group-Corporate-Profile.pdf"
                label="PDF / CORPORATE PROFILE"
                title={bi("Company profile", "ملف الشركة")}
              />
              <ResourceCard
                href="/corporate/Futurix-Group-Service-Catalog.pdf"
                label="PDF / SERVICE CATALOG"
                title={bi("Service catalog", "دليل الخدمات")}
              />
              <ResourceCard
                href="/corporate/Futurix-Group-Partnership-Deck.pdf"
                label="PDF / PARTNERSHIPS"
                title={bi("Partnership presentation", "عرض الشراكات")}
              />
            </div>
          </div>
        </section>
        <FinalCta />
      </main>
    </Shell>
  );
}

function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: Bi;
  title: Bi;
  body: Bi;
}) {
  const T = useText();
  return (
    <section className="fx-page-hero">
      <div className="fx-container">
        <span className="fx-kicker">{T(eyebrow)}</span>
        <h1>{T(title)}</h1>
        <p>{T(body)}</p>
      </div>
    </section>
  );
}

export function ServicesExperience() {
  const T = useText();
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow={bi("Capabilities / 13 domains", "القدرات / 13 مجالاً")}
          title={bi(
            "Technology services, connected by delivery.",
            "خدمات تقنية مترابطة بالتسليم.",
          )}
          body={bi(
            "Explore every proposed and existing-claim service area. Technical scope and availability are verified before engagement.",
            "استكشف كل مجال خدمة مقترح أو مذكور حالياً. يُتحقق من النطاق التقني والتوافر قبل التعاقد.",
          )}
        />
        <section className="fx-section fx-light">
          <div className="fx-container">
            <ServiceGrid />
            <p className="fx-disclaimer">{T(copy.condition)}</p>
          </div>
        </section>
        <FinalCta />
      </main>
    </Shell>
  );
}

function DetailBlock({ title, values }: { title: Bi; values: Bi[] }) {
  const T = useText();
  return (
    <div className="fx-detail-block">
      <h2>{T(title)}</h2>
      <ul>
        {values.map((v) => (
          <li key={v.en}>{T(v)}</li>
        ))}
      </ul>
    </div>
  );
}
export function ServiceExperience({ service }: { service: Service }) {
  const T = useText();
  const { lang } = useLang();
  return (
    <Shell>
      <main>
        <section className="fx-page-hero fx-detail-hero">
          <div className="fx-container">
            <Link className="fx-back" href="/services">
              ← {T(copy.allServices)}
            </Link>
            <span className="fx-kicker">
              {T(service.group)} / {T(copy.services)}
            </span>
            <h1>{T(service.title)}</h1>
            <p>{T(service.summary)}</p>
            <div className="fx-hero-actions">
              <Link
                className="fx-btn fx-btn-teal"
                href={`/contact?service=${service.slug}`}
              >
                {T(copy.inquire)} <Arrow />
              </Link>
              <Link
                className="fx-btn fx-btn-outline"
                href={`/capabilities#${service.slug}`}
              >
                {T(copy.capabilities)} <Arrow />
              </Link>
            </div>
          </div>
        </section>
        <section className="fx-section fx-light">
          <div className="fx-container">
            <div className="fx-detail-intro">
              <h2>
                {lang === "ar"
                  ? "من الاحتياج إلى التسليم."
                  : "From need to delivery."}
              </h2>
              <p>{T(service.methodology)}</p>
            </div>
            <div className="fx-detail-grid">
              <DetailBlock
                title={bi("Technical capabilities", "القدرات التقنية")}
                values={service.disciplines}
              />
              <DetailBlock
                title={bi("Specialist roles", "أدوار المتخصصين")}
                values={service.roles}
              />
              <DetailBlock
                title={bi("Service offerings", "عروض الخدمة")}
                values={service.offerings}
              />
              <DetailBlock
                title={bi("Relevant technologies", "التقنيات ذات الصلة")}
                values={service.technologies}
              />
              <DetailBlock
                title={bi("Typical deliverables", "المخرجات المعتادة")}
                values={service.deliverables}
              />
              <DetailBlock
                title={bi("Business applications", "التطبيقات التجارية")}
                values={service.applications}
              />
            </div>
          </div>
        </section>
        <section className="fx-section fx-dark">
          <div className="fx-container">
            <SectionHead
              eyebrow={bi("Delivery controls", "ضوابط التسليم")}
              title={bi(
                "How this capability is delivered.",
                "كيف تُسلَّم هذه القدرة.",
              )}
            />
            <div className="fx-control-grid">
              <article>
                <span>01</span>
                <h3>{lang === "ar" ? "المنهجية" : "Methodology"}</h3>
                <p>{T(service.methodology)}</p>
              </article>
              <article>
                <span>02</span>
                <h3>{lang === "ar" ? "الجودة" : "Quality"}</h3>
                <p>{T(service.quality)}</p>
              </article>
              <article>
                <span>03</span>
                <h3>{lang === "ar" ? "الأمن" : "Security"}</h3>
                <p>{T(service.security)}</p>
              </article>
            </div>
            <div className="fx-detail-bottom">
              <div>
                <h3>
                  {lang === "ar" ? "خيارات التعاون" : "Engagement options"}
                </h3>
                {service.engagements.map((v) => (
                  <span className="fx-chip" key={v.en}>
                    {T(v)}
                  </span>
                ))}
              </div>
              <div>
                <h3>{T(copy.availability)}</h3>
                <p>{T(service.availability)}</p>
              </div>
            </div>
            <p className="fx-disclaimer">{T(copy.condition)}</p>
          </div>
        </section>
        <FinalCta />
      </main>
    </Shell>
  );
}

export function MatrixExperience() {
  const { lang } = useLang();
  const T = useText();
  const [selected, setSelected] = useState(services[0].slug);
  const [query, setQuery] = useState("");
  const item = serviceBySlug(selected) || services[0];
  const filtered = services.filter((s) =>
    T(s.title).toLowerCase().includes(query.toLowerCase()),
  );
  useEffect(() => {
    const id = window.setTimeout(() => {
      const hash = window.location.hash.slice(1);
      if (serviceBySlug(hash)) setSelected(hash);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow={bi(
            "Interactive capability matrix",
            "مصفوفة القدرات التفاعلية",
          )}
          title={bi(
            "Explore the depth behind every domain.",
            "استكشف عمق كل مجال.",
          )}
          body={bi(
            "A structured view of roles, offerings, technologies, outputs and delivery conditions across all 13 domains.",
            "عرض منظم للأدوار والخدمات والتقنيات والمخرجات وشروط التسليم عبر المجالات الثلاثة عشر.",
          )}
        />
        <section className="fx-section fx-light">
          <div className="fx-container fx-matrix">
            <div className="fx-matrix-nav">
              <label htmlFor="fx-matrix-search">
                {lang === "ar" ? "ابحث عن مجال" : "Search domains"}
              </label>
              <input
                id="fx-matrix-search"
                type="search"
                value={query}
                onChange={(e) => {
                  const nextQuery = e.target.value;
                  setQuery(nextQuery);
                  const matches = services.filter((service) => T(service.title).toLowerCase().includes(nextQuery.toLowerCase()));
                  if (matches.length && !matches.some((service) => service.slug === selected)) setSelected(matches[0].slug);
                }}
                placeholder={
                  lang === "ar" ? "ابحث..." : "Search capabilities..."
                }
              />
              <div
                role="tablist"
                aria-label={
                  lang === "ar" ? "مجالات القدرات" : "Capability domains"
                }
                aria-orientation="vertical"
              >
                {filtered.map((s) => (
                  <button
                    key={s.slug}
                    id={`fx-matrix-tab-${s.slug}`}
                    type="button"
                    role="tab"
                    aria-selected={selected === s.slug}
                    aria-controls="fx-matrix-panel"
                    tabIndex={selected === s.slug ? 0 : -1}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                        e.preventDefault();
                        const i = filtered.findIndex((v) => v.slug === s.slug);
                        const n =
                          (i +
                            (e.key === "ArrowDown" ? 1 : -1) +
                            filtered.length) %
                          filtered.length;
                        setSelected(filtered[n].slug);
                        history.replaceState(null, "", `#${filtered[n].slug}`);
                        e.currentTarget.parentElement
                          ?.querySelectorAll("button")
                          [n]?.focus();
                      }
                    }}
                    onClick={() => {
                      setSelected(s.slug);
                      history.replaceState(null, "", `#${s.slug}`);
                    }}
                  >
                    {T(s.title)} <Arrow />
                  </button>
                ))}
              </div>
              {filtered.length === 0 && (
                <p>
                  {lang === "ar" ? "لا توجد نتائج." : "No matching domain."}
                </p>
              )}
            </div>
            <div className="fx-matrix-content" role="tabpanel" id="fx-matrix-panel" aria-labelledby={`fx-matrix-tab-${item.slug}`}>
              <span className="fx-kicker">
                {T(item.group)} / {T(item.title)}
              </span>
              <h2>{T(item.title)}</h2>
              <p className="fx-matrix-summary">{T(item.summary)}</p>
              <div className="fx-matrix-fields">
                <DetailBlock
                  title={bi("Technical disciplines", "التخصصات التقنية")}
                  values={item.disciplines}
                />
                <DetailBlock
                  title={bi("Specialist roles", "أدوار المتخصصين")}
                  values={item.roles}
                />
                <DetailBlock
                  title={bi("Service offerings", "عروض الخدمات")}
                  values={item.offerings}
                />
                <DetailBlock
                  title={bi("Technology stack", "الحزمة التقنية")}
                  values={item.technologies}
                />
                <DetailBlock
                  title={bi("Typical deliverables", "المخرجات المعتادة")}
                  values={item.deliverables}
                />
                <DetailBlock
                  title={bi("Business applications", "التطبيقات التجارية")}
                  values={item.applications}
                />
                <DetailBlock
                  title={bi("Engagement models", "نماذج التعاون")}
                  values={item.engagements}
                />
              </div>
              <div className="fx-matrix-controls">
                <p>
                  <b>{lang === "ar" ? "طريقة التسليم" : "Delivery method"}</b>
                  {T(item.methodology)}
                </p>
                <p>
                  <b>{lang === "ar" ? "نهج الجودة" : "Quality approach"}</b>
                  {T(item.quality)}
                </p>
                <p>
                  <b>
                    {lang === "ar"
                      ? "اعتبارات الأمن"
                      : "Security considerations"}
                  </b>
                  {T(item.security)}
                </p>
                <p>
                  <b>
                    {lang === "ar" ? "شروط الموارد" : "Resource conditions"}
                  </b>
                  {T(item.availability)}
                </p>
              </div>
              <Link className="fx-text-link" href={`/services/${item.slug}`}>
                {T(copy.details)} <Arrow />
              </Link>
            </div>
          </div>
        </section>
        <FinalCta />
      </main>
    </Shell>
  );
}

export function TeamsExperience() {
  const { lang } = useLang();
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow={bi("Engineering teams", "الفرق الهندسية")}
          title={bi(
            "Multidisciplinary expertise. One technology partner.",
            "خبرات متعددة التخصصات. شريك تقني واحد.",
          )}
          body={bi(
            "Technical disciplines can be assembled around an approved brief. Roles are engagement capabilities, not a claim about named employees or guaranteed availability.",
            "يمكن تشكيل التخصصات التقنية حول متطلبات معتمدة. تمثل الأدوار قدرات تعاون وليست ادعاءً بوجود موظفين محددين أو توافر مضمون.",
          )}
        />
        <section className="fx-section fx-light">
          <div className="fx-container">
            <TeamGrid />
            <p className="fx-disclaimer">
              {lang === "ar"
                ? "يُؤكَّد تشكيل الفريق والتوافر وطريقة الإشراف في كل اتفاق."
                : "Team composition, availability and supervision are confirmed for each engagement."}
            </p>
          </div>
        </section>
        <FinalCta />
      </main>
    </Shell>
  );
}

export function TechnologyExperience() {
  const { lang } = useLang();
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow={bi("Technology expertise", "الخبرة التقنية")}
          title={bi(
            "Tools belong to a delivery purpose.",
            "التقنيات في خدمة هدف التسليم.",
          )}
          body={bi(
            "Explore how disciplines and candidate stacks relate to service outcomes. Specific platform proficiency requires business verification; no vendor partnership is implied.",
            "استكشف صلة التخصصات والحزم المحتملة بمخرجات الخدمات. تتطلب كفاءة المنصات المحددة تحققاً تجارياً، ولا يُفهم وجود شراكة مع أي مزود.",
          )}
        />
        <section className="fx-section fx-dark">
          <div className="fx-container">
            <TechnologyGrid />
            <p className="fx-disclaimer">
              {lang === "ar"
                ? "الأسماء التقنية أمثلة للمراجعة وليست ادعاءات خبرة معتمدة بعد."
                : "Named technologies are review candidates, not yet approved expertise claims."}
            </p>
          </div>
        </section>
        <FinalCta />
      </main>
    </Shell>
  );
}

export function PartnershipsExperience() {
  const { lang } = useLang();
  const T = useText();
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow={bi(
            "Partnerships / Engagement models",
            "الشراكات / نماذج التعاون",
          )}
          title={bi(
            "A delivery model built around your objective.",
            "نموذج تسليم مبني حول هدفك.",
          )}
          body={bi(
            "Eight ways to combine technical disciplines, governance and commercial flexibility. Terms and capacity are agreed per opportunity.",
            "ثمانية مسارات للجمع بين التخصصات التقنية والحوكمة والمرونة التجارية. تُتفق الشروط والقدرات لكل فرصة.",
          )}
        />
        <section className="fx-section fx-light">
          <div className="fx-container fx-models">
            {engagementModels.map((model, i) => (
              <article key={model.title.en}>
                <span className="fx-kicker">
                  MODEL / {String(i + 1).padStart(2, "0")}
                </span>
                <h2>{T(model.title)}</h2>
                <div>
                  <p>
                    <b>{lang === "ar" ? "متى يناسب" : "Suitable scenario"}</b>
                    {T(model.scenario)}
                  </p>
                  <p>
                    <b>{lang === "ar" ? "تشكيل الفريق" : "Team structure"}</b>
                    {T(model.structure)}
                  </p>
                  <p>
                    <b>
                      {lang === "ar"
                        ? "المسؤوليات والحوكمة"
                        : "Responsibilities & governance"}
                    </b>
                    {T(model.responsibility)}
                  </p>
                  <p>
                    <b>
                      {lang === "ar"
                        ? "الجودة والأمن والموارد"
                        : "Quality, security & resourcing"}
                    </b>
                    {lang === "ar"
                      ? "تُحدد ضوابط الجودة والأمن والتواصل والتخصيص والتفاصيل التجارية في اتفاق النطاق."
                      : "Quality gates, security controls, communication, allocation and commercial terms are defined in the scoped agreement."}
                  </p>
                </div>
                <Link
                  className="fx-text-link"
                  href={`/contact?topic=partnership&model=${i + 1}`}
                >
                  {T(copy.inquire)} <Arrow />
                </Link>
              </article>
            ))}
          </div>
        </section>
        <FinalCta />
      </main>
    </Shell>
  );
}

export function IndustriesExperience() {
  const T = useText();
  const sectors = [
    {
      t: bi("Enterprise technology", "التقنية المؤسسية"),
      d: bi(
        "Integration, modernization, governance and secure delivery across complex systems.",
        "التكامل والتحديث والحوكمة والتسليم الآمن للأنظمة المعقدة.",
      ),
    },
    {
      t: bi("Digital products", "المنتجات الرقمية"),
      d: bi(
        "Product architecture, experience design, engineering and quality across the lifecycle.",
        "بنية المنتج وتصميم التجربة والهندسة والجودة عبر دورة العمل.",
      ),
    },
    {
      t: bi("Regulated environments", "البيئات المنظمة"),
      d: bi(
        "Risk-informed design, documented controls and partner-specific requirements.",
        "تصميم مستند إلى المخاطر وضوابط موثقة ومتطلبات خاصة بالشريك.",
      ),
    },
    {
      t: bi("Partner delivery", "تسليم الشركاء"),
      d: bi(
        "Dedicated teams, white-label workstreams and shared governance for technology partners.",
        "فرق مخصصة ومسارات بعلامة الشريك وحوكمة مشتركة للشركاء التقنيين.",
      ),
    },
  ];
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow={bi("Industry solutions", "حلول القطاعات")}
          title={bi("Context before technology.", "السياق قبل التقنية.")}
          body={bi(
            "Industry needs shape the combination of disciplines. These are solution contexts, not claims of previous sector projects.",
            "تحدد احتياجات القطاع مزيج التخصصات. هذه سياقات حلول وليست ادعاءات بمشاريع سابقة.",
          )}
        />
        <section className="fx-section fx-light">
          <div className="fx-container fx-industry-cards">
            {sectors.map((s, i) => (
              <article key={s.t.en}>
                <span>0{i + 1}</span>
                <h2>{T(s.t)}</h2>
                <p>{T(s.d)}</p>
                <Link className="fx-text-link" href="/contact">
                  {T(copy.inquire)} <Arrow />
                </Link>
              </article>
            ))}
          </div>
        </section>
        <FinalCta />
      </main>
    </Shell>
  );
}

export function AboutExperience() {
  const { lang } = useLang();
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow={bi("About Futurix Group", "عن فوتوريكس جروب")}
          title={bi(
            "One technology partner. Multidisciplinary expertise.",
            "شريك تقني واحد. خبرات متعددة التخصصات.",
          )}
          body={bi(
            "Futurix Group positions technology disciplines around defined organizational needs, from technical discovery to delivery and enablement.",
            "تنسق فوتوريكس جروب التخصصات التقنية حول احتياجات المؤسسات المحددة، من الاستكشاف إلى التسليم والتمكين.",
          )}
        />
        <section className="fx-section fx-light">
          <div className="fx-container fx-intro-grid">
            <h2>
              {lang === "ar"
                ? "نبدأ بالاحتياج. ثم نكوّن الفريق."
                : "Start with the need. Shape the team."}
            </h2>
            <p>
              {lang === "ar"
                ? "يبدأ كل تعاون بفهم الهدف والقيود والمخاطر. ثم يُحدد نطاق العمل والتخصصات وطرق الحوكمة والجودة والأمن. تُعتمد القدرة والتوافر قبل أي التزام."
                : "Each engagement begins with the objective, constraints and risks. Scope, disciplines, governance, quality and security follow. Capability and availability are approved before commitment."}
            </p>
          </div>
          <div className="fx-container">
            <TeamGrid limit={7} />
          </div>
        </section>
        <FinalCta />
      </main>
    </Shell>
  );
}

export function ContactExperience() {
  const { lang } = useLang();
  const T = useText();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [interest, setInterest] = useState("");
  useEffect(() => {
    const id = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      const candidate =
        params.get("service") ||
        (params.get("topic") === "partnership" ? "partnership" : "");
      if (candidate === "partnership" || serviceBySlug(candidate || ""))
        setInterest(candidate || "");
    }, 0);
    return () => window.clearTimeout(id);
  }, []);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result = await response.json();
      if (response.ok && result.delivered) {
        setState("sent");
        setInterest("");
        form.reset();
      } else {
        setState("error");
        setMessage(result.message || "Unable to send your inquiry.");
      }
    } catch {
      setState("error");
      setMessage("Unable to send your inquiry.");
    }
  };
  return (
    <Shell>
      <main>
        <PageHero
          eyebrow={bi("Start a conversation", "ابدأ المحادثة")}
          title={bi("Let's define what comes next.", "لنحدد ما يأتي تالياً.")}
          body={bi(
            "Tell us the challenge, disciplines and delivery model you are considering. We will review the scope and resource fit before making commitments.",
            "أخبرنا بالتحدي والتخصصات ونموذج التسليم الذي تفكر فيه. سنراجع النطاق وملاءمة الموارد قبل أي التزام.",
          )}
        />
        <section className="fx-section fx-light">
          <div className="fx-container fx-contact-grid">
            <div>
              <span className="fx-kicker">FUTURIX / CONTACT</span>
              <h2>
                {lang === "ar"
                  ? "تواصل بشأن مشروع أو شراكة."
                  : "Discuss a project or partnership."}
              </h2>
              <p>
                {lang === "ar"
                  ? "تساعدنا التفاصيل الواضحة على توجيه طلبك إلى مراجعة مناسبة."
                  : "Useful detail helps us route your inquiry for the right review."}
              </p>
              <p className="fx-disclaimer">
                {lang === "ar"
                  ? "لا ترسل معلومات سرية أو بيانات شخصية حساسة عبر هذا النموذج."
                  : "Please do not send confidential material or sensitive personal data through this form."}
              </p>
            </div>
            <form onSubmit={submit} className="fx-form">
              <label>
                {lang === "ar" ? "الاسم" : "Name"}
                <input
                  name="name"
                  required
                  minLength={2}
                  maxLength={120}
                  autoComplete="name"
                />
              </label>
              <label>
                {lang === "ar" ? "بريد العمل" : "Work email"}
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                />
              </label>
              <label>
                {lang === "ar" ? "المؤسسة" : "Organization"}
                <input
                  name="organisation"
                  maxLength={160}
                  autoComplete="organization"
                />
              </label>
              <label>
                {lang === "ar" ? "مجال الاهتمام" : "Area of interest"}
                <select
                  name="service"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                >
                  <option value="">
                    {lang === "ar" ? "اختر مجالاً" : "Select an area"}
                  </option>
                  <option value="partnership">
                    {lang === "ar"
                      ? "شراكة استراتيجية"
                      : "Strategic partnership"}
                  </option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {T(s.title)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {lang === "ar" ? "رسالتك" : "Your message"}
                <textarea
                  name="message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={6}
                />
              </label>
              <label className="fx-honeypot" aria-hidden="true">
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
              <button
                className="fx-btn fx-btn-teal"
                type="submit"
                disabled={state === "sending"}
              >
                {state === "sending"
                  ? lang === "ar"
                    ? "جارٍ الإرسال"
                    : "Sending"
                  : lang === "ar"
                    ? "إرسال الطلب"
                    : "Send inquiry"}{" "}
                <Arrow />
              </button>
              <p role="status" aria-live="polite">
                {state === "sent"
                  ? lang === "ar"
                    ? "تم إرسال طلبك."
                    : "Your inquiry was sent."
                  : state === "error"
                    ? message
                    : ""}
              </p>
            </form>
          </div>
        </section>
      </main>
    </Shell>
  );
}
