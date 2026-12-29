# 16 — Markdown and MDX Pipeline

## Processing

Markdown frontmatter is parsed with `gray-matter`. Markdown body rendering uses Unified, remark-parse, remark-gfm, remark-rehype, and rehype-stringify.

Code fences are highlighted at build time with Shiki and the GitHub Dark theme. Unsupported languages fall back to escaped plain code rather than executing content.

External links receive `target="_blank"` and `rel="noopener noreferrer"`.

## MDX policy

Trusted MDX compilation is available through `@mdx-js/mdx`, but import, browser/global access, script tags, JavaScript URLs, network APIs, and executable function patterns are rejected before compilation. MDX remains opt-in and is not used as a public execution mechanism.
