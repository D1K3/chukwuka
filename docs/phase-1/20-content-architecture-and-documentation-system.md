# 20 — Content Architecture and Documentation System

**Phase:** 1 — Content Architecture  
**Status:** Specification only; no implementation  
**Supersedes:** No prior decision; extends documents 12–19

## 1. Executive decisions

This platform is a static-first, evidence-led technical archive for Dev_Chukwuka. It retains the approved nine primary destinations and does not add a new primary section merely to host one article format.

The governing distinction is **provenance**:

| Provenance | Canonical model |
|---|---|
| A bounded, verified or disclosure-safe technical finding | Writeup |
| An original, broader question supported by structured investigation | Research investigation |
| A controlled exercise or known reproduction | Lab |
| An event or challenge solve from a competition | CTF event or CTF challenge |
| A software engineering or security tool lifecycle | Project |
| A practical reflection, milestone or study record | Learning log, note or roadmap |
| A reusable concept, protocol or technique explanation | Knowledge note or canonical topic |
| A purpose-built utility | Tool |
| An authorized disclosure permitted for publication | Writeup, research or redacted disclosure record |

No page may imply that a lab exercise, CTF solve, learning activity or theory is an original vulnerability finding.

## 2. Previous-document review

The content system is founded on these existing decisions:

- **Nine primary destinations:** Home, Writeups, Research, Labs, CTF, Projects, Learning, Tools and About.
- **Canonical ownership:** every page has one primary content type and canonical URL.
- **Cross-section discovery:** topics, tags and named relationships link otherwise separate records.
- **CTF hierarchy:** event pages contain challenge pages.
- **Static-first publishing:** Markdown/MDX, frontmatter, Git, build-time validation and no launch CMS.
- **Privacy and credibility:** scope, authorization, evidence and disclosure restrictions are explicit.
- **No duplicate archives:** related sections link to canonical records rather than copying them.

### Contradictions or ambiguities resolved

1. **Knowledge notes:** documents 12 and 19 list notes under Learning, while document 14 proposes canonical topic pages. Knowledge notes remain canonical learning records only when they document personal study; stable technical concepts remain canonical topic pages. A learning note may summarize a concept but must link to a topic rather than becoming a duplicate encyclopedia entry.
2. **Responsible disclosure:** no separate primary route is necessary. Disclosure records are public summaries or states attached to Writeup and Research records through `disclosureStatus` and `disclosureRecord`. A publication-specific index may be a filter, not a top-level section.
3. **Resources:** resources are references and supporting evidence, not an article class. Store bibliographic records in shared frontmatter references or a canonical topic's source list. A standalone resource collection may be added later only if it becomes independently navigable.
4. **Event and challenge records:** CTF is a content family, not one template. Every event has an event page; each challenge has a challenge page. Challenge pages are canonical under their event.
5. **Learning logs versus notes versus roadmaps:** these are distinct subtypes because they answer different visitor questions. They must not share a generic “learning article” URL or template.
6. **Project versus Tool:** a project is a software lifecycle; a tool is a reusable utility reference. A project may contain or release a tool, but neither record replaces the other.

## 3. Canonical content model

### 3.1 Security writeups

**Purpose:** explain a bounded vulnerability, finding, security assessment or technical attack chain.

**Belongs:** verified authorized findings, disclosure-safe bug-bounty summaries, assessment findings, lab-origin vulnerability demonstrations written as a technical result, and defensive or root-cause analyses.

**Does not belong:** unsupported claims, personal achievement summaries, course solutions presented as real findings, entire ongoing investigations, or a CTF solve with no general technical purpose.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `authorizationLevel`, `evidenceLevel`, `disclosureStatus`, `reproducibility`.

**Optional metadata:** `category`, `difficulty`, `platform`, `technologies`, `vulnerabilityType`, `cwe`, `owaspCategory`, `cvss`, `ctfOrigin`, `labOrigin`, `references`, `relatedContent`, `coverImage`, `readingTime`, `featured`, `visibility`, `revisionReason`, `retiredAt`.

**Structure:** provenance and scope; summary; technical background; affected component; methodology; evidence; reproduction steps; root cause; impact; remediation; validation; disclosure status; limitations; references.

**Publication requirements:** authorization and scope must be stated; evidence must be reproducible or explicitly marked otherwise; real targets and personal data must be redacted; PoC content must stay within authorized use; CVSS and CWE values require supported evidence; disclosure approval must be checked.

**Examples:** “Authorization bypass in an intentionally vulnerable API”; “A disclosure-safe password-reset failure assessment”; “Lab demonstration of a JWT claim-validation bypass”.

### 3.2 Research investigations

**Purpose:** answer a broader security question and document an independent or longitudinal investigation.

**Belongs:** vulnerability-class studies, protocol or trust-boundary analysis, threat-model investigations, experiments, methodology research and repeated observations.

