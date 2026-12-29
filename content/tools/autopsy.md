---
title: "Autopsy"
slug: "autopsy"
type: "tool"
status: "published"
summary: "A digital forensics platform for analysing disk images and extracting artefacts through a case-based workflow."
tags: ["digital-forensics", "disk-imaging", "artefacts", "timeline"]
topics: ["reverse-engineering", "cryptography"]
difficulty: "advanced"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Cryptography & Digital Forensics"
toolStatus: "active"
language: "Java"
repository: "https://github.com/sleuthkit/autopsy"
license: "Apache-2.0 / Sleuth Kit licensing"
safetyNotes: "Maintain forensic copies and legal authorization before examining evidence images."
visibility: "public"
technologies: ["Disk Imaging", "The Sleuth Kit", "File Systems", "Forensic Triage"]
references:
  - title: "Autopsy documentation"
    url: "https://sleuthkit.org/autopsy/docs/user-docs/"
    source: "The Sleuth Kit"
---

## Purpose

Autopsy is a graphical digital forensics platform built around The Sleuth Kit for analysing disk images and organizing extracted artefacts.

## Practical applications

- Reviewing files and deleted artefacts in a case image.
- Building timelines from filesystem metadata.
- Running supported ingest modules for triage.
- Organizing findings within an investigation case.
- Supporting authorized incident response and CTF analysis.

## How it fits into security research

Autopsy provides a structured approach to evidence review and helps researchers avoid undocumented changes to a source image. It is most useful in a case workflow with preserved originals and a clear examination record.

## Example workflow

Acquire or receive a lab disk image through an authorized process, add it to a new case, select appropriate ingest modules and review findings without modifying the source image.

## Limitations

Findings depend on image quality, acquisition integrity and supported file-system features. Deleted artefacts and timestamps require careful interpretation and must not be presented as certainty without context.

## Official documentation

See [Autopsy user documentation](https://sleuthkit.org/autopsy/docs/user-docs/).

**Experience:** USED
