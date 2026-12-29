---
title: "Shodan"
slug: "shodan"
type: "tool"
status: "published"
summary: "An internet-connected device search engine used to investigate exposed services and externally observable assets."
tags: ["internet-assets", "exposure", "search-engine", "reconnaissance"]
topics: ["red-teaming", "bug-bounty-methodology"]
difficulty: "beginner"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Network Security & Reconnaissance"
toolStatus: "active"
safetyNotes: "Do not access or test internet assets unless they are within documented authorization."
visibility: "public"
technologies: ["Internet Exposure", "Service Metadata", "Search"]
references:
  - title: "Shodan help"
    url: "https://help.shodan.io/"
    source: "Shodan"
---

## Purpose

Shodan indexes information about internet-connected services, devices and exposed technologies so that researchers can investigate public asset exposure.

## Practical applications

- Reviewing externally visible service metadata.
- Identifying exposed technologies and ports.
- Monitoring the public footprint of authorized organisations.
- Supporting external attack surface inventories.
- Comparing observed banners with programme scope.

## How it fits into security research

Shodan helps answer what an external observer can see. It is useful for defensive asset visibility and exposure review, but indexed observations must be correlated with current DNS and ownership records.

## Example workflow

Search for an organization’s explicitly scoped assets or a controlled lab address. Review service metadata and document the observation; do not infer vulnerability from a banner alone.

## Limitations

Indexing is not continuous and may contain stale records, hidden context or incorrect service attribution. Search results can be sensitive and are not evidence of ownership or vulnerability.

## Official documentation

See [Shodan help](https://help.shodan.io/) for search, data and API documentation.

**Experience:** USED
