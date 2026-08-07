# design.md — fossroot.com (source of truth)

> Agents must treat this as the design system for the fossroot.com redesign.
> Brief: [`00-brief.md`](./00-brief.md) · Anti-slop pack: `~/src/sites/8tp.dev/docs/anti-slop/`

---

## Product

- **Name:** Fossroot
- **One-line truth:** Installs the DoD certificates your personal computer needs to
  reach military websites — fetched live from DISA, verified against roots pinned in
  public source code, shown to you as a diff before anything changes.
- **Primary CTA:** Download for [detected OS]
- **Secondary CTA:** How the verification works / Read the source
- **Audience:** Non-technical military families first; skeptical engineers second;
  gatekeepers (militarycac, ISSOs) reading over both their shoulders.

---

## Aesthetic thesis (ONE)

- [x] **Civic paper** — calm, light-first, document-like public-interest tool.
      The energy of a well-typeset government form *redesigned by someone who cares*,
      minus every piece of government iconography.
- [ ] GitHub-dark devtool clone — **no** (current site; retiring)
- [ ] Neon terminal — **no** (reads as the threat, not the remedy, to this audience)
- [ ] Dark cinematic SaaS / glass / purple — **no**
- [ ] Government cosplay (seals, eagles, .gov banner ribbons) — **never** (legal + trust)

**In one sentence, the site should feel like:**
> A clean sheet of paper from an organization with nothing to hide — quiet type,
> generous margins, one green checkmark language, real screenshots — trustworthy to a
> military spouse and auditable by the unit's most paranoid engineer.

---

## Positive references

| Ref | Steal |
|-----|-------|
| tailscale.com | Trust-product tone: plain-language security explanations layered over deep technical docs; calm light marketing chrome around a technical product |
| bitwarden.com / 1password.com (security pages) | How to present "here's why you can trust us" without fear-mongering |
| oat.ink + The Monospace Web | Semantic-HTML restraint; mono used for *content* (hashes, CLI), not costume |
| 8tp.dev rebuild (`~/src/sites/8tp.dev`, CHANGELOG-REDESIGN.md) | Document-not-landing-page discipline; tokens-first CSS; real-capture screenshots tone-mapped to the page; theme toggle details; a11y bar |
| arlan.me/vault | Component craft reference — see `03-arlan-vault-notes.md` (agent research addendum) |

## Negative references (never)

- The current fossroot.com (GitHub Primer dark clone) — keep the *content*, kill the look
- Purple/indigo gradients, glassmorphism, glowing cards
- Inter/Roboto-as-identity; centered-hero + two-pill-buttons + stat-row skeleton
- Equal 3-up feature cards with icon decoration; numbered `01/02/03` step chips
- DoD seals, flags, camo, eagles, "official-looking" chrome of any kind
- Fear-based security copy ("hackers are watching!"); hype copy ("seamless", "secure by design" as slogan)
- Dark-terminal-first presentation (the terminal survives, demoted, as *content*)

---

## Typography

| Role | Family | Notes |
|------|--------|-------|
| Everything (display → body) | **Public Sans** (self-hosted, subset, 2 weights + italic max) | The USWDS open-source face: quietly civic, genuinely FOSS (fits the name "fossroot"), nameable, and *not* Inter. Display at 600–700 with tight tracking; body at 400. |
| Hashes, CLI, terminal, pins | `ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace` | System mono — zero webfont cost, used only where the content is genuinely machine text |

**Type rules**

- Hero headline: `clamp(2rem, 4.5vw, 3rem)`, weight 700, plain English — no mono, no caps
- Body: 16–17px, line-height 1.6, reading measure ~42–46rem
- Section headings: sentence case. **No mono all-caps eyebrow labels** (current site tell)
- Mono never sets a full paragraph; it sets hashes, commands, file paths
- If Public Sans is dropped for any reason, fall back to system UI stack — not another webfont

---

## Color (max 5 core + semantics)

Light is the default and the identity. Dark mode exists and is faithful, not a second brand.

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| `--paper` | `#fbfaf7` (warm off-white) | `#14171a` | Page ground |
| `--ink` | `#1a1d21` | `#e9ebe6` | Text |
| `--ink-muted` | ink @ ~62% | ~ | Secondary text (must clear AA at rendered size) |
| `--ink-faint` | ink @ ~14% | ~ | Hairline borders, rules |
| `--card` | `#ffffff` | `#1b1f24` | Download rows, tables, terminal frame |
| `--verify` | `#1a7f37` (deep green) | `#3fb950` | **The accent.** Verified / installed / signed states, checkmarks, primary button |
| `--warn` / `--fail` | `#9a6700` / `#c93c37` | amber/red | Semantic only — pending badges, missing/expired states in real output |

**Rules**

- Flat first; no gradients anywhere.
- **Green is earned, not decorative.** It appears only where something was actually
  verified — which makes the page itself read like a passing report. This is the one
  place the brand carries meaning: the product's whole job is turning things green.
- The old orange retires. The favicon/wordmark re-inks in ink + verify-green.
- All text tokens pass WCAG AA at their rendered sizes; check the muted ramp
  arithmetic (the 8tp rebuild caught a 2.4:1 failure in its own spec — assume this
  doc can be wrong too and verify).

---

## Shape & texture

- Radius: 6px on images/cards/buttons — one radius, everywhere
- Borders: `--ink-faint` hairlines; shadows at most one soft level on the terminal
  frame and screenshots (they sit *on* the paper); no glow
