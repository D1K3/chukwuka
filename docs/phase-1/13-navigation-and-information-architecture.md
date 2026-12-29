# 13 — Navigation and Information Architecture

**Phase:** 1 — Information Architecture  
**Status:** Specification only; no implementation

## 1. Navigation decision

The proposed nine-section navigation is retained because it represents distinct visitor goals:

1. Home — orientation.
2. Writeups — finished technical explanations.
3. Research — ongoing or broad investigations.
4. Labs — controlled reproducible practice.
5. CTF — competition records.
6. Projects — software and engineering work.
7. Learning — development and study evidence.
8. Tools — reusable security utilities.
9. About — identity and professional context.

No additional primary item is required for topics, because topics are cross-sectional discovery indexes. No “Services” item is added because it would imply a commercial collective or engagement offering not established as Dev_Chukwuka's core identity.

## 2. Primary navigation rules

- Keep all nine items in a compact single row on sufficiently wide screens.
- Use sentence case for destination names.
- Do not add icons to every destination.
- Mark only the active section, not every possible hover state.
- On compact screens, expose the full destination list in a menu rather than hiding destinations unpredictably.
- The logo and name remain the only item to the left of the primary navigation.
- Contact and social routes belong in About and the footer unless direct contact is an active section objective.

## 3. Section purposes

### Home

**Purpose:** Orient and curate.  
**Audience:** All visitor types.  
**Primary objective:** Move visitors from identity to substantive evidence.  
**Content:** Featured work, current focus, recent activity and archive entry points.  
**User actions:** Open featured content, browse a section or read the profile.

### Writeups

**Purpose:** Publish detailed, polished and disclosure-safe technical findings.  
**Audience:** Security engineers, recruiters and experienced practitioners.  
**Primary objective:** Demonstrate exact reasoning and evidence.  
**Content:** Vulnerability explanations, attack chains, defensive analysis and lab-origin writeups.  
**User actions:** Filter subjects, open a writeup, follow references or related work.

### Research

**Purpose:** Document investigations larger than or independent of a single writeup.  
**Audience:** Advanced practitioners and collaborators.  
**Primary objective:** Show long-horizon method, scope and conclusions.  
**Content:** Vulnerability research, threat-model studies and security experiments.  
**User actions:** Inspect findings, read methodology and follow evidence.

### Labs

**Purpose:** Publish controlled and reproducible practice.  
**Audience:** Beginners, students and practitioners.  
**Primary objective:** Teach through authorized environments and failed hypotheses.  
**Content:** Local, containerized and isolated lab records.  
**User actions:** Follow setup, reproduce a step, inspect the result or open related concepts.

### CTF

**Purpose:** Preserve competition history and challenge-solving reasoning.  
**Audience:** CTF participants and recruiters.  
**Primary objective:** Demonstrate problem-solving breadth.  
**Content:** Events, challenges, categories, tools and lessons.  
**User actions:** Browse events, filter categories or open a challenge walkthrough.

### Projects

**Purpose:** Explain software and security engineering work.  
**Audience:** Developers, recruiters and open-source contributors.  
**Primary objective:** Show motivation, architecture, security decisions and testing.  
**Content:** Active, complete and experimental projects.  
**User actions:** Inspect architecture, view source or follow release documentation.

### Learning

**Purpose:** Make development and study activity visible.  
**Audience:** Beginners, peers and recruiters.  
**Primary objective:** Demonstrate continuity and reflection.  
**Content:** Logs, notes, roadmaps, reading and courses.  
**User actions:** Follow a roadmap, read a reflection or open linked lab/work examples.

### Tools

**Purpose:** Catalogue reusable utilities.  
**Audience:** Practitioners and developers.  
**Primary objective:** Explain safe use and limitations.  
**Content:** Author-created tools, scripts and reference utilities.  
**User actions:** Read usage, inspect source, view tests or open demonstrated findings.

### About

**Purpose:** Establish identity and professional ethics.  
**Audience:** Recruiters, collaborators and general visitors.  
**Primary objective:** Provide verified context.  
**Content:** Introduction, method, education, ethics and contact.  
**User actions:** Inspect background, review methodology or contact Dev_Chukwuka.

## 4. Secondary navigation

### Section-level navigation

Each section may expose a compact second level:

- Archive overview.
- Category filters.
- Status filters.
- Year or chronological index.
- Method or supporting information where relevant.

This navigation should remain below the primary nav and should not become a permanently open sidebar unless the page is large enough to benefit from one.

### Article navigation

Individual records should expose:

- Breadcrumb to section and category.
- Table of contents for long technical pages.
- Previous/next navigation within the same section.
- Related concepts and related content.
- A correction or revision link when a record changes.

### Footer navigation

The footer repeats the nine primary destinations, selected social/source links and the privacy and security-reporting route. It should not add new primary concepts.

## 5. Homepage information hierarchy

### Above the fold

1. Compact identity and specialization.
2. Real portrait, if it fits the information hierarchy.
3. One featured research or writeup.
4. Current focus or a small current learning status.
5. Direct archive entry point.

A visitor should understand within seconds:

- Who the person is.
- What they investigate.
- Where the strongest evidence is.
- Where to browse deeper material.

### Primary column

- Featured technical work.
- Latest publications.
- One or two active investigations.

### Secondary column

- Current focus.
- CTF or lab highlights.
- Selected project or tool.
- Professional context and contact link.

### Below the primary fold

- Recent learning activity.
- Topic index.
- Research method summary.
- Archive and RSS links.

### Homepage exclusions

- A nine-card equal-grid portfolio.
- Full biography.
- Skill percentage bars.
- Team, services or sales section.
- Live-target threat maps.
- A large decorative terminal.
- Vanity metrics without evidence.

## 6. Breadcrumb strategy

Example:

```text
Writeups / API Security / Broken Object Authorization
Research / Investigations / API Trust Boundaries
CTF / CYSSSA CTF 2026 / Challenge Name
Projects / Active / Project Name
Learning / Roadmaps / Web Security Foundations
Tools / Author-created / Tool Name
```

Breadcrumbs identify the record’s actual location, not every conceptual relationship.

## 7. Progressive disclosure

- Archive pages show enough metadata for scanning.
- Category pages show summaries and a reduced filter set.
- Individual pages expose complete technical detail.
- Method and ethics pages remain accessible from record metadata.
- Search and relationship discovery appear without dominating the page chrome.

## 8. Primary navigation scalability

If a section grows:

- Add section-level category or filter navigation.
- Do not split a section into a new top-level navigation item unless it has a distinct visitor objective.
- Keep topic pages outside primary navigation.
- Move historical year indexes to archive pages rather than primary nav.
