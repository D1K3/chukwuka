# 01 — Competitive Analysis

**Phase:** 1 — Deep Competitive Research  
**Date:** 2026-11-29  
**Scope:** Direct inspection of CAT3LYST and HARPE LABS, relevant internal pages, public indexing files, supplied visual direction, and selected industry sources.

## Executive findings

CAT3LYST is the stronger reference for a personal technical archive. Its homepage, tone, and archive-oriented information model are close to the intended Dev_Chukwuka experience. It communicates the identity of an individual application-security researcher through writing, labs, CTF work, reverse engineering, and project evidence rather than through a conventional résumé. The VulnBank assessment and re02 walkthrough demonstrate that the reference understands how to organize evidence around a finding or challenge.

HARPE LABS is the stronger reference for research philosophy and methodological framing. It presents “finding the assumption,” executable proof, remediation, and verified retesting as a coherent research system. However, it is explicitly collective and commercial; adapting its team, audit-services, and engagement sections as-is would produce a misleading identity for an individual platform.

Neither reference fully models Dev_Chukwuka's intended role as a personal, searchable, learning-oriented technical archive. CAT3LYST is sparse in learning documentation and knowledge-base relationships. HARPE LABS is not a public learning platform and contains limited individual progression, CTF documentation, or reusable knowledge indexing.

## Research basis and limitations

### Direct observations

- CAT3LYST homepage, sitemap, `/about`, `/writeups`, `/ctf`, `/projects`, `/research`, `/re02`, and `/contact` were inspected.
- HARPE LABS homepage content was inspected directly. The site has no publicly exposed secondary routes found in the inspected crawl; `/about`, `/manifesto`, `/team`, and `/research` returned 404 responses.
- A supplied CAT3LYST screenshot was referenced in the prompt. No screenshot file was present in the workspace, so the screenshot could not be independently re-opened or pixel-verified.
- Mobile presentation, search behavior, keyboard behavior, and visual rendering details that were not exposed by the available page data are recorded as “Not verified.”

### Source URLs

- CAT3LYST: https://www.cat3lyst.me/
- CAT3LYST sitemap: https://www.cat3lyst.me/sitemap.xml
- VulnBank assessment: https://www.cat3lyst.me/research
- re02 challenge: https://www.cat3lyst.me/re02
- CAT3LYST writeups: https://www.cat3lyst.me/writeups
- CAT3LYST CTF: https://www.cat3lyst.me/ctf
- CAT3LYST projects: https://www.cat3lyst.me/projects
- CAT3LYST about: https://www.cat3lyst.me/about
- CAT3LYST contact: https://www.cat3lyst.me/contact
- HARPE LABS: https://harpe-labs.vercel.app/
- OWASP Vulnerability Disclosure Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html
- OWASP Web Security Testing Guide: https://owasp.org/www-project-web-security-testing-guide/
- MDN Web Security: https://developer.mozilla.org/en-US/docs/Web/Security

# A — CAT3LYST

## 1. Brand positioning

**Identity communicated:** Catalyst is presented as an application-security researcher and ethical breaker of authorized systems. The copy combines a personable first-person voice with a strong emphasis on web exploitation and evidence.

**Intended audience:** Application-security practitioners, CTF participants, recruiters and collaborators, and visitors interested in practical exploit reasoning.

**Impression:** Intimate, technical, restrained, and credible. The site feels like a working researcher’s notebook rather than a self-promotional services catalogue.

**Recognisable qualities:** Almost-black surfaces, warm off-white typography, compact gold labels, dense but orderly rows, a portrait, monospace metadata, and direct statements of what was tested.

**Strongest differentiator:** It presents research as the organizing content. Actual writeups, a vulnerability assessment, CTF challenge analysis, reverse-engineering work, and projects appear before generic capability claims. The first-person language makes the archive feel personally authored.

## 2. Information architecture

The public sitemap exposes seven primary destinations: Home, About, Contact, CTF, Projects, Research, and Writeups. These destinations form a compact researcher-centric navigation system. The homepage then acts as an activity-oriented overview:

1. Personal statement and portrait.
2. Featured publications.
3. CTF entries.
4. Research case study.
5. Projects.
6. Recent activity.
7. Social and contact footer.

