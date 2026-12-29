# 38 — Performance and Accessibility Standards

**Phase:** 1 — Technical Architecture  
**Status:** Measured acceptance criteria

## 1. Performance principles

Deliver static HTML quickly, minimize JavaScript and optimize every asset. The platform must remain readable before interactive enhancements load.

## 2. Core Web Vitals targets

Use field data or a representative test environment. Initial pass targets:

- LCP: ≤ 2.5 seconds at mobile 4G.
- INP: ≤ 200 milliseconds.
- CLS: ≤ 0.1.

These targets are release gates for primary routes, not guarantees for all visitor networks. Results must be documented per tested viewport/device and tool.

## 3. Page budgets

Initial launch targets:

- document HTML: ≤ 150 KB compressed for a typical article, excluding framework payload if unavoidable;
- first-party JavaScript: ≤ 170 KB compressed on archive/detail pages;
- page route JS: ≤ 90 KB compressed where practical;
- Pagefind assets: not loaded until search is activated;
- local fonts: ≤ 2 font families loaded in launch; monospace may be local only if essential;
- responsive hero image: ≤ 300 KB for standard portrait/feature imagery;
- technical evidence images: resize to the largest needed display size, usually ≤ 1600 px wide;
- no client animation library by default.

Budgets are measured rather than estimated. Override them only with written justification and no CSS/JS alternative.

## 4. Rendering and asset optimization

- statically export HTML;
- default to Server Components;
- no client bundle for plain static text;
- use `next/image` or native responsive images with explicit width/height;
- use AVIF/WebP with PNG fallback if the host can serve it;
- lazy-load below-fold images;
- eager-load only the primary identity or article cover image;
- preload only the first critical font and only if layout tests show benefit;
- `font-display: swap` or framework equivalent;
- do not load unused icon packages;
- localize only required icon assets.

## 5. Code highlighting

- highlight at build time;
- limit language/themes to the actual allowlist;
- don't add a runtime highlighter;
- split heavily technical components if framework bundling requires it;
- avoid embedded large SVG or highlight output duplicated in route payloads.

## 6. Search performance

- load Pagefind assets only on search activation;
- keep non-search route JavaScript independent;
- paginate or virtualize only if DOM size becomes a demonstrated issue;
- cache static index assets;
- benchmark at 500, 1,000 and 2,000 public records.

## 7. Caching

- immutable hashed assets with long cache;
- revalidated HTML by deployment policy;
- local fonts/images served from public static output;
- no runtime data fetch on article detail routes;
- CDN caching of static outputs.

## 8. Accessibility requirements

- WCAG 2.2 AA target for launch.
- semantic `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>` and heading hierarchy.
- skip-to-content link.
- visible keyboard focus on all interactive controls.
- do not remove focus outline without an equally visible custom state.
- primary text contrast at least 4.5:1; large text at least 3:1.
- gold metadata text is validated for contrast on dark surfaces.
- status colors require text/icon labels, not color alone.
- links have visible underline or strong focus/hover state.
- mobile touch targets at least 44×44 CSS px where practical.
- no horizontal overflow for primary content; tables provide deliberate scrolling or reflow.

## 9. Navigation and search

- primary navigation uses native links and a real button for the mobile menu;
- menu state is keyboard operable and closes predictably;
- focus moves to search input only by explicit user action;
- result count is announced in a polite live region;
- no keyboard trap;
- no hover-only navigation controls.

## 10. Typography

- body text has a stable 16–18 px desktop target and 16 px minimum mobile;
- line length is 60–75 characters for long-form prose;
- code blocks support horizontal scrolling and do not resize page width;
- zoom to 200% must preserve usable reading and navigation;
- respect browser text-size settings.

## 11. Motion

- micro interactions use 120–160 ms;
- menus use 180–240 ms;
- reduced-motion media query disables all nonessential movement;
- no smooth scrolling forced;
- no perpetual decorative animation;
- page transitions are omitted unless a repeated task requires orientation.

## 12. Images and diagrams

- meaningful `alt` text;
- decorative imagery uses empty alternative text;
- technical evidence has a visible caption;
- diagrams have a text or accessible summary;
- redacted screenshots remain legible in zoomed/mobile presentation.

## 13. Testing

Run automated checks with:

- Lighthouse or PageSpeed Insights for Core Web Vitals;
- Chrome DevTools performance/coverage;
- axe-core in Playwright for automated WCAG issues;
- `@axe-core/playwright` or equivalent maintained integration;
- keyboard-only testing;
- screen-reader spot checks using NVDA/VoiceOver;
- CSS/HTML validation through the build and browser.

Automated accessibility testing finds violations but does not replace manual review.

## 14. Acceptance criteria

A route passes when:

- static HTML renders with JavaScript disabled;
- Core Web Vital target is measured on home and one detail page;
- JS budget is below the launch target or justified;
- keyboard can complete navigation, search and archive filter tasks;
- axe reports no serious/critical violations;
- focus is visible and heading hierarchy is logical;
- mobile at 320 px has no page overflow;
- 200% zoom is usable;
- reduced motion produces no animation;
- images have dimensions and alternative text;
- code blocks and tables do not break the viewport;
- status is communicated in text, not color alone.

## 15. Verification cadence

- during each PR for representative routes;
- before every production launch;
- after major content or image addition;
- quarterly for dependencies and Core Web Vitals;
- after font or navigation changes.