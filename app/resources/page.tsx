import type { Metadata } from "next";

import { ArchivePage } from "@/components/content/ArchivePage";
import { loadPublicContent } from "@/lib/content/loader";

export const metadata: Metadata = { title: "Resources", description: "Curated technical resources and authoritative references." };

export default async function ResourcesPage() {
  const { records } = await loadPublicContent();
  return <ArchivePage eyebrow="Reference collection" title="Resources" description="Curated documentation, standards, papers and technical sources." records={records.filter((item) => item.record.type === "resource")} />;
}
