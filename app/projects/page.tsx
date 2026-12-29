import type { Metadata } from "next";

import { ArchivePage } from "@/components/content/ArchivePage";
import { loadPublicContent } from "@/lib/content/loader";

export const metadata: Metadata = { title: "Projects", description: "Security engineering projects, tools and technical experiments." };

export default async function ProjectsPage() {
  const { records } = await loadPublicContent();
  return <ArchivePage eyebrow="Engineering work" title="Projects" description="Security tools, scripts and technical implementations with architecture, decisions, testing and known limitations." records={records.filter((item) => item.record.type === "project")} />;
}
