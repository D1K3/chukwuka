import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SearchClient } from "@/components/content/SearchClient";
import { loadPublicContent } from "@/lib/content/loader";

export const metadata: Metadata = { title: "Search", description: "Search published technical work across the portfolio.", robots: { index: false, follow: true } };

export default async function SearchPage() {
  const { records } = await loadPublicContent();
  return <Container width="archive"><SectionHeading eyebrow="Global discovery" title="Search" description="Search published writeups, research, CTF records, projects and tools." /><SearchClient records={records.map((item) => ({ ...item, record: item.record }))} /></Container>;
}
