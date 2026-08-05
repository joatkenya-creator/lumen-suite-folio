---
target: src/routes/index.tsx
total_score: 22
max_score: 32
na_heuristics: 7,10
p0_count: 1
p1_count: 2
timestamp: 2026-08-05T08-27-51Z
slug: src-routes-index-tsx
---
## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Scroll progress, FAQ chevrons, "Sending…" state, animated success are solid. No inline field validation; error surfaces only after submission. |
| 2 | Match Between System / Real World | 3 | Plain language throughout. USD pricing only — the primary Kenya market thinks in KES; no conversion context or M-Pesa mention in pricing/contact. |
| 3 | User Control and Freedom | 3 | "Send another request" reset, dismissable WhatsApp widget, FAQ toggleable both ways. WhatsApp `window.open` fires unconditionally — corporate popup blockers can trap the user in a dead state. |
| 4 | Consistency and Standards | 3 | Button shapes, color usage, section rhythm all consistent. `MapPin` contact item links to `href="#"` (dead). Footer service links all resolve to `#services` rather than section sub-anchors — forgivable but mildly misleading. |
| 5 | Error Prevention | 2 | Browser-native `required` only. No inline email/phone format validation. No min-length constraint on textarea. Form always reaches success state regardless of whether Web3Forms POST or WhatsApp popup succeeded. |
| 6 | Recognition Rather Than Recall | 4 | Persistent nav anchors, marquee client names, pricing features listed inline, FAQ explicit, "What happens next?" panel in contact. The site eliminates recall demands. Genuinely excellent. |
| 7 | Flexibility and Efficiency of Use | n/a | Persuade surface — marketing landing page, not a task-completion tool. |
| 8 | Aesthetic and Minimalist Design | 2 | Glass + gradient-orb + animated-grid language applied uniformly from hero to footer with zero tonal variation. 14 service cards, 11 portfolio cards (on "All"), 9 Why-Us cards, 7 process steps, 7 FAQ items — every section at the same visual weight. No quiet section before the CTA to create urgency contrast. |
| 9 | Error Recovery | 2 | `emailError` yellow footnote on success screen is an improvement but arrives after the action. Full fetch failure (network down) still shows "Request Received!" and fires no fallback UI. No field-level validation messages. |
| 10 | Help and Documentation | n/a | Persuade surface. FAQ (7 items) is the functional equivalent and is comprehensive; "Ask Us Directly" escape hatch at FAQ bottom is exactly right. |
| **Total** | | **22/32** | **Acceptable (upper bound — 68.75%, approaching Good)** |

## Design Specificity Verdict

**Method: dual-agent (A: af7f98ebf8f1bd16c · B: a2abb4e55c5ea85e8)**

**LLM assessment (Assessment A):** The bones are specific — real portfolio screenshots with live URLs, M-Pesa in Schoolmate, Telegram alerts in Nyam & Scram, the WhatsApp brief pre-fill flow, a Kenyan phone number, and a real email. These are not template placeholders. However, approximately 60% of the page's copy reads as generic agency boilerplate: "We create modern websites, AI-powered solutions, and digital experiences that help businesses across every industry grow online" (hero sub), "Lightning Fast / SEO Ready / Fully Responsive / Secure & Safe / Premium Design / Built to Scale / AI Ready / Affordable / Reliable Support" (Why-Us grid), "Crafted with care · Built for performance · Designed to convert" (footer). These nine Why-Us claims are indistinguishable from any competitor. The visual system — glassmorphism, blue-purple gradient, animated stat counters — is the current SaaS agency template with strong execution but no signature differentiation.

**Deterministic scan (Assessment B):** 11 findings, all `design-system-font-size` (advisory severity), all in `src/routes/index.tsx`. Two sizes appear: `10px` (5 occurrences — lines 334, 376, 392, 408, 1695) and `11px` (6 occurrences — lines 303, 514, 848, 851, 864, 876).

- **Lines 303, 334, 376, 392, 408 (browser mockup interior):** Decorative placeholder text inside the simulated browser window in the hero. Intentional — this is a miniaturized UI demo, not real content. Advisory is a false positive here.
- **Line 514 (hero stat strip labels):** `text-[11px] uppercase tracking-widest text-white/45` — "Websites Built," "Happy Clients," etc. At 11px and 45% white opacity on #0B0F19 this likely fails WCAG AA contrast (≈2–3:1 vs 4.5:1 required). Real finding.
- **Lines 848, 851, 864, 876 (portfolio card chips):** Industry and "Live/Demo" badge labels at `text-[11px]`. These are functional content labels, not decoration. Should use `text-xs` (12px) from DESIGN.md. Real finding — minor.
- **Line 1695 (WhatsApp widget "Just now" timestamp):** Decorative chat timestamp inside the widget popup. Intentional micro-label. False positive.

