# 11 — Design Principles and Restrictions

**Phase:** 1 — Brand Identity and Visual Direction  
**Status:** Specification only; no implementation

# A. Governing principles

## 1. Evidence first

Technical content has priority over decorative expression. A visual element must clarify scope, method or evidence.

## 2. Identity before personality effects

The first impression should establish Dev_Chukwuka as a real researcher. It should not begin with abstract “hacking” imagery.

## 3. Readability before density

Dense archives are valuable when every line is readable. Tightening spacing must not reduce contrast, touch target or line measure.

## 4. Restraint before spectacle

Gold is for emphasis. Dark surfaces are for reading. Motion is for orientation and feedback. No effect should exist only to imitate a cybersecurity stereotype.

## 5. Reproducible systems before isolated design

A layout or component must be reusable across writeups, labs, CTF entries, projects and learning notes.

## 6. Honest provenance before visual polish

The design must distinguish real findings, authorized labs and learning content. No visual treatment should imply a result stronger than the evidence supports.

## 7. Consistency before novelty

A new layout should solve a repeated information problem. Creative exceptions should be rare and documented.

## 8. Accessibility is part of credibility

Readable contrast, visible focus, semantic structure and usable motion settings are required for professional presentation.

## 9. Performance is part of content quality

The archive should load quickly and remain readable before JavaScript enhancement. Fonts, images and diagrams should be optimised.

# B. Core design decisions

- Use `#111110` as the main canvas.
- Use warm off-white for primary text.
- Use muted gold for brand and active emphasis.
- Use thin neutral borders and dividers.
- Use Source Serif 4 for editorial display, IBM Plex Sans for interface/body and IBM Plex Mono for metadata/code.
- Use compact but stable navigation.
- Use horizontal archive rows and restrained research cards.
- Use real portraits and real technical evidence.
- Use flat surfaces and low-depth elevation.
- Use semantic status colours only for meaningful states.

# C. Motion principles

## Purposeful transitions

Allowed motion should help with:

- Hover feedback.
- Navigation state.
- Menu opening or closing.
- Page or archive transition orientation.
- Search feedback.
- Copy or save confirmation.
- Reading progress.

## Timing

- Micro-interactions: 120–160 ms.
- Menus and drawers: 180–240 ms.
- Page transitions, if ever used: 150–200 ms and only when content is stable.

## Hover behaviour

- Use opacity, colour or 1–2 px position changes.
- Do not scale cards or images strongly.
- Avoid broad shadow movement.

## Reading progress

A subtle top or rail progress indicator is acceptable for very long articles. It must not use a distracting animated gradient.

## Reduced motion

- All non-essential animation is removed.
- Menu, search and content states remain immediately usable.
- No smooth scroll is imposed.
- No perpetual decorative animation is permitted.

# D. Loading and search principles

- Loading states should preserve layout.
- Search should never open a separate page that loses query context unexpectedly.
- Empty and no-result states should explain the state.
- No fake “searching” animation should be shown without real work.
- Static content must remain accessible before interactive features load.

# E. Responsive consistency

- The mobile experience is designed first as a logical reading flow, not by scaling a desktop composition.
- Navigation remains compact and complete.
- Long articles keep a stable reading size.
- Tables either preserve priority fields or offer deliberate horizontal scroll.
- Images and diagrams have a legible mobile presentation.
- Portrait size decreases and remains secondary to identity text.

# F. Design mistakes to avoid

1. Neon green as the default brand colour.
2. Electric blue cybersecurity gradients.
3. Purple or pink visual systems.
4. Particle backgrounds or animated matrix rain.
5. Constant fake terminal typing.
6. Hooded silhouettes, skulls, masks or weapon illustrations.
7. Artificially generated hacker portraits.
8. Stock security conference photography with no relation to the article.
9. Decorative terminal blocks that contain no real command or result.
10. Oversized “HACKER” or “CYBER SECURITY” hero statements.
11. Skill bars or percentages with no linked evidence.
12. Trophy cards for rankings or achievements not verifiable or publicly relevant.
13. Heavy card grids for every content section.
14. Large blurred shadows or glowing borders.
15. A rainbow category system.
16. Small 10 px body text squeezed to fit density.
17. Fixed navigation that hides article headings.
18. Horizontal overflow that cuts off titles or status fields.
19. External Medium or GitHub links presented as the main complete work.
20. Commercial collective imagery in an individual portfolio.
21. Claims about red-team or bug-bounty capability unsupported by dated evidence.
22. A real-target proof of concept that exposes sensitive data or enables misuse.
23. Replacing a real project screenshot with a generic dashboard mockup.
24. Using status labels only as decoration.
25. Making an achievement feel bigger through visual weight than through factual evidence.

