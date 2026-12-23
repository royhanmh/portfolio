# DESIGN.md

## Identity
Personal portfolio for Muhammad Zaynurroyhan, full-stack web developer.
Visual language: dark terminal-HUD. The HUD frame (corner markers, mono micro-labels,
coordinate dots, one mesh-grid canvas) is the single identity motif. It repeats across
hero and project previews so the page reads as one system.

## Reason log (R-31)
- Theme default: respects OS `prefers-color-scheme` with a light fallback when
  no preference is stored. A working light/dark toggle ships alongside it so
  both modes are supported (R-21, R-34).
- Palette: navy neutral base + one blue accent + green reserved for live/status
  only (2 core colors + 1 status accent, R-29).
- Type: Poppins headings (geometric, confident), Inter body (readability). Monospace
  appears only on HUD micro-labels and markers as motif accent, never on headings
  or body (R-06).
- Canvas mesh grid in hero: the one texture of the motif. The grid layer stays
  static; only the particle layer drifts. That single ambient loop stops offscreen
  and under reduced motion, so the MOTION dial is 2, not 3.
- Hero HUD status dot: static green square marking real job availability
  (`OPEN TO FULLSTACK ROLES`), with no pulse and no glow (R-13, R-19).
- Glow: logo mark only. Everything else matte (R-13 dose cap).
- Radius: sharp corners (rounded-sm max) everywhere. Sharp edges are part of the HUD
  language (R-11 deliberate choice).
- Tech stack: grouped into 3 balanced 4-item layers (Frontend, Backend & Data,
  Auth / Storage & Tools) so desktop (4x1) and mobile (2x2) grids have zero
  orphan cards and immediately communicate fullstack scope (R-05).
- Project modal: omits the duplicate screenshot carousel (already browsable on
  `ProjectCard`) and uses a fixed header/footer with a 2-column desktop split so
  case-study details and demo access fit one desktop viewport without scrolling.
  Opacity plus a 2 percent scale over 220ms, because a surface that teleports
  breaks the spatial story of the HUD frame.
- Certificates: a credential is a document, so the section uses a dynamic-length
  looping carousel (`3 * total` track slots derived from `CERTIFICATES.length`)
  of framed 3:2 documents with `object-contain` so the whole document is
  readable; letterboxing sits on `panel-soft`, never white, so light theme stays
  matte. Full-size viewing opens the source image in a new tab.
- Certificate overflow is signalled by peeking adjacent cards, so scroll chrome
  is hidden: no scrollbar competes with the HUD frame lines.
- Credly badges stay a separate block from certificates: square verification seals
  next to landscape documents would produce ragged rows, and the two things verify
  differently (each badge links to its public Credly page, each certificate links
  to its full-size image and issuer verification page).
- Badge art is stored locally rather than hotlinked from `images.credly.com`:
  a third-party origin can change paths silently, and a local WebP keeps the
  section loading without a cross-origin request. Each badge still links out to
  its public Credly page for verification.
- Press feedback: controls scale to 0.98 for 120ms, because the HUD reads as an
  instrument panel; a click should be felt, not only seen.

## Dials
ENERGY 2 / RHYTHM 2 / MOTION 2

- MOTION 2: hover states, 120ms press feedback, a 200 to 220ms project-modal
  transition, and one ambient loop: the hero canvas particles drift continuously.
  The loop stops offscreen and is disabled entirely under
  `prefers-reduced-motion` (static frame instead). No scroll-reveal, no floating
  UI elements, no parallax.

## Content rules
- Every number shown is real or absent: 3+ years building web apps, Cum Laude
  Informatics graduate (UMMI, graduation year intentionally omitted), bootcamp
  Best Graduate 2026. No uptime claims, no user counts, no percentages.
- Project screenshots in `src/assets/screenshots` are real captures of PadiPOS,
  Tempo, and Warmindo Ops. Previews use `2:1` frames with `object-contain` on
  `panel-soft` and a `6/6` desktop card split so wide captures (`960x465` and
  `960x397`) display without horizontal clipping.
- Demo credentials shown in `ProjectModal` come directly from each repository's
  README (PadiPOS seed accounts and Warmindo Ops mock local PINs).
- Certificates come from real scanned documents in `src/assets/certs`; Credly badges
  come from the public profile at `credly.com/users/muhammad-zaynurroyhan`. Credential
  titles are official credential names, so they are shown in English in both locales.
- A certificate whose title or issuer is still unknown shows only its image and the
  bracketed placeholder; metadata is omitted rather than invented (R-38).