**Agreement:** Both assessments flag visual hierarchy issues. The detector caught the 11px contrast issue in the hero stat strip that Assessment A noted obliquely ("labels at `text-white/45` will fail contrast on most Android browsers").

## Overall Impression

The technical infrastructure is genuinely strong: real portfolio, working WhatsApp-form integration, accessible form fields, passive scroll listeners, `aria-expanded` on interactive components. The score jumped from 14/28 → 22/32 (50% → 69%) across the fixing sessions. What remains is a content and hierarchy problem: too much at equal visual weight, a form that silently accepts failure as success, and copy that could belong to any agency on earth outside the specific portfolio cards. The single biggest opportunity is a quiet section before the CTA — something that strips away the chrome and states one specific claim the agency can prove.

## What's Working

**1. WhatsApp-form brief composition.** The form composes a pre-filled, structured WhatsApp message from all 8 field values and fires it unconditionally on submit. This is not a stock pattern — it pre-qualifies leads before the first human exchange and removes the "we'll call you back" friction point entirely. Combined with the "What happens next?" 4-step panel, this is the most product-specific feature on the page.

**2. Real live portfolio with attributable projects.** Five projects (Joat Kenya, The Estate Edit, School Mate, Nyam & Scram, Amares Big Planet) with live URLs, real tech stacks (M-Pesa, Telegram, Node.js), and actual screenshots. This is the credibility floor that separates the site from pure-template agency sites in the same category.

**3. Accessibility implementation is substantive.** `aria-expanded` on FAQ, nav toggle, and WhatsApp widget; `htmlFor`/`id` on all form fields; passive scroll listeners; `loading="lazy"` on images; `rel="noopener noreferrer"` throughout. These are production-grade details, not cosmetic checkbox-ticking.

## Priority Issues

**[P0] Form success state is unconditional — leads can be silently lost**
- **What:** `setSent(true)` is called after the try/catch block with no condition. A network failure (full fetch exception) sets `emailError(true)` but still reaches `setSent(true)`. If a popup blocker also prevents `window.open`, neither the email nor WhatsApp channel received the lead — yet the user sees "Request Received!" and walks away satisfied.
- **Why it matters:** This is the primary conversion mechanism. A silently dropped lead is worse than a visible error, because the agency also believes the lead was captured (no email, no WhatsApp). Double data loss.
- **Fix:** Guard `setSent(true)` on WhatsApp success. Use `window.open` return value (returns null if blocked) or wrap in a try with a fallback visible error state: "We couldn't reach WhatsApp — please email us directly at joatkenya120@gmail.com."
- **Suggested command:** `/impeccable harden`

