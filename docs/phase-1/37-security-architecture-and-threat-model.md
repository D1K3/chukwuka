# 37 — Security Architecture and Threat Model

**Phase:** 1 — Technical Architecture  
**Status:** Security specification

## 1. Security goals

- prevent untrusted content or dependencies from executing;
- prevent private findings and target details from entering public builds;
- preserve redaction and disclosure boundaries;
- serve static content with safe browser headers;
- keep supply-chain risk visible and maintainable;
- avoid unnecessary runtime attack surface.

## 2. Trust boundaries

```text
Owner-authored Git content -> build -> static CDN -> visitor browser
Private source/research -> private storage/review -> explicit public export
Third-party dependencies -> lockfile -> build-time execution -> static output
```

Browser JavaScript is not a trust mechanism for authorization or disclosure. Public content is public by definition after deployment.

## 3. Threat model

| Risk | Threat scenario | Impact | Mitigation | Verification |
|---|---|---|---|---|
| XSS | Malicious Markdown/MDX/metadata creates active HTML | Visitor compromise, credential/session theft | Trusted MDX allowlist, no raw HTML, sanitized external values, CSP | Fuzz tests, build fixtures, browser CSP reports |
| Unsafe MDX | Repository file imports dynamic code or invokes browser/global APIs | Build or runtime compromise | MDX only as author-maintained source; reject imports/eval; compile allowlisted components | Security test rejects prohibited constructs/imports |
| Metadata injection | Frontmatter injects URLs, HTML or scripts | UI/content manipulation | Zod patterns, URL allowlist, text escaping, no raw HTML | Schema tests and malicious fixture builds |
| External-link abuse | `javascript:` or deceptive external link | Phishing/script execution | URL protocol allowlist; resolve relative URLs; `noopener noreferrer` where appropriate | Link checker and browser tests |
| Supply chain | Compromised dependency executes during install/build | Source/content exfiltration | pnpm lockfile, `npm audit`/GitHub alerts, pinned versions, least-privilege CI, signed/provenance checks where supported | Dependency audit and CI preview review |
| Secrets | `.env`, credentials or private report copied into public repo/build | Target compromise and researcher harm | Secret scanners, `.gitignore`, private secret storage, public asset allowlist | Pre-commit + CI secret scan and build-path check |
| Unsafe upload | Public image/download contains source metadata or malware | Visitor risk/privacy breach | File allowlist, metadata stripping, MIME scan, no HTML executable download | Fixture test and file inspection |
| Sensitive publication | Draft or private research generates a route | Disclosure violation | Visibility checks, public route allowlist, separate private storage | Route/sitemap/search assertions |
| Header misconfiguration | Missing CSP/HSTS/referrer controls | Injection, downgrade or metadata leakage | Static host response headers and CSP validation | Security header scan |
| Dependency drift | Unmaintained package introduces defects | Build compromise | Lockfile, upgrade cadence and deprecation review | Monthly audit and automated dependency alerts |
| Host compromise | Deploy credentials abused | Arbitrary public file deployment | Scoped deploy tokens, 2FA, protected branches, preview separation | Access review and deploy audit logs |
| PoC misuse | Published reproduction exceeds authorization | Third-party compromise | Scope statement, minimal PoC, omit destructive automation | Editorial security review |

## 4. MDX decision

MDX is **not allowed to execute arbitrary code**. Files remain trusted repository content, but rendering should still use the smallest component allowlist.

Permitted:

- repository-authored prose;
- allowlisted evidence/diagram/callout/table/code components;
- typed props;
- static imports of public assets;
- build-time syntax highlighting.

Reject:

- dynamic imports;
- arbitrary `eval` or JavaScript expressions;
- HTML escape hatches;
- external scripts or styles;
- network calls;
- environment-variable access;
- filesystem access;
- access to private content;
- user/submission MDX.

Markdown is preferred for all conventional articles. MDX is enabled only where a reusable technical component cannot be expressed in Markdown cleanly.

## 5. Content security policy

Use a restrictive CSP with nonces/hashes only if an interactive framework requires inline scripts. Static export should attempt:

```text
Content-Security-Policy:
default-src 'self';
script-src 'self';
style-src 'self';
img-src 'self' data:;
font-src 'self';
connect-src 'self';
object-src 'none';
base-uri 'self';
frame-ancestors 'none';
form-action 'self';
upgrade-insecure-requests
```

Adjust only for verified third-party assets or Pagefind scripts. Avoid `unsafe-inline` and `unsafe-eval`. If Next.js hydration requires inline bootstrap, use the framework-supported CSP mechanism or host-level static CSP generated with approved hashes; do not solve CSP with a broad wildcard.

CSP must not break static export. Test each deployment in a preview environment with CSP reporting or a temporary report-only phase.

## 6. Security headers

Configure hosting headers:

- `Strict-Transport-Security: max-age=31536000; includeSubDomains` after HTTPS is stable;
- `X-Content-Type-Options: nosniff`;
- `Referrer-Policy: strict-origin-when-cross-origin`;
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`;
- `Cross-Origin-Opener-Policy: same-origin` if compatible with links/embed behavior;
- `frame-ancestors 'none'` in CSP;
- remove server banners where possible.

Do not enable HSTS `preload` until the domain, subdomain HTTPS and long-term control are verified.

## 7. External links

- permit `https:` and repository-relative/host-relative links;
- reject `javascript:`, `data:` and unknown schemes;
- open only intentional external links in the same tab or add `rel="noopener noreferrer"`;
- display hostnames for sensitive destinations only if useful;
- resolve redirects locally? no external redirect database is needed;
- validate URLs at build and HTTP status at maintenance checks.

## 8. Secrets and publication

Use private secret storage for deployment credentials. Public content has no runtime secrets.

Pre-publication checks:

- target names and URLs matched against redaction allowlist;
- credentials removed;
- personal data removed;
- private report IDs excluded;
- screenshots stripped of metadata and sensitive values;
- download files scanned;
- disclosure status/authorization reviewed.

Sensitive source content should live outside the public repository. The public repository may contain a public summary and release route only.

## 9. Dependency security

- pnpm lockfile committed;
- regular `pnpm audit` and GitHub dependency alerts;
- avoid packages that are unmaintained or do not publish current security fixes;
- update framework and security-sensitive dependencies on a scheduled cadence;
- CI build in an isolated runner;
- no secrets available to pull-request builds from forks;
- protect main branch and deployment credentials;
- review package scripts and lockfile changes.

## 10. Deployment security

- HTTPS only;
- custom domain DNS with DNSSEC where registrar supports it;
- protected production branch;
- preview deployments do not include private environment secrets;
- production deploy requires a passing CI build;
- least-privilege deployment token;
- rollback to a known static export;
- signed or audit logged deployments if hosting supports them.

## 11. Security test cases

- XSS payload in title/summary/code/frontmatter;
- URL using `javascript:`;
- raw HTML in Markdown;
- MDX dynamic import and `eval`;
- private path in public sitemap/search;
- secret pattern in public content;
- broken CSP violating a known route;
- missing security header;
- vulnerable dependency or lockfile mismatch;
- file upload disguised as an image;
- disclosure redaction failure;
- CTF challenge published before embargo (editorial test).

## 12. Residual risk

Static hosting removes server/session attack surfaces but does not eliminate repository compromise, author error or third-party supply chain risk. Residual risks require disciplined review, private-source separation and build-time enforcement.