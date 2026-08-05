---
name: Joat Kenya Craft Smith
description: Full-service web design agency — websites that grow businesses
colors:
  bg-abyss: "#0B0F19"
  surface-glass: "oklch(0.18 0.03 265)"
  surface-muted: "oklch(0.22 0.03 265)"
  signal-blue: "#2563EB"
  veil-purple: "#7C3AED"
  horizon-cyan: "#06B6D4"
  text-white: "#FFFFFF"
  text-muted: "oklch(0.72 0.03 250)"
  border-frost: "oklch(1 0 0 / 8%)"
typography:
  display:
    fontFamily: "'Space Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Space Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Space Grotesk', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.1em"
rounded:
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  full: "9999px"
spacing:
  section-y: "6rem"
  section-y-lg: "8rem"
  container-x: "1rem"
  container-x-sm: "1.5rem"
components:
  button-primary:
    backgroundColor: "linear-gradient(135deg, #2563EB, #7C3AED)"
    textColor: "{colors.text-white}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "linear-gradient(135deg, #2563EB, #7C3AED)"
    textColor: "{colors.text-white}"
  button-ghost:
    backgroundColor: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))"
    textColor: "{colors.text-white}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
  chip-filter:
    backgroundColor: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
  chip-filter-active:
    backgroundColor: "linear-gradient(135deg, #2563EB, #7C3AED)"
    textColor: "{colors.text-white}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
---

# Design System: Joat Kenya Craft Smith

## Overview

**Creative North Star: "The Signal Tower"**

Joat Kenya Craft Smith exists in the upper atmosphere — authoritative, luminous, and deliberately above the noise. The visual world is built on deep space, deliberate restraint, and a precise spectrum of light: three accent colors that feel earned, not decorative. The system projects readiness and capability without shouting. Every element contributes to a gravitational pull that draws the visitor downward and toward conversion.

The surface character is glass over void. Cards, containers, and interactive elements read as frosted panels floating above the abyss background, separated by calibrated glow rather than opaque boundaries. Gradients are directional — always flowing blue-to-purple or the full tri-stop blue-purple-cyan — and appear only on elements that carry action or signal premium status. Static surfaces remain flat and glassmorphic; decoration is reserved for moments of agency.

The overall feeling is refined confidence. The system actively resists the temptation to oversaturate or over-animate: every glow, every gradient exists because it earns its screen real estate. This is a beacon, not a fireworks display.

**Key Characteristics:**
- Deep space foundation with a controlled luminous horizon
- Glassmorphism for surfaces; gradient reserved for action and identity
- Tri-color brand spectrum used only where it earns its place
- Pill shapes for CTAs, soft rounds for containers, no hard corners
- Motion that breathes, not performs

## Colors

A three-accent spectrum on a single deep field — Signal Blue anchors authority, Veil Purple carries energy and mystery, and Horizon Cyan sparks the periphery.

### Primary
- **Signal Blue** (`#2563EB`): The primary action color. Used on gradient-brand CTAs, the logo tile, icon accent fills, scrollbar gradient start, and the dominant stop in the brand gradient. Signals trust, direction, and authority.
- **Veil Purple** (`#7C3AED`): The ambient charge. Dominant in glow shadows, gradient endpoints for primary CTAs, and section-level glow overlays. Creates the sense of latent energy behind the surface.

### Tertiary
- **Horizon Cyan** (`#06B6D4`): The far signal. Used as the terminal stop in the tri-stop brand gradient and as a spark color for secondary metric badges and the selection highlight. Never used alone on interactive elements.

### Neutral
- **Abyss Navy** (`#0B0F19`): The page background. A dark blue-navy with a faint 265° hue, preventing the background from reading as pure black. It absorbs ambient color from the mesh gradients.
- **Glass Surface** (`oklch(0.18 0.03 265)`): The base tonal layer of all glass cards and containers, before backdrop-filter and gradient overlay are applied.
- **Muted Surface** (`oklch(0.22 0.03 265)`): Slightly elevated surface for hover states and secondary containers.
- **Text White** (`#FFFFFF`): Headlines and primary body text. At full opacity on display type; reduced to `/70`, `/60`, `/50`, `/40` for secondary, tertiary, and decorative text.
- **Soft Fog** (`oklch(0.72 0.03 250)`): Secondary text — subtitles, metadata, nav links at rest, muted descriptions.
- **Frost Border** (`oklch(1 0 0 / 8%)`): All surface borders. A subtle white/8% that reads as frosted glass edge without being a visible line.

