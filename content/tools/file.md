---
title: "file"
slug: "file"
type: "tool"
status: "published"
summary: "A standard file identification utility that classifies content from structural signatures and metadata."
tags: ["file-identification", "triage", "binary", "metadata"]
topics: ["reverse-engineering"]
difficulty: "beginner"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Reverse Engineering"
toolStatus: "active"
language: "C"
license: "BSD-style"
safetyNotes: "File type identification should not be used to decide whether an unknown file is safe to execute."
visibility: "public"
technologies: ["Magic Signatures", "ELF", "PE", "Archives"]
references:
  - title: "file utility documentation"
    url: "https://darwinsys.com/file/"
    source: "The file utility"
---

## Purpose

The file utility identifies a file by examining its content and metadata, including common executable formats, archives and document types.

## Practical applications

- Identifying executable architecture and format during initial triage.
- Confirming whether an unknown file matches its extension.
- Classifying evidence for subsequent analysis.
- Detecting compressed or container formats.

## How it fits into security research

file provides a quick and repeatable starting classification for artefacts. It helps select the correct subsequent tool and prevents assumptions based only on a filename extension.

## Example command

```sh
file ./lab-binary
```

## Limitations

A file can be renamed or may contain multiple embedded formats. Identification is a triage signal, not proof of trustworthiness or semantic purpose.

## Official documentation

Project documentation is available at [darwinsys.com/file](https://darwinsys.com/file/).

**Experience:** USED
