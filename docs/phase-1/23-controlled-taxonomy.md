# 23 — Controlled Taxonomy

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. Three discovery levels

### Categories
Broad section-local classifications. Category values must be deliberately approved and limited.

### Topics
Canonical cross-sectional technical concepts. Topic pages live under `/topics/[topic-slug]/`.

### Tags
Narrow stable labels for tools, mechanisms and technologies. Tag pages live under `/tags/[tag-slug]/`.

## 2. Initial controlled topics

- web-application-security
- api-security
- authentication
- authorization
- sql-and-nosql-injection
- cryptography
- reverse-engineering
- red-teaming
- bug-bounty-methodology
- threat-modeling
- responsible-disclosure

Topic additions require a definition, a navigation relationship and at least a meaningful launch record set.

## 3. Initial tags

Examples: `jwt`, `oauth-2-0`, `idor`, `mongodb`, `hmac`, `password-reset`, `burp-suite`, `docker`, `gdb`, `padding-oracle`.

Tags use lower-case hyphenated ASCII and contain no arbitrary sentence-like phrases.

## 4. Categories

Initial categories include web security, API security, authentication, authorization, injection vulnerabilities, cryptography, reverse engineering, red teaming, bug-bounty methodology, threat modeling and project types.

A record gets one primary category. Additional topics and tags handle cross-links; a category must not be repeated as a tag.

## 5. Difficulty

- beginner
- intermediate
- advanced
- expert

Difficulty describes required reader knowledge and work complexity. It does not imply a professional capability claim.

## 6. Platform/environment

Platform values describe the target domain: web, api, linux, windows, android, network, cloud, ctf-platform, mobile, iot or controlled-lab.

Environment values describe implementation: local-docker, local-vm, isolated-cloud, public-ctf or browser-only.

## 7. Classification standards

Use plain language, then CWE, then OWASP, then CVSS only with version/vector evidence. Never infer CVSS only for visual impact.

## 8. Taxonomy governance

Renames require:

1. canonical slug decision;
2. redirect or alias mapping;
3. content migration;
4. schema enum update;
5. topic/tag route review;
6. search and sitemap rebuild.