### Named Rules
**The Gradient Rationing Rule.** Brand gradients — blue-to-purple and the tri-stop — apply only to primary CTAs, the logo tile, active filter chips, and section glow overlays. No gradient on static text, borders, or decorative containers. Its rarity is its power.

**The Glow-Tracks-Intent Rule.** Colored glow shadows appear only under interactive or elevated elements. A glass card at rest casts no glow. An active CTA or hovered metric badge casts a directional glow matching its nearest accent stop.

## Typography

**Display Font:** Space Grotesk (with ui-sans-serif, system-ui, sans-serif fallback)
**Body Font:** Inter (with ui-sans-serif, system-ui, sans-serif fallback)

**Character:** Space Grotesk brings geometric authority with a slightly technical edge — it reads as designed without feeling decorative. Inter grounds the body in clarity and neutral precision. The contrast between the two fonts feels like signal vs. carrier: headline speaks, body informs.

### Hierarchy
- **Display** (600, `clamp(2.5rem, 6vw, 4.5rem)` → 40–72px, lh 1.05, ls −0.025em): Hero headline only. Rendered as gradient text (white → `#a5b4fc` → `#67e8f9`), clipped to background. The single loudest typographic moment on the page.
- **Headline** (600, `clamp(1.75rem, 4vw, 3rem)` → 28–48px, lh 1.1, ls −0.02em): Section headings. Also rendered as gradient text via `.gradient-text`. Applied to `<h2>` elements inside section headers.
- **Title** (600, 1.125rem, lh 1.3): Card titles, service names, FAQ questions, blog post headlines. Space Grotesk. White at full opacity.
- **Body** (400, 1rem–1.125rem, lh 1.6): Standard copy, card descriptions, FAQ answers. Inter. Color `rgba(255,255,255,0.60)`.
- **Label** (500, 0.75rem, ls 0.1em, uppercase): Form field labels, section eyebrow chips, filter tag labels, metadata. Inter. Color `rgba(255,255,255,0.50)`.

### Named Rules
**The Two-Font Rule.** Space Grotesk owns all structural headings and the brand name. Inter owns all running text, labels, and UI copy. No third font is introduced.

**The Gradient-Headline Rule.** Section and hero headings use gradient text (white → indigo-200 → cyan-200). Supporting titles and card headlines remain solid white. Never apply gradient text to body copy or interactive labels.

## Layout

The site is a single-page marketing experience on a `max-w-7xl` (1280px) container, centered with `px-4 sm:px-6` horizontal padding. Sections use `py-24` (96px) vertical rhythm on mobile and `py-32` (128px) on ≥640px screens. The hero uses a larger top offset (`pt-36 sm:pt-44`) to clear the fixed navigation.

Three layout models are used: **full-width** (hero, client logo marquee), **centered narrow** (FAQ at `max-w-3xl`, section headers at `max-w-2xl`), and **two-column** (`lg:grid-cols-2` for the hero and the contact panel). Portfolio and blog cards use responsive grids (`md:grid-cols-2 lg:grid-cols-4` for blog; filter-controlled grid for portfolio).

Spacing within sections follows an 8px base unit: card internal padding is 24px or 20px; icon tiles are 40–48px square; gaps between grid items are 24–32px. Density is medium — components breathe, but the page never feels sparse.

## Elevation & Depth

Depth is communicated through a hybrid of glass layering and directional glow. Glass surfaces define the tonal hierarchy — darker glass = deeper plane, lighter glass = closer to the viewer. Glow shadows confirm interactability and altitude.

At rest, a glass card sits as a frosted panel with only a frost border (`oklch(1 0 0 / 8%)`) and no shadow. When an element is interactive or elevated, a colored shadow appears — purple for primary actions, blue for secondary elevations.

