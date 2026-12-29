export const canonicalTopics = [
  "web-application-security",
  "api-security",
  "authentication",
  "authorization",
  "sql-and-nosql-injection",
  "cryptography",
  "reverse-engineering",
  "red-teaming",
  "bug-bounty-methodology",
  "threat-modeling",
  "responsible-disclosure",
] as const;

export const controlledCategories = [
  "web-application-security",
  "api-security",
  "authentication",
  "authorization",
  "injection-vulnerabilities",
  "cryptography",
  "reverse-engineering",
  "red-teaming",
  "bug-bounty-methodology",
  "threat-modeling",
  "security-tooling",
  "defensive-tooling",
  "research-prototypes",
] as const;

export function isCanonicalTopic(value: string) {
  return canonicalTopics.some((topic) => topic === value);
}

export function isControlledCategory(value: string) {
  return controlledCategories.some((category) => category === value);
}
