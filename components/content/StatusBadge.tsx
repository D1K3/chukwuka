import styles from "./StatusBadge.module.css";

interface StatusBadgeProps {
  label: string;
  tone?: "success" | "warning" | "error" | "info" | "neutral";
}

export function StatusBadge({ label, tone = "neutral" }: StatusBadgeProps) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{label}</span>;
}
