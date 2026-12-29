# 14 — Content Classification and Relationships

**Phase:** 1 — Information Architecture  
**Status:** Specification only; no implementation

## 1. Classification rule

Every published item must select a primary content type. That type determines the canonical URL, archive and page template. Cross-links to other sections do not move or duplicate the item.

A piece of content may be related to several sections, but it has one canonical record.

## 2. Writeups vs Research

### Writeup

A writeup explains a bounded finding or technical sequence:

- A vulnerability or vulnerability chain.
- A CTF challenge solve reused as a polished technical explanation.
- A lab reproduction.
- A defensive or root-cause analysis.
- A disclosure-safe real investigation.

A writeup answers: “What happened, what evidence proves it, and what does it mean?”

### Research investigation

A research investigation answers a broader question or studies a repeated class of behavior:

- Vulnerability classes across environments.
- A multi-stage attack-surface study.
- An analysis of a security mechanism or trust boundary.
- An ongoing research thread with open questions.

A research record may produce several writeups, but is not itself a writeup.

### Classification example

- **Writeup:** “Authorization bypass in an intentionally vulnerable API.”
- **Research:** “A study of object-authorization trust boundaries across several API designs.”

## 3. Research vs Labs

### Research

The content contains a question, hypothesis, evidence and conclusion independent of a fixed course exercise. The environment may be self-hosted or authorized.

### Lab

The content reproduces a known exercise or a controlled scenario. The purpose is learning, practice or repeatable demonstration rather than original discovery.

Lab-only content must be visibly labeled. It should not appear as an original security finding.

### Example

- **Lab:** “Reproduce JWT claim validation in a local vulnerable application.”
- **Research:** “Compare authorization behavior across locally built API patterns and identify a reusable root-cause class.”

## 4. Labs vs CTF

### Lab

A self-paced exercise with supplied setup and a learning objective. It may be from a course or a personal environment.

### CTF

An event challenge or competition entry with team status, event context and solve timing. It may also include lab-style technical reasoning.

### Example

- Lab: “PortSwigger account-takeover lab.”
- CTF: “CYSSSA CTF 2026, Web challenge 7.”

## 5. CTF vs Writeups

The CTF archive is the canonical location for the challenge record and event context. A challenge with substantial reusable technical reasoning may also generate a separate writeup.

### CTF challenge record

- Event context.
- Challenge category and difficulty.
- Tools and solve status.
- Challenge-specific steps.
- Lessons and related challenge patterns.

### Optional writeup record

Create a writeup only if it develops a general concept beyond the event. The CTF challenge links to it and vice versa.

## 6. Projects vs Tools

### Project

Use Projects when the work includes a broader software lifecycle:

- Problem statement.
- Architecture.
- Technology choices.
- Implementation.
- Testing.
- Screenshots.
- Release or roadmap information.

### Tool

Use Tools when the item is primarily a reusable utility:

- Specific purpose.
- Installation or usage.
- Inputs and outputs.
- Limitations.
- Source link.
- Safety notes.

A project may contain one or more tool pages. The project remains the canonical engineering record; the tool page is a focused usage and release reference.

## 7. Learning vs Research

### Learning

A learning record documents study, mistakes, roadmaps and reflection. It may describe an exercise but does not claim original findings.

### Research

A research record begins with an independent question and is supported by a hypothesis and evidence. It may originate from learning activity but must use a distinct provenance label.

If a learning entry leads to a valid discovery, publish or update a research or writeup record and link the learning entry as context.

## 8. Bug bounty vs Research

Bug bounty work has special confidentiality rules:

- Only public material is published unless program rules allow otherwise.
- Target names, assets and personal data are redacted or omitted.
- Findings remain private until disclosure is permitted.
- Dates, severity and bounty values are included only if permitted and verified.
- A generic method or technique may be published as research or a writeup, but must not expose confidential program details.

If a vulnerability occurs in a public lab or is independently authorized, classify it using the normal writeup or research model. The existence of a bug bounty is metadata, not a reason to bypass disclosure.

## 9. Relationship types

Use named relationships instead of one generic “related” label:

- `derived-from` — the item came from earlier work.
- `supports` — evidence supports a concept or conclusion.
- `demonstrates` — a lab or project demonstrates a concept.
- `uses-tool` — the content uses a specific tool.
- `built-from` — a project implements a research result.
- `studies` — an item studies a canonical topic.
- `extends` — a later item expands an earlier investigation.
- `supersedes` — a newer record replaces an outdated one.
- `references` — a source or external standard informed the work.
- `reported-with` — a method or finding is part of the same authorized research chain.

## 10. Canonical topic model

Canonical topics live under `/topics/[slug]` and include:

- Web application security.
- API security.
- Authentication.
- Authorization.
- SQL and NoSQL injection.
- Cryptography.
- Reverse engineering.
- Red teaming.
- Bug bounty methodology.
- Threat modeling.
- Responsible disclosure.

A topic page summarizes the concept and lists linked writeups, labs, CTF work, projects and tools. It must not become a second article archive with duplicate content.

## 11. Tags

Tags are narrower and less stable than topics:

- JWT.
- HMAC.
- MongoDB.
- OAuth 2.0.
- IDOR.
- Password reset.
- XOR.
- Burp Suite.

Tags support search and discovery but do not create the public navigation hierarchy. A tag route should collect canonical pages, not generate duplicate content summaries.

## 12. Internal linking requirements

Every detailed page should include at least the appropriate subset of:

- One section breadcrumb.
- One or more topic links.
- One to five related records.
- Source or reference links.
- Parent or event context where relevant.
- Previous and next navigation inside a series.
- Corrections or supersession links where appropriate.

## 13. Duplicate content restrictions

Do not:

- Copy a lab record into a writeup with only a different heading.
- Copy CTF content into Writeups unless it has a distinct technical purpose.
- Publish the same project in both Projects and Tools without a different lens.
- Use Learning entries as evidence of original findings.
- Create tag landing pages as independent content pages.

One primary page, many clear relationships.
