import Link from "next/link";

import { featuredPublications, recentActivity } from "@/lib/homepage";

import styles from "./PublicationPreview.module.css";

function EmptyPublication({ kind }: { kind: "featured" | "activity" }) {
  return (
    <div className={styles.empty}>
      <p className={styles.emptyLabel}>{kind === "featured" ? "Publication queue" : "Activity journal"}</p>
      <p className={styles.emptyTitle}>{kind === "featured" ? "No featured publication yet" : "No recent entries yet"}</p>
      <p className={styles.emptyCopy}>
        {kind === "featured"
          ? "Verified writeups and investigations will appear here after publication approval."
          : "Published CTF records will appear here when available."}
      </p>
    </div>
  );
}

export function PublicationPreview() {
  return (
    <section className={styles.section} aria-labelledby="publication-preview-title">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>Evidence</p>
        <h2 className={styles.title} id="publication-preview-title">Featured work and recent activity</h2>
      </header>

      <div className={styles.layout}>
        <div>
          <p className={styles.columnLabel}>Featured research</p>
          {featuredPublications.length > 0 ? (
            <div className={styles.publicationList}>
              {featuredPublications.map((item) => (
                <Link className={styles.publication} href={item.href} key={item.href}>
                  <span className={styles.publicationLabel}>{item.label}</span>
                  <span className={styles.publicationTitle}>{item.title}</span>
                  <span className={styles.publicationSummary}>{item.summary}</span>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyPublication kind="featured" />
          )}
        </div>

        <aside>
          <p className={styles.columnLabel}>Recent activity</p>
          {recentActivity.length > 0 ? (
            <div className={styles.activityList}>
              {recentActivity.map((item) => (
                <Link className={styles.activity} href={item.href} key={item.href}>
                  <span>{item.label}</span>
                  <strong>{item.title}</strong>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyPublication kind="activity" />
          )}
        </aside>
      </div>
    </section>
  );
}