**Does not belong:** a single bounded finding that should be a writeup, routine lab completion, CTF competition recap or a learning journal.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `authorizationLevel`, `evidenceLevel`, `researchQuestion`, `visibility`.

**Optional metadata:** `hypothesis`, `difficulty`, `platform`, `technologies`, `vulnerabilityType`, `cwe`, `owaspCategory`, `references`, `relatedContent`, `coverImage`, `readingTime`, `featured`, `disclosureStatus`, `revisionReason`.

**Structure:** question; scope; hypothesis; background; method; environment; evidence; observations; results; limitations; open questions; conclusions; derived work; references.

**Publication requirements:** distinguish observations from interpretation; preserve unknowns; identify each evidence source; label active work clearly; do not overstate generality; never publish confidential target data.

**Examples:** “Trust-boundary behavior across locally implemented API designs”; “A protocol-comparison study of state-changing OAuth flows”; “An investigation of cryptographic misuse patterns in example applications”.

### 3.3 Labs

**Purpose:** provide controlled, repeatable and explicitly educational experiments.

**Belongs:** course labs, intentionally vulnerable applications, container or virtual-machine exercises, local setups, tool tests and failed laboratory hypotheses.

**Does not belong:** original real-world findings, a claim of authorization outside the lab, or a course solution that omits setup and learning objectives.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `authorizationLevel`, `evidenceLevel`, `environment`, `difficulty`, `visibility`.

**Optional metadata:** `platform`, `technologies`, `estimatedTime`, `prerequisites`, `vulnerabilityType`, `cwe`, `owaspCategory`, `references`, `relatedContent`, `coverImage`, `readingTime`, `featured`, `cleanupNotes`, `revisionReason`.

**Structure:** objective; provenance; authorization and safety; prerequisite knowledge; setup; hypothesis or task; steps; evidence; result; troubleshooting; defensive lesson; cleanup; limitations; related concepts.

**Publication requirements:** state the lab source and environment; avoid presenting setup as real discovery; include cleanup and safety boundaries; redact secrets and unnecessary target names; indicate solved versus studied status.

**Examples:** “Local JWT claim-validation reproduction”; “Containerized API authorization exercise”; “Cryptography padding-oracle study in a disposable environment”.

### 3.4 CTF documentation

**Purpose:** preserve event context and challenge-solving reasoning.

**Belongs:** CTF events and challenge records, solve paths, partial investigations, team or individual participation and verified rankings.

**Does not belong:** fabricated placements, private challenge content published against event rules, or generic security articles that happen to mention CTF.

**Subtypes:**

- **CTF event:** name, date, format, team or individual participation, verified rank, score and challenge index.
- **CTF challenge:** event parent, category, difficulty, solve status, tooling, method, evidence, result and lesson.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `evidenceLevel`, `visibility`. Challenges add `event`, `category`, `difficulty`, `solveStatus`; events add `eventDate`, `format`, `participationType`.

**Optional metadata:** `platform`, `team`, `rank`, `score`, `technologies`, `references`, `relatedContent`, `coverImage`, `readingTime`, `featured`, `revisionReason`.

**Structure:** event overview or challenge objective; rules and permission; environment; starting state; method; evidence; solution; lessons; cleanup; related patterns.

**Publication requirements:** verify event facts; follow organizer rules; do not publish spoilers before the permitted window; challenge paths must remain clearly separate from real findings.

**Examples:** `/ctf/cysssa-ctf-2026/` and `/ctf/cysssa-ctf-2026/hollow-reserve/`.

### 3.5 Projects

**Purpose:** document the problem, lifecycle, architecture and outcome of a software or security engineering project.

**Belongs:** security tools, scripts, applications, automation, open-source contributions and research prototypes.

**Does not belong:** a one-off command or small utility that deserves only a tool page, or a study entry with no engineering result.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `projectStatus`, `technologies`, `visibility`.

**Optional metadata:** `repository`, `license`, `version`, `category`, `platform`, `demonstrationUrl`, `relatedContent`, `coverImage`, `readingTime`, `featured`, `revisionReason`, `retiredAt`.

**Structure:** problem; motivation; audience; scope; architecture; implementation; security decisions; testing; use; limitations; roadmap; release or source status; references.

**Publication requirements:** source claims must match the repository; current versus planned features must be explicit; dependencies and licenses must be accurate; no staged screenshots masquerading as operational output.

**Examples:** “PhishGuard”; “Authorized scope enforcement library”; “API request analysis prototype”.

### 3.6 Learning logs

**Purpose:** document time-bounded learning progress, practice and reflection.

**Belongs:** daily or weekly progress, difficulties, mistakes, milestones and learning decisions.

**Does not belong:** vulnerability evidence, polished technical explanations or verified achievements.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `logPeriod`, `visibility`.

