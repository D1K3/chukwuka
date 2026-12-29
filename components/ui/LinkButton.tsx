import Link from "next/link";
import type { ReactNode } from "react";

import styles from "./LinkButton.module.css";

interface LinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export function LinkButton({ href, children, variant = "secondary" }: LinkButtonProps) {
  return (
    <Link className={`${styles.button} ${styles[variant]}`} href={href}>
      {children}
    </Link>
  );
}
