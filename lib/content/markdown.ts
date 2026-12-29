import { compile } from "@mdx-js/mdx";
import { createHighlighter } from "shiki";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

type HastProperties = Record<string, unknown>;
type HastNode = {
  type: string;
  tagName?: string;
  properties?: HastProperties;
  children?: HastNode[];
  value?: string;
};

const unsafeMdxPattern = /\b(import|require|eval|Function|process|globalThis|window|document|fetch|XMLHttpRequest)\b|<(script|iframe|object|embed)\b|\bon[a-z]+\s*=|(?:javascript|data|vbscript):/i;

let highlighterPromise: ReturnType<typeof createHighlighter> | null = null;

async function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-dark"],
      langs: ["text", "markdown", "typescript", "javascript", "python", "bash", "json", "yaml", "html", "css", "php", "rust", "go"],
    });
  }
  return highlighterPromise;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isSafeLinkTarget(value: string) {
  if (value.startsWith("/") || value.startsWith("#") || value.startsWith("./") || value.startsWith("../")) return true;
  if (/^https?:\/\//i.test(value) || /^mailto:/i.test(value)) return true;
  return false;
}

function rehypeExternalLinks() {
  return (tree: HastNode) => {
    const visit = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "a" && typeof node.properties?.href === "string") {
        const href = node.properties.href;
        if (!isSafeLinkTarget(href)) {
          delete node.properties.href;
          delete node.properties.target;
          delete node.properties.rel;
        } else if (/^https?:\/\//i.test(href)) {
          node.properties.target = "_blank";
          node.properties.rel = "noopener noreferrer";
        }
      }
      for (const child of node.children ?? []) visit(child);
    };
    visit(tree);
  };
}

function rehypeStaticCode() {
  return async (tree: HastNode) => {
    const highlighter = await getHighlighter();
    const visit = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "pre") {
        const codeNode = node.children?.find((child) => child.type === "element" && child.tagName === "code");
        if (!codeNode) return;
        const className = codeNode.properties?.className;
        const languageClass = Array.isArray(className)
          ? className.find((value) => typeof value === "string" && value.startsWith("language-"))
          : undefined;
        const lang = typeof languageClass === "string"
          ? languageClass.replace(/^language-/, "")
          : "text";
        const code = (codeNode.children ?? [])
          .map((child) => typeof child.value === "string" ? child.value : "")
          .join("").replace(/\n$/, "");

        let highlighted: string;
        try {
          highlighted = highlighter.codeToHtml(code, { lang: lang || "text", theme: "github-dark" });
        } catch {
          highlighted = `<pre><code>${escapeHtml(code)}</code></pre>`;
        }

        node.type = "raw";
        node.value = highlighted;
        delete node.tagName;
        delete node.properties;
        delete node.children;
        return;
      }
      for (const child of node.children ?? []) visit(child);
    };
    visit(tree);
  };
}

function rehypeHeadingAnchors() {
  return (tree: HastNode) => {
    const visit = (node: HastNode) => {
      if (node.type === "element" && /^h[2-3]$/.test(node.tagName ?? "")) {
        const text = (node.children ?? []).map((child) => child.value ?? "").join(" ").trim();
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        if (id) node.properties = { ...node.properties, id };
      }
      for (const child of node.children ?? []) visit(child);
    };
    visit(tree);
  };
}

export async function processMarkdownToHtml(markdown: string) {
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeExternalLinks)
    .use(rehypeHeadingAnchors)
    .use(rehypeSanitize, defaultSchema)
    .use(rehypeStaticCode)
    .use(rehypeStringify);

  const file = await processor.process(markdown);
  return String(file);
}

export async function processTrustedMdx(source: string) {
  if (unsafeMdxPattern.test(source)) {
    throw new Error("MDX contains a forbidden import, browser/global, script, or unsafe URL pattern");
  }

  const compiled = await compile(source, {
    outputFormat: "function-body",
    remarkPlugins: [remarkFrontmatter, remarkGfm],
  });

  return String(compiled);
}
