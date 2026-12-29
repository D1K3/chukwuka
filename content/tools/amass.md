---
title: "Amass"
slug: "amass"
type: "tool"
status: "published"
summary: "An in-depth attack surface mapping and asset discovery framework for authorized DNS and infrastructure investigation."
tags: ["dns", "asset-discovery", "subdomains", "mapping"]
topics: ["red-teaming", "bug-bounty-methodology"]
difficulty: "advanced"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Network Security & Reconnaissance"
toolStatus: "active"
language: "Go"
repository: "https://github.com/owasp-amass/amass"
license: "Apache-2.0"
safetyNotes: "Attack surface discovery should remain strictly within written scope and approved passive/active methods."
visibility: "public"
technologies: ["DNS", "ASN", "Network Mapping", "Go"]
references:
  - title: "OWASP Amass documentation"
    url: "https://owasp.org/www-project-amass/"
    source: "OWASP"
---

## Purpose

Amass performs asset discovery and attack surface mapping through DNS, certificate, public source and network information gathering.

## Practical applications

- Mapping subdomains and associated infrastructure.
- Investigating DNS relationships in a defined scope.
- Combining passive and active observations.
- Producing a graph or inventory for authorized reconnaissance.
- Supporting long-running external asset monitoring where permitted.

## How it fits into security research

Amass can reveal relationships that are difficult to see from isolated DNS records. It is most useful when results are filtered against a written scope and confirmed before interpretation.

## Example workflow

Use an explicit root domain in an authorised lab or assessment. Compare passive discovery output with DNS observations and stop before active actions that are not approved.

## Limitations

Large mappings can include stale, third-party or unrelated infrastructure. Active techniques may be noisy, source quality varies and network configuration can affect complete DNS enumeration.

## Official documentation

See [OWASP Amass](https://owasp.org/www-project-amass/) for project documentation and examples.

**Experience:** USED
