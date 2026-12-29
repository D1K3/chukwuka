import { getSocialLinks } from "@/lib/social";

import styles from "./SocialLinks.module.css";

function SocialIcon({ kind }: { kind: "github" | "linkedin" | "x" | "email" }) {
  if (kind === "github") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .7A11.3 11.3 0 0 0 8.43 22.72c.57.1.78-.25.78-.55v-2.15c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.72-1.53-2.54-.29-5.21-1.27-5.21-5.65 0-1.25.44-2.27 1.17-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.31 3.12 1.17A10.9 10.9 0 0 1 12 6.93c.96 0 1.92.13 2.84.38 2.16-1.48 3.12-1.17 3.12-1.17.62 1.58.23 2.74.11 3.03.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.36-5.23 5.65.41.36.78 1.07.78 2.15v3.68c0 .3.21.66.79.55A11.3 11.3 0 0 0 12 .7Z"/></svg>;
  }
  if (kind === "linkedin") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.15 3.5A2.15 2.15 0 1 1 5.15 7.8a2.15 2.15 0 0 1 0-4.3ZM3.25 9h3.8v11.5h-3.8V9Zm6.28 0h3.64v1.57h.05c.51-.96 1.75-1.97 3.6-1.97 3.86 0 4.57 2.54 4.57 5.84v6.06h-3.79v-5.37c0-1.28-.03-2.93-1.79-2.93-1.79 0-2.06 1.4-2.06 2.84v5.46H9.53V9Z"/></svg>;
  }
  if (kind === "x") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.47 22H3.35l7.25-8.29L2.98 2h6.4l4.42 5.84L18.9 2Zm-1.1 17.84h1.72L8.18 4.04H6.33l11.47 15.8Z"/></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.25 5.25A2.25 2.25 0 0 1 4.5 3h15a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 19.5 21h-15a2.25 2.25 0 0 1-2.25-2.25V5.25Zm2.25.3v.15l7.5 5.14 7.5-5.14V5.55H4.5Zm15 2.45-6.9 4.72a1.1 1.1 0 0 1-1.2 0L4.5 8V18.45h15V8Z"/></svg>;
}

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`${styles.links} ${className}`} aria-label="Social and contact links">
      {getSocialLinks().map((link) => link.href ? (
        <a
          className={styles.link}
          href={link.href}
          aria-label={link.label}
          title={link.label}
          target={link.kind === "email" ? undefined : "_blank"}
          rel={link.kind === "email" ? undefined : "noopener noreferrer"}
          key={link.kind}
        >
          <SocialIcon kind={link.kind} />
        </a>
      ) : (
        <span className={`${styles.link} ${styles.unconfigured}`} aria-label={link.label} title={link.label} key={link.kind}>
          <SocialIcon kind={link.kind} />
        </span>
      ))}
    </div>
  );
}
