# 07 — Colour and Typography System

**Phase:** 1 — Brand Identity and Visual Direction  
**Status:** Specification only; no implementation

# A. Colour system

## Base palette

| Token | HEX | Purpose |
|---|---|---|
| `--bg-canvas` | `#111110` | Main page background |
| `--bg-subtle` | `#191917` | Navigation and low-emphasis surfaces |
| `--bg-elevated` | `#20201D` | Dialogs, menus and clearly elevated panels |
| `--bg-code` | `#171714` | Code blocks and terminal surfaces |
| `--text-primary` | `#E7E3D9` | Headings, body emphasis and primary content |
| `--text-secondary` | `#B9B5AA` | Supporting copy and active navigation |
| `--text-muted` | `#8F8C82` | Metadata, captions and tertiary labels |
| `--accent` | `#B99A50` | Brand emphasis, category markers and key links |
| `--accent-hover` | `#CBB26D` | Lighter interactive accent |
| `--accent-active` | `#A98943` | Pressed or selected accent state |
| `--accent-muted` | `#7C693A` | Subtle accent backgrounds or borders |
| `--border-default` | `#35332D` | Cards, tables and standard boundaries |
| `--border-strong` | `#4A473E` | Emphasised boundaries and selected states |
| `--divider` | `#292823` | Horizontal rules and low-density separators |
| `--link` | `#C4A65B` | Text hyperlinks |
| `--link-hover` | `#DDC782` | Link hover and active states |
| `--focus` | `#E1C66F` | Keyboard focus ring |
| `--selection-bg` | `#4A4027` | Text selection and highlighted search matches |
| `--selection-text` | `#F2EEE3` | Text displayed on selection |

## Status colours

Status colours are semantically used and should never dominate the interface.

| Token | HEX | Purpose |
|---|---|---|
| `--success` | `#87A98A` | Verified, fixed or completed states |
| `--success-bg` | `#1D2A20` | Subtle success indicator surface |
| `--warning` | `#C4A96A` | Review needed, active or uncertain state |
| `--warning-bg` | `#2C281E` | Subtle warning indicator surface |
| `--error` | `#C7857A` | Failed test or invalid input |
| `--error-bg` | `#2E211F` | Subtle error indicator surface |
| `--info` | `#9AAFAF` | Informational status or lab context |
| `--info-bg` | `#202828` | Subtle information surface |

## Interaction tokens

| Token | HEX | Purpose |
|---|---|---|
| `--hover-bg` | `#24231F` | Subtle row or control hover surface |
| `--active-bg` | `#2C2A23` | Pressed or selected control surface |
| `--disabled-text` | `#77756D` | Disabled control copy |
| `--disabled-bg` | `#1B1B18` | Disabled control surface |
| `--overlay` | `rgba(17,17,16,0.78)` | Menu, modal or lightbox scrim |

## Syntax highlighting

Keep syntax colour limited. It should improve code scanning without making code blocks feel like a themed terminal.

| Role | HEX |
|---|---|
| Code plain text | `#D6D1C4` |
| Comment | `#858277` |
| Keyword | `#C7AA66` |
| String | `#A7B79A` |
| Number | `#C7A189` |
| Function | `#C4B78F` |
| Variable | `#D0CABC` |
| Type/class | `#AFAF9A` |
| Error or diff removal | `#C7857A` |
| Success or diff addition | `#87A98A` |

## Contrast and accessibility

- `#E7E3D9` on `#111110` provides the main high-contrast text pairing.
- `#B9B5AA` on `#111110` is suitable for normal supporting copy.
- Small muted text should use `#9A978E` or a stronger equivalent rather than relying on `#77756D` unless it is disabled.
- Gold text should be checked against `#111110`; `#B99A50` is reserved for labels and links rather than large continuous paragraphs.
- Status text must include a label or icon, not colour alone.
- Focus indicators must remain visible against both canvas and elevated surfaces.

## Usage rules

- Canvas and subtle surfaces should be close in value to preserve calm hierarchy.
- Borders should be visible but thin; do not create glowing outlines.
- Elevated surfaces should differ by one or two tonal steps, not by dramatic shadows.
- Gold indicates brand or active meaning, not a success/failure/status category.
- Success, warning and error colours are only used when the content has a real state.
- Do not introduce a full palette of topic colours.
- Topic tags use neutral labels or a gold accent, not a category rainbow.

# B. Typography system

## Recommended primary families

### Editorial display: Source Serif 4

Source Serif 4 provides an archival, professional and human character. It is less dramatic than a fashion-serif and remains readable for technical editorial headings.

Use for:

- Homepage identity and major section headings.
- Article titles.
- Featured research titles.
- Pull quotes, when genuinely sourced or meaningful.