The `/writeups` page is the broadest archive and mixes vulnerability articles, case studies, CTF writeups, and reverse-engineering work. `/ctf` narrows the same material to competitive events. `/research` contains a substantial assessment. `/projects` is concise and presents a live project and a GitHub repository.

**Discoverability:** Direct navigation is clear. Tags on the writeups page allow topic browsing, and related articles are linked from deeper pages. A global search function was not verified. Archives do not appear to have visible difficulty, status, evidence, or learning-journey metadata beyond category and reading time.

## 3. Content depth

### Represented well

- Long-form web-security writeups.
- Practical JWT and NoSQL/HMAC investigation material.
- CTF documentation.
- Reverse-engineering documentation with commands and code.
- An intentionally vulnerable assessment environment.
- Evidence screenshots and request/response-oriented analysis.
- Project summaries with links.
- A personal biography and activity history.

### Insufficient or not verified

- Daily/weekly learning journal: not verified.
- Learning roadmaps and curricula: not verified.
- Explicit research methodology as a reusable framework: partly inferred from writeup structure, but not presented as a dedicated section.
- Reproducibility package or lab files: not verified.
- Disclosure status and retesting status: not verified.
- Threat modeling and architecture diagrams: not verified.
- Search across the complete archive: not verified.
- CTF event archive and statistics: not verified beyond selected entries and personal achievements.
- Project architecture, testing, and lessons: summaries only on the projects page; deeper project pages are not exposed.
- Knowledge base relationships: tags exist, but a navigable topic graph or canonical concept pages is not verified.

## 4. Visual design

The supplied screenshot direction is consistent with the observed site: a restrained dark interface, warm off-white content, muted gold navigation and labels, thin separators, compact navigation, monospace metadata, and a two-column information layout. The visual system keeps attention on writing rather than decorative graphics.

**Why it works:**

- The black-to-warm palette differentiates the site from generic blue neon security themes.
- The same small label system is reused across homepage sections.
- Dense rows make years of material easier to scan.
- The portrait adds personal identity without turning the homepage into a résumé.
- Horizontal rules and consistent spacing create archive-like order.
- Evidence-heavy writeups use screenshots and code blocks for credibility.

**Potential weaknesses:**

- Compact density may reduce contrast or clarity on small screens. Mobile behavior is not verified.
- The visual identity may become repetitive if many content types use identical cards.
- A navigation bar alone has limited ability to express large archive scale.
- Gold emphasis may require contrast validation; visual observation is not sufficient to verify WCAG compliance.

## 5. User experience

**Navigation:** The top-level destinations are concise and appropriate to an individual archive. Internal links make it possible to move from homepage highlights to a deep assessment or CTF writeup.

**Reading experience:** The VulnBank and re02 pages include headings, figure captions, code, and concise progression. This is stronger than a card-only portfolio.

**Content organization:** Tags and content categories help, although writeups, research, CTF, and case studies can overlap. The writeups page acts as a useful catch-all but may become unwieldy as volume grows.

**Accessibility:** Not verified. HTML structure and alt text are visible for some images, but full keyboard, reduced-motion, contrast, focus-state, and screen-reader checks were not performed.

**Professional credibility:** The evidence, direct technical detail, explicit limitations in the VulnBank assessment, and visible learning context support credibility. The externally hosted Medium writeups reduce control over ownership and long-term formatting, but link from the main site.

## 6. Technical presentation

CAT3LYST presents technical evidence through screenshots, HTTP routes, payloads, code snippets, and a stated exploit chain. The VulnBank assessment includes scope, individual vulnerabilities, impact, remediation, and links to related work. The re02 writeup gives file metadata, disassembly and data-dump context, extraction code, password, flag, and lessons.

This is stronger than a project gallery because the visitor can see the reasoning, not only the final result. Gaps remain:

- No verified downloadable artifact or reproducibility bundle.
- No explicit testing matrix or limitations section in all content.
- No confirmed timeline or disclosure status for real-world findings.
- No dedicated methodology page explaining how evidence is collected and validated.
- No explicit retesting result or fix verification demonstrated on the reference page.

# B — HARPE LABS

## 1. Brand positioning

