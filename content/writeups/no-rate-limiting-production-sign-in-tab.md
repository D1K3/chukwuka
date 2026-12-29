---
title: "No Rate Limiting on a Production Sign-In Tab: A 20-Request Reproduction"
slug: "no-rate-limiting-production-sign-in-tab"
type: "writeup"
status: "published"
summary: "A low-impact, authorized 20-request reproduction of an authentication sign-in endpoint that observed no application-layer lockout, throttle or CAPTCHA response."
description: "Controlled authentication testing and absence-of-throttling evidence."
primaryCategory: "web-application-security"
secondaryCategories:
  - "authentication"
  - "api-security"
category: "web-application-security"
tags:
  - "rate-limiting"
  - "authentication"
  - "brute-force"
  - "low-impact"
  - "python"
topics:
  - "authentication"
  - "api-security"
difficulty: "beginner"
publishedAt: null
updatedAt: null
author: "Chukwuka"
provenance: "authorized-finding"
authorizationLevel: "authorized"
evidenceLevel: "partial"
disclosureStatus: "public"
reproducibility: "fully-reproduced"
vulnerabilityType: "Insufficient authentication attempt throttling"
technologies:
  - "Python"
  - "HTTP"
references:
  - title: "Original Medium article"
    url: "https://medium.com/@michealdk26/no-rate-limiting-on-a-production-sign-in-tab-a-20-request-reproduction-c9ec278544d9"
    source: "Medium"
originalPublication: "Medium"
originalPublicationUrl: "https://medium.com/@michealdk26/no-rate-limiting-on-a-production-sign-in-tab-a-20-request-reproduction-c9ec278544d9"
featured: true
visibility: "public"
relatedContent:
  - type: "writeup"
    slug: "the-cookie-never-told-the-browser-to-keep-a-secret"
    relation: "supports"
  - type: "writeup"
    slug: "api-presigned-aws-credentials-exposure"
    relation: "supports"
investigationType: "web-application-security"
researchContext:
  objective: "Measure whether a constrained, authorized sign-in review observed application-layer attempt controls."
  scope: "A 20-request reproduction against a production sign-in tab using a non-existent identifier."
  authorization: "The existing article summary identifies the test as authorized and low impact."
  methodology:
    - "Use a non-existent identifier for the sign-in attempts."
    - "Send sequential requests and cap the reproduction at 20 attempts."
    - "Observe lockout, throttle, CAPTCHA and application response behavior."
    - "Avoid claiming network or WAF controls were absent."
  initialObservation: "No application-layer lockout, per-IP throttle or CAPTCHA response was observed across the capped reproduction."
  attackSurface: "Unauthenticated authentication and sign-in request handling."
  impact: "The absence of application-level friction may increase the exposure of authentication endpoints to automated attempts, but account takeover and username enumeration were not proven."
  remediation: "Add distributed attempt controls, progressive backoff, CAPTCHA or equivalent friction, and alerting for abnormal authentication traffic."
  limitations:
    - "The Medium article could not be retrieved directly because the source returned HTTP 403 during this review."
    - "Only 20 attempts were documented; network-level, WAF, account-lockout and long-term controls were not established."
  conclusion: "The record supports an observation of missing application-layer controls within the stated 20-request reproduction, not a broader claim about every authentication control."
evidenceItems:
  - label: "Twenty-request reproduction"
    type: "reproduction"
    summary: "Twenty sequential attempts used a non-existent identifier and no lockout, per-IP throttle or CAPTCHA response was observed."
  - label: "Scope boundary"
    type: "limitation"
    summary: "The existing summary does not establish network/WAF controls, account takeover or username enumeration."
---

## Investigation overview

The article documents a constrained, unauthenticated review of a production sign-in tab. The reproduction used a non-existent identifier, sequential requests and a hard cap of 20 attempts.

## Evidence established

Across all 20 attempts, the article observed no application-layer lockout, per-IP throttle or CAPTCHA challenge. It explicitly states that network or WAF controls, account takeover and username enumeration were not proven.

## Security impact

The report describes the risk of unauthenticated friction being absent and recommends application-owned controls such as backoff, throttling, CAPTCHA and distributed-attempt alerting.

## Original publication

[Read the complete reproduction on Medium](https://medium.com/@michealdk26/no-rate-limiting-on-a-production-sign-in-tab-a-20-request-reproduction-c9ec278544d9).
