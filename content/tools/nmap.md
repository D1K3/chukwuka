---
title: "Nmap"
slug: "nmap"
type: "tool"
status: "published"
summary: "A network discovery and security auditing tool used to identify accessible hosts, ports and service information."
tags: ["network-discovery", "port-scanning", "nmap", "enumeration"]
topics: ["red-teaming", "bug-bounty-methodology"]
difficulty: "beginner"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Network Security & Reconnaissance"
toolStatus: "active"
language: "C / Lua"
repository: "https://github.com/nmap/nmap"
license: "GPL-2.0"
safetyNotes: "Scanning requires explicit authorization and should use the least disruptive method appropriate."
visibility: "public"
technologies: ["TCP", "UDP", "Network Scanning", "Nmap NSE"]
references:
  - title: "Nmap reference guide"
    url: "https://nmap.org/book/man.html"
    source: "Nmap Project"
---

## Purpose

Nmap performs network discovery and security auditing by identifying reachable hosts, open ports and information about exposed services.

## Practical applications

- Discovering active hosts in an authorized environment.
- Identifying open TCP or UDP ports.
- Requesting service and version information.
- Recording network exposure for documentation and comparison.
- Running narrowly selected NSE checks in controlled assessments.

## How it fits into security research

Nmap provides a repeatable baseline of accessible network services. That baseline helps determine where more specific application or protocol testing may be appropriate while preserving scope and timing context.

## Example command

```sh
nmap -sV 127.0.0.1
```

The command is a loopback example. An assessment should replace the target only after authorization and scope are confirmed.

## Limitations

Firewall rules, packet filtering, rate limits and network conditions affect results. An open port does not establish that a service is vulnerable, and version detection is not definitive identification.

## Official documentation

The official reference is the [Nmap reference guide](https://nmap.org/book/man.html).

**Experience:** USED
