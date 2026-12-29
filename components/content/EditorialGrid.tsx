import type { ReactNode } from "react";

import styles from "./EditorialGrid.module.css";

interface EditorialGridProps {
  children: ReactNode;
  aside?: ReactNode;
}

export function EditorialGrid({ children, aside }: EditorialGridProps) {
  return (
    <div className={`${styles.grid}${aside ? ` ${styles.withAside}` : ""}`}>
      <div>{children}</div>
      {aside ? <aside className={styles.aside}>{aside}</aside> : null}
    </div>
  );
}
