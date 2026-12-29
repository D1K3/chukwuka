# 13 — Global Layout Architecture

**Phase:** 2 — Design System and Global Layouts
**Status:** Implemented

## 1. Root layout

`app/layout.tsx` owns:

- the HTML document shell;
- global metadata defaults;
- viewport and theme settings;
- skip-to-content link;
- shared header;
- main landmark;
- shared footer.

The layout is static-export compatible and contains no server or runtime data dependency.

## 2. Header

`components/layout/SiteHeader.tsx` provides:

- a readable Dev_Chukwuka wordmark;
- the approved nine-link desktop navigation;
- an active-page state;
- an accessible mobile menu button;
- Escape-to-close behavior;
- menu state cleanup on route change;
- `aria-expanded`, `aria-controls` and `aria-current` semantics.

Desktop navigation remains visible above 960 px. The mobile navigation uses a complete in-page menu below that breakpoint.

## 3. Footer

`components/layout/SiteFooter.tsx` provides:

- project identity;
- identity/role text;
- primary-route links;
- a dynamic copyright year;
- no invented social or profile URLs.

## 4. Containers

`Container` supports:

- `global` for shell and archive boundaries;
- `archive` for archive-scale layouts;
- `editorial` for the foundation and future feature sections;
- `reading` for narrow prose and utility pages.

Page gutters use a responsive `clamp()` token to avoid touching viewport edges.

## 5. Placeholder archive routes

The following routes have intentional foundation placeholders:

- `/writeups/`
- `/research/`
- `/labs/`
- `/ctf/`
- `/projects/`
- `/learning/`
- `/tools/`
- `/about/`
- `/privacy/`

These routes prevent broken navigation and establish static route behavior. They do not present invented archives or research.

## 6. Not-found

`app/not-found.tsx` now uses the shared root main landmark and a narrow editorial reading container.