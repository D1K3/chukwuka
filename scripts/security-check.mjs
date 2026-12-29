import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const findings = [];

function walk(directory) {
  const entries = fs.existsSync(directory) ? fs.readdirSync(directory, { withFileTypes: true }) : [];
  const files = [];
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

const textFiles = [
  ...walk(path.join(root, "content")).filter((file) => /\.(md|mdx)$/i.test(file)),
  ...walk(path.join(root, "app")).filter((file) => /\.(ts|tsx|js|jsx)$/i.test(file)),
  ...walk(path.join(root, "lib")).filter((file) => /\.(ts|tsx|js|jsx)$/i.test(file)),
  ...walk(path.join(root, "schemas")).filter((file) => /\.(ts|tsx|js|jsx)$/i.test(file)),
];

const dangerousContentPatterns = [
  [/javascript:/i, "unsafe javascript: URL"],
  [/data:\s*text\/html/i, "unsafe data:text/html URL"],
  [/\bon[a-z]+\s*=/i, "inline event-handler attribute"],
  [/<(script|iframe|object|embed)\b/i, "dangerous embedded HTML element"],
];

for (const file of textFiles) {
  const text = fs.readFileSync(file, "utf8");
  for (const [pattern, label] of dangerousContentPatterns) {
    if (pattern.test(text)) findings.push(`${path.relative(root, file)}: ${label}`);
  }
}

const privateSourceMarkers = [
  [/BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/, "private key marker"],
  [/AKIA[0-9A-Z]{16}/, "AWS access-key-shaped value"],
  [/ghp_[A-Za-z0-9]{20,}/, "GitHub token-shaped value"],
];

for (const file of [...walk(path.join(root, "out")), ...walk(path.join(root, "public"))]) {
  if (!fs.statSync(file).isFile()) continue;
  const text = fs.readFileSync(file, "utf8");
  for (const [pattern, label] of privateSourceMarkers) {
    if (pattern.test(text)) findings.push(`${path.relative(root, file)}: possible ${label}`);
  }
}

if (findings.length) {
  console.error("Security content check failed:");
  for (const finding of findings) console.error(`- ${finding}`);
  process.exit(1);
}

console.log("Security content check passed: no dangerous HTML, unsafe embedded elements, or secret-shaped public output detected.");
