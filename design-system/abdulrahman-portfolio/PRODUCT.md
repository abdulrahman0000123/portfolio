# PRODUCT.md — Abdulrahman portfolio

## Job
A personal portfolio that makes a recruiter, hiring manager or client understand in seconds: an AI / Full Stack engineer who came up through help desk, IT and system administration, so he builds software on infrastructure he actually understands. Primary action: contact on WhatsApp (secondary: LinkedIn, GitHub).

## Audience and scene
Recruiters and clients arriving from LinkedIn or a shared link, on a laptop in an office by day or a phone at night. Arabic and English readers in equal measure (real RTL).

## Mode
Experience: the person and the work lead; chrome recedes.

## Product truth (never invent)
- Career sequence and dates come only from `src/data/profile.json` (timeline is cumulative, not replaced).
- Projects come only from `src/data/projects.json`, generated hourly; new repos must appear without design changes.
- Private employer work is shown only as grouped generic cards: no repo names, no org names beyond what profile.json states.
- No invented metrics, clients, testimonials or skills.

## Constraints
Astro static site on Vercel; bilingual via `Bi.astro` and `html[lang]`; reduced-motion and keyboard access respected; custom cursor only on fine pointers.

## Direction contract (dev-only, never ship in source)
- **THESIS:** The network passes behind the person: a full-bleed portrait with the neural canvas layered between photo and cut-out. Refuses the round-avatar-beside-headline hero and the neon-on-black template.
- **OWN-WORLD:** Server ink, copper wire, patch teal, ward mint. Copper lines on ink, teal on mint. Alexandria display, Readex Pro text, no monospace costume, no eyebrows, no gradient text.
- **STORY:** See him, read the one-line thesis, follow the path from help desk to AI, see live work running, reach him on WhatsApp.
- **FIRST VIEWPORT:** 100svh portrait; name at display scale on the side opposite the face; thesis line; two actions; a 2017→now ruler along the bottom edge.
- **FORM:** Full-bleed alternating dark/light bands on a 12-column grid. seed: none (pinned) — "الهيرو كله عباره عن باك جراوند صورتي وعليها الباترن او الانيميشن النيرو ... استخدم المساحه البدي كله".
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
