import Link from "next/link";

import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <section className={styles.panel} aria-labelledby="not-found-title">
        <p className={styles.code}>404</p>
        <h1 className={styles.title} id="not-found-title">
          Page not found
        </h1>
        <Link className={styles.link} href="/">
          Return to the foundation page
        </Link>
      </section>
    </main>
  );
}
