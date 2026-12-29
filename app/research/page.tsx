import type { Metadata } from "next";

import { ArchiveExplorer } from "@/components/content/ArchiveExplorer";
import { SectionHeading } from "@/components/content/SectionHeading";
import { Container } from "@/components/layout/Container";
import { loadPublicContent } from "@/lib/content/loader";

import styles from "./page.module.css";

const journalUrl = "https://d1k3.github.io/";

const researchAreas = [
  "Web Application Security",
  "API Security",
  "Network Security",
  "Reverse Engineering",
  "Bug Bounty Research",
  "Cryptography",
];

const journalTags = ["Web Security", "Linux", "Network Security", "Reverse Engineering", "CTF"];

export const metadata: Metadata = {
  title: "Security Research",
  description: "Technical security investigations, research interests, and a link to my external research journal.",
};

export default async function ResearchPage() {
  const { records } = await loadPublicContent();

  const researchRecords = records.filter((item) => item.record.type === "research");

  return (
    <Container width="archive">
      <div className={styles.page}>
        <SectionHeading
          eyebrow="Investigations & field notes"
          title="Security Research"
          description="I’m interested in investigating security weaknesses, understanding the techniques used to exploit them, and analysing how systems behave. I document technical observations with a focus on clear methodology and evidence."
        />

        <section className={styles.featured} aria-labelledby="journal-title">
          <div className={styles.previewColumn}>
            <a
              className={styles.previewLink}
              href={journalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit the Security Research Journal at d1k3.github.io (opens in a new tab)"
            >
              <div className={styles.preview}>
                <div className={styles.browserBar} aria-hidden="true">
                  <span className={styles.browserDots}><i /><i /><i /></span>
                  <span className={styles.address}>d1k3.github.io</span>
                  <span className={styles.browserMark}>↗</span>
                </div>
                <div className={styles.sitePreview}>
                  <div className={styles.siteNav} aria-hidden="true">
                    <span className={styles.siteName}>Chukwuka</span>
                    <span className={styles.navItems}>HOME&nbsp;&nbsp; CATEGORIES&nbsp;&nbsp; TAGS&nbsp;&nbsp; ABOUT</span>
                  </div>
                  <div className={styles.previewBody}>
                    <p className={styles.previewKicker}>Hacker | Security Researcher | CTF Player</p>
                    <p className={styles.previewTitle}>GamingServer<br />@ TryHackMe</p>
                    <p className={styles.previewByline}>TryHackMe · Linux</p>
                    <span className={styles.previewRule} />
                    <span className={styles.previewLines} aria-hidden="true"><i /><i /><i /></span>
                  </div>
                </div>
              </div>
            </a>
            <p className={styles.previewCaption}>Journal preview · hosted on GitHub Pages</p>
          </div>

          <div className={styles.featuredCopy}>
            <p className={styles.eyebrow}>Featured journal</p>
            <h2 className={styles.journalTitle} id="journal-title">My Security Research Journal</h2>
            <p className={styles.journalDescription}>
              A collection of practical security investigations, technical write-ups, lab exercises and documented findings.
            </p>

            <ul className={styles.tags} aria-label="Journal topics">
              {journalTags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>

            <a
              className={styles.journalCta}
              href={journalUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore Research Journal <span aria-hidden="true">↗</span>
            </a>
            <p className={styles.externalNote}>Opens d1k3.github.io in a new tab</p>
          </div>
        </section>

        <section className={styles.areas} aria-labelledby="areas-title">
          <header className={styles.areasHeading}>
            <p className={styles.eyebrow}>Areas of interest</p>
            <h2 className={styles.areasTitle} id="areas-title">Research Areas</h2>
            <p className={styles.areasDescription}>
              These are areas I’m interested in exploring; they are not claims of completed or published research in each field.
            </p>
          </header>
          <ul className={styles.areaList}>
            {researchAreas.map((area, index) => (
              <li className={styles.area} key={area}>
                <span className={styles.areaNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </section>

        {researchRecords.length > 0 ? (
          <section className={styles.archive} aria-labelledby="published-work-title">
            <h2 className={styles.archiveTitle} id="published-work-title">Research published here</h2>
            <ArchiveExplorer records={researchRecords} />
          </section>
        ) : null}
      </div>
    </Container>
  );
}
