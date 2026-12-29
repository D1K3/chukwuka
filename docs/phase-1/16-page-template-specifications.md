# 16 — Page Template Specifications

**Phase:** 1 — Information Architecture  
**Status:** Specification only; no implementation

## 1. Homepage

### Purpose

Orient visitors and route them to the strongest work.

### Required information

- Name and professional identity.
- Core specialization.
- Portrait or approved identity visual.
- Featured work.
- Recent updates.
- Primary section entry points.

### Optional information

- Location.
- Current focus.
- Selected CTF or project highlight.
- Current learning milestone.

### Metadata

- Current focus status.
- Publication dates.
- Content provenance.

### Main structure

1. Identity introduction.
2. Featured evidence.
3. Current focus.
4. Recent work.
5. Selected project/CTF/lab.
6. Archive shortcuts.

### Related content

- About.
- Three to five recent canonical records.
- Active topic pages.

### Navigation controls

- Nine-item primary navigation.
- Featured item links.
- Archive links.
- Footer and contact.

## 2. Content archive

### Purpose

List a complete section or content type for scanning and filtering.

### Required information

- Section title and purpose.
- Archive controls.
- Ordered canonical records.
- Result count or pagination.

### Optional information

- Introductory scope.
- Featured item.
- Category summary.
- Empty or no-result guidance.

### Metadata

- Publication date.
- Content type.
- Topic.
- Status.
- Difficulty or reading time where relevant.

### Main structure

- Purpose summary.
- Filters or category navigation.
- Ordered rows or focused cards.
- Pagination or archive continuation.

### Related content

- Canonical topics.
- Year archive.
- RSS or content feed.

### Navigation controls

- Breadcrumb.
- Section-level navigation.
- Filters.
- Previous/next pagination.

## 3. Category archive

### Purpose

Collect all records in one technical subject.

### Required information

- Category name and definition.
- Matching records.
- Filter context.

### Optional information

- Related concepts.
- Recommended starting record.
- Category-specific learning or methodology note.

### Metadata

- Record count.
- Content type.
- Date and status.

### Main structure

- Topic summary.
- Featured or starting work.
- Archive list.
- Related topics.

### Navigation controls

- Back to section archive.
- Topic navigation.
- Cross-section links.

## 4. Individual writeup

### Purpose

Explain a bounded vulnerability, finding or technical chain.

### Required information

- Title and summary.
- Provenance and authorization.
- Scope and environment.
- Methodology or reproduction.
- Evidence.
- Findings.
- Impact.
- Remediation or defensive lesson.

### Optional information

- Root-cause diagram.
- Request/response evidence.
- Retest status.
- Disclosure timeline.
- Code or PoC with redaction.

### Metadata

- Category and topics.
- Date and update date.
- Disclosure status.
- Evidence level.
- Reproducibility.
- Reading time.
- Environment.

### Main structure

- Abstract.
- Scope and provenance.
- Testing context.
- Findings.
- Reproduction.
- Impact.
- Root cause.
- Remediation.
- Lessons and references.

### Related content

- Labs.
- Research.
- CTF origin.
- Tools.
- Topic pages.

### Navigation controls

- Breadcrumb.
- Table of contents.
- Previous/next writeups.
- Corrections link.

## 5. Research investigation

### Purpose

Document a broader question, active investigation or vulnerability class study.

### Required information

- Research question.
- Scope and authorization.
- Hypothesis.
- Method.
- Evidence and observations.
- Conclusions or open questions.

### Optional information

- Architecture or threat model.
- Active/completed status.
- Timeline.
- Existing work that influenced the investigation.

### Metadata

- Research status.
- Environment.
- Evidence level.
- Topics.
- Start and update dates.
- Disclosure constraints.

### Main structure

- Executive summary.
- Question and assumptions.
- Scope.
- Method and attack surface.
- Findings.
- Root causes.
- Limitations.
- Next steps.
- Derived writeups or labs.

### Related content

- Supporting lab records.
- Writeups derived from findings.
- Tools used.
- Learning entries.

### Navigation controls

- Breadcrumb.
- Active/completed filter.
- Table of contents.
- Linked outputs.

## 6. Lab documentation

### Purpose

Provide controlled, repeatable technical practice.

### Required information

- Lab objective.
- Environment and authorization.
- Setup.
- Hypothesis.
- Procedure.
- Result.
- Defensive lesson.
- Cleanup.

### Optional information

- Prerequisites.
- Difficulty.
- Tools.
- Failed attempts.
- Source or lab reference.

### Metadata

- Environment type.
- Category.
- Difficulty.
- Status.
- Tools.
- Estimated time.

### Main structure

- Purpose.
- Prerequisites.
- Setup.
- Hypothesis.
- Steps and evidence.
- Result.
- Lessons.
- Retention or cleanup.

### Related content

- Concepts.
- CTF challenges.
- Writeups.
- Tools.

### Navigation controls

- Breadcrumb.
- Lab category filters.
- Previous/next lab.

## 7. CTF event

### Purpose

Preserve event context and the complete challenge index.

### Required information

- Event name and date.
- Participation format.
- Team or individual status.
- Ranking or score if verified.
- Challenge index.
- Event summary.

### Optional information

- Event source link.
- Category distribution.
- Personal objective.
- Overall lessons.

### Metadata

- Event date.
- Team or individual.
- Ranking.
- Category list.
- Verified result status.

### Main structure

- Event summary.
- Result block.
- Challenge table.
- Personal approach.
- Lessons.
- Related topics.

### Related content

- Individual challenge pages.
- CTF writeups.
- Tools and learning entries.

### Navigation controls

