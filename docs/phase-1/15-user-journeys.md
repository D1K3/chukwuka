# 15 — User Journeys

**Phase:** 1 — Information Architecture  
**Status:** Specification only; no implementation

## Journey A — Recruiter

### Entry point

- Search engine result for Dev_Chukwuka.
- Social-profile link.
- Direct `/about/` route.

### Objective

Understand relevant experience, technical direction and evidence of professional capability.

### Path

1. Land on Home or About.
2. Read the identity statement and specialization.
3. Open Featured writeups or Projects.
4. Inspect one complete writeup and one engineering project.
5. Review Learning or CTF evidence for consistency.
6. Follow contact route.

### Relevant pages

- Home.
- About.
- Featured writeups.
- Projects.
- CTF event overview.
- Learning roadmap.

### Expected actions

- Scan dates and status metadata.
- Open a deep work example.
- Inspect GitHub or source link where available.
- Verify the researcher's location and professional identity.
- Find contact or professional profile links.

### Successful outcome

The recruiter can identify a plausible area of capability, see a complete technical artifact and understand that no unsupported claims or inflated metrics are required to evaluate the person.

## Journey B — Security Researcher

### Entry point

- Search for a specific vulnerability or protocol.
- Topic page.
- Direct writeup link.

### Objective

Evaluate technical method, reproducibility and evidence.

### Path

1. Open the writeup or research investigation.
2. Review scope, evidence level and authorization metadata.
3. Inspect methodology and findings.
4. Follow the exact request, code or lab reproduction.
5. Open related technical topics and tools.
6. Review references and related writeups.

### Relevant pages

- Writeups.
- Research investigations.
- Labs.
- Tools.
- Topic pages.

### Expected actions

- Compare root cause and impact.
- Inspect PoC or redacted evidence.
- Check retest and disclosure status.
- Follow previous/next work in the same series.

### Successful outcome

The visitor can verify the reasoning and reuse a correct, bounded lesson without needing to reinterpret marketing language.

## Journey C — Beginner Learner

### Entry point

- Learning or topic page.
- Search for a basic concept.
- CTF challenge page.

### Objective

Learn the concept and understand how to practice it safely.

### Path

1. Enter through Learning or a canonical topic.
2. Open a roadmap or technical note.
3. Follow prerequisites and linked labs.
4. Inspect one guided lab.
5. Read the explanation and reflection.
6. Explore a related CTF challenge or writeup.

### Relevant pages

- Learning dashboard.
- Learning notes.
- Roadmap.
- Labs.
- Topic pages.
- CTF challenges.

### Expected actions

- Follow prerequisites.
- Understand the lab environment.
- Compare an initial hypothesis with the result.
- Copy commands only where safe and appropriate.
- Record or revisit the learning milestone.

### Successful outcome

The beginner understands the concept, where to practice and the difference between a successful exercise and an unsupported security claim.

## Journey D — Experienced Practitioner

### Entry point

- Search for a tool or experimental finding.
- Research index.
- Tool catalogue.

### Objective

Find reproducible technical material and assess implementation quality.

### Path

1. Search or filter by topic and content type.
2. Open a research investigation or tool.
3. Inspect architecture, setup and limitations.
4. Follow source, release and test evidence.
5. Open a related lab or writeup.
6. Inspect the article's revision or verification status.

### Relevant pages

- Research.
- Tools.
- Projects.
- Labs.
- Writeups.

### Expected actions

- Evaluate assumptions and coverage.
- Compare tool behavior to a manual test.
- Reproduce a documented method.
- Check known false positives and excluded scope.
- Follow a project repository.

### Successful outcome

The practitioner finds a useful or reproducible artifact and can judge whether it merits adoption or further testing.

## Journey E — CTF Participant

### Entry point

- CTF archive.
- Challenge search.
- Event link.

### Objective

Find an event or challenge, understand the solve, and transfer the technique to similar problems.

### Path

1. Open CTF overview.
2. Filter by event, category or difficulty.
3. Open an event summary.
4. Select a challenge record.
5. Read reconnaissance and solve reasoning.
6. Follow related lab or technical topic.

### Relevant pages

- CTF overview.
- Event page.
- Challenge page.
- CTF category archive.
- Related writeup or lab.

### Expected actions

- Compare team and individual participation.
- Inspect failed attempts and successful clues.
- Learn tools and commands.
- Follow a reusable technical concept.
- Check whether the event result is verified.

### Successful outcome

The participant understands the solve and can reuse the reasoning without relying on a copied flag or unexplained final answer.

## Journey F — Open-source Developer

### Entry point

- Project card or repository result.
- Tool page.
- Search for a utility purpose.

### Objective

Evaluate implementation, security decisions and suitability for contribution or reuse.

### Path

1. Open the project overview.
2. Review problem statement and architecture.
3. Inspect technology choices and security considerations.
4. Open implementation or repository.
5. Review tests and known limitations.
6. Follow the project roadmap or tool documentation.

### Relevant pages

- Projects.
- Individual project overview.
- Tool detail page.
- Learning or research context.

### Expected actions

- Inspect source and release status.
- Understand dependencies and data flow.
- Review testing and security tradeoffs.
- Identify a legitimate contribution area.
- Return to contact or source controls.

### Successful outcome

The developer understands what the project solves, how it works and where it is safe or appropriate to participate.

## Journey quality rules

Each journey must end in one of these outcomes:

- Evidence inspected.
- Concept understood.
- Reproduction attempted or bounded.
- Project source inspected.
- Professional context verified.
- Contact or next content reached.

A journey that only loops between category cards is incomplete.
