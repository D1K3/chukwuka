# 24 — Technical Writing and Evidence Standard

**Phase:** 1 — Content Architecture
**Status:** Consolidated specification

## 1. General standard

Technical articles explain question, method, evidence and conclusion. They do not substitute polished prose for reproducible proof.

Every factual claim should have:

- a visible source or experiment;
- a verification state;
- scope and limitation;
- a link to the underlying evidence when permitted.

## 2. Evidence categories

- `verified`: supported by reproducible evidence;
- `reproduced`: repeated in an authorized controlled environment;
- `observed`: seen but not fully reproduced;
- `partial`: incomplete evidence or scope;
- `in-progress`: actively being investigated;
- `theoretical`: explanatory reasoning not empirically tested;
- `not-verified`: known unknown or awaiting evidence.

## 3. Author voice

Use direct and specific language. Explain confidence instead of implying certainty. A lab is labeled as a lab. A CTF result is labeled as a competition solve. A learning entry is labeled as learning practice.

## 4. Evidence formatting

- screenshots receive context captions and alternative text;
- requests/responses are redacted and explained;
- commands show environment and purpose;
- code is reproducible and safe;
- diagrams show assumptions and trust boundaries;
- source links identify organization/date/context.

## 5. Impact and severity

Do not state impact beyond demonstrated evidence. CVSS, CWE and OWASP classifications support evidence but do not replace it.

## 6. Revision discipline

A correction must identify the changed claim and reason. A replacement record uses `supersedes`. An outdated finding may remain public with a visible warning or become redacted/archived.

## 7. Confidence statements

Use explicit phrases such as:

- “Observed”;
- “Reproduced in [approved environment]”;
- “The exact root cause could not be confirmed”;
- “This does not demonstrate real-world impact.”

Never use fear, hype or fabricated metrics.