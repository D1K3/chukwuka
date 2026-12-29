"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { siteConfig } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

import styles from "./SiteHeader.module.css";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.wordmark} href="/" aria-label="Chukwuka home">
          <span>CHUKWUKA</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {siteConfig.primaryNavigation.map((item) => (
            <Link
              className={`${styles.navLink}${isActive(pathname, item.href) ? ` ${styles.active}` : ""}`}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <SocialLinks {...(styles.desktopSocials ? { className: styles.desktopSocials } : {})} />

        <button
          className={styles.menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close primary navigation" : "Open primary navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {menuOpen ? (
        <nav className={styles.mobileNav} id="mobile-navigation" aria-label="Mobile navigation">
          {siteConfig.primaryNavigation.map((item) => (
            <Link
              className={`${styles.mobileLink}${isActive(pathname, item.href) ? ` ${styles.mobileActive}` : ""}`}
              href={item.href}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <SocialLinks {...(styles.mobileSocials ? { className: styles.mobileSocials } : {})} />
        </nav>
      ) : null}
    </header>
  );
}
