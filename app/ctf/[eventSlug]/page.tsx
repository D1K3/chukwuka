import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchivePage } from "@/components/content/ArchivePage";
import { loadPublicContent } from "@/lib/content/loader";

export async function generateStaticParams() {
  const { records } = await loadPublicContent();
  const matches = records.filter((item) => item.record.type === "ctf-event").map((item) => ({ eventSlug: item.record.slug }));
  return matches.length ? matches : [{ eventSlug: "__empty__" }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ eventSlug: string }> }): Promise<Metadata> {
  const { eventSlug } = await params;
  const { records } = await loadPublicContent();
  const item = records.find((entry) => entry.record.type === "ctf-event" && entry.record.slug === eventSlug);
  return item ? { title: item.record.title, description: item.record.summary } : { title: "CTF event not found" };
}

export default async function CtfEventPage({ params }: { params: Promise<{ eventSlug: string }> }) {
  const { eventSlug } = await params;
  const { records } = await loadPublicContent();
  const event = records.find((entry) => entry.record.type === "ctf-event" && entry.record.slug === eventSlug);
  if (!event) notFound();
  const challenges = records.filter((entry) => entry.record.type === "ctf-challenge" && entry.record.event === eventSlug);
  return <ArchivePage eyebrow="CTF event" title={event.record.title} description={event.record.summary} records={[event, ...challenges]} />;
}
