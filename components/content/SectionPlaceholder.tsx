import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/content/SectionHeading";

import styles from "./SectionPlaceholder.module.css";

interface SectionPlaceholderProps {
  title: string;
  description: string;
}

export function SectionPlaceholder({ title, description }: SectionPlaceholderProps) {
  return (
    <Container width="editorial">
      <section className={styles.section} aria-labelledby="section-title">
        <SectionHeading eyebrow="Portfolio section" title={title} description={description} id="section-title" />
        <p className={styles.status}>This section is established. Published work will appear here only after it is verified and publication-safe.</p>
      </section>
    </Container>
  );
}