**Optional metadata:** `difficulty`, `platform`, `technologies`, `relatedContent`, `roadmap`, `readingTime`, `revisionReason`.

**Structure:** period; focus; activities; evidence of practice; difficulty; correction or reflection; next action; related work.

**Examples:** “Week 08 API authorization study”; “Cryptography reverse-engineering reflection”.

### 3.7 Knowledge notes

**Purpose:** provide concise, technically useful explanations in a learning section.

**Belongs:** personal summaries of protocols, tools, techniques and security principles; notes grounded in practice or authoritative references.

**Does not belong:** a canonical topic duplicate, a personal journal, an unreviewed claim, or a complete investigation.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `visibility`.

**Optional metadata:** `difficulty`, `platform`, `technologies`, `references`, `relatedContent`, `readingTime`, `revisionReason`.

**Structure:** definition; mental model; technical detail; example; limitations; related concepts; references; practical context.

**Examples:** “JWT signature validation”; “OAuth authorization-code state”; “WebAssembly calling conventions”.

### 3.8 Roadmaps

**Purpose:** present a structured learning path and progression plan.

**Belongs:** subject plans, ordered milestones, prerequisites and progress tracking.

**Does not belong:** claims of completed expertise, marketing-style skill grids or a list of unrelated resources.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `roadmapStatus`, `visibility`.

**Optional metadata:** `difficulty`, `technologies`, `milestones`, `relatedContent`, `coverImage`, `readingTime`, `revisionReason`.

**Structure:** objective; prerequisites; progression phases; milestone evidence; practice outputs; completion criteria; current status; review cadence.

**Example:** “Web security foundations and application-layer practice”.

### 3.9 Tools and technologies

**Purpose:** catalogue reusable utilities and explain safe, practical use, limits and maintenance.

**Belongs:** author-created tools, utility scripts, testing and analysis tools and important technical platforms used in work.

**Does not belong:** a full project lifecycle page, a disguised tool advertisement or a catalogue entry with no practical context.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `toolStatus`, `visibility`.

**Optional metadata:** `category`, `platform`, `technologies`, `language`, `version`, `repository`, `license`, `safetyNotes`, `references`, `relatedContent`, `coverImage`, `readingTime`, `featured`, `revisionReason`, `retiredAt`.

**Structure:** purpose; inputs; outputs; installation or access; basic usage; worked example; limitations; safety and scope; maintenance; source or releases; related work.

**Examples:** “Burp Suite”; “Request analyzer”; “A command-line scope validator”.

### 3.10 Responsible disclosure records

**Purpose:** document legitimate disclosure activity with confidentiality-aware publication controls.

**Belongs:** approved public summaries, disclosure states and a transparent explanation of publication timing.

**Does not belong:** private identity details, target secrets, unpublished vulnerability reports, reward claims or publication without program or owner permission.

**Required metadata:** `title`, `slug`, `type`, `status`, `summary`, `topics`, `tags`, `publishedAt`, `updatedAt`, `author`, `provenance`, `disclosureStatus`, `authorizationLevel`, `evidenceLevel`, `visibility`.

**Optional metadata:** `reportId`, `disclosureDate`, `remediationStatus`, `parentRecord`, `references`, `relatedContent`, `revisionReason`, `redactedAt`.

**Structure:** public-safe scope statement; issue summary; authorization; timeline; current disclosure state; permitted evidence; remediation or validation status; redaction and limitations; correction or supersession.

**Publication requirements:** release detail only when explicitly permitted or de-identified; never expose target assets, personal data or exploit details beyond the approved scope; include only verified rewards, dates or rankings. Prefer linking this record from a writeup or research record rather than duplicating the finding.

**Examples:** `[REPLACE ME: approved public disclosure summary]`; redacted laboratory-style disclosure process record.

### 3.11 Resources and references

**Purpose:** support work through stable bibliographic or source records.

**Belongs:** books, standards, papers, documentation, courses and original technical articles. It is a supporting collection, not an independent primary content type at launch.

**Does not belong:** imported articles or copied writeups. Recommended form: a shared `references` list with title, URL, source organization, publication date and access date.

**Relationships:** topics, writeups, research, labs and tools may cite resources. Canonical topic pages may display recommended resources, but no resource page should duplicate its source.

## 4. Shared frontmatter

Use lowercase ASCII slugs and YAML frontmatter. Prefer ISO 8601 dates as `YYYY-MM-DD`.

```yaml
title: "[REPLACE ME]"
slug: "[replace-me]"
type: "writeup"
status: "draft"
summary: "[REPLACE ME: 140–180 characters]"
category: "api-security"
tags:
  - "[replace-me]"
topics:
  - "api-security"
publishedAt: null
updatedAt: null
author: "Dev_Chukwuka"
provenance: "[authorized-finding]"
authorizationLevel: "[authorized]"
evidenceLevel: "[verified]"
disclosureStatus: "[private]"
reproducibility: "[REPLACE ME]"
visibility: "draft"
relatedContent:
  - type: "lab"
    slug: "[replace-me]"
    relation: "demonstrates"
references: []
```