- Breadcrumb.
- Event archive.
- Event category filters.

## 8. CTF challenge

### Purpose

Explain a specific challenge solve and lessons.

### Required information

- Challenge title.
- Event context.
- Category and difficulty.
- Starting description or safe summary.
- Reconnaissance.
- Solve path.
- Result or flag handling.
- Lessons.

### Optional information

- Failed attempts.
- Tools.
- Time spent.
- Related technique.

### Metadata

- Event.
- Category.
- Difficulty.
- Solve status.
- Tools.
- Date.

### Main structure

- Challenge context.
- Initial hypothesis.
- Reconnaissance.
- Execution.
- Flag or result handling.
- Lessons.
- Related concepts.

### Related content

- Event page.
- Related challenge.
- Lab.
- Canonical writeup.

### Navigation controls

- Event breadcrumb.
- Challenge index.
- Previous/next challenge.

## 9. Project overview

### Purpose

Introduce a project at an engineering level.

### Required information

- Problem statement.
- Motivation.
- Current status.
- Technology summary.
- Project structure.
- Source or live link.

### Optional information

- Screenshots.
- Releases.
- Roadmap.
- Testing summary.
- Known limitations.

### Metadata

- Status.
- Category.
- Start/update date.
- Technologies.
- Repository and release status.

### Main structure

- Overview.
- Architecture summary.
- Security decisions.
- Implementation.
- Testing.
- Lessons.
- Future work.

### Related content

- Tool detail pages.
- Research and writeups.
- Learning milestones.

### Navigation controls

- Breadcrumb.
- Project category archive.
- Repository/source link.

## 10. Individual project

The Individual Project uses the same template as Project Overview but with deeper architecture and implementation sections. It should include a technical diagram or focused screenshot when it improves understanding.

Required extras:

- Data flow.
- Components and dependencies.
- Security boundaries.
- Test strategy.
- Threat model for the tool.
- Known risks.

## 11. Learning dashboard

### Purpose

Provide an overview of active development and future direction.

### Required information

- Current focus.
- Active roadmap.
- Recent journal entries.
- Current milestones.
- Recent completed work.

### Optional information

- Reading list.
- Course status.
- Skills-to-evidence links.

### Metadata

- Status and date.
- Topic count.
- Roadmap progress where meaningful.

### Main structure

- Current focus.
- Active roadmap.
- Latest logs.
- Notes and resources.
- Mistakes/reflections.

### Navigation controls

- Learning subnavigation.
- Topic filters.
- Archive by year.

## 12. Learning journal entry

### Purpose

Record a short technical learning process or reflection.

### Required information

- Date.
- Learning question or goal.
- Work performed.
- Result or lesson.

### Optional information

- Failed attempt.
- Hours or timebox.
- Links to experiments or CTFs.

### Metadata

- Topics.
- Entry type.
- Status.
- Related milestone.

### Main structure

- Context.
- Activity.
- Observation.
- Reflection.
- Next action.

### Related content

- Roadmap milestone.
- Lab or project.
- Canonical topic.

### Navigation controls

- Learning dashboard.
- Journal archive.
- Previous/next entry.

## 13. Technical knowledge note

### Purpose

Explain a stable concept or implementation detail without presenting it as a finding.

### Required information

- Definition or question.
- Mechanism.
- Common misuse or confusion.
- Safe testing or implementation guidance.

### Optional information

- Examples.
- Diagram.
- References.
- Revision history.

### Metadata

- Topic.
- Confidence or review status.
- Updated date.
- Related concepts.

### Main structure

- Definition.
- Trust boundaries or mechanism.
- Testing and defenses.
- Related evidence.
- References.

### Related content

- Writeups.
- Labs.
- CTF solutions.
- Tools.

### Navigation controls

- Topic page.
- Previous/next related concept.
- Breadcrumb.

## 14. Roadmap

### Purpose

Show planned learning or research direction with honest progress.

### Required information

- Goal.
- Scope.
- Milestones.
- Status.
- Evidence for completed milestones.

### Optional information

- Rationale.
- Prerequisites.
- Resources.
- Review date.

### Metadata

- Topic.
- Start and update dates.
- Milestone status.

### Main structure

- Objective.
- Current state.
- Milestones.
- Evidence links.
- Next review.

### Related content

- Learning entries.
- Labs.
- Projects.

### Navigation controls

- Learning dashboard.
- Milestone links.

## 15. Tool detail page

### Purpose

Explain a reusable utility and its safe use.

### Required information

- Tool purpose.
- Installation or usage.
- Inputs and outputs.
- Limitations.
- Source or release link.

### Optional information

- Architecture.
- Tests.
- Examples.
- False positives.
- Roadmap.

### Metadata

- Language/platform.
- Category.
- Version.
- Maintenance status.
- Author-created or reference.

### Main structure

- Summary.
- Scope.
- Usage.
- Output and interpretation.
- Safety and limitations.
- Testing.
- Source.

### Related content

- Parent project.
- Labs or writeups that use it.
- Technical topics.

### Navigation controls

- Tool catalogue.
- Repository link.
- Related project.

## 16. About page

### Purpose

Present the verified professional identity and operating principles.

### Required information

- Identity and location.
- Specialization.
- Research interests.
- Methodology summary.
- Ethics and scope.
- Contact route.

### Optional information

- Education and training.
- Verified achievements.
- Technical stack.
- Selected work.

### Metadata

- Updated date.
- Public profile links.

### Main structure

- Portrait and introduction.
- Research focus.
- Method.
- Development/education.
- Ethics and publication policy.
- Contact and evidence links.

### Navigation controls

- Featured work.
- Research method.
- Primary sections.
- Footer social links.
