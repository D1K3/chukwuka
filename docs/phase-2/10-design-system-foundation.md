# 10 — Design System Foundation

**Phase:** 2 — Project Foundation
**Status:** Token foundation established

## 1. Palette

The foundation defines the approved main colors:

- canvas: `#111110`;
- subtle surface: `#191917`;
- primary text: `#E7E3D9`;
- secondary text: `#B9B5AA`;
- accent: `#B99A50`;
- border: `#35332D`.

The token file also includes Phase 1 semantic status, interaction, link and focus colors.

## 2. Typography

CSS variables prepare the approved family roles:

- editorial: Georgia fallback until Source Serif 4 assets are approved and local;
- sans: IBM Plex Sans with system fallbacks;
- monospace: IBM Plex Mono with system fallbacks.

No font files or external font network dependencies were added. This is deliberate until real licensed/local assets are available.

## 3. Spacing

The foundation includes a compact 4/8/12/16/24/32/48/96 px-derived spacing scale and content width variables.

## 4. Responsive foundations

Global CSS sets a 320 px minimum viewport, 17 px mobile body text and reduced-motion handling.

## 5. Focus and selection

Selection and keyboard focus colors are defined with visible `:focus-visible` styles.

## 6. CSS Modules

Homepage and not-found styles use CSS Modules. Global CSS is limited to reset, text, selection, focus and reduced-motion foundations.

## 7. Not yet implemented

- real navigation;
- final wordmark/logo asset;
- portrait;
- article typography;
- archive rows;
- CTF tables;
- evidence/code components;
- full responsive page compositions.

## 8. Visual boundaries

No neon, glow, gradient, matrix, glassmorphism, AI-generated illustration or terminal animation has been added.