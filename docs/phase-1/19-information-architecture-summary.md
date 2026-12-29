# 19 — Information Architecture Summary

**Phase:** 1 — Information Architecture  
**Status:** Research complete; awaiting review  
**Next phase:** Not started

## 1. Executive decision

Dev_Chukwuka's platform should use nine primary sections:

1. Home
2. Writeups
3. Research
4. Labs
5. CTF
6. Projects
7. Learning
8. Tools
9. About

This structure is retained because it gives each major visitor need a clear destination while still allowing a common cross-link and topic system.

## 2. Core architecture

The platform has three discovery layers:

1. **Primary sections** — the stable visitor and publication model.
2. **Canonical topics** — cross-sectional knowledge concepts.
3. **Narrow tags and filters** — precise retrieval and relationship discovery.

Individual pages belong to one canonical section. They may link to every relevant section but should not be duplicated.

## 3. Homepage decision

Above the fold:

- Identity and specialization.
- Real portrait if it supports the identity statement.
- One strong featured work item.
- Current focus.
- Direct archive entry point.

Below:

- Recent publications and research.
- CTF, lab or project highlights.
- Learning activity.
- Topic entry points.

The homepage is a curated overview, not a copy of every archive.

## 4. Content boundaries

- **Writeups** explain bounded findings and technical chains.
- **Research** asks broader questions and studies recurring systems or vulnerability classes.
- **Labs** are controlled and repeatable practice.
- **CTF** records events and challenge solves.
- **Projects** document software engineering and systems work.
- **Tools** catalogue reusable utilities and usage.
- **Learning** records development, reflection and study.
- **About** verifies identity and ethics.

The key distinction is whether the content is an original finding, a controlled exercise, a competitive solve, a reusable software utility or a learning reflection.

## 5. Discovery architecture

### Global search

Search should cover published writeups, research, labs, CTF events/challenges, projects, tools, learning entries and topic pages.

### Categories

Use categories for broad technical subjects and section-level navigation.

### Tags

Use tags for narrower tools and mechanisms such as JWT, HMAC, MongoDB or XOR.

### Filters

Filter by content type, year, topic, category, difficulty and status where relevant.

### Related content

Use named relationships to connect work instead of a generic infinite related-article block.

### Breadcrumbs

Every deep page uses breadcrumb navigation reflecting its canonical location.

### Previous/next

Use previous/next links only within a meaningful series or event, not as a universal random archive control.

## 6. User journeys

The architecture supports:

- Recruiters seeking capability evidence.
- Security researchers seeking method and reproducibility.
- Beginners seeking concepts and labs.
- Experienced practitioners seeking depth and tools.
- CTF participants seeking events and challenge reasoning.
- Open-source developers seeking implementation and source.

Every journey should conclude with evidence inspected, a concept understood, a reproduction reached, source reviewed or a relevant professional contact route found.

## 7. Content templates

Major templates are defined for:

- Homepage.
- Archive and category pages.
- Writeups.
- Research investigations.
- Labs.
- CTF events and challenges.
- Projects.
- Learning dashboard and journal entries.
- Knowledge notes and roadmaps.
- Tool detail pages.
- About.

The templates create consistency without forcing every article into the same visual or narrative shape.

## 8. URL decision

Canonical paths use:

- `/writeups/[slug]`
- `/research/[slug]`
- `/labs/[slug]`
- `/ctf/[event-slug]/[challenge-slug]`
- `/projects/[slug]`
- `/learning/logs/[slug]`
- `/learning/notes/[slug]`
- `/learning/roadmaps/[slug]`
- `/tools/[slug]`
- `/about/`

Topics and tags remain cross-sectional. CTF event/challenge is the only necessary deep parent-child hierarchy in the initial model.

## 9. Content management decision

The platform should remain static-first:

- Structured content files.
- Git publication history.
- Typed templates.
- Required metadata.
- Build-time validation.
- Public image organization.
- Search-index generation.
- No launch administrative dashboard.

This approach supports maintainability without introducing a database or CMS that is not justified by current volume.

## 10. Essential launch scope

### Essential

- Nine primary section archives.
- Homepage and About.
- Writeup, research, lab and CTF detail templates.
- Project and tool detail templates.
- Learning dashboard and journal-entry template.
- Canonical topic pages.
- Breadcrumb and previous/next navigation.
- Related content relationships.
- Mobile and accessible navigation.
- Static publishing and metadata validation.

### Important

- Global search.
- CTF event statistics.
- Cross-sectional archives by year.
- Reading progress and article contents.
- Revision and correction notices.
- RSS feeds.
- Search result filtering.
- Downloadable reproducible artifacts.

### Advanced

- Visual knowledge relationship explorer.
- CTF solved history analytics.
- Automated learning-to-evidence mapping.
- Public evidence API.
- Saved reading or research lists.

### Optional

- Community comments.
- Accounts or authentication.
- Gamified achievements.
- Live dashboards.
- Automated AI summaries.
- Commercial engagement booking.

## 11. Dependencies

Before Phase 2 implementation, the following decisions should be approved:

1. The launch content set and first canonical topic pages.
2. Real biography and achievement claims.
3. Which findings may be public and disclosure-safe.
4. Which project, CTF and lab records exist now.
5. Preferred static content format.
6. Whether search ships at launch or after initial content volume.

## 12. Architectural conflicts resolved

- **Nine navigation items remain.** There is no separate Topics item.
- **Research and Writeups remain distinct.** A writeup is bounded; research is a broader question or investigation.
- **Labs and CTF remain distinct.** A lab is controlled practice; CTF is event competition.
- **CTF solves do not duplicate Writeups.** A challenge is canonical in CTF unless a separate general technical article is justified.
- **Project and Tool remain related but distinct.** A project is a software lifecycle; a tool is a focused utility.
- **Learning never substitutes for evidence.** It records process and reflection, but findings require research/writeup provenance.
- **Confidential bug-bounty work remains private by default.** Only authorized, public-safe material enters the archive.

## 13. Final quality result

The proposed architecture:

- Covers all nine primary sections.
- Gives every major content type a canonical location and template.
- Prevents duplication between overlapping sections.
- Supports multiple visitor journeys.
- Creates a cross-sectional topic and relationship model.
- Uses stable and readable URLs.
- Supports static publication and future scale.
- Preserves credibility through provenance and status metadata.
- Does not introduce unnecessary dashboards or commercialization.

No UI components, code or Phase 2 implementation should proceed until this architecture is reviewed and approved.
