import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "out");
const failures = [];

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

const htmlFiles = walk(out).filter((file) => file.endsWith(".html"));

function outputExists(href) {
  const pathname = decodeURIComponent(href.split(/[?#]/)[0]);
  if (!pathname.startsWith("/")) return true;
  if (pathname === "/") return fs.existsSync(path.join(out, "index.html"));
  const clean = pathname.replace(/^\/+|\/+$/g, "");
  return fs.existsSync(path.join(out, clean, "index.html"))
    || fs.existsSync(path.join(out, `${clean}.html`))
    || fs.existsSync(path.join(out, clean));
}

for (const file of htmlFiles) {
  const relative = path.relative(out, file);
  if (relative.includes("__empty__")) continue;
  const html = fs.readFileSync(file, "utf8");
  const hrefPattern = /\b(?:href|src)="([^"]+)"/g;
  let match;
  while ((match = hrefPattern.exec(html))) {
    const value = match[1];
    if (value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/_next/") && !value.startsWith("/pagefind/")) {
      if (!outputExists(value)) failures.push(`${path.relative(root, file)}: broken internal reference ${value}`);
    }
  }
}

const mediumUrls = [
  "https://medium.com/@michealdk26/the-cookie-that-never-told-the-browser-to-keep-a-secret-1cd58bb6ab43",
  "https://medium.com/@michealdk26/no-rate-limiting-on-a-production-sign-in-tab-a-20-request-reproduction-c9ec278544d9",
  "https://medium.com/@michealdk26/the-api-that-handed-me-aws-credentials-and-why-presigned-urls-arent-always-safe-2afe20aaf4f0",
  "https://medium.com/@michealdk26/cysssa-ctf-2025-full-walkthrough-3859fb644ad4",
  "https://medium.com/@michealdk26/running-a-self-decrypting-vm-backwards-palimpsest-reverse-engineering-ctf-writeup-221e596b6a13",
];

const publicText = htmlFiles.map((file) => fs.readFileSync(file, "utf8")).join("\n");
if (!fs.existsSync(path.join(out, "portraits", "dev-chukwuka-profile.png"))) failures.push("Missing generated portrait asset: portraits/dev-chukwuka-profile.png");
for (const file of [...walk(out), ...walk(path.join(root, "public"))]) {
  if (!fs.statSync(file).isFile()) continue;
  if (!/\.(html?|xml|txt|json|css)$/i.test(file)) continue;
  const text = fs.readFileSync(file, "utf8");
  if (/localhost(?::3000)?/i.test(text)) failures.push(`${path.relative(root, file)}: localhost metadata leaked into public output`);
}
for (const url of mediumUrls) {
  if (!publicText.includes(url)) failures.push(`Missing original Medium URL in public output: ${url}`);
}

if (failures.length) {
  console.error("QA output check failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`QA output check passed: ${htmlFiles.length} HTML routes, internal references, placeholders and ${mediumUrls.length} original Medium links verified.`);
