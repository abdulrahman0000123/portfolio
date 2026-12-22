---
name: Abdulrahman Portfolio
description: Bilingual (Arabic RTL / English LTR) personal portfolio built on full-bleed alternating dark/light bands, copper-wire neural depth, and infrastructure-born precision.
colors:
  server-ink: "#0E1B22"
  server-rack: "#14262F"
  copper-wire: "#D9893B"
  copper-bright: "#F0B476"
  patch-teal: "#23635E"
  signal-teal: "#6FC3BB"
  ward-mint: "#E4ECE8"
  ward-mist: "#D5E0DB"
  ink-light: "#EAF0EE"
  rack-steel: "#8FA2AA"
  charcoal-ink: "#16232A"
  charcoal-muted: "#4A5A60"
  border-dark: "#24414D"
  border-light: "#B9C8C2"
typography:
  display:
    fontFamily: "'Alexandria Variable', 'Alexandria', system-ui, sans-serif"
    fontSize: "clamp(40px, 7.2vw, 96px)"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.035em"
  band-title:
    fontFamily: "'Alexandria Variable', 'Alexandria', system-ui, sans-serif"
    fontSize: "clamp(34px, 5.4vw, 84px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  thesis:
    fontFamily: "'Alexandria Variable', 'Alexandria', system-ui, sans-serif"
    fontSize: "clamp(22px, 2.4vw, 34px)"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "'Readex Pro Variable', 'Readex Pro', system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
    fontFeature: "tabular-nums"
  label:
    fontFamily: "'Readex Pro Variable', 'Readex Pro', system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "6px"
  pill: "999px"
spacing:
  pad: "clamp(20px, 4vw, 64px)"
  gap: "clamp(16px, 2vw, 28px)"
  band-y: "clamp(80px, 10vw, 150px)"
components:
  button-primary:
    backgroundColor: "{colors.copper-wire}"
    textColor: "{colors.server-ink}"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.copper-bright}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "#FFFFFF"
    rounded: "{rounded.sm}"
    padding: "0 24px"
    height: "48px"
  lang-toggle:
    backgroundColor: "transparent"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "44px"
  live-tile:
    backgroundColor: "{colors.server-rack}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.md}"
    padding: "18px 20px 20px"
---

# Design System: Abdulrahman Portfolio

## Overview
**Creative North Star: "Copper Behind the Portrait"**

This design system translates nine years of infrastructure, hospital systems administration, and applied AI engineering into a calm, architectural web experience. Instead of generic dark-mode developer tropes, every surface draws directly from the real environments behind the work: deep server-room slate, warm copper patch cables, clinical teal indicators, and cool hospital-ward mint for long-form reading.

The single signature gesture lives in the opening viewport: an interactive copper neural canvas layered physically between the graded portrait and an alpha cut-out of the subject, so the network passes behind the person. Every subsequent section lowers the theatrical volume, alternating dark and light full-bleed bands to give recruiters and clients rapid visual rhythm without clutter. Visual anti-references rejected by this system include round-avatar cards next to headlines, neon-green-on-black templates, monospace eyebrows, gradient text, and uniform equal-height card grids.

**Key Characteristics:**
- Full-bleed alternating dark (`#0E1B22`) and light (`#E4ECE8`) bands across a 12-column grid with zero centered page wrapper.
- True bilingual parity (English LTR and Arabic RTL) where typography, hero photography plates, shades, and career ruler mirror cleanly.
- One authored entrance moment (network weave + display clip-path rise) paired with restraint everywhere else.
- Self-hosted bilingual variable typography (`Alexandria Variable` + `Readex Pro Variable`) with `tabular-nums` replacing monospace costumes.

## Colors
An infrastructure-grounded palette balancing cinematic dark surfaces with calm daylight reading bands, where every accent hue carries a distinct semantic job.

### Primary
- **Copper Wire** (`#D9893B`): Primary interactive accent — hero primary button fill, neural network edges, active career ruler hover, custom cursor on dark surfaces, text selection background, and dark-band keyboard focus rings.
- **Copper Bright** (`#F0B476`): Elevated copper state for hover fills, hero role subtitle, live hostnames, and high-contrast links on dark bands (`9.8:1` on Server Ink).

