"use client";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { IconEducation } from "@/components/icons";
import { imageAssets } from "@/lib/assets";

export default function EducationPage() {
  return (
    <ServiceDetailLayout
      id="education"
      Icon={IconEducation}
      label={{ en: "Adaptive & Advanced Learning", ar: "التعلم التكيفي والمتطور" }}
      title={{ en: "Personalized educational experiences driven by principles.", ar: "تجارب تعليمية مخصصة تقودها مبادئ وقيم راسخة." }}
      description={{
        en: "We deliver cutting-edge learning courses using adaptive technology that responds to your pace. All programs integrate professional ethics and advanced learning theories to build responsible leaders.",
        ar: "نقدم مسارات تعليمية متطورة تعتمد على أنظمة التعلم التكيفي المبتكرة، حيث يتشكل المحتوى ديناميكياً ليتناسب مع سرعة وأسلوب كل متعلم، مع التركيز على التعليم الأخلاقي والمهني المسؤول لتأهيل كفاءات متميزة.",
      }}
      image={imageAssets.about}
      modules={[
        {
          heading: { en: "Adaptive Learning Systems", ar: "أنظمة التعلم التكيفي الذكي" },
          items: [
            { en: "Personalized educational tracks", ar: "مسارات تعليمية مفصلة تناسب قدراتك" },
            { en: "Dynamic progress assessment", ar: "تقييم تكيفي ديناميكي مستمر لمستواك" },
            { en: "Custom speed & style adjustment", ar: "تعديل المحتوى ليتلاءم مع سرعتك وأسلوبك" },
            { en: "Intelligent content recommendation", ar: "توصيات ذكية للمواد والمواضيع لتسريع الفهم" },
          ],
        },
        {
          heading: { en: "Ethical & Responsible Education", ar: "التعليم الأخلاقي والمهني المسؤول" },
          items: [
            { en: "Professional codes of conduct", ar: "قوانين ومواثيق الشرف المهني" },
            { en: "Responsible technology & AI ethics", ar: "أخلاقيات التقنية والذكاء الاصطناعي المسؤول" },
            { en: "Values-based career building", ar: "تأسيس المسيرة المهنية على النزاهة والأمانة" },
            { en: "Social responsibility projects", ar: "إعداد مشاريع ذات أثر مجتمعي إيجابي" },
          ],
        },
        {
          heading: { en: "Advanced Pedagogical Models", ar: "منهجيات ونماذج التعلم المتطور" },
          items: [
            { en: "Cognitive load optimization", ar: "تحسين الجهد المعرفي وتسهيل استيعاب المعرفة" },
            { en: "Active learning simulations", ar: "المحاكاة والتعلم النشط القائم على الممارسة" },
            { en: "Continuous mentorship support", ar: "جلسات إرشاد وتوجيه مستمرة مع خبراء" },
            { en: "Scientific performance reviews", ar: "مراجعات علمية دورية لقياس مستوى الأداء" },
          ],
        },
      ]}
      outcomes={[
        { en: "High retention rates and fast, tailored comprehension.", ar: "مستويات استيعاب فائقة وسرعة في التعلم وحفظ المعلومة." },
        { en: "Strong ethical understanding highly valued by premium employers.", ar: "وعي أخلاقي ومهني متقدم يمنحك أفضلية كبيرة لدى كبرى الشركات." },
        { en: "Customized roadmap suited to your unique profile.", ar: "خارطة طريق تعليمية ومهنية مفصلة تناسبك تماماً." },
      ]}
    />
  );
}
