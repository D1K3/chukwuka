import Link from "next/link";

import { researchFocus } from "@/lib/homepage";

import styles from "./ResearchFocus.module.css";

export function ResearchFocus() {
  return (
    <section className={styles.section} aria-labelledby="research-focus-title">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>Areas of interest</p>
        <h2 className={styles.title} id="research-focus-title">What I investigate</h2>
      </header>

      <div className={styles.grid}>
        {researchFocus.map((item, index) => (
          <article className={styles.item} key={item.title}>
            <p className={styles.number}>{String(index + 1).padStart(2, "0")}</p>
            <div>
              <h3>{item.title}</h3>
              <p className={styles.description}>{item.description}</p>
              <Link className={styles.link} href={item.href}>
                Explore related work
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
