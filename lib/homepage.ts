export type HomepagePreviewItem = {
  title: string;
  summary: string;
  href: string;
  label: string;
};

export const researchFocus = [
  {
    title: "Web Application Security",
    description:
      "Understanding application behavior, trust boundaries, validation failures and reproducible defensive lessons.",
    href: "/writeups/?topic=web-application-security",
  },
  {
    title: "API Security",
    description:
      "Examining authentication, authorization, state transitions and data exposure across API boundaries.",
    href: "/writeups/?topic=api-security",
  },
  {
    title: "Bug Bounty",
    description:
      "A disclosure-first approach to scoped testing, careful evidence and responsible publication.",
    href: "/research/?topic=bug-bounty-methodology",
  },
  {
    title: "Reverse Engineering",
    description:
      "Reading systems through controlled analysis, source evidence and experimentally verified behavior.",
    href: "/research/?topic=reverse-engineering",
  },
  {
    title: "Red Teaming",
    description:
      "Practicing authorized attack-chain reasoning, limitations and repeatable defensive observations.",
    href: "/research/?topic=red-teaming",
  },
  {
    title: "Cryptography",
    description:
      "Studying protocol assumptions, implementation misuse and cryptographic primitives in controlled contexts.",
    href: "/ctf/?topic=cryptography",
  },
] as const;

export const documentationPreview: HomepagePreviewItem[] = [
  {
    title: "Security Writeups",
    summary: "Bounded findings and technical sequences with scope, evidence and defensible conclusions.",
    href: "/writeups/",
    label: "Evidence-led",
  },
  {
    title: "Research Investigations",
    summary: "Longer investigations built around questions, hypotheses, observations and limitations.",
    href: "/research/",
    label: "Investigative",
  },
  {
    title: "CTF",
    summary: "Event context, challenge reasoning and verified competition activity.",
    href: "/ctf/",
    label: "Competition",
  },
  {
    title: "Projects",
    summary: "Security tools and technical implementations with architecture, testing and known limits.",
    href: "/projects/",
    label: "Engineering",
  },
];

export const featuredPublications: HomepagePreviewItem[] = [
  {
    title: "The API That Handed Me AWS Credentials",
    summary: "Temporary AWS credentials exposed through public S3 presigned URLs in an API response.",
    href: "/writeups/api-presigned-aws-credentials-exposure/",
    label: "API Security",
  },
  {
    title: "No Rate Limiting on a Production Sign-In Tab",
    summary: "A 20-request reproduction of missing authentication attempt throttling.",
    href: "/writeups/no-rate-limiting-production-sign-in-tab/",
    label: "Web Application Security",
  },
  {
    title: "The Cookie That Never Told the Browser to Keep a Secret",
    summary: "Missing Secure and SameSite attributes on an ASP.NET session cookie.",
    href: "/writeups/the-cookie-never-told-the-browser-to-keep-a-secret/",
    label: "Security Configuration",
  },
];
export const recentActivity: HomepagePreviewItem[] = [
  {
    title: "CYSSSA CTF 2025 — Full Walkthrough",
    summary: "A published walkthrough across OSINT, forensics, cryptography and reverse engineering.",
    href: "/ctf/cysssa-ctf-2025/cysssa-ctf-2025-full-walkthrough/",
    label: "CTF",
  },
];
export const featuredProjects: HomepagePreviewItem[] = [
  {
    title: "Vantage",
    summary: "Attack surface discovery and continuous asset monitoring for authorized security assessments.",
    href: "/projects/vantage/",
    label: "Red Team · Go",
  },
];
