import Link from "next/link";

import styles from "./DocumentationPrimitives.module.css";

export function ArticleMetadata({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className={styles.metadata}>
      {items.map((item) => (
        <div className={styles.metadataItem} key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TableOfContents({ items }: { items: { id: string; label: string; level?: 2 | 3 }[] }) {
  return (
    <nav className={styles.toc} aria-label="Table of contents">
      <p className={styles.tocLabel}>On this page</p>
      {items.map((item) => (
        <a className={item.level === 3 ? styles.tocLevelThree : styles.tocLink} href={`#${item.id}`} key={item.id}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export function Callout({ type = "note", title, children }: { type?: "note" | "warning" | "success" | "danger"; title: string; children: React.ReactNode }) {
  return (
    <aside className={`${styles.callout} ${styles[type]}`}>
      <p className={styles.calloutTitle}>{title}</p>
      <div className={styles.calloutBody}>{children}</div>
    </aside>
  );
}

export function Reference({ title, url, source }: { title: string; url: string; source?: string }) {
  return (
    <a className={styles.reference} href={url} target="_blank" rel="noopener noreferrer">
      <span>{title}</span>
      {source ? <small>{source}</small> : null}
    </a>
  );
}

export function RelatedContent({ items }: { items: { title: string; href: string; relation: string; external?: boolean }[] }) {
  return (
    <nav className={styles.related} aria-label="Related content">
      {items.map((item) => (
        item.external ? (
          <a className={styles.relatedItem} href={item.href} target="_blank" rel="noopener noreferrer" key={item.href}>
            <span className={styles.relation}>{item.relation}</span>
            <strong>{item.title}</strong>
          </a>
        ) : (
          <Link className={styles.relatedItem} href={item.href} key={item.href}>
            <span className={styles.relation}>{item.relation}</span>
            <strong>{item.title}</strong>
          </Link>
        )
      ))}
    </nav>
  );
}

export function CodeBlock({ children, language = "text", title }: { children: React.ReactNode; language?: string; title?: string }) {
  return (
    <div className={styles.codeBlock}>
      {(title || language !== "text") ? <div className={styles.codeHeader}><span>{title ?? "Code"}</span><span>{language}</span></div> : null}
      {children}
    </div>
  );
}

export function PublicationStatus({ status }: { status: string }) {
  return <span className={styles.status} data-status={status}>{status}</span>;
}

export function Difficulty({ level }: { level: string }) {
  return <span className={styles.difficulty} data-level={level}>{level}</span>;
}

export function ResearchTrace({ context }: { context: {
  objective?: string | undefined;
  scope?: string | undefined;
  authorization?: string | undefined;
  methodology?: string[] | undefined;
  initialObservation?: string | undefined;
  attackSurface?: string | undefined;
  rootCause?: string | undefined;
  impact?: string | undefined;
  remediation?: string | undefined;
  limitations?: string[] | undefined;
  conclusion?: string | undefined;
} }) {
  const items = [
    ["Objective", context.objective],
    ["Scope", context.scope],
    ["Authorization", context.authorization],
    ["Initial observation", context.initialObservation],
    ["Attack surface", context.attackSurface],
    ["Root cause", context.rootCause],
    ["Impact", context.impact],
    ["Remediation", context.remediation],
    ["Conclusion", context.conclusion],
  ] as const;
  const definedItems: Array<[string, string]> = items.flatMap((entry) => typeof entry[1] === "string" ? [[entry[0], entry[1]]] : []);

  return (
    <section className={styles.researchTrace} aria-label="Research trace">
      <h2>Research trace</h2>
      <dl>
        {definedItems.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      {context.methodology?.length ? <div className={styles.methodology}><h3>Methodology</h3><ol>{context.methodology.map((step) => <li key={step}>{step}</li>)}</ol></div> : null}
      {context.limitations?.length ? <div className={styles.limitations}><h3>Limitations and uncertainty</h3><ul>{context.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}</ul></div> : null}
    </section>
  );
}

export function EvidenceItems({ items }: { items: Array<{ label: string; type: string; summary: string; sourceUrl?: string | undefined }> }) {
  return (
    <section className={styles.evidenceList} aria-label="Technical evidence">
      <h2>Technical evidence</h2>
      {items.map((item) => (
        <article className={styles.evidenceItem} key={`${item.type}-${item.label}`}>
          <div className={styles.evidenceHeader}><span>{item.type.replace("-", " ")}</span><strong>{item.label}</strong></div>
          <p>{item.summary}</p>
          {item.sourceUrl ? <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">View supporting source ↗</a> : null}
        </article>
      ))}
    </section>
  );
}

export function DisclosureTimeline({ items }: { items: Array<{ date: string; label: string; description: string }> }) {
  return (
    <section className={styles.timeline} aria-label="Disclosure timeline">
      <h2>Disclosure timeline</h2>
      <ol>{items.map((item) => <li key={`${item.date}-${item.label}`}><time dateTime={item.date}>{item.date}</time><div><strong>{item.label}</strong><p>{item.description}</p></div></li>)}</ol>
    </section>
  );
}
