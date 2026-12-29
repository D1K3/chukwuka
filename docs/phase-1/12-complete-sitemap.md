# 12 — Complete Sitemap

**Phase:** 1 — Information Architecture  
**Status:** Specification only; no implementation

## 1. Architectural principles

- Preserve exactly nine primary destinations.
- Give each section one dominant content model.
- Keep canonical content in one section and link from all related sections.
- Separate archive indexes from individual records.
- Keep category, tag and topic routes reusable rather than duplicating section-specific taxonomies.
- Design for future volume without exposing every route in the primary navigation.

## 2. Complete hierarchy

```text
/
├── Identity introduction
├── Featured evidence
├── Current focus
├── Latest publication activity
├── CTF / lab / project highlights
└── Archive entry points

/writeups/
├── All writeups
├── Categories
│   ├── Web application security
│   ├── API security
│   ├── Authentication
│   ├── Authorization
│   ├── Injection vulnerabilities
│   ├── Cryptography
│   └── Reverse engineering
├── Archives
│   ├── By year
│   └── By topic
├── Publication status
│   ├── Public
│   ├── Coordinated disclosure
│   └── Lab-only / controlled
└── /writeups/[slug]

/research/
├── Research overview
├── Investigations
├── Vulnerability research
├── Security experiments
├── Methodology
│   ├── Method overview
│   ├── Scope and authorization
│   ├── Evidence standards
│   └── Responsible publication
├── Active research
├── Completed research
└── /research/[slug]

/labs/
├── All labs
├── Lab categories
│   ├── Web
│   ├── API
│   ├── Authentication
│   ├── Authorization
│   ├── Cryptography
│   └── Reverse engineering
├── Environment types
│   ├── Local
│   ├── Containerized
│   └── Cloud or isolated environment
├── Difficulty
├── Completed / in progress / abandoned
└── /labs/[slug]

/ctf/
├── CTF overview
├── Event archive
│   └── /ctf/[event-slug]
│       ├── Event summary
│       ├── Team or individual participation
│       ├── Ranking and score
│       ├── Challenge index
│       └── /ctf/[event-slug]/[challenge-slug]
├── Challenge archive
├── Categories
│   ├── Web
│   ├── API
│   ├── Cryptography
│   ├── Reverse engineering
│   └── Other verified categories
├── Difficulty
├── Solved / studied / partial
└── Individual CTF challenge pages

/projects/
├── All projects
├── Active projects
├── Completed projects
├── Project categories
│   ├── Security tooling
│   ├── Defensive tooling
│   ├── Research prototypes
│   └── Open-source releases
├── Releases
└── /projects/[slug]

/learning/
├── Learning dashboard
├── Journal
│   ├── Weekly logs
│   ├── Daily or short notes
│   └── /learning/logs/[slug]
├── Notes
│   ├── Canonical technical notes
│   └── /learning/notes/[slug]
├── Roadmaps
│   ├── Active roadmaps
│   ├── Completed milestones
│   └── /learning/roadmaps/[slug]
├── Reading list
├── Courses and labs
├── Mistakes and reflections
└── Archive by year

/tools/
├── Tool catalogue
├── Author-created tools
├── Utility scripts
├── Testing and analysis tools
├── Reference tools
├── Categories
└── /tools/[slug]

/about/
├── Identity and introduction
├── Research philosophy
├── Research methodology
├── Background and education
├── Ethics and scope
├── Selected work
├── Availability or contact
└── Security reporting route

/search/
├── Search results
├── Content type filters
├── Topic filters
├── Status and year filters
└── No-results and query guidance

/topics/
└── /topics/[topic-slug]

/archives/
├── /archives/[year]/
└── Cross-section chronological index

/tags/
└── /tags/[tag-slug]

/privacy/

/404/
```

## 3. Supporting routes

Supporting routes are not primary navigation items:

- `/search/` is an interface for discovery.
- `/topics/[slug]` contains canonical technical knowledge concepts.
- `/tags/[slug]` provides a cross-sectional relationship index.
- `/archives/[year]/` provides chronological discovery across sections.
- `/privacy/` documents privacy and publication behavior.
- `/404/` directs visitors to search and primary sections.

## 4. Category ownership

### Technical subject categories

Canonical categories live as topic records and should not be duplicated as independent writeup taxonomies with inconsistent names.

The primary subject hierarchy should include:

- Web application security.
- API security.
- Authentication.
- Authorization.
- Injection vulnerabilities.
- Cryptography.
- Reverse engineering.
- Red teaming.
- Bug bounty methodology.
- Threat modeling.

### Status categories

Status belongs in metadata, not as a permanent URL category. Publication status may be filtered, but routes should remain stable.

### Year archives

Year archives are cross-sectional and should not become the only way to browse a section.

## 5. Pages that do not belong in primary navigation

- Individual tag pages.
- Individual year pages.
- Search result pages.
- Privacy policy or disclosure policy pages.
- RSS and sitemap endpoints.
- Correction pages or internal not-found records.

These pages support the archive and should remain reachable from links or search.

## 6. Launch hierarchy

The initial release should include:

- Functional archive indexes for all nine sections.
- Individual detail pages only when real content exists.
- One canonical topic system with a small core set.
- One year archive implementation or defer it if content volume is low.
- Search after sufficient published content exists.

The platform must not expose empty nav destinations with no meaningful explanation or content.