### Interface and body: IBM Plex Sans

IBM Plex Sans is technical without feeling cold or start-up oriented. It has strong multilingual and Latin-language coverage and clear distinction between UI text and editorial text.

Use for:

- Body copy.
- Navigation and buttons.
- Tables.
- Form controls.
- Section introductions.
- Project summaries.

### Technical labels: IBM Plex Mono

IBM Plex Mono supports a controlled technical texture. It should appear in metadata and code, not in large headings or the full article body.

Use for:

- Content type.
- Publication date.
- Status labels.
- Breadcrumbs.
- Code blocks.
- Terminal transcripts.
- File names and route names.

## Alternative if source licensing or availability differs

- Geist or Inter may replace IBM Plex Sans if a variable-font bundle is not acceptable.
- JetBrains Mono may replace IBM Plex Mono for code-heavy environments.
- Do not mix more than three type families.

## Font loading direction

- Use local or self-hosted font files where possible.
- Provide `font-display: swap` for resilience.
- Prefer variable weights but avoid loading styles not used.
- Avoid external-font dependence for core reading.

## Heading hierarchy

| Level | Role | Desktop size | Mobile size | Weight | Line height | Letter spacing |
|---|---|---:|---:|---:|---:|---|
| H1 | Article and page title | 48 px | 36 px | 600 | 1.08 | -0.02em |
| H2 | Major section heading | 32 px | 28 px | 600 | 1.15 | -0.01em |
| H3 | Subsection heading | 24 px | 22 px | 600 | 1.20 | -0.005em |
| H4 | Component or minor heading | 18 px | 18 px | 600 | 1.30 | 0 |
| H5 | Small label heading | 15 px | 15 px | 600 | 1.35 | 0.01em |

Editorial H1 and H2 use Source Serif 4. H3 and H4 may use Source Serif 4 for article headings or IBM Plex Sans for interface sections. Never use a display serif for labels or UI controls.

## Body text

| Context | Size | Line height | Weight | Measure |
|---|---:|---:|---:|---:|
| Lead paragraph | 21 px | 1.55 | 400 | 58–66 characters |
| Standard body | 18 px | 1.68 | 400 | 58–68 characters |
| Compact body | 16 px | 1.55 | 400 | 60–68 characters |
| Small supporting text | 14 px | 1.50 | 400 | 65–75 characters |

- Article copy should normally use `18 px` or larger on desktop.
- Mobile body should remain at `17 px`; do not shrink to 15 px for density.
- Paragraph spacing should be about `1em` to `1.25em`.
- Long technical articles should support an article rail or sticky contents only when the page is long enough to justify it.

## Navigation and labels

| Context | Size | Weight | Letter spacing |
|---|---:|---:|---|
| Top navigation | 14 px | 500 | 0.01em |
| Section labels | 12 px | 600 | 0.12em |
| Metadata | 12 px | 500 | 0.04em |
| Tags | 11 px | 600 | 0.04em |
| Table headers | 12 px | 600 | 0.04em |
| Breadcrumbs | 12 px | 500 | 0.02em |

Section labels and metadata use uppercase only when it improves short-label scanning. Sentence case should be used for archive titles and navigational text.

## Monospace and code

| Context | Size | Line height | Weight |
|---|---:|---:|---:|
| Code block | 14–15 px | 1.65 | 400 |
| Inline code | 0.92em of surrounding text | 1.45 | 500 |
| Terminal body | 13–14 px | 1.60 | 400 |
| Technical metadata | 12 px | 1.45 | 500 |

Code blocks must support horizontal scrolling rather than forcing line wrapping by default. If wrapping is enabled for a specific snippet, the control or configuration should make that behavior clear.

## Typography specimen

```text
DEV_CHUKWUKA
Independent Security Researcher — Lagos, Nigeria

VULNERABILITY RESEARCH
When a documented assumption becomes an access-control flaw

Scope / AUTHORIZED LAB  ·  Evidence / VERIFIED  ·  Updated / 2026-11-29

The authentication endpoint trusted a client-controlled role claim. A valid
session was used to reproduce whether server-side authorization was enforced
for a protected administrative route.

GET /api/v1/admin/users
Authorization: Bearer <redacted>

Observed result: 403 expected — 200 returned

Research types:  LAB  ·  WRITEUP  ·  CTF  ·  PROJECT
```

## Text hierarchy rules

- H1 should identify the page or major publication, not act as a slogan.
- H2s divide substantial sections and should be visible in a contents menu.
- H3s divide the evidence within a section.
- H4 should be rare in article bodies.
- Section eyebrows use monospace and gold only when they add navigation or categorization value.
- Body text should remain warm off-white rather than pure white.
- Large display serif copy should not exceed 60–70 characters per line.
