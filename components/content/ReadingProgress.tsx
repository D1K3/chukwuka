"use client";

import { useEffect, useState } from "react";

import styles from "./ReadingProgress.module.css";

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const article = document.querySelector("article");
      if (!article) { setProgress(0); return; }
      const rect = article.getBoundingClientRect();
      const start = window.scrollY + rect.top;
      const distance = Math.max(article.offsetHeight - window.innerHeight, 1);
      const value = Math.min(100, Math.max(0, ((window.scrollY - start + window.innerHeight * 0.12) / distance) * 100));
      requestAnimationFrame(() => setProgress(value));
    };
    window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  return <div className={styles.track} aria-hidden="true"><div className={styles.fill} style={{ width: `${progress}%` }} /></div>;
}