**Identity communicated:** HARPE LABS is an independent security research collective that rejects checklist auditing and scanner-led reporting. It positions its work around hidden assumptions, executable proof, and verified fixes.

**Intended audience:** Protocol teams, organizations shipping AI systems, companies considering adversarial reviews, potential clients, and security researchers.

**Impression:** Sophisticated, opinionated, theatrical, and commercial. The language is memorable and establishes a point of view rather than offering generic “cybersecurity expertise.”

**Recognisable qualities:** “Every defense has a hook,” architectural and classical imagery, numbered methodology, relief-style art, concise aphorisms, and decisive principle statements.

**Strongest differentiator:** It makes a research philosophy explicit and repeats it across methodology, team, tools, principles, engagement, and contact. The principle that a finding closes only after remediation is verified is especially strong.

## 2. Information architecture

The homepage is structured as a long-form narrative:

1. Brand manifesto.
2. “Find the assumption” thesis.
3. Four-step methodology.
4. Service categories.
5. Team presentation.
6. Tools and products.
7. Research principles.
8. Engagement process.
9. Bug-bounty and audit venues.
10. Contact.

The page is a collective commercial website, not an archive. Navigation is presented through in-page sections rather than a traditional archive sitemap. No sitemap or secondary routes were publicly discoverable, and the inspected guessed routes returned 404.

**Discoverability:** The narrative order is clear, but the site is more presentation-led than index-led. Visitors understand the collective's values quickly. Technical content and individual research artifacts are not as discoverable as they are on CAT3LYST.

## 3. Content depth

### Represented

- Security research philosophy.
- A four-stage testing methodology.
- Web/API, smart-contract, AI/ML, and infrastructure service categories.
- Proof-of-concept and remediation principles.
- Tools such as Chase, Dot, and BountyForge.
- Team biographies and roles.
- Engagement process and scope criteria.
- Public bug-bounty venue presence.
- Verification and fix retesting philosophy.

### Insufficient or not verified

- Individual research biographies and publication archives: team is summarized, but not individual archives.
- Public technical writeups: no dedicated writeup archive was verified.
- CTF events: not verified.
- Learning documentation: not verified.
- Knowledge-base system: not verified.
- Search: not verified.
- Detailed case studies: not verified as public artifacts.
- Source code or project implementation detail: only concise tool descriptions were found.
- Explicit methodology templates or reusable testing checklists: not verified.

## 4. Visual design

HARPE LABS uses dark presentation surfaces, large typographic statements, classical blueprint and sculpture imagery, dense but highly composed sections, numbered steps, and substantial horizontal pacing. It creates the visual impression of a security firm publishing an intellectual doctrine.

**Why it works:**

- The visual language reinforces the “hidden assumption” metaphor.
- Repeated numbered frameworks aid recall.
- Scalable art direction distinguishes it from a generic agency template.
- Commercial intent is clear without reducing the team to a stock-services page.

**Limitations for an individual portfolio:**

- Collective scale and team imagery are inappropriate to copy literally.
- Long dramatic sections may make direct technical discovery slower.
- Arts-led storytelling can overpower source evidence if not paired with detailed artifacts.
- A visual thesis does not replace a content archive or public reproducibility.

## 5. User experience

**Clarity:** The value proposition and engagement process are easy to understand. Visitors quickly learn what the collective believes and when they should engage it.

**Credibility:** Claims are strengthened by operational principles—proof over speculation, impact over volume, and fixes followed by verified retesting. However, the homepage's strongest evidence is the methodology itself, not detailed public findings.

**Discoverability:** There is no verified public index of writeups or research articles. Tools receive summaries, but the inspected data does not show implementation documentation or source-level evidence.

**Mobile and accessibility:** Not verified. No accessibility audit was performed, and the fetched content was not sufficient to verify interactive behavior or responsive layout.

**Ethics and policy:** The site does not expose a public disclosure policy or public report publication process in the inspected content. This is not proof that none exists, only that it was not verified from available pages.

## 6. Technical presentation

HARPE LABS communicates competence through terminology and process: assumed invariants, transaction order, executable proof, CPI traces, blast-radius analysis, signer setup, and replay against live targets. Its tool descriptions explain product intent and technical approach but do not expose public code or research artifacts from the inspected homepage.

