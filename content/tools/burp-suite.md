---
title: "Burp Suite"
slug: "burp-suite"
type: "tool"
status: "published"
summary: "An integrated HTTP proxy and testing platform used to inspect, intercept and analyse web application traffic."
tags: ["http-proxy", "web-testing", "interception", "burp"]
topics: ["web-application-security", "api-security"]
difficulty: "intermediate"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
author: "Chukwuka"
provenance: "open-source"
category: "Web Application Security"
toolStatus: "active"
language: "Java"
repository: "https://portswigger.net/burp"
license: "Commercial / community edition"
safetyNotes: "Use only against systems covered by explicit authorisation."
visibility: "public"
technologies: ["HTTP", "Proxy", "Web Security"]
references:
  - title: "Burp Suite documentation"
    url: "https://portswigger.net/burp/documentation"
    source: "PortSwigger"
---

## Purpose

Burp Suite provides an HTTP proxy and a set of tools for examining web application requests, responses, cookies, parameters and authentication behaviour.

## Practical applications

- Inspecting browser-originated HTTP traffic.
- Intercepting and modifying requests in a controlled test environment.
- Replaying requests and analysing application responses.
- Testing validation, authentication and session handling.
- Investigating API requests and web application state transitions.

## How it fits into security research

Burp helps connect an application's visible behaviour with the underlying HTTP requests that produce it. Its request history and Replay/Repeater workflows are useful for documenting a reproducible observation and separating an application assumption from the evidence that supports a finding.

## Example workflow

Configure a browser or test client to use the local Burp proxy, inspect the request and response for a normal application action, then send a focused copy of that request to Repeater. Test only inputs and endpoints within the authorised scope.

## Limitations

Burp is a testing environment, not a conclusion engine. Automated findings require validation, browser and proxy configuration can affect results, and browser-side controls do not prove server-side enforcement. TLS interception may require an explicitly trusted test certificate.

## Official documentation

The official documentation is available at [PortSwigger Burp Suite documentation](https://portswigger.net/burp/documentation).

**Experience:** USED
