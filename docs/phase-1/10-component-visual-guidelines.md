# 10 — Component Visual Guidelines

**Phase:** 1 — Brand Identity and Visual Direction  
**Status:** Specification only; no implementation

# A. Shared component rules

- Components use flat or low-elevation surfaces.
- Borders are `1 px` and neutral unless a state requires semantic meaning.
- Radius is restrained: `2–6 px`, with `2–4 px` preferred for technical surfaces.
- No component uses both heavy shadow and strong glow.
- Reusable components use type, spacing and border tokens rather than bespoke colours.
- Desktop density should not become unreadable on mobile.
- A state should be available to keyboard and assistive technology, not merely by hover or colour.

# B. Navigation

## Visual treatment

- Background: `#191917` or canvas, consistent while sticky.
- Text: `#B9B5AA`.
- Active text: `#E7E3D9` with a bottom or side gold marker.
- Border: `#35332D` at the bottom.
- Height: 64–72 px desktop; 56–64 px mobile.
- Typography: IBM Plex Sans, 14 px, weight 500.
- Logo: DC Aperture plus readable wordmark.

## Hover

- Text transitions to `#E7E3D9`.
- Background moves to `#24231F` only for menu items or controls.
- Transition: 120–160 ms.

## Responsive behaviour

- Below 960 px, show a menu control rather than shrinking nine items.
- The menu should provide readable destinations and a clear close action.
- The active page is visibly labeled.
- Mobile menu may use an in-place expansion or a controlled full-height panel.

## Accessibility

- Current page uses `aria-current` or equivalent semantic state.
- Menu control has an accessible name.
- Focus indicator remains visible.
- Escape closes menu if an overlay is used.

# C. Research cards

Research cards represent a real article or investigation, not a generic service.

## Visual treatment

- Background: `#191917` or canvas, no oversized fill requirement.
- Border: `1 px` `#35332D` or a bottom rule.
- Radius: `2–4 px`.
- Title: Source Serif 4 or IBM Plex Sans, 20–24 px.
- Summary: IBM Plex Sans, 15–16 px.
- Metadata: IBM Plex Mono, 11–12 px.
- Padding: 20–24 px.

## Hover

- Border transitions to `#4A473E`.
- Title link changes to accent or remains strongly legible.
- Background moves subtly to `#20201D` only if the card is fully interactive.

## Responsive behaviour

- Use full-width rows on mobile.
- Keep title, status and date in the first two lines.
- Do not require a large fixed height.

# D. Writeup listings

Writeups should feel like an ordered archive record, not a grid of stock cards.

## Layout

- Title.
- Content type.
- Topics.
- Publication date or update date.
- Evidence status.
- Estimated reading time.

## Typography

- Title: 22–28 px editorial or interface heading.
- Type and status: 11–12 px monospace.
- Topics: 11–12 px compact labels.
- Summary: 15–16 px.

## Borders and spacing

- Use `1 px` bottom rules, not a box around each row.
- Row padding: `20–24 px` vertical.
- Metadata columns align to a shared grid.

## Hover

- Title and only the title may become gold.
- The row may use a `#24231F` hover surface.
- No scale or elevation animation.

## Responsive behaviour

- Mobile uses title, type/status and date in a clear block.
- Topics can wrap.
- Summary is limited to a short description and does not become a full card.

# E. CTF tables

## Desktop

- Header: `#191917`, text `#B9B5AA`, bottom border `#4A473E`.
- Rows: transparent or alternating `#191917` only when it improves scanning.
- Row text: 14–16 px IBM Plex Sans.
- Metadata: 12 px IBM Plex Mono.
- Status marker: semantic success, warning or neutral colour.

## Columns

Recommended priority order:

1. Event or challenge.
2. Category.
3. Status.
4. Difficulty.
5. Date.
6. Tools or points.

## Hover

- Highlight row background only.
- Link title remains readable.

## Responsive behaviour

- Mobile displays title, category and status first.
- Date and tools follow in secondary text.
- Wide result tables retain horizontal scroll only for genuinely extensive datasets.
- Never hide the challenge or event name.

# F. Research status

Research status must communicate provenance and confidence without overwhelming the title.

## States

| State | Colour | Use |
|---|---|---|
| Completed | Success | A result or project is verified and complete |
| Fixed / Retested | Success | The fix was tested in scope |
| Active | Warning | Ongoing but not final |
| Review | Warning | Evidence or conclusion needs confirmation |
| Failed | Error | A test or reproduction failed |
| Learning | Info | Educational or reflective work |
| Lab / CTF | Info | Controlled and non-real-world provenance |

## Treatment

- Use a small dot or short text label.
- Background: corresponding status background.
- Text: corresponding semantic colour or neutral text.
- Font: IBM Plex Mono, 11–12 px.
- Padding: 4–8 px horizontal, 2–4 px vertical.
- Never use status colour alone.

# G. Code blocks

## Visual treatment