The sample is a shared template, not a universal schema. Omit fields the content type does not use.

### 4.1 Field definitions

| Field | Type | Required | Purpose / accepted values |
|---|---|---|---|
| `title` | string | Yes | Human-readable title; factual and non-sensational. |
| `slug` | string | Yes | Lowercase, hyphen-separated, stable ASCII identifier. |
| `type` | enum | Yes | `writeup`, `research`, `lab`, `ctf-event`, `ctf-challenge`, `project`, `learning-log`, `knowledge-note`, `roadmap`, `tool`, `disclosure`. |
| `status` | enum | Yes | `draft`, `review`, `scheduled`, `published`, `updated`, `archived`, `redacted`, `private`, `abandoned`. |
| `summary` | string | Yes | 140–180-character independent summary. |
| `category` | enum/string | Conditional | One broad section or subject category. No tag duplication. |
| `tags` | string array | Yes | Narrow, controlled labels; normally 3–8. |
| `topics` | string array | Yes | Slugs of canonical topic records. |
| `difficulty` | enum | Conditional | `beginner`, `intermediate`, `advanced`, `expert`. |
| `publishedAt` | ISO date/null | Conditional | Required before public publication. Never invent. |
| `updatedAt` | ISO date/null | Yes if updated | Latest substantial or correction update. |
| `author` | string | Yes | `Dev_Chukwuka` or a verified byline; no inferred co-authors. |
| `provenance` | enum | Yes | `authorized-finding`, `lab`, `ctf`, `learning`, `personal-project`, `research`, `theory`, `course`, `open-source`. |
| `authorizationLevel` | enum | Conditional | `authorized`, `controlled-lab`, `public-ctf`, `personal-environment`, `public-only`, `unknown`, `private`. `unknown` cannot publish real-world claims. |
| `evidenceLevel` | enum | Yes for technical work | `verified`, `reproduced`, `observed`, `in-progress`, `theoretical`, `partial`, `not-verified`. |
| `disclosureStatus` | enum | Conditional | `none`, `private`, `coordinated`, `approved-public`, `public`, `redacted`, `superseded`, `withdrawn`. |
| `reproducibility` | enum/string | Conditional | `fully-reproduced`, `partially-reproduced`, `environment-dependent`, `not-reproducible`, or a factual explanation. |
| `visibility` | enum | Yes | `draft`, `private`, `public`, `unlisted`, `redacted`. |
| `platform` | enum/string | Conditional | `web`, `api`, `linux`, `windows`, `android`, `network`, `cloud`, `ctf-platform`, `controlled-lab`, `mobile`, `iot`, `other`. |
| `technologies` | string array | Conditional | Verified tools, frameworks or protocols. |
| `vulnerabilityType` | string | Conditional | Human-readable vulnerability name. |
| `cwe` | string array | Conditional | Verified CWE IDs such as `CWE-639`. |
| `owaspCategory` | string | Conditional | Specific OWASP category name or current official identifier. |
| `cvss` | number/object | Conditional | Use only with version, vector and justification. |
| `references` | object array | Conditional | External source title, publisher, URL and access date. |
| `relatedContent` | object array | Optional | Exact type, slug and named relation. |
| `coverImage` | string | Optional | `/images/[section]/[descriptive-name].[format]`. Decorative images require a genuine purpose. |
| `readingTime` | number | Generated | Build-time minutes; do not maintain manually. |
| `featured` | boolean | Optional | Curated homepage or section eligibility. |
| `revisionReason` | string | Conditional | Required for substantial updates or corrections. |
| `retiredAt` | ISO date/null | Conditional | Used for obsolete tools or projects. |

### 4.2 Slug rules

- Lowercase ASCII with hyphens.
- Stable across title changes.
- Use 3–70 characters where practical.
- Never use dates, database IDs or promotional words unless the date or name is essential.
- CTF challenge slugs are unique inside the event parent.
- Never recycle a slug.
- Never encode confidential target names or private assets.
- A changed slug requires a permanent redirect and an internal-link review.

### 4.3 Dates and status

- Dates use ISO 8601 `YYYY-MM-DD` in frontmatter.
- Timestamps may use RFC 3339 only for explicit build or event metadata.
- `draft` and `review` records do not create public routes.
- `scheduled` requires a validated future `publishedAt` date.
- `published` requires all blocking checks to pass.
- `updated` is a work state or filter label, not a replacement for a valid `publishedAt` date.
- `archived` must preserve redirects and add replacement or supersession context.
- `redacted` may keep a public summary, but must remove prohibited details and evidence.
- `private` must not enter the public build.

### 4.4 Categories, tags and topics

