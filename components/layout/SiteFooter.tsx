import Link from "next/link";

import { siteConfig } from "@/lib/site";

import { SocialLinks } from "./SocialLinks";

import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.identity}>{siteConfig.name}</p>
          <p className={styles.description}>{siteConfig.identity}</p>
        </div>

        <nav className={styles.nav} aria-label="Footer navigation">
          {siteConfig.primaryNavigation.map((item) => (
            <Link className={styles.link} href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Link className={styles.link} href="/topics/">
            Topics
          </Link>
          <Link className={styles.link} href="/timeline/">
            Timeline
          </Link>
        </nav>

        <div className={styles.social}>
          <SocialLinks />
        </div>

        <p className={styles.copyright}>
          © {new Date().getFullYear()} {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
