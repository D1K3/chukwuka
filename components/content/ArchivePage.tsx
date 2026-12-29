import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/content/SectionHeading";
import { EmptyState } from "@/components/content/EmptyState";
import { ArchiveExplorer } from "@/components/content/ArchiveExplorer";
import type { LoadedContent } from "@/lib/content/loader";

import styles from "./ArchivePage.module.css";

export function ArchivePage({ eyebrow, title, description, records }: {
  eyebrow: string;
  title: string;
  description: string;
  records: LoadedContent[];
}) {
  return (
    <Container width="archive">
      <section className={styles.page}>
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        {records.length === 0 ? (
          <EmptyState title="No published records yet">
            <p>New work will appear here once it has been verified and prepared for publication.</p>
            <Link href="/">Explore the other sections</Link>
          </EmptyState>
        ) : (
          <ArchiveExplorer records={records} />
        )}
      </section>
    </Container>
  );
}