- A **category** is broad and usually section-specific: web, API, cryptography or project type.
- A **topic** is canonical cross-sectional knowledge: API security, authorization or JWT.
- A **tag** is narrow and useful for retrieval: `jwt`, `oauth-2-0`, `password-reset`, `burp-suite`.
- Every page should have 1–3 topics and 3–8 tags.
- Do not use both a topic and a tag for the same exact concept.
- Tag and topic slugs use lowercase hyphenated ASCII.
- Rename tags centrally; do not create singular/plural duplicates.

### 4.5 Relationships

Use named relations from document 14:

- `derived-from`
- `supports`
- `demonstrates`
- `uses-tool`
- `built-from`
- `studies`
- `extends`
- `supersedes`
- `references`
- `reported-with`

Store only exact slugs and content types. The build may generate a reverse index, but editorial links must remain relevant.

### 4.6 Image rules

- Public paths: `/images/[section]/[descriptive-filename].[format]`.
- Source files remain private if they contain secrets or full-resolution sensitive evidence.
- Export only redacted web-ready images.
- Use descriptive filenames such as `api-object-request-before-and-after.png`.
- Every image needs meaningful alternative text and, for technical evidence, a caption.
- Never publish screenshots solely to fill a visual area.

## 5. Frontmatter examples

### 5.1 Writeup

```yaml
title: "[REPLACE ME: Verified authorization failure]"
slug: "[replace-me-with-reproducible-title]"
type: "writeup"
status: "draft"
summary: "[REPLACE ME: A disclosure-safe description of the authorized finding.]"
category: "api-security"
tags:
  - "[replace-me]"
  - "authorization"
topics:
  - "api-security"
  - "authorization"
difficulty: "intermediate"
publishedAt: null
updatedAt: null
author: "Dev_Chukwuka"
provenance: "authorized-finding"
authorizationLevel: "authorized"
evidenceLevel: "verified"
disclosureStatus: "private"
reproducibility: "fully-reproduced"
platform: "api"
vulnerabilityType: "Broken Object Level Authorization"
cwe:
  - "[REPLACE ME: CWE-ID]"
owaspCategory: "[REPLACE ME: applicable OWASP category]"
visibility: "draft"
relatedContent:
  - type: "lab"
    slug: "[replace-me]"
    relation: "demonstrates"
references: []
```

### 5.2 Research

```yaml
title: "[REPLACE ME: Research question]"
slug: "[replace-me-question]"
type: "research"
status: "draft"
summary: "[REPLACE ME: Scope and purpose of the investigation.]"
tags:
  - "trust-boundaries"
  - "[replace-me]"
topics:
  - "api-security"
  - "authorization"
difficulty: "advanced"
publishedAt: null
updatedAt: null
author: "Dev_Chukwuka"
provenance: "research"
authorizationLevel: "controlled-lab"
evidenceLevel: "in-progress"
researchQuestion: "[REPLACE ME: precise question]"
hypothesis: "[REPLACE ME: falsifiable expectation]"
visibility: "draft"
relatedContent: []
references: []
```

### 5.3 Lab

```yaml
title: "[REPLACE ME: Controlled lab name]"
slug: "[replace-me-lab-name]"
type: "lab"
status: "draft"
summary: "[REPLACE ME: controlled learning objective.]"
tags:
  - "jwt"
  - "claim-validation"
topics:
  - "web-application-security"
  - "authentication"
difficulty: "intermediate"
publishedAt: null
updatedAt: null
author: "Dev_Chukwuka"
provenance: "lab"
authorizationLevel: "controlled-lab"
evidenceLevel: "reproduced"
environment: "local-docker"
platform: "web"
technologies:
  - "JWT"
  - "Docker"
estimatedTime: 45
visibility: "draft"
relatedContent: []
references: []
```

### 5.4 CTF challenge

```yaml
title: "[REPLACE ME: Challenge title]"
slug: "[replace-me-challenge]"
type: "ctf-challenge"
status: "draft"
summary: "[REPLACE ME: challenge category and technical lesson.]"
tags:
  - "[replace-me]"
topics:
  - "cryptography"
difficulty: "advanced"
publishedAt: null
updatedAt: null
author: "Dev_Chukwuka"
provenance: "ctf"
evidenceLevel: "verified"
event: "[verified-event-slug]"
category: "cryptography"
solveStatus: "solved"
visibility: "draft"
relatedContent: []
references: []
```

### 5.5 Project

```yaml
title: "[REPLACE ME: Project name]"
slug: "[replace-me-project]"
type: "project"
status: "draft"
summary: "[REPLACE ME: project purpose and outcome.]"
tags:
  - "automation"
  - "[replace-me]"
topics:
  - "red-teaming"
difficulty: "advanced"
publishedAt: null
updatedAt: null
author: "Dev_Chukwuka"
provenance: "personal-project"
projectStatus: "active"
technologies:
  - "Python"
  - "[replace-me]"
repository: "[REPLACE ME: public source URL]"
license: "[REPLACE ME: verified SPDX identifier]"
visibility: "draft"
relatedContent: []
references: []
```

