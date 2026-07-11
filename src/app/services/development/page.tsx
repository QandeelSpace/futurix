"use client";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { IconProgramming } from "@/components/icons";
import { imageAssets } from "@/lib/assets";

export default function DevelopmentPage() {
  return (
    <ServiceDetailLayout
      id="development"
      Icon={IconProgramming}
      label={{ en: "FUTURIX Platforms & Applications", ar: "منصات وتطبيقات FUTURIX" }}
      title={{ en: "Company-owned platforms, applications, and web services.", ar: "منصات وتطبيقات وخدمات ويب مملوكة للشركة." }}
      description={{
        en: "This area focuses on FUTURIX products that are already built or being shaped for our own goals: platforms, applications, web services, and digital tools connected to learning, consulting, and growth.",
        ar: "يركّز هذا المجال على منتجات FUTURIX المبنية أو الجاري تطويرها لأهداف الشركة: منصات، تطبيقات، خدمات ويب، وأدوات رقمية مرتبطة بالتعليم والاستشارات والنمو.",
      }}
      image={imageAssets.technology}
      modules={[
        {
          heading: { en: "FUTURIX Web Services", ar: "خدمات ويب FUTURIX" },
          items: [
            { en: "Company product websites", ar: "مواقع منتجات الشركة" },
            { en: "Mobile-friendly web services", ar: "خدمات ويب متجاوبة" },
            { en: "FUTURIX portals and hubs", ar: "بوابات ومراكز FUTURIX" },
            { en: "Product information pages", ar: "صفحات تعريفية للمنتجات" },
          ],
        },
        {
          heading: { en: "Applications & Platforms", ar: "التطبيقات والمنصات" },
          items: [
            { en: "Learning-related platforms", ar: "منصات مرتبطة بالتعلم" },
            { en: "Business support applications", ar: "تطبيقات داعمة للأعمال" },
            { en: "Operational dashboards", ar: "لوحات متابعة تشغيلية" },
            { en: "Data and reporting views", ar: "واجهات بيانات وتقارير" },
          ],
        },
        {
          heading: { en: "Operation & Improvement", ar: "التشغيل والتحسين" },
          items: [
            { en: "Performance optimization", ar: "تحسين الأداء" },
            { en: "UX and interface refinement", ar: "تحسين التجربة والواجهات" },
            { en: "Platform updates", ar: "تحديثات المنصات" },
            { en: "Iterative company product releases", ar: "إصدارات متتابعة لمنتجات الشركة" },
          ],
        },
      ]}
      outcomes={[
        { en: "A clearer view of FUTURIX-owned platforms and applications.", ar: "صورة أوضح لمنصات وتطبيقات FUTURIX الخاصة." },
        { en: "Digital tools aligned with the company goals.", ar: "أدوات رقمية منسجمة مع أهداف الشركة." },
        { en: "A product foundation that can grow over time.", ar: "أساس منتج قابل للنمو مع الوقت." },
      ]}
    />
  );
}
