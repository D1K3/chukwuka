import { z } from "zod";

export const contentTypeSchema = z.enum([
  "writeup",
  "research",
  "ctf-event",
  "ctf-challenge",
  "project",
  "tool",
  "disclosure",
  "topic",
  "resource",
]);

export const publicationStatusSchema = z.enum([
  "draft",
  "review",
  "scheduled",
  "published",
  "archived",
  "redacted",
  "private",
]);

export const workStatusSchema = z.enum([
  "planned",
  "in-progress",
  "completed",
  "abandoned",
  "updated",
  "superseded",
]);

export const visibilitySchema = z.enum(["draft", "private", "public", "unlisted", "redacted"]);
export const difficultySchema = z.enum(["beginner", "intermediate", "advanced", "expert"]);
export const provenanceSchema = z.enum([
  "authorized-finding",
  "lab",
  "ctf",
  "learning",
  "personal-project",
  "research",
  "theory",
  "course",
  "open-source",
]);
export const authorizationLevelSchema = z.enum([
  "authorized",
  "controlled-lab",
  "public-ctf",
  "personal-environment",
  "public-only",
  "unknown",
  "private",
]);
export const evidenceLevelSchema = z.enum([
  "verified",
  "reproduced",
  "observed",
  "in-progress",
  "theoretical",
  "partial",
  "not-verified",
]);
export const disclosureStatusSchema = z.enum([
  "none",
  "private",
  "coordinated",
  "approved-public",
  "public",
  "redacted",
  "superseded",
  "withdrawn",
]);

const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must use YYYY-MM-DD");
const safeExternalUrlSchema = z.string().trim().superRefine((value, ctx) => {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:" && url.protocol !== "mailto:") {
      ctx.addIssue({ code: "custom", message: "URL protocol must be http, https, or mailto" });
    }
  } catch {
    ctx.addIssue({ code: "custom", message: "Invalid URL" });
  }
});
const slugSchema = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase ASCII with hyphens")
  .max(120);

const relatedContentSchema = z.object({
  type: contentTypeSchema,
  slug: slugSchema,
  relation: z.enum([
    "derived-from",
    "supports",
    "demonstrates",
    "uses-tool",
    "built-from",
    "studies",
    "extends",
    "supersedes",
    "references",
    "reported-with",
  ]),
}).strict();

const referenceSchema = z.object({
  title: z.string().trim().min(1).max(240),
  url: safeExternalUrlSchema,
  source: z.string().trim().min(1).max(160).optional(),
  publishedAt: isoDateSchema.optional(),
  accessedAt: isoDateSchema.optional(),
}).strict();

export const investigationTypeSchema = z.enum([
  "vulnerability-research",
  "api-security",
  "code-review",
  "reverse-engineering",
  "network-security",
  "cryptography",
  "ctf",
  "responsible-disclosure",
  "web-application-security",
  "learning-note",
  "technical-investigation",
]);

const evidenceItemSchema = z.object({
  label: z.string().trim().min(1).max(120),
  type: z.enum(["observation", "reproduction", "request", "response", "code", "tool-output", "screenshot", "diagram", "limitation"]),
  summary: z.string().trim().min(1).max(500),
  sourceUrl: safeExternalUrlSchema.optional(),
}).strict();

const disclosureEventSchema = z.object({
  date: isoDateSchema,
  label: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(500),
}).strict();

const researchContextSchema = z.object({
  objective: z.string().trim().min(1).max(500).optional(),
  scope: z.string().trim().min(1).max(500).optional(),
  authorization: z.string().trim().min(1).max(500).optional(),
  methodology: z.array(z.string().trim().min(1).max(300)).max(20).optional(),
  initialObservation: z.string().trim().min(1).max(500).optional(),
  attackSurface: z.string().trim().min(1).max(500).optional(),
  rootCause: z.string().trim().min(1).max(500).optional(),
  impact: z.string().trim().min(1).max(500).optional(),
  remediation: z.string().trim().min(1).max(500).optional(),
  limitations: z.array(z.string().trim().min(1).max(300)).max(20).optional(),
  conclusion: z.string().trim().min(1).max(500).optional(),
}).strict();

