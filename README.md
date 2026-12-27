# FundMyDreams
Run `python3 -m http.server 8000` from the repository root and open http://localhost:8000. No build is required. Serve over HTTP so the bundled PDF.js modules can load. Google Fonts supplies the typefaces.

The animated demo includes profile or goal entry, local PDF and TXT parsing, three preference questions, a sample shortlist and editable email drafts. Awards and deadlines are fictional. LinkedIn links provide only a name. There is no live profile lookup, funding API or email delivery. PDF.js files are distributed under the license in `LICENSE.pdfjs`.

## Proposed live API (not implemented)
POST /v1/matches accepts goal {description, category, destination, dates, currency, expenses[{category,requestedMinor}]}, facts[{key,value,origin,confirmed}], and existingAwards[]. Extract facts locally from pasted text or résumé, request confirmation, discard raw text. Only use LinkedIn through explicit consent and approved API scopes. Never fetch a submitted URL. Keep anonymous sessions ephemeral and omit request bodies from logs.

Version opportunities by sponsor and cycle. Require official URL, source excerpt per rule, reviewer, checkedAt, expiresAt, deadline with timezone, currency, total cap, eligible expense caps, exclusions and combination policy. Quarantine changed or ambiguous records for review. Suppress stale, expired or unsourced awards.

Return {asOf, matches[], questions[], scenarios[], awardedMinor}. Each match includes source metadata, deadline, rule evaluations with fact references and evidence, missing facts, conflicts and expense allocations. AI can rank by relevance but cannot certify eligibility. Evaluate each requirement as supported, contradicted or unknown. Exclude contradictions, ask the most consequential missing question first, and keep unknowns conditional. Return an empty list when nothing is supported.

Allocate integer minor units within requested costs and award caps, deduplicating awards across expenses. Keep incompatible and unknown combinations in separate scenarios. Never sum scenarios or currencies. Count only documented awards toward awardedMinor. Test closed cycles, incomplete profiles, overlapping expenses, and mutually exclusive stipends before enabling live results.