### Shadow Vocabulary
- **Veil Pulse** (`0 20px 80px -20px rgba(124, 58, 237, 0.5)`): Standard glow for elevated interactive elements (floating stat badges, logo tile, testimonial cards).
- **Signal Halo** (`0 30px 80px -30px rgba(37, 99, 235, 0.35)`): Softer blue glow for the hero browser mockup and large section containers.
- **CTA Flare** (`0 20px 60px -20px rgba(124, 58, 237, 0.7)`): Primary call-to-action buttons. Strong purple glow, heavier than Veil Pulse.
- **Nav Glow** (`0 10px 40px -20px rgba(37, 99, 235, 0.6)`): Applied to the navigation bar after scroll threshold.
- **Emerald Lift** (`0 20px 60px -20px rgba(16, 185, 129, 0.7)`): WhatsApp CTA card only. Green glow matches the platform color.

### Named Rules
**The Flat-at-Rest Rule.** Surfaces cast no shadow in their default state. Shadows are a state response — they appear on hover, on active, or when an element is structurally elevated. A glowing static card is a design error.

## Shapes

The form language is **pill-first for actions, soft-round for containers**. Buttons and filter chips use `border-radius: 9999px` (pill). Glass cards use `border-radius: 24px` or `border-radius: 16px`. Input fields use `border-radius: 12px`. The logo tile uses `border-radius: 10px`.

All rounded values follow a consistent 4px step scale rooted at 16px: sm = 12px, md = 16px, lg = 20px, xl = 24px, full = 9999px. No element uses a corner radius below 10px or an uncurved right angle.

The gradient border treatment creates a 1px luminous perimeter — a pseudo-element with the brand tri-stop gradient, masked to appear only as a border ring. This is applied to premium glass cards, the hero browser mockup, stat boxes, and the contact form to signal top-tier status.

## Components

### Buttons
Two variants: primary (gradient, glow) and ghost (glass, no shadow at rest).

- **Shape:** Full pill (`border-radius: 9999px`) on all button variants.
- **Primary:** `linear-gradient(135deg, #2563EB, #7C3AED)` background, white text, `padding: 14px 28px`, 600 weight, 0.875rem. CTA Flare shadow. Scales to `1.02` on hover.
- **Primary Hover / Focus:** `transform: scale(1.02)`, glow intensifies. Focus visible: `outline: 2px solid #7C3AED`, offset 2px.
- **Ghost / Secondary:** Glass surface (`rgba(255,255,255,0.06–0.02)` gradient), frost border, same pill shape and padding. Hover: `background: rgba(255,255,255,0.10)`. No shadow at rest.
- **Nav CTA:** Identical to primary, smaller padding (`8px 16px`), font-weight 500, Signal Halo shadow variant.

### Chips
Used for section eyebrows and portfolio filter tabs.

- **Eyebrow Chip:** Glass surface, pill, `px-3 py-1`, 0.75rem label, uppercase, wide tracking, `text-white/70`. Prefixed by a Sparkles icon in Veil Purple.
- **Filter Chip (Inactive):** Glass surface, pill, `px-4 py-1.5`, 0.875rem, `text-white/60`. Hover: lighter glass and white text.
- **Filter Chip (Active):** Gradient-brand background, white text. No separate border — gradient replaces frost.

### Cards / Containers
Glass cards are the primary container unit across all sections.

- **Corner Style:** `border-radius: 24px` for feature cards, blog cards, stat boxes, the contact form; `border-radius: 16px` for contact info rows, FAQ items.
- **Background:** `linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))` with `backdrop-filter: blur(18px) saturate(140%)` and `border: 1px solid rgba(255,255,255,0.08)`.
- **Shadow Strategy:** None at rest. Veil Pulse glow on floating/hovered cards.
- **Gradient Border:** Premium cards get the 1px tri-stop gradient perimeter via pseudo-element: stat boxes, portfolio cards, the contact form, the browser mockup.
- **Internal Padding:** 24px standard; 20px compact; 32px for the contact form.

### Inputs / Fields
Form inputs use minimal-surface styling embedded in the glass environment.

