import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentDetail } from "@/components/content/ContentDetail";
import { loadPublicContent } from "@/lib/content/loader";

export async function generateStaticParams() {
  const { records } = await loadPublicContent();
  const matches = records.filter((item) => item.record.type === "resource").map((item) => ({ slug: item.record.slug }));
  return matches.length ? matches : [{ slug: "__empty__" }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { records } = await loadPublicContent();
  const item = records.find((entry) => entry.record.type === "resource" && entry.record.slug === slug);
  return item ? { title: item.record.title, description: item.record.summary } : { title: "Resource not found" };
}

export default async function ResourceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { records } = await loadPublicContent();
  const item = records.find((entry) => entry.record.type === "resource" && entry.record.slug === slug);
  if (!item) notFound();
  return <ContentDetail item={item} all={records} sectionLabel="Resources" sectionHref="/resources/" />;
}