### 5.6 Learning log

```yaml
title: "Week [REPLACE ME]: API authorization study"
slug: "week-[replace-me]-api-authorization"
type: "learning-log"
status: "draft"
summary: "[REPLACE ME: one-sentence progress summary.]"
tags:
  - "api-authorization"
  - "study"
topics:
  - "api-security"
  - "authorization"
publishedAt: null
updatedAt: null
author: "Dev_Chukwuka"
provenance: "learning"
logPeriod: "[REPLACE ME: 2026-11-23/2026-11-29]"
visibility: "draft"
relatedContent: []
```

### 5.7 Tool

```yaml
title: "[REPLACE ME: Tool name]"
slug: "[replace-me-tool]"
type: "tool"
status: "draft"
summary: "[REPLACE ME: purpose and intended use.]"
tags:
  - "[replace-me]"
topics:
  - "[replace-me-canonical-topic]"
publishedAt: null
updatedAt: null
author: "Dev_Chukwuka"
provenance: "personal-project"
toolStatus: "active"
category: "security-utilities"
language: "[REPLACE ME]"
version: "[REPLACE ME: verified version]"
repository: "[REPLACE ME: public source URL]"
license: "[REPLACE ME: verified SPDX identifier]"
safetyNotes: "[REPLACE ME: scope and use limitations]"
visibility: "draft"
relatedContent: []
references: []
```

## 6. Taxonomy

### 6.1 Categories

Categories are broad and stable. Initial values:

- `web-application-security`
- `api-security`
- `authentication`
- `authorization`
- `injection-vulnerabilities`
- `cryptography`
- `reverse-engineering`
- `red-teaming`
- `bug-bounty-methodology`
- `threat-modeling`
- `security-tooling`
- `defensive-tooling`
- `research-prototypes`

Categories describe a record's primary subject, not every subject mentioned.

### 6.2 Canonical topics

Initial topic routes:

- `/topics/web-application-security/`
- `/topics/api-security/`
- `/topics/authentication/`
- `/topics/authorization/`
- `/topics/sql-and-nosql-injection/`
- `/topics/cryptography/`
- `/topics/reverse-engineering/`
- `/topics/red-teaming/`
- `/topics/bug-bounty-methodology/`
- `/topics/threat-modeling/`
- `/topics/responsible-disclosure/`

A topic page must:

- define the concept;
- state its scope;
- identify a starting learning path;
- aggregate canonical records;
- list authoritative references;
- avoid duplicating full articles.

### 6.3 Tags

Tags are controlled, narrow and noun-oriented. Approved examples include:

- `jwt`, `oauth-2-0`, `idor`, `broken-object-level-auth`, `password-reset`, `hmac`, `mongodb`, `burp-suite`, `request-smuggling`, `dom-xss`, `padding-oracle`, `gdb`, `docker`

Tag rules:

- Never create a tag from a sentence.
- Prefer one established technology or concept per tag.
- Retire duplicate tags through redirects or validation.
- Do not generate a tag for every word.
- Do not add a tag solely for homepage algorithmic discovery.

### 6.4 Difficulty

| Level | Meaning |
|---|---|
| `beginner` | Foundations, setup and guided reasoning are sufficient. |
| `intermediate` | Requires multiple concepts and independent interpretation. |
| `advanced` | Requires substantial security reasoning and evidence analysis. |
| `expert` | Requires specialist protocol, systems or tool knowledge and is reproducible only by readers with a strong prerequisite base. |

Difficulty describes the record, not the author's claimed competence.

### 6.5 Platforms and environments

`platform` describes where the work occurred: web applications, APIs, Linux, Windows, Android, network, cloud, CTF or controlled laboratory. `environment` describes the lab implementation, for example `local-docker`, `local-vm`, `isolated-cloud`, `public-ctf` or `browser-only`.

### 6.6 Vulnerability classification

Use the following in preference order:

1. Plain-language vulnerability name.
2. Verified CWE identifier where applicable.
3. Applicable OWASP category or OWASP Top 10 mapping.
4. CVSS only with version, vector and justified context.

Classification must not be used as a substitute for technical evidence. Do not list CVSS solely to create an impression of severity.

### 6.7 Research status

There are two independent state systems:

- **Publication status:** `draft`, `review`, `scheduled`, `published`, `archived`, `redacted`, `private`.
- **Work status:** `planned`, `in-progress`, `completed`, `abandoned`, `updated`, `superseded`.

A project may be published and active. A lab may be completed and archived. A research record may be published while investigation remains in progress. Do not force publication and project state into one field.

## 7. Technical documentation standards

