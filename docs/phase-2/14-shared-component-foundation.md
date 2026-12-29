# 14 — Shared Component Foundation

**Phase:** 2 — Design System and Global Layouts
**Status:** Implemented

## 1. Components created

### Layout

- `Container`: global, archive, editorial and reading widths.
- `SiteHeader`: primary and mobile navigation.
- `SiteFooter`: identity and primary route navigation.

### Content

- `SectionHeading`: eyebrow, title and description foundation.
- `SectionPlaceholder`: intentional route placeholder for future archive content.
- `EditorialGrid`: reusable prose plus optional context rail.
- `Tag`: compact taxonomy or topic label.
- `StatusBadge`: text-based semantic status label.
- `EmptyState`: simple archive or data empty state.

### Interface

- `LinkButton`: primary and secondary text actions.
- `Breadcrumb`: foundation breadcrumb navigation.
- `Divider`: thin rule between sections or components.

## 2. CSS Modules

Every reusable component uses a CSS Module. Global CSS is limited to reset, document text behavior and utility focus/reduced-motion behavior.

## 3. Interaction states

Components use:

- 140 ms hover/label transitions;
- visible gold keyboard focus;
- text plus border/status semantics;
- no scaling or glowing animation;
- reduced-motion protection through global CSS.

## 4. Component addition rule

A new component should solve a repeated visitor task, use existing tokens, work at mobile width and communicate a state through semantic text or structure—not colour alone.

## 5. Deferred components

Not implemented yet:

- archive rows and cards;
- CTF tables;
- code blocks;
- provenance/evidence metadata;
- article table of contents;
- related-content lists;
- search interface;
- responsive portrait presentation.

These should extend the same token and layout foundation in later prompts.