# G. Anti-pattern boundaries

## Do not create a “hacker dashboard”

The platform is an archive. It does not need a home control panel, radar, threat map or command console simply because it concerns security.

## Do not create a cyberpunk landing page

Colour, glow and animation cannot replace a clear identity and credible work.

## Do not imitate HARPE LABS' collective presentation

Do not copy classical imagery, team layout, audit sales structure or the collective manifesto form. HARPE LABS is a source of philosophical lesson, not a reusable visual template.

## Do not imitate CAT3LYST page for page

CAT3LYST's visual restraint and compact archive structure are useful references. The Dev_Chukwuka identity must have its own mark, typography, proportions and editorial relationships.

## Do not create a CV disguised as a portfolio

The site can include relevant education and experience, but work, evidence and learning remain primary.

# H. Long-term consistency

As the archive grows:

- Add content models before adding new page styles.
- Reuse provenance and status components.
- Keep URL patterns clear and stable.
- Use tags and canonical knowledge concepts consistently.
- Preserve article headings and metadata positions.
- Maintain the same figure caption, code block and terminal conventions.
- Review accessibility after each content type is added.
- Archive old visual experiments rather than accumulating variants.
- Avoid changing the brand palette for each new project.

# I. Component addition rule

Before adding a component, verify:

1. It solves a repeated visitor task.
2. It is needed for at least two content types or has a clear first-class use.
3. It uses existing colours and typography.
4. It works without animation.
5. It works by keyboard and screen reader.
6. It remains usable on mobile.
7. It does not imply stronger evidence or status than the content has.

If it fails more than one of these checks, it should not be added.

# J. Typography restrictions

- Do not set body text below 16 px on mobile.
- Do not use the serif display face for labels or controls.
- Do not use four or more font families.
- Do not uppercase every heading.
- Do not letter-space full paragraphs.
- Do not reduce paragraph line height to fit more text above the fold.
- Do not use monospace for long explanatory prose.
- Do not justify technical article text.

# K. Colour restrictions

- Gold is not a success indicator unless used intentionally as a status label.
- Success, warning and error colours are semantic only.
- Gradients are excluded as primary brand surfaces.
- Neon effects are excluded.
- Pure black is not the main background; use `#111110`.
- Pure white is not the main text colour; use `#E7E3D9`.
- Purple, pink and rainbow topic coding are excluded.

# L. Photography restrictions

- No AI-generated person or security persona.
- No unrelated stock image as a substitute for real portrait photography.
- No generic cyber-attack stock art on the homepage.
- No image without an evidence or context purpose.
- No unredacted credentials, personal data or target identity.

# M. Logo restrictions

- No skull, hood, mask or padlock.
- No 3D extrusion or glowing edge.
- No copy of any other security researcher mark.
- No complex monogram that becomes unclear below 32 px.
- No wordmark alone in favicon usage.
- No gradient or textured logo treatment.

# N. Final responsive philosophy

The platform should feel:

- Wide and deliberate on desktop.
- Compact and orderly on laptop.
- Structured and readable on tablet.
- Direct and touch-friendly on mobile.

No responsive mode should hide a primary archive destination or turn technical evidence into a decorative summary.

# O. Final visual review checklist

Before any future design is approved, confirm:

- The interface clearly belongs to Dev_Chukwuka.
- The homepage prioritises work over marketing.
- The typography remains readable at actual content length.
- The colour system has sufficient contrast.
- Status colours communicate real states.
- Code and terminal elements add evidence or context.
- Real photography is used only when it supports identity or content.
- Motion has purpose and a reduced-motion alternative.
- Mobile layouts remain complete rather than compressed.
- No generic AI-hacker aesthetic is present.
- The design remains credible as the archive grows.
