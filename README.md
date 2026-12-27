# FundMyDreams
Run `python3 -m http.server 8000` from the repository root and open http://localhost:8000. No build is required. Alternatively, extract the full archive and open index.html in current Chrome. Keep both .local.js files beside it. Google Fonts supplies the typefaces.

Start with a name, a LinkedIn URL, a PDF or TXT résumé, or skip the profile. A URL suggests an editable name based on its slug. It does not retrieve career history. Use Paste LinkedIn text for the About and Experience sections or choose a LinkedIn profile PDF. Review profile lets you correct text and the suggested name before continuing.

PDF and TXT files up to 8 MB are read in this tab, up to 20 PDF pages and 25,000 retained characters. Locked documents require an unlocked copy. Image-only scans need OCR before import. Column order and name detection can be imperfect. The file URL fallback uses PDF.js on the main thread. The two local scripts are classic-script adaptations of the bundled 5.6.205 modules with the final ESM exports removed, import.meta.url replaced by document.baseURI, and each wrapped in a strict function. The standard HTTP path still uses the original modules and worker.

 Background text and interests rank example ideas locally using keyword rules. No LinkedIn API, generative model or remote profile processing is involved.

Results show one category-filtered list from 52 unverified program leads. Sponsor links sometimes point to a general homepage. Check terms and current availability directly. No award amounts or dates are assumed. The budget is optional. Select a program to edit its full email or application inline. Save draft stores the dream and edits locally. Old simulated award selections are ignored when reopening earlier plans.

Save dream stores preferences, goal, budget, bookmarked programs, edits and reminders in localStorage for this browser origin. Text entered into drafts may be personal. Delete saved plans from Saved dreams. Save changes explicitly. Adding or removing a deadline also saves the plan. For notifications, enter a sponsor-confirmed date, download Calendar and import the ICS file. It requests a one-week warning. Calendar settings determine delivery. Imported events must be managed separately. No background service or email delivery.

Run `node smoke.cjs` to exercise the inline script against a mock DOM. Browser layout, PDF parsing and calendar client behavior need separate testing.

PDF.js files are distributed under the license in `LICENSE.pdfjs`.

## Proposed live API (not implemented)
POST /v1/matches accepts goal {description, category, destination, dates, currency, expenses[{category,requestedMinor}]}, facts[{key,value,origin,confirmed}], and existingAwards[]. Extract facts locally from pasted text or résumé, request confirmation, discard raw text. Only use LinkedIn through explicit consent and approved API scopes. Never fetch a submitted URL. Keep anonymous sessions ephemeral and omit request bodies from logs.

Version opportunities by sponsor and cycle. Require official URL, source excerpt per rule, reviewer, checkedAt, expiresAt, deadline with timezone, currency, total cap, eligible expense caps, exclusions and combination policy. Quarantine changed or ambiguous records for review. Suppress stale, expired or unsourced awards.

Return {asOf, matches[], questions[], scenarios[], awardedMinor}. Each match includes source metadata, deadline, rule evaluations with fact references and evidence, missing facts, conflicts and expense allocations. AI can rank by relevance but cannot certify eligibility. Evaluate each requirement as supported, contradicted or unknown. Exclude contradictions, ask the most consequential missing question first, and keep unknowns conditional. Return an empty list when nothing is supported.

Allocate integer minor units within requested costs and award caps, deduplicating awards across expenses. Keep incompatible and unknown combinations in separate scenarios. Never sum scenarios or currencies. Count only documented awards toward awardedMinor. Test closed cycles, incomplete profiles, overlapping expenses, and mutually exclusive stipends before enabling live results.
