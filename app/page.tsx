import { Container } from "@/components/layout/Container";
import { HomeHero } from "@/components/homepage/HomeHero";
import { ResearchFocus } from "@/components/homepage/ResearchFocus";
import { ArchivePreview } from "@/components/homepage/ArchivePreview";
import { PublicationPreview } from "@/components/homepage/PublicationPreview";
import { ProjectAndAbout } from "@/components/homepage/ProjectAndAbout";

import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      <Container width="archive">
        <HomeHero />
      </Container>
      <Container width="archive">
        <ResearchFocus />
      </Container>
      <Container width="archive">
        <ArchivePreview />
      </Container>
      <Container width="archive">
        <PublicationPreview />
      </Container>
      <Container width="archive">
        <ProjectAndAbout />
      </Container>
    </div>
  );
}