- **Style:** `background: rgba(255,255,255,0.05)`, `border: 1px solid rgba(255,255,255,0.10)`, `border-radius: 12px`, `padding: 12px 16px`, 0.875rem, white text.
- **Focus:** `outline: none`, `box-shadow: 0 0 0 2px #7C3AED` (Veil Purple focus ring).
- **Label:** 0.75rem, uppercase, letter-spacing 0.05–0.1em, `rgba(255,255,255,0.50)`.
- **Textarea:** Same surface; `resize: none`; `border-radius: 12px`.
- **Select:** Same surface as text inputs; native element with white text.

### Navigation
Fixed at top, transparent on load, glass on scroll.

- **Resting:** Transparent background with `py-5` vertical padding. No shadow.
- **Scrolled:** Inner container becomes `.glass` with Nav Glow shadow; padding compresses to `py-3`.
- **Logo tile:** 36×36px, `border-radius: 10px`, gradient-brand, letter "J" in 700 weight Space Grotesk. Veil Pulse shadow.
- **Brand name:** Space Grotesk 600 1.125rem — "Joat Kenya" in white, "Craft Smith" in `rgba(255,255,255,0.40)`.
- **Links:** 0.875rem Inter, `text-white/70` at rest, white on hover, 28px gap.
- **Mobile:** Hamburger opens a glass dropdown panel (`rounded-2xl`) with stacked links and CTA.

### FAQ Accordion
A signature component: expanding glass items with animated height.

- **Container:** `glass rounded-2xl overflow-hidden` — each item is an independent glass panel.
- **Trigger:** Full-width button, `px-5 py-4`, 500 weight Space Grotesk title, chevron in `text-white/60`. Chevron animates between up and down states.
- **Body:** Height animates `0 → auto` with opacity `0 → 1` at 0.3s duration. Body text: 0.875rem Inter, `rgba(255,255,255,0.60)`, `px-5 pb-5`.

### Blog Card
Distinctive card with a gradient header band followed by text content.

- **Header band:** Fixed `128px` height with brand gradient overlay (`from-[#2563EB] to-[#7C3AED]`, `from-[#7C3AED] to-[#06B6D4]`, or `from-[#06B6D4] to-[#2563EB]`). Animated grid overlay at 30% opacity. Tag chip floats bottom-left.
- **Body:** `padding: 20px`, Space Grotesk title (1rem, 600), date + arrow-up-right in `text-white/40`.
- **Hover:** `y: -6px` lift via Framer Motion. Title transitions to gradient text.

## Do's and Don'ts

### Do:
- **Do** use `linear-gradient(135deg, #2563EB, #7C3AED)` as the exclusive background for primary CTAs, active chips, and the logo tile.
- **Do** pair `.glass` with `.gradient-border` on premium containers — stat cards, the contact form, the hero browser mockup — to signal top-tier status.
- **Do** render all section and hero headings as gradient text (`#fff → #a5b4fc → #67e8f9`). This is the page's dominant typographic signature.
- **Do** restrict Horizon Cyan (`#06B6D4`) to terminal gradient stops and spark moments only. It should never lead a UI element alone.
- **Do** use pill shapes (`border-radius: 9999px`) exclusively for buttons, filter chips, and eyebrow labels. Containers always use a finite radius (12–28px).
- **Do** scale glow shadows with elevation: nav < metric badge < ghost CTA < primary CTA. Glow hierarchy tracks action hierarchy.

### Don't:
- **Don't** apply the brand gradient to decorative or static elements — section dividers, background stripes, text blocks. Generic SaaS blues are the explicit anti-reference for this system.
- **Don't** introduce a third typeface. Space Grotesk and Inter are the only fonts.
- **Don't** apply gradient text to body copy, labels, or interactive buttons. It belongs on headings only.
- **Don't** add shadow to a glass card at rest. Shadows are earned through state — not decoration.
- **Don't** use a corner radius below 10px anywhere in the UI. The form language is consistently soft.
- **Don't** use white text at full opacity for secondary or descriptive content. The opacity scale (`/70`, `/60`, `/50`) communicates hierarchy within dark surfaces.
