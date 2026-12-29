import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/content/SectionHeading";
import { loadPublicContent } from "@/lib/content/loader";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Research Timeline",
  description: "Chronological discovery of dated work and an explicit view of undated records.",
};

export default async function TimelinePage() {
  const { records } = await loadPublicContent();
  const dated = records
    .filter((item) => Boolean(item.record.publishedAt))
    .sort((a, b) => (b.record.publishedAt ?? "").localeCompare(a.record.publishedAt ?? ""));
  const undated = records.filter((item) => !item.record.publishedAt);

  return (
    <Container width="archive">
      <section className={styles.page}>
        <SectionHeading eyebrow="Chronology" title="Research timeline" description="This view uses only dates explicitly present in publication metadata. Records without a confirmed date remain visible separately and are never assigned an invented date." />

        {dated.length > 0 ? (
          <ol className={styles.timeline}>
            {dated.map((item) => (
              <li key={item.route}>
                <time dateTime={item.record.publishedAt ?? undefined}>{item.record.publishedAt}</time>
                {item.record.externalArticleOnly && item.record.originalPublicationUrl ? (
                  <a href={item.record.originalPublicationUrl} target="_blank" rel="noopener noreferrer"><span>{item.record.type.replace("-", " ")}</span><strong>{item.record.title}</strong></a>
                ) : (
                  <Link href={item.route}><span>{item.record.type.replace("-", " ")}</span><strong>{item.record.title}</strong></Link>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className={styles.empty}>No publication dates are currently confirmed in the public content metadata.</p>
        )}

        {undated.length > 0 ? (
          <section className={styles.undated}>
            <h2>Date not stated</h2>
            <p>These public records do not have a verified publication date.</p>
            <ul>{undated.map((item) => <li key={item.route}>{item.record.externalArticleOnly && item.record.originalPublicationUrl ? <a href={item.record.originalPublicationUrl} target="_blank" rel="noopener noreferrer">{item.record.title}</a> : <Link href={item.route}>{item.record.title}</Link>}<span>{item.record.type.replace("-", " ")}</span></li>)}</ul>
          </section>
        ) : null}
      </section>
    </Container>
  );
}
