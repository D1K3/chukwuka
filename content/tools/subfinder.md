---
title: "Subfinder"
slug: "subfinder"
type: "tool"
status: "published"
summary: "A passive subdomain discovery tool that aggregates observations from supported public sources."
tags: ["subdomains", "reconnaissance", "passive", "asset-discovery"]
topics: ["red-teaming", "bug-bounty-methodology"]
difficulty: "intermediate"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Network Security & Reconnaissance"
toolStatus: "active"
language: "Go"
repository: "https://github.com/projectdiscovery/subfinder"
license: "MIT"
safetyNotes: "Passive discovery does not establish scope or ownership; every discovered hostname must be checked against program rules."
visibility: "public"
technologies: ["DNS", "Reconnaissance", "Go"]
references:
  - title: "Subfinder documentation"
    url: "https://docs.projectdiscovery.io/tools/subfinder/overview"
    source: "ProjectDiscovery"
---

## Purpose

Subfinder discovers subdomains by querying supported public data sources and aggregating the returned hostnames without directly enumerating the target DNS namespace through a brute-force process.

## Practical applications

- Creating a preliminary subdomain inventory.
- Comparing discovery results across public data sources.
- Supporting attack surface mapping for authorized assets.
- Identifying old or unexpected hostnames for scope review.

## How it fits into security research

Subfinder provides an initial inventory rather than a complete or authoritative asset list. It helps security researchers frame an attack surface question, while ownership and active scope must be verified independently.

## Example workflow

Run Subfinder only for a domain that is explicitly within scope. Save and compare results, then verify DNS, hosting ownership and program rules before any active request or assessment.

## Limitations

Passive source coverage varies, stale records are possible and discovered names do not prove current ownership or active service status. API source availability may also affect completeness.

## Official documentation

See [ProjectDiscovery Subfinder documentation](https://docs.projectdiscovery.io/tools/subfinder/overview).

**Experience:** USED
