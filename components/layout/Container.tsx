import type { ReactNode } from "react";

import styles from "./Container.module.css";

interface ContainerProps {
  children: ReactNode;
  width?: "global" | "archive" | "editorial" | "reading";
  className?: string;
}

export function Container({
  children,
  width = "global",
  className,
}: ContainerProps) {
  return (
    <div className={`${styles.container} ${styles[width]}${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}
