import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentDetail } from "@/components/content/ContentDetail";
import { loadPublicContent } from "@/lib/content/loader";

export async function generateStaticParams() {
  const { records } = await loadPublicContent();
  const matches = records
    .filter((item) => item.record.type === "ctf-challenge" && !item.record.externalArticleOnly)
    .map((item) => item.record.type === "ctf-challenge" ? { eventSlug: item.record.event, challengeSlug: item.record.slug } : { eventSlug: "", challengeSlug: "" });
  return matches.length ? matches : [{ eventSlug: "__empty__", challengeSlug: "__empty__" }];
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ eventSlug: string; challengeSlug: string }> }): Promise<Metadata> {
  const { eventSlug, challengeSlug } = await params;
  const { records } = await loadPublicContent();
  const item = records.find((entry) => entry.record.type === "ctf-challenge" && entry.record.event === eventSlug && entry.record.slug === challengeSlug);
  return item ? { title: item.record.title, description: item.record.summary } : { title: "CTF challenge not found" };
}

export default async function ChallengeDetail({ params }: { params: Promise<{ eventSlug: string; challengeSlug: string }> }) {
  const { eventSlug, challengeSlug } = await params;
  const { records } = await loadPublicContent();
  const item = records.find((entry) => entry.record.type === "ctf-challenge" && entry.record.event === eventSlug && entry.record.slug === challengeSlug);
  if (!item) notFound();
  return <ContentDetail item={item} all={records} sectionLabel="CTF" sectionHref="/ctf/" />;
}