The methodology is technically persuasive, but the absence of verified links to public findings, source code documentation, or disclosure records limits evidence depth relative to CAT3LYST in the present inspection.

# Comparative synthesis

| Dimension | CAT3LYST | HARPE LABS | Dev_Chukwuka opportunity |
|---|---|---|---|
| Brand identity | Individual application-security researcher | Independent commercial research collective | Individual researcher with a transparent learning and evidence trail |
| Homepage | Personal statement, portrait, featured research, CTF, projects, recent activity | Manifesto-led narrative with services, team, tools, principles, and engagement | Personal identity plus “latest, strongest evidence, current learning, and active experiments” |
| Navigation | Seven compact archive destinations | In-page narrative and commercial sections | Nine explicit destinations around evidence, practice, learning, tools, and identity |
| Research presentation | Direct writeups and one deep assessment | Philosophy and method are visible; public findings are not verified | Formalized research records with scope, method, evidence, limitations, impact, fix and retest |
| Writeups | Public long-form security and CTF material | Not verified | Native writeups with canonical ownership, stable metadata, and disclosure-safe publication |
| CTF documentation | Selected event and challenge writeups | Not verified | Event archive, challenge categories, difficulty, tools, timeline, lessons and personal results |
| Projects | Short project summaries and external links | Tool marketing summaries | Architecture, motivation, implementation, security decisions, testing, screenshots and lessons |
| Learning documentation | Minimal or not verified | Not verified | Weekly/experiment-based journal, roadmaps, reflections and source relationships |
| Knowledge base | Tags and related articles only; search not verified | Not verified | Searchable topics, concept pages, references, aliases and cross-links |
| Tools | Project links only | Named tools and capabilities | Tool catalogue with versions, use cases, installation, commands, limitations and evidence |
| Methodology | Recovered from content structure | Explicit four-step methodology | A public method template integrated into research and writeup metadata |
| Search | Not verified | Not verified | Essential full-text/topic search once content volume warrants it |
| Discoverability | Strong for the inspected archive size | Strong for services and positioning | Strong through hierarchy, tags, type/status metadata and internal graph |
| Professional presentation | Credible and personal | Credible and commercial | Credible, personal, ethically bounded and transparent about status |
| Scalability | Twelve pages plus external Medium content | Structured as a single long commercial narrative | Modular content model supporting hundreds of entries and future static search |

## What CAT3LYST teaches us

1. Lead with direct technical identity rather than a broad cybersecurity title.
2. Let evidence and work dominate the homepage.
3. Reuse compact visual rhythms and restrained separators.
4. Mix deep technical pages with fast archive scanning.
5. Include CTF and reverse engineering as demonstrated capabilities, not decoration.
6. Use a portrait and first-person voice to distinguish a person from a corporation.

## What HARPE LABS teaches us

1. State a clear research philosophy in memorable terms.
2. Make methodology visible, repeatable, and tied to evidence.
3. Separate “scope,” “research,” “report,” and “verification” in research records.
4. Define principles that guide publication and credibility.
5. Treat tools as outputs of a methodology, not isolated links.

## Deliberately avoid

- Collective-scale team presentation, audit-sales layout, and engagement CTAs that imply services or personnel Dev_Chukwuka does not have.
- Aggressive cyberpunk, neon, glitch, 3D, or decorative military aesthetics.
- Fear-based language, inflated exploit claims, or skill bars that substitute for evidence.
- A homepage that is mainly a résumé or empty call to “hire me.”
- Full unauthenticated live-target exploitation details or data that could enable harm or violate program rules.
- Publishing achievements, bug-bounty counts, rankings, or affiliation claims without verifiable evidence.

## Neither reference adequately addresses

- An integrated relationship between writeups, experiments, CTF results, projects, tools, and learning notes.
- A transparent learning-journey archive that distinguishes study from original findings.
- A canonical, searchable topic graph for application security and adjacent disciplines.
- Clear article provenance, status, disclosure constraints, and reproducibility levels.
- A personal evidence governance model that distinguishes labs, CTF, authorized assessments, and public bug bounty work.
- Long-term content discoverability through native archives rather than external publishing destinations.