- Texture: none for v1. If the page feels sterile, the only allowed addition is a
  sub-2% paper grain — never dither-as-brand (that's 8tp's identity, not fossroot's)
- Screenshots: real captures, tone-mapped so dark GUI/CLI shots sit on the light page
  deliberately (framed, slight shadow) rather than punching black holes in it

---

## Signature custom visual (required)

**The verification pipeline diagram** — a custom SVG, ink + verify-green, currentColor:

```
DISA (dl.dod.cyber.mil) → fetch → CMS signature check → chain check against
4 pinned DoD roots (SHA-256 in public source) → diff shown to you → you approve → install
        └── any check fails → ✕ nothing installs (fail-closed branch drawn explicitly)
```

This replaces the four numbered step cards. It is the one image a gatekeeper will
screenshot when explaining why they recommend the tool. The fail-closed branch is
drawn, not footnoted.

---

## Motion budget (max 2 signature moments)

1. **The entrance/reveal language** — one language, used twice: a quiet CSS-only
   staggered rise on the hero at load, and the pipeline diagram revealing node-by-node
   on scroll, ending with the green checkmark drawing itself (the page's thesis —
   things turn green when verified — as motion).
2. **The terminal replay** (real product output), demoted to the "For engineers"
   section, IntersectionObserver-triggered.

Micro-transitions (OS-detect settle on the download button, copy-button text swap,
hover shades) don't count against the budget but share the easing. All entrance
styles are gated on `html.js` so no-JS visitors never see hidden content, and
`prefers-reduced-motion: reduce` collapses everything (durations *and* delays).
Easing `cubic-bezier(0.23, 1, 0.32, 1)`.

---

## Components (thin set)

1. Layout shell + theme toggle (port the aeperion/8tp eclipse toggle details: visibility-not-display before hydration, 44px hit target, action-naming label)
2. Nav with persistent Download button
3. Hero (headline, subline, detected-OS download, unofficial+open line, GUI screenshot)
4. Download row (OS icon = plain text label, version, size, SHA-256 with copy button, signing status badge, release link)
5. Pipeline diagram (SVG)
6. Layered disclosure block ("Is this safe?" plain answer + `<details>` technical depth)
7. Comparison table (restyled from current)
8. Terminal frame (kept, restyled to sit on paper)
9. FAQ `<details>` list — native disclosure, no JS accordion
10. Pinned-anchors block (kept nearly verbatim — mono, link to verify.rs)
11. Footer (disclaimer, licenses, contact, privacy line)

No cards-with-icons grid. No stat row. No carousel. No cookie banner (no cookies — say so).

---

## Stack

| Choice | Why |
|--------|-----|
| **Astro 6, fully static** | Multi-page future (per-OS guides), components without client JS, sharp asset pipeline — mirrors the 8tp toolchain that already works |
| Hand-authored CSS, tokens first | No Tailwind; this is a one-thesis site, utility soup buys nothing |
| Client JS: terminal replay island + OS-detect + copy-hash buttons only | Everything else ships as HTML. No-JS must remain fully usable (static download links) |
| Cloudflare Pages, keep `_headers` CSP | Carry the strict CSP forward; it's a trust feature — consider surfacing it in the FAQ |

---

## Copy rules

- Top half of the page: plain English, "you" voice, ~8th-grade reading level. The
  words "CMS", "PKCS#7", "fail-closed" do not appear above the fold.
- Unofficial status is stated proudly and early, paired with its remedy: *"Fossroot is
  an independent open-source tool — not a government product. Every line that touches
  your computer is public."*
- Facts only, sourced: InstallRoot frozen at v5.6 with date; cert counts from real
  output; no metrics that don't exist (8tp rule: the claim the evidence supports).
- Every scary operation gets its undo in the same breath: install ↔ `fossroot remove`,
  "delete the exe and it's gone."

---

## Screenshot tests (ship only if pass)

- [ ] Logo removed — still identifiably fossroot (green-verify language + pipeline diagram + real product shots)?
- [ ] Custom product-relevant visuals > 0 (diagram + real captures, zero stock/AI art)?
- [ ] Grayscale hierarchy survives?
- [ ] Typefaces nameable (Public Sans + system mono)?
- [ ] One primary action above the fold (Download), visible within 2 seconds?
- [ ] A non-technical reader can answer "what does this do, is it safe, how do I undo it" from the page top half alone?
- [ ] An engineer can reach the pins and verify.rs link in ≤2 clicks?
- [ ] Could this be mistaken for a government site? (must be **no**)
- [ ] Could this be mistaken for the current GitHub-dark template or any other devtool landing? (must be **no**)
- [ ] `prefers-reduced-motion`, keyboard nav, AA contrast verified in-browser?

---

## Assets to produce

| Asset | Spec |
|-------|------|
| Wordmark + favicon | Re-ink the shield-check in ink/verify-green, or replace with a typographic mark; SVG with `prefers-color-scheme` swap; ico + png set |
| OG image 1200×630 | "Fossroot" + one-line truth on paper ground; pipeline-diagram fragment as the visual; no clutter |
| GUI/CLI screenshots | Re-capture from the real app at current version; tone-map onto paper per 8tp method; if the GUI grows a light theme later, re-shoot |
| Pipeline diagram SVG | Hand-authored, currentColor, legible at 320px wide |
| apple-touch-icon, webmanifest | Standard set, paper ground |
