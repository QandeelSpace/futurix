import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ServiceExperience } from "@/components/Experience";
import { serviceBySlug, services } from "@/lib/capabilities";

export function generateStaticParams() { return services.map(service => ({ slug: service.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) return {};
  return { title: `${service.title.en} | Futurix Group`, description: service.summary.en };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();
  return <ServiceExperience service={service}/>;
}