### 7.1 Vulnerability writeup standard

**Required:** title, summary, provenance and authorization, scope, affected component, vulnerability classification, technical background, methodology, evidence, reproduction, impact, root cause or causal explanation, remediation, validation, limitations and disclosure status.

**Optional:** threat model, architecture diagram, request/response evidence, timeline, retest status, CVSS, CTF or lab origin, code proof, remediation example and source references.

**Evidence rule:** a statement is not evidence. Include a screenshot, sanitized request/response, test output, source trace or reproducible step that supports it. Mark assumed or unverified claims explicitly.

**Reproduction rule:** each step must have a purpose, input, action, observable result and cleanup or restore instruction where applicable.

**Impact rule:** assess only demonstrated or reasonably bounded consequences. Do not claim account takeover, data loss or broad business impact from a partial observation.

**PoC rule:** provide the minimum reproduction needed to explain the issue. Remove live credentials, target identifiers, personal data and exploit automation that exceeds the authorization.

### 7.2 Research investigation standard

**Required:** question, scope and authorization, background, hypothesis or expectations, method, evidence sources, observations, analysis, conclusions, limitations, open questions and links to derivative work.

**Optional:** threat model, data set, repeated-test matrix, environment version matrix, raw evidence index, methodology critique and future research plan.

**Method rule:** distinguish planned tests, executed tests and inferred conclusions. A successful test and a null result are both evidence.

**Generalization rule:** the platform must not convert observations from a few environments into universal statements. Identify sample size and context.

### 7.3 Lab standard

**Required:** objective, provenance, authorization and safety, prerequisites, setup, task or hypothesis, steps, evidence, result and cleanup.

**Optional:** estimated time, troubleshooting, Docker or VM details, source application, screenshots, failed attempts and defensive lesson.

**Lab safety rule:** labels must identify the environment as controlled. Setup instructions must not turn a real vulnerable service into an unsafe target.

### 7.4 CTF event and challenge standard

**Required:** event identity, date and format for events; category, solve status, method and evidence for challenges.

**Optional:** team, rank, score, author-provided hints, solve time, tools and full walkthrough.

**Verification rule:** rankings and scores require a public or screenshot-backed source. Never infer placement or team contribution.

**Publication rule:** publish after organizer permission or end of an embargo. Partial solves should remain partial, not be edited into complete solutions.

### 7.5 Project standard

**Required:** problem, scope, motivation, architecture, implementation, testing, status, limitations and source or release status.

**Optional:** roadmap, screenshots, benchmarks, threat model, dependencies, design decisions and changelog.

**Evidence rule:** screenshots must show real project output or be labeled mockups. Planned features must not appear under implemented features.

### 7.6 Learning log standard

**Required:** period, focus, activity, difficulty or mistake, reflection and next action.

**Optional:** completed resources, lab links, tool links and roadmap milestone.

**Honesty rule:** learning activity proves practice, not expertise. Never convert a learning entry into an achievement or finding.

### 7.7 Knowledge note standard

**Required:** purpose, concise definition, technical explanation, example or application, limitations and references.

**Optional:** diagrams, worked examples, tool usage and related lab/writeup links.

**Accuracy rule:** explain, do not merely restate. Prefer citations for standards and definitions.

### 7.8 Roadmap standard

**Required:** objective, prerequisites, ordered phases, milestone criteria, current status and review cadence.

**Optional:** resource links, deliverables, evidence records and schedule.

**Anti-goal rule:** a roadmap is not a declaration of eventual mastery or a credential claim.

### 7.9 Tool standard

**Required:** purpose, inputs, outputs, usage, limitations, safety and scope, source or installation status and maintenance state.

**Optional:** architecture, tested environments, examples, release process and roadmap.

**Security rule:** tools must not claim to be safe or universal. Show scope validation and explicit authorization controls where relevant.

### 7.10 Disclosure record standard

**Required:** public-safe scope, authorization, timeline or current state, evidence level, disclosure status, redaction decisions and limitations.

**Optional:** report identifier, remediation status, retest status and a link to the approved finding.

**Confidentiality rule:** if uncertain whether a detail is permitted, omit it and mark the record restricted or private.

## 8. Reuse and writing conventions

- Use sentence-case headings.
- Keep article titles specific and avoid “Exploring…” unless the record is genuinely exploratory.
- Use descriptive, sanitized code blocks.
- Explain command context and authorization before requesting execution.
- Label commands for Linux, Windows or browser environments explicitly.
- Use one primary heading hierarchy and a generated table of contents for long pages.
- Use tables for comparison or repeated fields, not for every paragraph.
- Every figure needs a caption and alternative text.
- Every source has an identifiable author or organization, date and URL when available.
- Avoid first-person certainty unsupported by evidence.
- Avoid the phrase “ethical hacker” unless it is needed to explain a valid authorization context.

## 9. Content quality gates