### Secondary
- **Patch Teal** (`#23635E`): Semantic accent exclusively for light surfaces — active dates, timeline periods, skill layer years, light-band focus rings, and custom cursor tint when crossing onto Ward Mint (`5.6:1` on Ward Mint).
- **Signal Teal** (`#6FC3BB`): Live pointer-interaction filament in the neural canvas and live status indicator dot on non-embeddable project preview plates.

### Neutral
- **Server Ink** (`#0E1B22`): Primary dark ground for the Hero, Work, Contact, scrolled header, and footer.
- **Server Rack** (`#14262F`): Elevated dark surface for live project tiles.
- **Ward Mint** (`#E4ECE8`): Cool, clinical light ground for Path and Skills bands.
- **Ward Mist** (`#D5E0DB`): Subtle light surface step reserved for secondary tonal depth on light bands.
- **Ink Light** (`#EAF0EE`): Primary foreground text on dark bands (`16.2:1` on Server Ink).
- **Rack Steel** (`#8FA2AA`): Muted metadata, timestamps, tech stack tags, and secondary labels on dark bands (`6.3:1` on Server Ink).
- **Charcoal Ink** (`#16232A`): Primary foreground text on Ward Mint (`13.3:1`).
- **Charcoal Muted** (`#4A5A60`): Organization names and narrative notes on Ward Mint (`5.9:1`).
- **Border Dark** (`#24414D`): Crisp 1px structural hairlines on dark bands (ledger rows, tile borders, footer rule).
- **Border Light** (`#B9C8C2`): Crisp 1px structural hairlines on light bands (timeline steps and skill layer dividers).

### Named Rules
**The Two-Accent Split Rule.** Copper Wire (`#D9893B`) leads on Server Ink; Patch Teal (`#23635E`) leads on Ward Mint. Never use Copper as small text on Ward Mint or dark Patch Teal as text on Server Ink.

**The No-Gray-Tint Rule.** Every neutral surface and muted label is tinted with cold slate or mint undertones from the same hue family — pure `#000000`, `#808080`, or warm cream are prohibited.

## Typography
**Display Font:** `Alexandria Variable` (`'Alexandria Variable', 'Alexandria', system-ui, sans-serif`) — geometric, assertive, and natively engineered for both Latin and Arabic display scales.
**Body Font:** `Readex Pro Variable` (`'Readex Pro Variable', 'Readex Pro', system-ui, sans-serif`) — open-counter, highly legible Arabic + Latin sans-serif with `tabular-nums` enabled globally for dates and repo counts.

### Hierarchy
- **Display (Hero Name)** (800 weight, `clamp(40px, 7.2vw, 96px)`, line-height `0.96` LTR / `1.15` RTL, tracking `-0.035em` LTR / `0` RTL): Anchors the opening viewport opposite the subject's face; shrinks to `clamp(34px, 4.7vw, 88px)` on narrower-than-`16/10` desktops (`>= 761px`) in LTR so the wordmark never touches the portrait.
- **Band Title** (700 weight, `clamp(34px, 5.4vw, 84px)`, line-height `1.02` LTR / `1.25` RTL, max-width `16ch`): Opens every alternating section cleanly with `text-wrap: balance`.
- **Thesis / Stage Role** (600–700 weight, `clamp(22px, 2.4vw, 34px)` for hero thesis; `clamp(36px, 4.6vw, 72px)` for sticky career stage): Delivers the core narrative hook and active scroll-tracked milestone.
- **Body** (400 weight, `17px`, line-height `1.7`, measure `52ch–60ch`): Sustained reading comfort for career descriptions and project summaries.
- **Label & Metadata** (400–600 weight, `14px–15px`, `tabular-nums`): Navigation links, timeline dates, ledger stacks, and live hostnames (`direction: ltr; unicode-bidi: isolate` on technical tokens and URLs inside Arabic copy).

### Named Rules
**The Zero-Monospace Rule.** Monospace fonts are never used as technical decoration; numerical alignment comes from `font-variant-numeric: tabular-nums` inside `Readex Pro Variable`.

