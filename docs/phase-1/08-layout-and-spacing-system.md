# 08 — Layout and Spacing System

**Phase:** 1 — Brand Identity and Visual Direction

**Status:** Specification only; no implementation

## Layout philosophy

The interface is an editorial technical archive, not a marketing landing page. Layout decisions should make evidence easy to scan and long technical writing easy to read. The archive is more important than the frame around it.

## Page widths

| Region | Maximum width | Purpose |
|---|---:|---|
| Global page | 1440 px | Navigation and archive boundaries |
| Listing and archive | 1240 px | Tables, CTF records and project listings |
| Editorial article | 1120 px | Article with optional rail |
| Reading measure | 720 px | Long-form prose and findings |
| Evidence block | 760–960 px | Code, diagrams and screenshots |
| Search or dialog | 760 px | Search and focused overlays |

Use horizontal gutters rather than stretching content to the viewport. Main content should never touch the browser edge.

## Main margins

- Large desktop: 64 px outside the max-width region.
- Standard desktop: 40–48 px.
- Laptop: 32 px.
- Tablet: 24 px.
- Mobile: 16–20 px.

## Spacing scale

| Token | Value | Use |
|---|---:|---|
| `--space-1` | 4 px | Icon gaps and inline metadata |
| `--space-2` | 8 px | Compact row and label gaps |
| `--space-3` | 12 px | Control padding and small labels |
| `--space-4` | 16 px | Standard component padding |
| `--space-6` | 24 px | Section internals |
| `--space-8` | 32 px | Component groups |
| `--space-12` | 48 px | Desktop section spacing |
| `--space-16` | 64 px | Major section separation |
| `--space-20` | 80 px | High-level page transitions |
| `--space-24` | 96 px | Maximum editorial separation |

Avoid arbitrary dimensions. Repeat 8, 16, 24, 32, 48 and 64 px relationships wherever possible.

## Grid and desktop layout

Use a 12-column grid with 24 px gutters.

- 1–4 columns: identity and portrait.
- 5–12 columns: featured work and current focus.
- Below: curated archive rows rather than a full card grid.

Long articles use either:

- 240 px contents rail plus 720 px reading column.
- 720 px reading column plus 300 px related/provenance rail.

The rail disappears or moves in-content at smaller widths.

## Navigation height

- Desktop: 64–72 px.
- Mobile: 56–64 px.

Navigation remains compact and readable. It should not occupy a fixed portion of the viewport or obscure article headings.

## Section spacing

- Standard homepage section: 64 px desktop, 48 px tablet, 40 px mobile.
- Dense archive section: 48 px desktop, 32 px mobile.
- Article heading to body: 24–32 px.
- Paragraph spacing: 20–24 px.
- Heading to subsection: 32–48 px.
- Related work to footer: 48–64 px.

## Layout types

### Full-width sections

Use for the homepage identity opening, wide CTF tables, project architecture, broad technical diagrams and full-width evidence.

### Narrow reading columns

Use for essays, writeups, labs, methodology and learning reflections. Target 58–68 characters per line; avoid lines above 75 characters.

### Two-column layouts

Use for identity and portrait, project overview and architecture, featured evidence and summary, or article and context rail. Do not use two columns for long continuous prose on tablet or mobile.

### Tables

Use table layouts for CTF events, research results, project releases and tool metadata. On mobile:

- Preserve title, category and status columns.
- Move secondary fields into detail rows where possible.
- Permit horizontal scrolling for genuinely wide matrices.
- Never hide the record name or title.

### Sidebars

Sidebars may contain contents, provenance, evidence status, references and related concepts. Move rail content in-page at tablet or laptop widths.

## Homepage density

The initial homepage should contain:

1. Identity and portrait.
2. One featured evidence item.
3. One current focus or learning thread.
4. A compact recent-work index.
5. Direct routes to the nine sections.

The page should not become a full-screen hero followed by a nine-card grid.

## Responsive breakpoints

| Range | Behavior |
|---|---|
| 1440 px+ | Full grid and editorial layout |
| 1180–1439 px | Moderate gutters and full navigation |
| 960–1179 px | Narrow optional rails and 2-column reductions |
| 768–959 px | Compact navigation and tablet single-column flow |
| 480–767 px | Mobile single column and stacked metadata |
| Below 480 px | No multi-column prose; minimum touch targets |

## Tablet behavior

- Portrait sits beside or below a short identity block.
- Article rails move above the body or become collapsible contents.
- CTF and archive tables retain priority fields.
- Two-column project summaries become one column.

## Mobile behavior

- Header contains mark/wordmark and menu control.
- Primary navigation becomes a complete menu, not a compressed row.
- Identity, portrait and featured work appear in sequence.
- Body text remains at 17 px with 16–20 px page margins.
- Code blocks scroll horizontally.
- Tables stack or preserve controlled overflow.
- Images scale to content width with meaningful alternative text.

## Alignment and elevation

Align headings, metadata and rules to shared grid edges. Use flat surfaces or `1 px` borders for primary components. Elevated menus may use a subtle shadow, but the archive should remain flat, precise and editorial rather than dimensional.