- Background: `#171714`.
- Border: `1 px` `#35332D`.
- Text: `#D6D1C4`.
- Font: IBM Plex Mono or JetBrains Mono, 14–15 px.
- Line height: 1.65.
- Padding: 16–20 px.
- Radius: `3–4 px`.

## Header

A code block may include:

- Language or protocol.
- File name.
- Copy control.
- Line wrapping control.

The header is `32–40 px` high and uses no decorative fill beyond `#191917`.

## Copy control

- Icon plus text on desktop.
- Icon only with accessible label on small screens.
- Hover: `#24231F`.
- Focus: gold ring.
- Success: text changes briefly to “Copied,” but no animation.

## Behavior

- Horizontal scrolling is the default.
- Long lines are not broken unless required by the page or user preference.
- Inline code uses a subtle `#20201D` background and no large radius.
- Sensitive values must be visibly redacted before publication.

# H. Tags

Tags are compact filters or topics, not decorative badges.

- Background: transparent or `#20201D`.
- Border: `1 px` `#35332D`.
- Text: `#B9B5AA`.
- Active text: `#E7E3D9`.
- Active border: `#B99A50`.
- Font: 11–12 px IBM Plex Sans or Mono.
- Padding: 4–8 px.
- Radius: `2–3 px`.

Do not assign unique colours to topics. Do not animate tag counts or use large pill shapes.

# I. Article metadata

- Font: IBM Plex Mono, 12 px.
- Text: `#8F8C82` or `#9A978E` for sufficient contrast.
- Labels: neutral or muted gold.
- Values: `#B9B5AA`.
- Separator: `·` or thin vertical rules.
- Spacing: 8–12 px.

Metadata should answer provenance, date and status quickly. It should not become a dense dashboard above every article.

# J. Buttons

## Primary button

- Background: `#B99A50`.
- Text: `#111110`.
- Border: `#B99A50`.
- Height: 44 px.
- Padding: 12–16 px horizontal.
- Typography: IBM Plex Sans, 14 px, 600.
- Radius: `3 px`.

Hover: background `#CBB26D`; border `#CBB26D`.

Active: background `#A98943`.

## Secondary button

- Background: transparent.
- Text: `#E7E3D9`.
- Border: `#4A473E`.
- Hover: `#24231F` surface and `#C4A65B` text.

## Text button

- No visible box at rest.
- Gold or warm text link.
- Underline on hover or persistent for navigation, depending on context.

## Disabled

- Background: `#1B1B18`.
- Text: `#77756D`.
- Border: `#35332D`.
- Cursor: not-allowed.

## Responsive behavior

- Use full-width only for a single essential action on mobile.
- Do not stretch every button in a button group.

# K. Links

- Default: `#C4A65B`.
- Hover: `#DDC782`.
- Visited: retain a distinct but calm state, such as `#B5A36D`, rather than purple or blue.
- Underline: `1 px` on hover or in dense body copy where it improves recognition.
- Focus: `2 px` `#E1C66F` with adequate offset.

External links should have a visible or assistive indication only if it adds value. Do not add a decorative icon after every link.

# L. Tables

- Header background: `#191917`.
- Header text: `#B9B5AA`.
- Body text: `#E7E3D9`.
- Grid line: `#35332D` or low-density bottom rules.
- Cell padding: 12–16 px.
- Header font: 12 px weight 600.
- Body font: 14–16 px.
- Alignment: text left, numbers right, status near name or category.

For wide tables, add a subtle scroll surface. Do not collapse the table into unrelated cards unless the data becomes a list of independent records.

# M. Terminal elements

Terminal styling is permitted for real command context, not as decoration.

- Background: `#171714`.
- Border: `1 px` `#35332D`.
- Prompt: muted gold or neutral off-white.
- Output: `#D6D1C4`.
- Error: `#C7857A`.
- Success: `#87A98A`.
- Font: IBM Plex Mono, 13–14 px.
- Prompt prefix: only when it reflects an actual shell or tool state.

Do not display fake prompts in Home or section headings. Do not animate text letter-by-letter.

# N. Search interface

## Trigger

- Compact icon or `Search` text control.
- Height: 44 px.
- Border: `#35332D`.
- Background: `#191917`.

## Dialog or overlay

- Background: `#20201D`.
- Border: `#4A473E`.
- Scrim: `rgba(17,17,16,0.78)`.
- Input: large 18–20 px text, warm off-white.
- Results: ordered record rows, not excessive cards.
- Metadata: type and date in monospace.

## Search states

- Loading: short textual or border progress state; no spinner gimmicks.
- Empty: explain how to broaden the query.
- No result: provide suggested topics, not a failure-themed illustration.
- Keyboard focus: visible gold ring.

# O. Loading and empty states

- Loading uses stable skeleton dimensions or short textual feedback.
- Empty states explain the actual absence of content.
- No animated particle effects or simulated terminal sequences.
- Reduced motion should remove all non-essential transitions.
