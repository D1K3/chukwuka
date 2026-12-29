# 15 — Content Model and Schemas

## Model

The canonical content model is implemented in `schemas/content.ts`. Every supported type is a strict Zod discriminated union keyed by `type`.

Supported records: writeups, research, labs, CTF events, CTF challenges, projects, learning logs, knowledge notes, roadmaps, tools, disclosures, topics, and resources.

Shared fields control identity, publication status, visibility, provenance, evidence, topics, tags, dates, references, and optional relationships. Type-specific fields prevent unrelated frontmatter from leaking into records.

## Safety invariants

- Authors must remain `Dev_Chukwuka`.
- Slugs are lowercase ASCII and unique within a content type.
- Public records require both `visibility: public` and `status: published`.
- Placeholder titles and summaries are rejected.
- Dates use ISO `YYYY-MM-DD` form and are checked for real calendar dates.
- Scheduled records must use future publication dates.
- Relationships are resolved only against discovered records and missing targets are reported.
