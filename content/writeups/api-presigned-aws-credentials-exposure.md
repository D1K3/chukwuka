---
title: "The API That Handed Me AWS Credentials and Why Presigned URLs Aren't Always Safe"
slug: "api-presigned-aws-credentials-exposure"
type: "writeup"
status: "published"
summary: "An API response exposed temporary AWS STS credentials inside public S3 presigned URLs, including the security token and a six-day expiry."
description: "API response analysis covering unauthenticated presigned URL generation and sensitive AWS credential exposure."
primaryCategory: "api-security"
secondaryCategories:
  - "sensitive-data-exposure"
  - "cloud-security"
category: "api-security"
tags:
  - "aws"
  - "s3"
  - "presigned-url"
  - "sts"
  - "credential-exposure"
  - "api-security"
topics:
  - "api-security"
  - "authorization"
difficulty: "intermediate"
publishedAt: null
updatedAt: null
author: "Chukwuka"
provenance: "authorized-finding"
authorizationLevel: "authorized"
evidenceLevel: "partial"
disclosureStatus: "public"
reproducibility: "fully-reproduced"
vulnerabilityType: "Sensitive information and temporary cloud credential exposure"
cwe:
  - "CWE-200"
technologies:
  - "AWS S3"
  - "AWS STS"
  - "REST API"
references:
  - title: "Original Medium article"
    url: "https://medium.com/@michealdk26/the-api-that-handed-me-aws-credentials-and-why-presigned-urls-arent-always-safe-2afe20aaf4f0"
    source: "Medium"
originalPublication: "Medium"
originalPublicationUrl: "https://medium.com/@michealdk26/the-api-that-handed-me-aws-credentials-and-why-presigned-urls-arent-always-safe-2afe20aaf4f0"
featured: true
visibility: "public"
relatedContent:
  - type: "writeup"
    slug: "no-rate-limiting-production-sign-in-tab"
    relation: "supports"
investigationType: "api-security"
researchContext:
  objective: "Analyze sensitive data exposure in public S3 presigned URLs returned by an API."
  scope: "The existing repository summary describes an API response and unauthenticated presigned asset URLs."
  authorization: "The original article is presented as a public authorized finding."
  methodology:
    - "Inspect public API response fields containing asset URLs."
    - "Examine query parameters that identify AWS access credentials and session context."
    - "Assess credential lifetime and sensitive-data exposure."
    - "Avoid inferring write permissions or an exploit chain that was not demonstrated."
  attackSurface: "Unauthenticated API response handling and public asset URL generation."
  initialObservation: "logo_url and banner_url fields contained S3 presigned URLs with temporary STS access-key and security-token parameters."
  impact: "Temporary cloud credentials were disclosed in public response values. The existing summary does not establish write permissions or use beyond the reported credential exposure."
  remediation: "Proxy assets through an authorized server, issue short-lived URLs only to authenticated users, restrict IAM scope and rotate credentials immediately."
  limitations:
    - "The Medium article could not be retrieved directly because the source returned HTTP 403 during this review."
    - "The repository summary does not verify write operations or claim broader S3 permissions."
  conclusion: "The record documents sensitive credential exposure and deliberately stops before claiming a write-capable AWS exploit chain."
evidenceItems:
  - label: "Presigned URL response fields"
    type: "observation"
    summary: "The API response included logo_url and banner_url values with AWS STS credential parameters."
  - label: "Credential permission boundary"
    type: "limitation"
    summary: "No write-operation test or broader S3 permission proof is established by the existing summary."
---

## Investigation overview

The public API response contained `logo_url` and `banner_url` fields whose values were S3 presigned URLs. The URLs included an `ASIA` temporary STS access key identifier and an `X-Amz-Security-Token` session token.

## Security observation

The credentials were delivered to an unauthenticated client and had a reported expiry of six days. The article did not test write operations or claim that S3 permissions granted them.

## Risk and remediation

The finding describes cloud credential exposure rather than an exploit chain. Remediation includes proxying assets through an authorized server, generating short-lived presigned URLs for authenticated users, restricting IAM scope and rotating exposed credentials immediately.

## Original publication

[Read the complete API security article on Medium](https://medium.com/@michealdk26/the-api-that-handed-me-aws-credentials-and-why-presigned-urls-arent-always-safe-2afe20aaf4f0).
