---
title: "OWASP ZAP"
slug: "owasp-zap"
type: "tool"
status: "published"
summary: "An open-source web application security testing platform for passive and active HTTP analysis."
tags: ["web-scanner", "proxy", "automation", "owasp"]
topics: ["web-application-security", "api-security"]
difficulty: "intermediate"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Web Application Security"
toolStatus: "active"
language: "Java"
repository: "https://github.com/zaproxy/zaproxy"
license: "Apache-2.0"
safetyNotes: "Active scanning can generate significant traffic and should only be used with permission."
visibility: "public"
technologies: ["HTTP", "Web Security", "Proxy"]
references:
  - title: "ZAP documentation"
    url: "https://www.zaproxy.org/docs/"
    source: "OWASP ZAP"
---

## Purpose

OWASP ZAP is an open-source proxy and web application security testing tool used to observe HTTP traffic, spider applications and run controlled passive or active checks.

## Practical applications

- Proxying and inspecting web requests and responses.
- Building an application site map through authorized crawling.
- Applying passive checks to observed traffic.
- Running active tests against explicitly scoped targets.
- Supporting automated checks in test workflows.

## How it fits into security research

ZAP is useful for establishing application coverage and identifying likely areas for manual review. Automated output should be treated as a lead, with findings reproduced and supported by request/response evidence before conclusions are reported.

## Example workflow

Use ZAP's browser integration against an application in a local or authorised test environment, allow it to map normal requests, review passive findings and run active checks only after confirming the test scope.

## Limitations

ZAP may miss logic flaws and authenticated workflows that it cannot reach. Active scanners can alter application state or create noise, and crawler coverage depends on navigation and authentication behaviour.

## Official documentation

The official documentation is available at [OWASP ZAP documentation](https://www.zaproxy.org/docs/).

**Experience:** USED
