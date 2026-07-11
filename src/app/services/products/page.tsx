"use client";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { IconEcosystem } from "@/components/icons";
import { imageAssets } from "@/lib/assets";

export default function ProductsPage() {
  return (
    <ServiceDetailLayout
      id="products"
      Icon={IconEcosystem}
      label={{ en: "Owned Projects & Ventures", ar: "المشاريع والمنتجات الخاصة" }}
      title={{ en: "Internal ideas turned into apps, platforms, and ventures.", ar: "أفكار داخلية تتحول إلى تطبيقات ومنصات ومشاريع." }}
      description={{
        en: "FUTURIX also grows its own products, experiments, and platforms. These are company projects shaped around our goals, not a generic IT service menu.",
        ar: "تطوّر FUTURIX منتجاتها وتجاربها ومنصاتها الخاصة كمشاريع تابعة للشركة ومبنية حول أهدافها، وليس كقائمة خدمات تقنية عامة.",
      }}
      image={imageAssets.hero}
      modules={[
        {
          heading: { en: "Internal Product Labs", ar: "مختبر المنتجات الداخلية" },
          items: [
            { en: "Idea validation", ar: "اختبار الأفكار" },
            { en: "Prototype design", ar: "تصميم النماذج الأولية" },
            { en: "MVP development", ar: "تطوير النسخ الأولية" },
            { en: "Launch experiments", ar: "تجارب الإطلاق" },
          ],
        },
        {
          heading: { en: "Apps & Platforms", ar: "التطبيقات والمنصات" },
          items: [
            { en: "Learning platforms", ar: "منصات تعليمية" },
            { en: "Business tools", ar: "أدوات أعمال" },
            { en: "Community products", ar: "منتجات مجتمعية" },
            { en: "Automation systems", ar: "أنظمة أتمتة" },
          ],
        },
        {
          heading: { en: "Venture Growth", ar: "نمو المشاريع" },
          items: [
            { en: "Product positioning", ar: "تموضع المنتج" },
            { en: "Go-to-market planning", ar: "خطة دخول السوق" },
            { en: "Growth experiments", ar: "تجارب النمو" },
            { en: "Long-term roadmap", ar: "خارطة طريق طويلة المدى" },
          ],
        },
      ]}
      outcomes={[
        { en: "A product pipeline focused on FUTURIX goals.", ar: "مسار منتجات يركز على أهداف FUTURIX." },
        { en: "Digital assets owned and improved by FUTURIX.", ar: "أصول رقمية تمتلكها وتطورها FUTURIX." },
        { en: "Future platforms that can support clients, learners, and markets.", ar: "منصات مستقبلية تخدم العملاء والمتعلمين والأسواق." },
      ]}
    />
  );
}