### 9.1 Blocking gates

Publication is blocked when:

- the canonical type is wrong;
- required provenance or authorization metadata is missing;
- an unresolved claim is not marked;
- real findings are mixed with labs or CTF work;
- target names, credentials or personal data remain public;
- required disclosure approval is absent;
- internal links or source links are broken;
- required template sections are absent;
- a CWE, CVSS, rank or result cannot be verified;
- the public build contains private or draft files;
- the slug duplicates another record;
- technical evidence is absent for a `verified` record;
- an image or download contains sensitive data.

### 9.2 Warning gates

Warnings should flag:

- optional metadata omitted;
- evidence quality weaker than description;
- old updated date;
- no related content;
- missing reading time;
- no source or reference for a technical claim;
- a roadmap with no milestone evidence;
- a project with no current source or release status;
- a long article without a table of contents.

## 10. Build-time validation

The platform should validate:

- frontmatter against content-type schemas;
- enum values and required fields;
- unique and valid slugs;
- duplicate titles with materially identical summaries;
- canonical topic existence;
- internal link targets and named relationships;
- CTF parent event existence;
- published-date presence and date syntax;
- visibility and public-route consistency;
- references with stable URLs;
- image existence and alternative text;
- downloads and artifacts for public authorization;
- draft/private/redacted records excluded from indexes and sitemaps;
- sensitive metadata not emitted to public JSON or search indexes;
- required sections in content templates;
- broken redirects and moved pages.

Warnings and errors should be separate so a style warning never silently suppresses a confidentiality block.

## 11. Search and indexing

The public search index should include only `visibility: public` and `status: published` records.

Index fields:

- title;
- summary;
- body text;
- content type;
- topics;
- tags;
- category;
- difficulty;
- platform;
- published and updated dates;
- provenance;
- disclosure status;
- evidence level;
- status.

Excluded fields:

- private authorization notes;
- report identifiers;
- redaction details;
- target-specific metadata;
- credentials or evidence fragments;
- internal draft comments;
- unpublished related references.

Search labels should name the record's provenance, for example “Controlled lab”, “Verified writeup”, “Active research” or “CTF challenge”.

## 12. Publication workflow

1. Select the canonical content type.
2. Copy the matching template.
3. Set type, provenance and visibility.
4. Complete required metadata.
5. Write the complete draft.
6. Attach only redacted evidence and public sources.
7. Run metadata and link validation.
8. Request technical and disclosure review.
9. Set `review`, then `scheduled` or `published`.
10. Verify routes, sitemap, search and social preview.
11. Archive or supersede if the record becomes outdated.

### 12.1 Update workflow

For significant updates:

- increment `updatedAt`;
- set or update `revisionReason`;
- add a visible revision notice;
- update derived topics and relationships;
- use `supersedes` for replacement records;
- retain redirects;
- notify only after the public page passes all validation.

Minor typo corrections may avoid a prominent notice, but should still be reflected in the revision history.

## 13. File structure

```text
content/
├── writeups/
├── research/
├── labs/
├── ctf/
│   └── events/
├── projects/
├── learning/
│   ├── logs/
│   ├── notes/
│   └── roadmaps/
├── tools/
├── disclosures/
├── topics/
└── about/

public/
├── images/
│   ├── writeups/
│   ├── research/
│   ├── labs/
│   ├── ctf/
│   ├── projects/
│   ├── learning/
│   └── diagrams/
└── downloads/
```

`disclosures/` should contain public summaries or restricted-source indexes only. Private reports remain outside the public content repository.

## 14. Final launch and growth constraints

Launch with:

- writeup, research, lab, CTF, project, learning, tool and About templates;
- canonical topic pages for initial subjects;
- content schemas and build-time validation;
- named relationships;
- public search indexing;
- disclosure-safe publication controls;
- clear provenance labels;
- revision history and redirect support.

Do not launch with:

- user accounts;
- community comments;
- an administrative dashboard;
- unverified skill ratings;
- live-target metrics;
- duplicate resource or knowledge-note archives;
- public confidential notes;
- automated AI summaries without visible source grounding;
- a separate primary Disclosure or Resources navigation item.

New content types require a visitor goal not represented by an existing model, a canonical URL, a distinct template and a build-time need. They must not be added to solve a naming or tagging problem.

## 15. Acceptance criteria

The content system is complete when:

- every page has one canonical content type and URL;
- every technical page states scope, provenance and evidence quality;
- lab, CTF and learning records cannot be mistaken for original findings;
- all schemas are stricter than the shared schema and reject missing publication-critical fields;
- topic, tag and category names are controlled;
- relationships use exact slugs and named verbs;
- confidential records never generate public routes or search entries;
- build checks block unsafe or broken publication;
- existing Phase 1 navigation and URLs remain stable;
- a new record can be created, reviewed, published and updated without editing route or component code.