**The Arabic Tracking Rule.** Negative letter-spacing (`-0.035em` to `-0.02em`) applies exclusively to Latin display text and resets explicitly to `letter-spacing: 0` with generous line-height (`1.15–1.5`) whenever `html[lang="ar"]` is active.

## Layout
Full-bleed 12-column CSS Grid bands spanning `100%` viewport width with responsive edge padding (`clamp(20px, 4vw, 64px)`) and column gaps (`clamp(16px, 2vw, 28px)`). Vertical band cadence uses `clamp(80px, 10vw, 150px)` padding to establish editorial pacing.

- **Hero (`100svh`)**: Four stacked full-bleed layers (`z-index: 0` portrait, `1` neural canvas with `mix-blend-mode: screen`, `2` subject cut-out, `3` directional reading shade) beneath `z-index: 4` copy aligned opposite the subject (`justify-self: start`) and an edge-to-edge bottom career ruler (`2017 → now`).
- **Path (`#path`)**: 12-column split — columns `1–5` hold a sticky career stage (`top: 22vh`) driven by `IntersectionObserver`; columns `7–12` hold the hairline-separated chronological list. Collapses to a single column below `760px`.
- **Work (`#work`)**: Adaptive live showcase grid (`live-1`: 12 cols; `live-2`: 6+6; `live-3`: 8-col lead spanning 2 rows + two 4-col tiles; `live-4`: alternating asymmetric `7+5` and `5+7` rows with full-width trailing odd tile) above a 4-column tabular ledger (`4fr 5fr 4fr 2fr`).
- **Skills (`#skills`)**: Three-column chronological stack strata (`2fr 4fr 6fr`) reading from latest layer (`AI & automation`) down to foundational layers (`Infrastructure`, `Design`).
- **Breakpoints**: Narrow desktop (`min-width: 761px` and `max-aspect-ratio: 16/10`), tablet collapse (`max-width: 980px`), mobile stack (`max-width: 760px` — hides desktop nav links, aligns hero copy to bottom shade, shifts portrait `object-position` to keep the face framed above copy).

## Elevation & Depth
Depth is achieved primarily through **physical layering and tonal surface contrast** rather than drop shadows.

- **Shadow Vocabulary**:
  - Scrolled navigation bar elevation (`0 8px 24px rgba(0, 0, 0, 0.25)`): Applied only when `.nav.scrolled` transitions to solid Server Ink after scrolling past 60% of the hero viewport.
  - All cards, rows, buttons, and bands remain structurally flat, separated by 1px borders (`#24414D` on dark, `#B9C8C2` on light) and tonal surface shifts (`#0E1B22` → `#14262F`).
- **Interactive Illumination**: Live tiles carry a subtle radial copper pointer spotlight (`rgba(217, 137, 59, 0.14)`, `380px` radius) on fine pointers only; no floating elevation scale-ups or card tilts.

### Named Rules
**The Flat-Except-Nav Rule.** Structural components rely on hairline dividers and dark/light band alternation — never ambient drop shadows or glowing neon halos.

## Shapes
Crisp, utilitarian geometry inspired by hardware enclosures and technical schematics:

- **Small Control Radius (`4px`)**: Hero action buttons, keyboard focus outlines, and project plate tech tags.
- **Container Radius (`6px`)**: Live project showcase tiles (`.tile`).
- **Pill Radius (`999px`)**: Reserved strictly for the bilingual language switcher (`#lang`) and status dots (`.plate-dot`, `.step.now .period::before`) so utility toggles remain visually distinct from primary CTAs.
- **Hairlines (`1px solid`)**: Horizontal top/bottom rules structure the timeline steps, project ledger rows, and skill strata without enclosing every row in a box.

## Components

### Primary Button (`.btn.primary`)
Confident, high-contrast copper action built for the single main goal (WhatsApp contact).
- **Anatomy**: `48px` minimum height, `0 24px` horizontal padding, `4px` radius, `600` weight.
- **Colors**: Server Ink (`#0E1B22`) label on Copper Wire (`#D9893B`) fill.
- **States**: Hover shifts smoothly (`250ms cubic-bezier(.16, 1, .3, 1)`) to Copper Bright (`#F0B476`); active nudges `translateY(1px)`; `:focus-visible` shows a `2px solid #D9893B` ring with `3px` offset.

