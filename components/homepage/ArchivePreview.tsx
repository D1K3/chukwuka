import Link from "next/link";

import { documentationPreview } from "@/lib/homepage";

import styles from "./ArchivePreview.module.css";

export function ArchivePreview() {
  return (
    <section className={styles.section} aria-labelledby="archive-preview-title">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>Research portfolio</p>
        <div>
          <h2 className={styles.title} id="archive-preview-title">How I present my work</h2>
          <p className={styles.introduction}>Each section distinguishes findings, investigations, competition practice and engineering work so the purpose and maturity of every contribution are clear.</p>
        </div>
      </header>

      <div className={styles.list}>
        {documentationPreview.map((item) => (
          <Link className={styles.row} href={item.href} key={item.href}>
            <span className={styles.label}>{item.label}</span>
            <span>
              <span className={styles.rowTitle}>{item.title}</span>
              <span className={styles.summary}>{item.summary}</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
