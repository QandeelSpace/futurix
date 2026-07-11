"use client";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { IconHandshake } from "@/components/icons";
import { imageAssets } from "@/lib/assets";

export default function ConsultingPage() {
  return (
    <ServiceDetailLayout
      id="consulting"
      Icon={IconHandshake}
      label={{ en: "Consulting & Growth Strategy", ar: "الاستشارات واستراتيجية النمو" }}
      title={{ en: "Clear strategy for teams that need to grow with confidence.", ar: "استراتيجية واضحة للفرق التي تريد النمو بثقة." }}
      description={{
        en: "We help founders, teams, and organizations make better decisions across business, operations, marketing, and technology.",
        ar: "نساعد المؤسسين والفرق والمنظمات على اتخاذ قرارات أفضل في الأعمال والعمليات والتسويق والتقنية.",
      }}
      image={imageAssets.ecosystem}
      modules={[
        {
          heading: { en: "Business & Operating Strategy", ar: "استراتيجية الأعمال والتشغيل" },
          items: [
            { en: "Business model review", ar: "مراجعة نموذج العمل" },
            { en: "Operational process mapping", ar: "رسم وتحسين العمليات" },
            { en: "Growth priorities and roadmap", ar: "تحديد أولويات النمو وخارطة الطريق" },
            { en: "Market positioning", ar: "تحديد التموضع في السوق" },
          ],
        },
        {
          heading: { en: "Marketing & Sales Advisory", ar: "استشارات التسويق والمبيعات" },
          items: [
            { en: "Campaign direction", ar: "توجيه الحملات" },
            { en: "Sales process improvement", ar: "تحسين عملية البيع" },
            { en: "Customer journey review", ar: "مراجعة رحلة العميل" },
            { en: "Performance metrics", ar: "مؤشرات الأداء" },
          ],
        },
        {
          heading: { en: "Technology & Product Direction", ar: "توجيه التقنية والمنتجات" },
          items: [
            { en: "Product scope definition", ar: "تحديد نطاق المنتج" },
            { en: "Platform architecture advice", ar: "استشارات بنية المنصات" },
            { en: "Digital transformation planning", ar: "تخطيط التحول الرقمي" },
            { en: "Vendor and build decisions", ar: "قرارات التنفيذ والموردين" },
          ],
        },
      ]}
      outcomes={[
        { en: "A clearer direction for growth and execution.", ar: "اتجاه أوضح للنمو والتنفيذ." },
        { en: "Better alignment between business and technology.", ar: "انسجام أفضل بين الأعمال والتقنية." },
        { en: "Practical recommendations that teams can act on.", ar: "توصيات عملية يمكن للفريق تنفيذها." },
      ]}
    />
  );
}
