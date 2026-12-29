import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/content/SectionHeading";
import { loadPublicContent } from "@/lib/content/loader";
import { canonicalTopics } from "@/lib/content/taxonomy";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Topics",
  description: "Explore the technical subjects connected across the Chukwuka research portfolio.",
};

export default async function TopicsPage() {
  const { records } = await loadPublicContent();

  return (
    <Container width="archive">
      <section className={styles.page}>
        <SectionHeading eyebrow="Knowledge index" title="Topics" description="Canonical subjects that connect writeups, investigations, CTF records and projects." />
        <ol className={styles.list}>
          {canonicalTopics.map((topic, index) => {
            const count = records.filter((item) => item.record.topics.includes(topic)).length;
            const title = topic.split("-").map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" ");
            return (
              <li key={topic}>
                <Link className={styles.row} href={`/topics/${topic}/`}>
                  <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{title}</strong>
                  <span>{count} {count === 1 ? "record" : "records"}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </Container>
  );
}
