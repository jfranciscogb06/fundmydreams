# FundMyDreams
Run `python3 -m http.server 8000` from the repository root and open http://localhost:8000. No build is required. Serve over HTTP so the bundled PDF.js modules can load. Google Fonts supplies the typefaces.

Start with a name, a LinkedIn URL, a PDF or TXT résumé, or skip the profile. A URL only supplies a name. Background text and interests rank example ideas locally using keyword rules. No LinkedIn API, generative model or remote profile processing is involved.

Results separate six fictional awards per scenario from a US-heavy directory of 52 unverified program leads. Sponsor links are starting points, sometimes to a general homepage. No claim is made about open applications, eligibility, or current terms. Sample amounts and deadlines never populate real program entries. Enter whole-dollar expense estimates to cap the illustrative coverage. The lower conflicting travel award is excluded.

Save dream stores preferences, goal, budget, selected sample awards, edits and reminders in localStorage for this browser origin. Text entered into drafts may be personal. Delete saved plans from Saved dreams. Save changes explicitly. Adding or removing a deadline also saves the plan. For notifications, enter a sponsor-confirmed date, download Calendar and import the ICS file. It requests a one-week warning. Calendar settings determine delivery. Imported events must be managed separately. No background service or email delivery.

Run `node smoke.cjs` to exercise the inline script against a mock DOM. Browser layout, PDF parsing and calendar client behavior need separate testing.

PDF.js files are distributed under the license in `LICENSE.pdfjs`.

## Proposed live API (not implemented)
POST /v1/matches accepts goal {description, category, destination, dates, currency, expenses[{category,requestedMinor}]}, facts[{key,value,origin,confirmed}], and existingAwards[]. Extract facts locally from pasted text or résumé, request confirmation, discard raw text. Only use LinkedIn through explicit consent and approved API scopes. Never fetch a submitted URL. Keep anonymous sessions ephemeral and omit request bodies from logs.

Version opportunities by sponsor and cycle. Require official URL, source excerpt per rule, reviewer, checkedAt, expiresAt, deadline with timezone, currency, total cap, eligible expense caps, exclusions and combination policy. Quarantine changed or ambiguous records for review. Suppress stale, expired or unsourced awards.

Return {asOf, matches[], questions[], scenarios[], awardedMinor}. Each match includes source metadata, deadline, rule evaluations with fact references and evidence, missing facts, conflicts and expense allocations. AI can rank by relevance but cannot certify eligibility. Evaluate each requirement as supported, contradicted or unknown. Exclude contradictions, ask the most consequential missing question first, and keep unknowns conditional. Return an empty list when nothing is supported.

Allocate integer minor units within requested costs and award caps, deduplicating awards across expenses. Keep incompatible and unknown combinations in separate scenarios. Never sum scenarios or currencies. Count only documented awards toward awardedMinor. Test closed cycles, incomplete profiles, overlapping expenses, and mutually exclusive stipends before enabling live results.
