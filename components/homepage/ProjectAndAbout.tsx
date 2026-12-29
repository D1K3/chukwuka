import Link from "next/link";

import { featuredProjects } from "@/lib/homepage";

import styles from "./ProjectAndAbout.module.css";

export function ProjectAndAbout() {
  return (
    <section className={styles.section} aria-label="Projects and researcher context">
      <article className={styles.project} aria-labelledby="home-projects-title">
        <p className={styles.eyebrow}>Projects</p>
        <h2 className={styles.title} id="home-projects-title">Tools shaped by the questions behind the work</h2>
        {featuredProjects.length > 0 ? (
          <div className={styles.projectList}>
            {featuredProjects.map((project) => (
              <Link className={styles.projectLink} href={project.href} key={project.href}>
                <span className={styles.projectLabel}>{project.label}</span>
                <strong>{project.title}</strong>
                <span className={styles.projectSummary}>{project.summary}</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className={styles.copy}>Published security tools, scripts and technical experiments will appear here with their scope, architecture and known limitations.</p>
        )}
        <Link className={styles.textLink} href="/projects/">View projects</Link>
      </article>

      <article className={styles.about} aria-labelledby="home-about-title">
        <p className={styles.eyebrow}>About</p>
        <h2 className={styles.title} id="home-about-title">An independent technical practice</h2>
        <p className={styles.copy}>Chukwuka documents application security, investigation method and continuous learning. The purpose is to understand how systems work, where assumptions fail and what better testing can reveal.</p>
        <Link className={styles.textLink} href="/about/">Read about the researcher</Link>
      </article>
    </section>
  );
}
