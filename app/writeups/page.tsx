import type { Metadata } from "next";

import { ArchivePage } from "@/components/content/ArchivePage";
import { loadPublicContent } from "@/lib/content/loader";

export const metadata: Metadata = {
  title: "Writeups",
  description: "Disclosure-safe cybersecurity writeups with scope, evidence, limitations and responsible conclusions.",
};

export default async function WriteupsPage() {
  const { records } = await loadPublicContent();
  return <ArchivePage eyebrow="Technical findings" title="Writeups" description="Disclosure-safe technical findings and verified investigative sequences, presented with scope, evidence and limitations." records={records.filter((item) => item.record.type === "writeup")} />;
}
