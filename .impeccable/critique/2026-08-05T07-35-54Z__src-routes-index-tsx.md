---
target: src/routes/index.tsx
total_score: 14
max_score: 28
na_heuristics: 7,10
p0_count: 2
p1_count: 2
timestamp: 2026-08-05T07-35-54Z
slug: src-routes-index-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Form shows "Sending…" but fires setSent(true) unconditionally — success screen shown even on complete failure |
| 2 | Match System / Real World | 3 | Clear language throughout; "Project Brief" is agency jargon that may confuse first-timers |
| 3 | User Control and Freedom | 2 | Testimonial carousel has no back button; blog cards link to href="#", stranding the user |
| 4 | Consistency and Standards | 1 | Footer logo shows "L" (Lumen Studio residue); nav omits 4 of 12 sections; select fields lack blank defaults |
| 5 | Error Prevention | 1 | Web3Forms key is literal placeholder string; budget dropdown defaults to < $500 (below minimum price) |
| 6 | Recognition Rather Than Recall | 3 | Filter tabs, pricing tiers, and process steps are all visible; blog dead links are the exception |
| 7 | Flexibility and Efficiency | n/a | Persuade surface |
| 8 | Aesthetic and Minimalist Design | 1 | Gradient-text on every h2; 14 instances of "Get Free Quote"; 3 competing fixed corner elements |
| 9 | Error Recovery | 1 | Catch block is fail-silently; no error state; user sees success on failure |
| 10 | Help and Documentation | n/a | Persuade surface |

Total: 14/28 — Acceptable (lower bound, 50%)

## Priority Issues

[P0] Contact form silently drops every lead — Web3Forms placeholder key, silent catch, unconditional setSent(true)
[P0] Footer logo shows "L" — leftover from Lumen Studio
[P1] Blog section — four articles, all dead links to href="#"
[P1] All five testimonials fabricated, don't match any real portfolio client
[P2] Client logo marquee contains entirely fictional company names
[P2] Visual system at maximum saturation — gradient-text on every h2 undercuts hierarchy
