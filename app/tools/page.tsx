import type { Metadata } from "next";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ToolCatalogue } from "@/components/content/ToolCatalogue";
import { loadPublicContent } from "@/lib/content/loader";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Tools",
  description: "A security research toolkit covering application security, reconnaissance, reverse engineering, network analysis, forensics and authorized security testing.",
};

export default async function ToolsPage() {
  const { records } = await loadPublicContent();
  const tools = records.filter((item) => item.record.type === "tool");

  return (
    <Container width="archive">
      <section className={styles.page}>
        <SectionHeading
          eyebrow="Security Research Toolkit"
          title="Tools"
          description="A collection of tools I have worked with across application security, reconnaissance, network analysis, reverse engineering, cryptography and security testing. Each entry documents its purpose, practical applications, limitations and official resources."
        />
        <ToolCatalogue records={tools} />
      </section>
    </Container>
  );
}
