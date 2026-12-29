# 16 — Homepage Implementation

**Phase:** 2 — Homepage Design and Implementation
**Status:** Implemented; content awaiting verified publications

## 1. Implemented hierarchy

The homepage is composed of six editorial areas:

1. Identity hero with the headline “Security research is a practice.”
2. Primary research-interest index.
3. Technical archive category preview.
4. Featured publications and recent activity preview.
5. Projects preview and About preview.
6. Shared header and footer supplied by the root layout.

The homepage does not contain a portrait or fabricated activity feed.

## 2. Component structure

Homepage components live in `components/homepage/`:

- `HomeHero`: identity, headline, introduction, actions and primary-interest rail.
- `ResearchFocus`: six approved areas of interest in a restrained editorial grid.
- `ArchivePreview`: Writeups, Research, Labs, CTF, Projects and Learning entry points.
- `PublicationPreview`: featured work and recent activity with intentional empty states.
- `ProjectAndAbout`: project preview and a direct About-page introduction.

The existing `Container`, `LinkButton`, `EmptyState` and layout components remain available for later homepage updates.

## 3. Content integration approach

Temporary presentation data is separated in `lib/homepage.ts`.

- `researchFocus` contains the approved areas of interest.
- `documentationPreview` contains the six approved archive destinations.
- `featuredPublications` is an empty array until verified published records exist.
- `recentActivity` is an empty array until real learning or project updates exist.
- `featuredProjects` is an empty array until a project is approved for publication.

The homepage components iterate over these arrays, so real content can be added later without redesigning the presentation. No Markdown/MDX parser or runtime CMS was implemented in this prompt.

## 4. Empty-state strategy

Featured publications show a publication-queue empty state.

Recent activity shows an activity-journal empty state.

Projects show a concise statement that published work is not yet available and retain a link to `/projects/`.

These states are intentional design elements and contain no fictional titles, dates, findings or counts.

## 5. Research-interest links

Research areas link to relevant existing archive placeholders:

- Web Application Security and API Security: Writeups filters.
- Bug Bounty and Red Teaming: Research filters.
- Reverse Engineering and Cryptography: Lab filters.

The route filters are query parameters and do not duplicate canonical article routes. Filter behavior will be implemented when archive data exists.

## 6. Responsive behavior

- The hero switches from a primary-plus-interest grid to a single column below 960 px.
- The hero actions become full-width on mobile.
- Research-focus items move to one column below 760 px.
- Archive rows preserve label, title, summary and arrow structure before reflowing to a mobile row layout.
- Featured/recent work moves from a two-column evidence layout to one column below 760 px.
- Projects/About become one column below 760 px.

## 7. Accessibility

- Every section has a semantic heading and labelled section landmark where required.
- Links expose their destination names and do not rely on colour alone.
- The hero and section headings use a logical H1/H2/H3 hierarchy.
- Existing global visible keyboard focus is preserved.
- Empty states use real text rather than hidden status icons.
- Hover transitions remain short and are disabled through the existing reduced-motion rule.

## 8. Outstanding work

- Add a verified real portrait if supplied.
- Populate `featuredPublications` from approved static content.
- Populate `recentActivity` from verified learning, lab or CTF records.
- Populate `featuredProjects` from real approved projects.
- Implement archive filtering for the research-interest links.
- Add final homepage metadata and social preview assets after the domain is confirmed.

## 9. Scope confirmation

This implementation does not create articles, findings, achievements, project repositories, analytics, search, CMS behavior or social profiles.