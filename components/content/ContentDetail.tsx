import Link from "next/link";

import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { DisclosureTimeline, EvidenceItems, Reference, RelatedContent, ResearchTrace } from "@/components/content/DocumentationPrimitives";
import { EditorialGrid } from "@/components/content/EditorialGrid";
import { processMarkdownToHtml } from "@/lib/content/markdown";
import { getBacklinks, getRelatedRecords } from "@/lib/content/relationships";
import type { LoadedContent } from "@/lib/content/loader";
import type { ContentReference } from "@/schemas/content";
import { ReadingProgress } from "@/components/content/ReadingProgress";

import styles from "./ContentDetail.module.css";

export async function ContentDetail({ item, all, sectionLabel, sectionHref }: { item: LoadedContent; all: LoadedContent[]; sectionLabel: string; sectionHref: string }) {
  const record = item.record;
  const html = await processMarkdownToHtml(item.body);
  const related = getRelatedRecords(item, all).slice(0, 5);
  const backlinks = getBacklinks(item, all).slice(0, 5);
  const siblings = all.filter((entry) => entry.record.type === record.type && !entry.record.externalArticleOnly).sort((a, b) => (b.record.publishedAt ?? "").localeCompare(a.record.publishedAt ?? ""));
  const index = siblings.findIndex((entry) => entry.route === item.route);
  const previous = index > 0 ? siblings[index - 1] : undefined;
  const next = index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : undefined;

  const toc = Array.from(item.body.matchAll(/^##\s+(.+)$/gm)).map((match) => {
    const label = match[1]?.replace(/[#]/g, "").trim() ?? "";
    const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return { id, label };
  }).filter((entry) => entry.id && entry.label);

  return (
    <Container width="editorial">
      <ReadingProgress />
      <article className={styles.article} data-pagefind-body>
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: sectionLabel, href: sectionHref }, { label: record.title }]} />
        <span data-pagefind-filter={`type:${record.type}`} />
        {record.topics.map((topic) => <span key={topic} data-pagefind-filter={`topic:${topic}`} />)}
        <header className={styles.header}>
          <p className={styles.eyebrow}>{record.type.replace("-", " ")} · {record.provenance}</p>
          <h1 data-pagefind-meta="title">{record.title}</h1>
          <p className={styles.summary}>{record.summary}</p>
          {record.originalPublicationUrl ? (
            <a className={styles.originalLink} href={record.originalPublicationUrl} target="_blank" rel="noopener noreferrer">
              Read the original on {record.originalPublication ?? "the original publication"} ↗
            </a>
          ) : null}
        </header>
        {(record.updatedAt || record.revisionReason) ? (
          <div className={styles.revision} role="note">
            <span>Revision</span>
            <p>{record.revisionReason ?? `Last updated ${record.updatedAt}`}</p>
          </div>
        ) : null}
        {record.researchContext ? <ResearchTrace context={record.researchContext} /> : null}
        {record.evidenceItems?.length ? <EvidenceItems items={record.evidenceItems} /> : null}
        {record.disclosureTimeline?.length ? <DisclosureTimeline items={record.disclosureTimeline} /> : null}
        <EditorialGrid
          aside={(
            <div className={styles.context}>
              {toc.length >= 3 ? <nav className={styles.toc} aria-label="Table of contents"><h2>On this page</h2>{toc.map((entry) => <a href={`#${entry.id}`} key={entry.id}>{entry.label}</a>)}</nav> : null}
              {record.technologies?.length ? <section><h2>Technologies</h2><p>{record.technologies.join(" · ")}</p></section> : null}
              {record.tags.length ? <section><h2>Tags</h2><p>{record.tags.join(" · ")}</p></section> : null}
              {record.references?.length ? <section><h2>References</h2>{record.references.map((reference: ContentReference) => reference.source ? <Reference key={reference.url} title={reference.title} url={reference.url} source={reference.source} /> : <Reference key={reference.url} title={reference.title} url={reference.url} />)}</section> : null}
              {(related.length || backlinks.length) ? <section><h2>Related content</h2><RelatedContent items={[...related.map(({ relation, target }) => ({ relation, title: target.record.title, href: target.record.externalArticleOnly && target.record.originalPublicationUrl ? target.record.originalPublicationUrl : target.route, external: Boolean(target.record.externalArticleOnly && target.record.originalPublicationUrl) })), ...backlinks.map(({ relation, target }) => ({ relation: relation ?? "references", title: target.record.title, href: target.record.externalArticleOnly && target.record.originalPublicationUrl ? target.record.originalPublicationUrl : target.route, external: Boolean(target.record.externalArticleOnly && target.record.originalPublicationUrl) }))].slice(0, 5)} /></section> : null}
            </div>
          )}
        >
          <div className={styles.prose} dangerouslySetInnerHTML={{ __html: html }} />
        </EditorialGrid>
        {(previous || next) ? <nav className={styles.navigation} aria-label="Previous and next content">{previous ? <Link href={previous.route}><small>Previous</small><strong>{previous.record.title}</strong></Link> : <span />} {next ? <Link href={next.route}><small>Next</small><strong>{next.record.title}</strong></Link> : <span />}</nav> : null}
      </article>
    </Container>
  );
}