export const baseContentSchema = z.object({
  title: z.string().trim().min(1).max(160),
  slug: slugSchema,
  type: contentTypeSchema,
  status: publicationStatusSchema,
  workStatus: workStatusSchema.optional(),
  summary: z.string().trim().min(20).max(180),
  description: z.string().trim().max(240).optional(),
  category: z.string().trim().min(1).max(80).optional(),
  tags: z.array(z.string().trim().min(1).max(50)).min(1).max(8),
  topics: z.array(z.string().trim().min(1).max(80)).min(1).max(3),
  difficulty: difficultySchema.optional(),
  publishedAt: isoDateSchema.nullable().optional(),
  updatedAt: isoDateSchema.nullable().optional(),
  author: z.string().trim().min(1).max(80),
  provenance: provenanceSchema,
  authorizationLevel: authorizationLevelSchema.optional(),
  evidenceLevel: evidenceLevelSchema.optional(),
  disclosureStatus: disclosureStatusSchema.optional(),
  platform: z.string().trim().min(1).max(80).optional(),
  technologies: z.array(z.string().trim().min(1).max(80)).max(20).optional(),
  references: z.array(referenceSchema).max(100).optional(),
  relatedContent: z.array(relatedContentSchema).max(20).optional(),
  coverImage: z.string().trim().regex(/^\/images\/[^?#]+$/, "Cover image must be a public /images/ path").refine((value) => !value.split("/").includes(".."), "Cover image path must not contain traversal").optional(),
  readingTime: z.number().int().positive().optional(),
  primaryCategory: z.string().trim().min(1).max(80).optional(),
  secondaryCategories: z.array(z.string().trim().min(1).max(80)).max(8).optional(),
  originalPublication: z.string().trim().min(1).max(160).optional(),
  originalPublicationUrl: safeExternalUrlSchema.optional(),
  externalArticleOnly: z.boolean().optional(),
  featured: z.boolean().optional(),
  visibility: visibilitySchema,
  revisionReason: z.string().trim().min(1).max(300).optional(),
  investigationType: investigationTypeSchema.optional(),
  researchContext: researchContextSchema.optional(),
  evidenceItems: z.array(evidenceItemSchema).max(30).optional(),
  disclosureTimeline: z.array(disclosureEventSchema).max(30).optional(),
}).strict();

export const writeupSchema = baseContentSchema.extend({
  type: z.literal("writeup"),
  provenance: z.enum(["authorized-finding", "lab", "ctf", "research", "course"]),
  authorizationLevel: authorizationLevelSchema,
  evidenceLevel: evidenceLevelSchema,
  disclosureStatus: disclosureStatusSchema,
  reproducibility: z.enum(["fully-reproduced", "partially-reproduced", "environment-dependent", "not-reproducible"]),
  vulnerabilityType: z.string().trim().min(1).max(160).optional(),
  cwe: z.array(z.string().regex(/^CWE-[0-9]+$/)).max(20).optional(),
  owaspCategory: z.string().trim().min(1).max(160).optional(),
}).strict();

export const researchSchema = baseContentSchema.extend({
  type: z.literal("research"),
  provenance: z.enum(["research", "authorized-finding", "personal-project"]),
  authorizationLevel: authorizationLevelSchema,
  evidenceLevel: evidenceLevelSchema,
  researchQuestion: z.string().trim().min(10).max(300),
  hypothesis: z.string().trim().min(10).max(300).optional(),
}).strict();

export const ctfEventSchema = baseContentSchema.extend({
  type: z.literal("ctf-event"),
  provenance: z.literal("ctf"),
  eventDate: isoDateSchema,
  format: z.enum(["solo", "team", "online", "in-person"]),
  participationType: z.enum(["individual", "team"]),
  team: z.string().trim().min(1).max(160).optional(),
  rank: z.string().trim().min(1).max(80).optional(),
  score: z.number().int().nonnegative().optional(),
}).strict();

export const ctfChallengeSchema = baseContentSchema.extend({
  type: z.literal("ctf-challenge"),
  provenance: z.literal("ctf"),
  evidenceLevel: evidenceLevelSchema,
  event: slugSchema,
  category: z.string().trim().min(1).max(80),
  difficulty: difficultySchema.optional(),
  solveStatus: z.enum(["solved", "studied", "partial", "unsolved"]),
}).strict();

export const projectSchema = baseContentSchema.extend({
  type: z.literal("project"),
  provenance: z.enum(["personal-project", "open-source"]),
  projectStatus: z.enum(["active", "completed", "experimental", "archived"]),
  repository: safeExternalUrlSchema.optional(),
  license: z.string().trim().min(1).max(80).optional(),
  demonstrationUrl: safeExternalUrlSchema.optional(),
}).strict();

export const toolSchema = baseContentSchema.extend({
  type: z.literal("tool"),
  provenance: z.enum(["personal-project", "open-source", "course"]),
  toolStatus: z.enum(["active", "experimental", "maintenance", "deprecated"]),
  language: z.string().trim().min(1).max(80).optional(),
  version: z.string().trim().min(1).max(40).optional(),
  repository: safeExternalUrlSchema.optional(),
  license: z.string().trim().min(1).max(80).optional(),
  safetyNotes: z.string().trim().min(1).max(1000).optional(),
}).strict();

export const disclosureSchema = baseContentSchema.extend({
  type: z.literal("disclosure"),
  provenance: z.enum(["authorized-finding", "lab"]),
  authorizationLevel: authorizationLevelSchema,
  evidenceLevel: evidenceLevelSchema,
  disclosureStatus: disclosureStatusSchema,
  reportId: z.string().trim().min(1).max(160).optional(),
  disclosureDate: isoDateSchema.optional(),
  remediationStatus: z.enum(["pending", "in-progress", "fixed", "retested", "not-applicable"]).optional(),
  parentRecord: slugSchema.optional(),
  redactedAt: isoDateSchema.optional(),
}).strict();

export const topicSchema = baseContentSchema.extend({
  type: z.literal("topic"),
  provenance: z.literal("research"),
  topicDefinition: z.string().trim().min(20).max(1000),
  startRecords: z.array(slugSchema).max(20).optional(),
}).strict();

export const resourceSchema = baseContentSchema.extend({
  type: z.literal("resource"),
  provenance: z.enum(["open-source", "course"]),
  format: z.enum(["article", "book", "paper", "video", "tool", "dataset", "standard"]),
  url: safeExternalUrlSchema.optional(),
  publisher: z.string().trim().min(1).max(160).optional(),
}).strict();

export const contentSchema = z.discriminatedUnion("type", [
  writeupSchema,
  researchSchema,
  ctfEventSchema,
  ctfChallengeSchema,
  projectSchema,
  toolSchema,
  disclosureSchema,
  topicSchema,
  resourceSchema,
]);

export type ContentRecord = z.infer<typeof contentSchema>;
export type RelatedContent = z.infer<typeof relatedContentSchema>;
export type ContentReference = z.infer<typeof referenceSchema>;
export type ResearchContext = z.infer<typeof researchContextSchema>;
export type EvidenceItem = z.infer<typeof evidenceItemSchema>;
export type DisclosureEvent = z.infer<typeof disclosureEventSchema>;
