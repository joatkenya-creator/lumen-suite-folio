---
target: src/routes/index.tsx
total_score: 21
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 3
timestamp: 2026-08-05T09-10-28Z
slug: src-routes-index-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3/4 | No scroll-spy active nav state; marquee has no pause-on-hover |
| 2 | Match System / Real World | 3/4 | "Concept" badge unclear; WhatsApp timestamp hardcoded |
| 3 | User Control and Freedom | 2/4 | Form auto-triggers WhatsApp popup without user opt-in |
| 4 | Consistency and Standards | 3/4 | About bypasses SectionHeader; two different phone numbers in same page |
| 5 | Error Prevention | 2/4 | Browser-native validation clashes with dark form; p4.jpg shared by two concept cards |
| 6 | Recognition Rather Than Recall | 3/4 | Hero metric badges cite no source; "Concept" has no icon vs "● Live" |
| 7 | Flexibility and Efficiency | n/a | Persuade surface |
| 8 | Aesthetic and Minimalist Design | 2/4 | 10 focal points in hero; CTABanner interrupts evidence flow; section order suboptimal |
| 9 | Error Recovery | 3/4 | sendFailed state excellent; success screen handles partial email failure |
| 10 | Help and Documentation | n/a | Marketing surface |
| Total | | 21/32 | Acceptable (66%) |

## Design Specificity Verdict

Live client proof (joatkenya.com, nyamnscram.com, schoolmate.co.ke) is unfakeable and owned. Visual language (glassmorphism, blue-purple-cyan, dark bg, floating badges) is interchangeable SaaS/agency template aesthetic.

Detector: 9 advisory design-system-font-size findings. 5 false positives (browser mockup chrome 11px, floating badge sub-labels 10px, WhatsApp widget timestamp 10px). 4 genuine: hero stat labels text-[11px] (line 493), portfolio card industry/status/feature badges text-[11px] (lines 852, 855, 868).

## Priority Issues

[P0] Two different phone numbers: sidebar shows +254 142 378 150, all WhatsApp links use +254748176338. Operational trust failure.

[P1] Form auto-triggers window.open() to WhatsApp on submit without user consent. Success screen already has voluntary WhatsApp CTA — route all users there instead.

[P1] p4.jpg shared by MedCare Clinic and TechVentures concept cards. Same stock image in two "different" projects destroys portfolio credibility for skeptical visitors.

[P1] Process section placed after Pricing. Visitors see price before understanding what quality they are buying. Swap order: Process before Pricing.

[P2] "Joat Kenya" in ClientLogos — agency lists itself as its own client. Remove from CLIENTS array; replace with Amares Big Planet or keep 4 real client names.

## Persona Red Flags

Jordan: submits form, popup blocked silently, doesn't know to check WhatsApp, waits 24h for email that may or may not have sent.
Riley: finds Joat Kenya listed as own client in marquee; finds MedCare Clinic and TechVentures share the same stock photo; finds two different phone numbers — doesn't convert.
Casey: primary fast-path (WhatsApp card atop stacked mobile sidebar) works correctly. BackToTop/WhatsApp FAB overlap on iPhone SE heights is minor.

## Minor Observations

- Hero badge year "2026" is hardcoded; will go stale in 2027.
- Add-on service cards have no CTA — dead ends.
- Mobile nav panel rendered as div, not nav element.
- animate-ping on hero badge ignores prefers-reduced-motion.
- 5 detector false positives should be suppressed via .impeccable/critique/ignore.md.
