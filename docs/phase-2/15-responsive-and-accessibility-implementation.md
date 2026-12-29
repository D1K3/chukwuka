# 15 — Responsive and Accessibility Implementation

**Phase:** 2 — Design System and Global Layouts
**Status:** Implemented foundation

## 1. Responsive breakpoints

The CSS foundation uses:

- 640 px for small mobile;
- 768 px for tablet considerations;
- 960 px for desktop navigation activation;
- 1180 px for wider desktop layout decisions.

## 2. Mobile navigation

Below 960 px:

- desktop navigation is hidden;
- a labelled Menu/Close button appears;
- the complete route list remains reachable;
- Escape closes the menu;
- route change closes the menu;
- body scrolling is suppressed while the menu is open.

At 961 px and above:

- the complete desktop navigation is shown;
- the mobile menu is removed from layout;
- active links receive `aria-current="page"`.

## 3. Content responsiveness

- containers use page-gutter clamps;
- footer navigation reduces to two columns, then one column;
- editorial grids move into one column below 960 px;
- placeholder pages retain stable reading sizes;
- global overflow remains prohibited;
- mobile body text remains at 17 px.

## 4. Accessibility

Implemented:

- semantic `header`, `nav`, `main` and `footer` landmarks;
- a skip-to-content link;
- labelled mobile menu button;
- `aria-expanded`, `aria-controls` and `aria-current` states;
- visible `:focus-visible` treatment;
- semantic section headings;
- text not colour-only status labels;
- reduced-motion support;
- native links and buttons.

## 5. Contrast

The foundation retains the approved warm off-white text on near-black canvas and limited gold for active labels. Status colours include corresponding text and background values with text labels.

## 6. Remaining verification

Manual or browser automation review is still needed for:

- actual desktop/mobile screenshots;
- 320 px horizontal overflow;
- full keyboard menu behaviour;
- contrast calculations on real rendered text;
- long navigation at laptop widths;
- footer wrapping;
- actual Source Serif 4 and IBM Plex assets if later self-hosted.

No visual claim beyond static build and route verification should be made until rendered inspection is available.