**[P1] Stats (200+, 150+, 8+, 15+) repeated in three separate locations**
- **What:** Hero animated stat grid, About section animated stat grid, and the browser mockup mini-strip inside the hero all display the same four figures. A visitor who notices this will question the precision of claims that are already aspirational.
- **Why it matters:** Credibility — this is the trust deficit that the removal of fabricated testimonials was meant to address. Repeating unverifiable stats three times in one scroll amplifies the problem rather than solving it.
- **Fix:** Remove the stat strip from the browser mockup (it's decorative anyway) and remove the About stat grid (the hero already anchors these). Let the About section carry proof through portfolio callouts instead.
- **Suggested command:** `/impeccable distill`

**[P1] All pricing in USD with no KES context, no M-Pesa mention**
- **What:** Every pricing figure ($800, $2,500, Custom) is in USD. M-Pesa — the dominant payment channel for Kenyan SMEs — appears once in a portfolio tag. The contact form has no payment method field. BUDGET_OPTIONS are in USD.
- **Why it matters:** The primary conversion target is Kenyan businesses. "$800" requires a mental division by 130 (current exchange rate) to get KES 104,000 — a sum that feels enormous without context. This is the single most likely cause of qualified visitors bouncing without contacting.
- **Fix:** Add a one-line note under the pricing table: "Equivalent from approx. KES 104,000 · Payment via M-Pesa, bank transfer, or Stripe." Add "M-Pesa" to the BUDGET_OPTIONS context or to the contact panel.
- **Suggested command:** `/impeccable clarify`

**[P2] Visual noise is unbroken — no tonal respite before the CTA**
- **What:** The glassmorphism + gradient orb + animated grid pattern applies uniformly from hero to footer. The CTABanner, WhyChooseUs, Process, and FAQ sections all carry the same visual density as the Hero. There is no minimal/white section to create contrast and draw attention to the conversion zone.
- **Why it matters:** Without tonal hierarchy, there is no emphasis. A first-time visitor cannot identify which 2–3 claims Joat Kenya makes better than competitors — everything is equally highlighted. The contrast before the CTA is what makes the CTA land.
- **Fix:** Strip the CTABanner to a near-minimal section: remove the grid overlay and gradient border lines, use larger type, and make white space do the work. Or create a single "quiet" between Process and FAQ.
- **Suggested command:** `/impeccable quieter`

**[P2] Demo portfolio uses recycled placeholder images**
- **What:** `p3.jpg` appears under "Bright Academy" (Education) and "StyleHaven" (E-Commerce). `p4.jpg` appears under "MedCare Clinic" (Healthcare) and "TechVentures" (Technology). A client filtering by industry will see the same image under two different project names.
- **Why it matters:** This is the most visible trust signal failure for anyone doing due diligence. If the agency has built 200+ websites, why are the demo thumbnails duplicated?
- **Fix:** Commission or generate 4 unique placeholder screenshots for these demo entries, or replace them with real client work. Alternatively, reduce demo count to match available unique images.
- **Suggested command:** `/impeccable polish` (once assets are provided)

## Persona Red Flags

**Jordan (Skeptical First-Timer / due-diligence buyer):**
- Sees "200+ websites built" in three locations — the hero, the About section, and inside the hero browser mockup — and questions precision.
- Filters portfolio to "E-Commerce" → sees StyleHaven. Filters to "Education" → sees Bright Academy. Both use the same `p3.jpg` image. Exits.
- FAQ covers cost and timeline but not "can I speak to a past client?" or "are you a registered business?" — the two questions a cautious buyer will have before signing any contract.
- No visible privacy policy link in the contact form or footer. GDPR/data handling not mentioned.

**Riley (Kenyan Business Owner, project-specific):**
- Sees "$800 starting from" with no KES equivalent. Has to mentally convert at ~130 KES/USD = KES 104,000. For a small Nairobi business, this sounds steep without context.
- Hero stat labels at `text-[11px] text-white/45` fail WCAG contrast on typical Android devices — numbers visible, labels ("Websites Built") not.
- WhatsApp is preferred channel but requires either filling the 8-field form or finding the sticky widget. A direct "WhatsApp us now" link above the form would convert better.
- Church and NGO listed as services; "NGOs & Churches" filter in portfolio shows zero results. If Riley runs an NGO, this is misleading.

**Casey (Quick-Scanner, Mobile):**
- Primary CTA in Hero is "View Portfolio" (gradient, first button) not "Get Free Quote." A scanner who wants to hire immediately has to find the secondary glass button.
- Pricing section is the 6th scroll section. No urgency signal ("Only 2 spots left this quarter," "Responding to briefs for 48h") appears between the hero and pricing to justify the scroll.
- Touch targets in portfolio filter tabs are adequate (px-4 py-2) but on the narrowest phones the horizontal scroll is the only option — no visual affordance (fade or arrow) indicates the filter row is scrollable.

## Minor Observations

- `MapPin` contact card links to `href="#"` — dead link among real email/phone links. Should either link to a Google Maps location or remove the href.
- CTABanner has no `id` — cannot be anchor-linked. Add `id="cta"` or similar for future campaign targeting.
- Hero stat strip at `text-[11px] text-white/45` is below WCAG AA contrast threshold (failing on dark background). Detected by Assessment B at line 514.
- Portfolio chip labels at `text-[11px]` (lines 848, 851, 864, 876) are functional content below the DESIGN.md type ramp minimum. Use `text-xs` (12px) to align with the label scale.
- The browser mockup interior (lines 303, 334, 376, 392, 408) and WhatsApp widget timestamp (line 1695) also trigger `design-system-font-size` findings but are intentional decoration — appropriate to add to `.impeccable/critique/ignore.md`.
- No privacy policy link anywhere on the page or in the footer. For a form that collects name, company, email, phone, and WhatsApp data, this is a regulatory gap for any EU/UK traffic.

## Questions to Consider

1. **The WhatsApp form pre-fill is the most specific and effective feature on the page — why is it hidden behind an 8-field form rather than being the hero's primary action?** If WhatsApp converts faster than email, what would happen to your lead volume if the hero's primary button said "Message us on WhatsApp" and opened a pre-filled starter chat immediately?

2. **You have 5 real live client projects. Could one of them provide a named quote, a business metric, or a before/after screenshot?** A single real testimonial ("School Mate now has 400 active subscribers — Joat Kenya built the entire payment flow in 3 weeks" — attributed to a named person) would do more for trust than 11 portfolio cards combined.

3. **Is the target a Kenyan SME, Kenyan diaspora, or global client?** USD pricing, "Available Worldwide · Remote" positioning, and English-only copy say global. M-Pesa in one portfolio tag, the Nairobi phone number, and the Church/NGO industry categories say Kenya. These are different audiences who need different confidence signals. Which one gets the homepage?