### Ghost Button (`.btn.ghost`)
Quiet secondary navigation action paired beside the primary CTA.
- **Anatomy**: `48px` minimum height, `0 24px` padding, `4px` radius, `1px solid rgba(234, 240, 238, 0.45)` border, `#FFFFFF` text.
- **States**: Hover transitions border to Copper Wire (`#D9893B`) and label to Copper Bright (`#F0B476`).

### Navigation Header & Language Switcher (`.nav`, `#lang`)
Fixed top bar that floats transparently over the full-bleed portrait hero and turns solid Server Ink (`#0E1B22`) with subtle shadow once past the hero.
- **Anatomy**: Left/start pulse-wave SVG mark + `Eng Budzila` handle (`direction: ltr`, `44px` min-height); right/end horizontal links (`44px` min-height, hidden on `<= 760px`) + `#lang` pill (`44px × 44px` minimum target, `0 16px` padding, `999px` radius).
- **States**: Links gain a Copper Wire underline (`text-underline-offset: 6px`) on hover; `#lang` border highlights to Copper Wire.

### Live Project Tile (`.tile`)
Showcase surface for deployed live applications, pairing either a static screenshot (`public/shots/`), an interactive scaled `<iframe>`, or a structured architectural preview plate (`.frame-plate`) when a target blocks framing (`CSP frame-ancestors`).
- **Anatomy**: Server Rack (`#14262F`) card with `1px solid #24414D` border, `6px` radius, `16/10` preview frame, and `18px 20px 20px` metadata block (title, bilingual summary, Copper Bright hostname).
- **States**: Hover shifts border to Copper Wire (`#D9893B`) and reveals the radial pointer spotlight (`::after`).

### Work Ledger Row (`.ledger .row`)
Dense, scannable tabular record for non-live repositories and anonymized private work groups.
- **Anatomy**: Four-column grid (`4fr 5fr 4fr 2fr` on desktop, collapsing to 2-col at `980px` and 1-col at `760px`), `22px 0` padding, `1px solid #24414D` top/bottom hairlines, `44px` min-height link target.

### Career Ruler (`.ruler` — Signature Component)
Edge-to-edge chronological hairline anchored along the bottom of the hero viewport, visually linking the portrait to `#path`.
- **Anatomy**: `44px` interactive tap height spanning `inset-inline: var(--pad)`, `1px` horizontal track with proportional year ticks (`2017` → `now` / `الآن`, highlighted with a `2px` Copper Wire terminal mark). Mobile (`<= 760px`) hides intermediate year labels while preserving tick marks and endpoints.

## Do's and Don'ts

### Do:
- **Do** alternate Server Ink (`#0E1B22`) and Ward Mint (`#E4ECE8`) across consecutive bands so each section signals a clear narrative shift.
- **Do** isolate Latin technical names, URLs, and brand handles with `direction: ltr; unicode-bidi: isolate` inside Arabic RTL layouts.
- **Do** maintain at least `44px × 44px` interactive touch targets across header controls, social links, ledger links, and hero CTAs.
- **Do** use `loading="eager"` with `fetchpriority="high"` on above-the-fold hero photography and provide `.frame-plate` or static `public/shots/` previews for live sites that restrict iframe embedding.
- **Do** keep all data strictly grounded in `src/data/profile.json` and `src/data/projects.json`, preserving private repository anonymization.

### Don't:
- **Don't** add monospace fonts, uppercase eyebrows/kickers above headings, or gradient-filled display text.
- **Don't** place a circular avatar beside hero copy or wrap the page in a centered `max-width` box that breaks the full-bleed grid.
- **Don't** apply scroll-reveal fade-up animations, 3D tilt, or magnetic hover transforms across sections or cards; reserve motion for the hero entrance, neural canvas, and sticky path stage.
- **Don't** use raw `#000000`, neon green (`#22C55E`), or un-tinted grays anywhere in the interface.
- **Don't** allow English display headings to exceed `6rem` (`96px`) or overlap the portrait subject on `1024px–1440px` viewports.
