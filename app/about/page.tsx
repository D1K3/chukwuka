import type { Metadata } from "next";
import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/layout/SocialLinks";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "About Chukwuka: independent security research, technical learning and evidence-led investigation.",
};

export default function AboutPage() {
  return (
    <Container width="editorial">
      <article className={styles.page}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>About / independent practice</p>
          <h1>I learn by tracing how systems work—and where their assumptions break.</h1>
          <p className={styles.lead}>I’m Chukwuka, a security researcher and technical learner documenting controlled investigations, hands-on exercises and the reasoning behind them.</p>
        </header>

        <div className={styles.layout}>
          <aside className={styles.portrait} aria-label="Profile artwork">
            <div className={styles.portraitFallback}>
              <Image
                src="/portraits/hei-dark-portrait.jpeg"
                alt="Portrait of Hei from Darker than Black"
                width={736}
                height={736}
                sizes="(max-width: 760px) 272px, 288px"
                priority
              />
            </div>
          </aside>

          <div className={styles.copy}>
            <section>
              <h2>How I got here</h2>
              <p>My interest in cybersecurity grew from a practical question: what happens between a system’s intended behaviour and the decisions it actually makes? That question led me into web applications, APIs, authentication, authorization and the details that become visible when ordinary workflows are examined carefully.</p>
              <p>This portfolio documents that learning in practice. It contains public writeups, CTF work, experiments and technical lessons designed to be examined, discussed and improved.</p>
            </section>

            <section>
              <h2>What I study</h2>
              <p>My main areas of interest are web application security and API security. I am also developing my understanding of authentication and authorization, bug bounty methodology, reverse engineering, network security, cryptography and red teaming.</p>
              <p>I keep practice separate from proven expertise. A lab exercise is a lab exercise, a CTF solve is a CTF solve, and a public writeup makes its evidence, scope and limitations explicit.</p>
            </section>

            <section>
              <h2>How I investigate</h2>
              <p>I begin by learning the normal request, state and data flow of a system. Then I examine what the application assumes about identity, permissions, trust boundaries and inputs. Tests are built around a clear scope, a specific question and the smallest reproducible observation that can support a conclusion.</p>
              <p>The work is evidence-led: I distinguish configuration observations from exploitation, controlled reproduction from real-world impact, and a missing control from every other control that may still exist. An incomplete result is documented as incomplete rather than presented as certainty.</p>
            </section>

            <section>
              <h2>How I document</h2>
              <p>Each serious record should preserve the reason for the work, the environment and authorization in scope, the method used, the evidence observed and the exact conclusions that evidence supports. It should also explain what was not tested and what could invalidate the finding.</p>
              <p>That standard keeps each publication useful beyond the moment it is released. It makes individual work easier to revisit and helps the portfolio develop into a practical record of technical growth.</p>
            </section>

            <section>
              <h2>What I am building toward</h2>
              <p>I am working toward becoming a security engineering professional who can reason across application behaviour, defensive design and real testing constraints. My direction is to deepen my implementation knowledge, become more rigorous in evidence handling, and contribute to environments where careful security analysis helps teams make safer decisions.</p>
              <p>At present, I am focused on expanding my practical work in web and API security while continuing to study reverse engineering, networks and cryptographic concepts.</p>
            </section>

            <section>
              <h2>Contact</h2>
              <p>For security research discussion, technical collaboration or professional contact, use one of the configured links below.</p>
              <SocialLinks />
            </section>
          </div>
        </div>
      </article>
    </Container>
  );
}
