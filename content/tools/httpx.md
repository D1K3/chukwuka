---
title: "httpx"
slug: "httpx"
type: "tool"
status: "published"
summary: "A fast HTTP toolkit for discovering live web services and collecting response metadata from authorized targets."
tags: ["http-probing", "host-discovery", "fingerprinting", "reconnaissance"]
topics: ["red-teaming", "bug-bounty-methodology"]
difficulty: "intermediate"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Network Security & Reconnaissance"
toolStatus: "active"
language: "Go"
repository: "https://github.com/projectdiscovery/httpx"
license: "MIT"
safetyNotes: "Probe only hostnames and systems included in written scope, with appropriate request limits."
visibility: "public"
technologies: ["HTTP", "TLS", "Technology Fingerprinting", "Go"]
references:
  - title: "httpx documentation"
    url: "https://docs.projectdiscovery.io/tools/httpx/overview"
    source: "ProjectDiscovery"
---

## Purpose

httpx is an HTTP probing utility that checks lists of hosts for live web services and collects response, TLS and technology metadata.

## Practical applications

- Identifying which hosts respond over HTTP or HTTPS.
- Recording response status, titles and redirects.
- Collecting technology and TLS observations.
- Building an HTTP asset inventory from authorized inputs.
- Feeding later analysis with structured target results.

## How it fits into security research

httpx turns a host or subdomain list into an evidence-oriented view of live web endpoints. It is often used as a discovery step before protocol-specific manual testing.

## Example workflow

```sh
printf '127.0.0.1\n' | httpx -sc -title -tech-detect
```

Use a loopback address or a documented test target only, and verify the exact application identity before making follow-on requests.

## Limitations

HTTP fingerprints can be inaccurate behind redirects, CDNs or reverse proxies. Availability depends on DNS and network conditions, and a live response does not establish that an asset belongs to the assessed organisation.

## Official documentation

See [ProjectDiscovery httpx documentation](https://docs.projectdiscovery.io/tools/httpx/overview).

**Experience:** USED
