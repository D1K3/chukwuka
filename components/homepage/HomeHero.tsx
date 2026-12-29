import Link from "next/link";

import { researchFocus } from "@/lib/homepage";

import styles from "./HomeHero.module.css";

export function HomeHero() {
  return (
    <section className={styles.hero} aria-labelledby="homepage-title">
      <div className={styles.identityRow}>
        <p className={styles.eyebrow}>Chukwuka</p>
        <p className={styles.descriptor}>Independent Security Researcher</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.primary}>
          <h1 className={styles.title} id="homepage-title">
            Security research, grounded in evidence.
          </h1>
          <p className={styles.introduction}>
            I investigate security problems through scoped testing, controlled
            reproduction and clear technical reasoning. This portfolio is a living
            record of my writeups, research, CTF work and projects, with evidence,
            scope and limitations visible from the start.
          </p>

          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/writeups/">
              Explore writeups
            </Link>
            <Link className={styles.secondaryAction} href="/about/">
              About the researcher
            </Link>
          </div>
        </div>

        <aside className={styles.focusPanel} aria-label="Primary research interests">
          <p className={styles.focusLabel}>Current interests</p>
          <ul className={styles.focusList}>
            {researchFocus.slice(0, 4).map((item) => (
              <li key={item.title}>
                <span aria-hidden="true" className={styles.marker} />
                <span>{item.title}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
