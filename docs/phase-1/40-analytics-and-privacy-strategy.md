# 40 — Analytics and Privacy Strategy

**Phase:** 1 — Technical Architecture  
**Status:** Privacy decision

## 1. Launch decision

Operate launch without behavioral analytics by default. Static page access may be measured using privacy-preserving hosting/CDN aggregate metrics, but no visitor profile or tracking SDK is required.

Add analytics only if a concrete decision requires it, and after a privacy review.

## 2. Information to collect later

If analytics is approved, collect only:

- aggregate page views;
- referrer domain/category;
- coarse device and browser class;
- country/region derived from IP if hosting permits;
- section/topic popularity;
- search terms in aggregated, redacted form;
- Core Web Vital samples.

Avoid collecting exact IP, fingerprint identifiers, query payload details or cross-site identity.

## 3. Information not to collect

- names or email without explicit form collection;
- account identifiers;
- precise location;
- security target names through page URLs, unless public by design;
- vulnerability details from search queries;
- sensitive disclosure metadata;
- session replay;
- heatmaps;
- keystroke recording;
- fingerprinting;
- cross-site ad tracking;
- third-party marketing pixels.

## 4. Lightweight options evaluated

| Option | Fit | Trade-off | Decision |
|---|---|---|---|
| Hosting aggregate logs | Low operational cost | Limited event detail | Accept for launch operations |
| Plausible or comparable privacy analytics | Cookie-free, aggregate | Cost/vendor dependency | Optional post-launch |
| Vercel Web Analytics | Simple Next.js integration | Vendor data and feature dependency | Deferred |
| Google Analytics 4 | Rich features | Consent, cookies and privacy complexity | Rejected for launch |
| Self-hosted Matomo | Control | More infrastructure and maintenance | Deferred |
| Custom event endpoint | Maximum control | Creates API/privacy burden | Rejected |

## 5. Cookie decision

A static launch can operate without first-party analytics cookies. Search and filters use local state/query strings only and do not require identity cookies.

If a later tool sets identifiers or cookies, document:

- purpose;
- provider;
- retention;
- opt-out;
- consent requirements;
- privacy and data-processing location.

Do not add a cookie banner until a cookie or consent-relevant mechanism exists. Avoid a banner for no reason.

## 6. Privacy disclosure

The privacy page should explain:

- static hosting and CDN delivery;
- server logs and approximate retention;
- whether analytics exists;
- search behavior;
- external links and providers;
- source links/data escapes;
- contact data handling if a future form exists;
- changes and date of revision.

Do not claim tracking-free operation if hosting/CDN systems keep operational logs.

## 7. Search privacy

Pagefind runs in the visitor browser. Search terms should not be sent to an application server unless an approved analytics feature records them in aggregate.

If search event analytics are later enabled:

- sample or aggregate;
- remove target/security-sensitive details;
- exclude drafts/private terms;
- provide opt-out or do not collect by default.

## 8. Deployment logs

Retain only the minimum operational access/build logs required for security and recovery. Deployment previews may contain public content only and must not include private environment secrets.

## 9. Data deletion and correction

As no visitor profile is stored at launch, no account deletion system is needed. Add a documented route for direct contact or correction only if personal data is ever submitted. Archived content can be corrected or redacted according to document 18.

## 10. Acceptance criteria

Launch passes when:

- no analytics/advertising cookies are set;
- no third-party tracking script is loaded;
- search does not send text to a server;
- privacy page describes actual host behavior;
- CDN log implications are understood;
- future analytics requires an explicit architecture decision;
- no private or sensitive search data is submitted.