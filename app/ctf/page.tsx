import type { Metadata } from "next";

import { ArchivePage } from "@/components/content/ArchivePage";
import { loadPublicContent } from "@/lib/content/loader";

export const metadata: Metadata = { title: "CTF", description: "Verified Capture The Flag events and challenge reasoning." };

export default async function CtfPage() {
  const { records } = await loadPublicContent();
  return <ArchivePage eyebrow="Competition practice" title="Capture The Flag" description="Verified events and challenge records that preserve the technical approach, tools, lessons and boundaries of each solve." records={records.filter((item) => item.record.type === "ctf-event" || item.record.type === "ctf-challenge")} />;
}
