---
title: "ffuf"
slug: "ffuf"
type: "tool"
status: "published"
summary: "A fast, configurable HTTP fuzzer used for authorized content discovery and focused web request testing."
tags: ["fuzzing", "directory-discovery", "web-testing", "http"]
topics: ["web-application-security", "bug-bounty-methodology"]
difficulty: "intermediate"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Web Application Security"
toolStatus: "active"
language: "Go"
repository: "https://github.com/ffuf/ffuf"
license: "MIT"
safetyNotes: "Fuzzing can generate high request volume; use scoped targets and conservative rates."
visibility: "public"
technologies: ["HTTP", "Web Fuzzing", "CLI"]
references:
  - title: "ffuf usage documentation"
    url: "https://github.com/ffuf/ffuf#usage"
    source: "ffuf GitHub repository"
---

## Purpose

ffuf is an HTTP fuzzing utility for discovering paths, parameters, virtual-host names or other controlled input points by replacing FUZZ markers in requests.

## Practical applications

- Discovering web directories or routes within an authorized scope.
- Testing parameter names in controlled applications.
- Filtering noise by response size, status, words or regular expressions.
- Investigating virtual-host routing where authorization is explicit.

## How it fits into security research

ffuf is useful when a security question depends on comparing many similarly structured responses. It should be paired with response review because status codes and response sizes alone do not establish that a discovered route or parameter is vulnerable.

## Example command

```sh
ffuf -w /path/to/wordlist.txt -u http://127.0.0.1/FUZZ -t 10
```

This example is limited to the loopback interface and should use a wordlist appropriate to the test environment.

## Limitations

Fuzzing may miss dynamic routing, generate false positives and overwhelm unauthorised or low-capacity targets. Wordlist quality, response filtering and rate limits strongly affect usefulness.

## Official documentation

The official usage guide is available in the [ffuf repository](https://github.com/ffuf/ffuf#usage).

**Experience:** USED
