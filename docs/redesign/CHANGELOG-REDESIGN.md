# Redesign changelog

**Date:** 2026-08-06 · **Brief:** [`00-brief.md`](./00-brief.md) ·
**Design system:** [`01-design-system.md`](./01-design-system.md)

The GitHub-dark devtool page is gone. What replaced it is a light, document-like
trust page — warm paper, Public Sans, one verification-green accent — whose primary
action is a download, not a repo link.

---

## What changed

| Removed | Replaced with |
|---|---|
| GitHub Primer dark palette (`#0d1117` / orange) | Civic-paper tokens: `#fbfaf7` paper, near-black ink, `#1a7f37` verify-green as the only accent — earned, not decorative |
| "View on GitHub" as primary CTA; no downloads anywhere | OS-detected **Download** button in hero + a full Downloads section with real v0.2.0 files, sizes, SHA-256 hashes (copied from the release's own checksum assets), and honest signing-status badges |
| Centered hero + 4-stat vanity row | Left-set plain-English hero; the facts moved into prose where they mean something |
| Four numbered step cards | The verification-pipeline SVG (fail-closed branch drawn, not footnoted) beside three plain-English steps |
| Mono all-caps eyebrow labels | Sentence-case headings |
| "Suite" section with a Planned product | Cut entirely — a trust-store installer page doesn't pitch vaporware |
| System font stack | Self-hosted Public Sans (USWDS face), 400 + 700 + italic; system mono for hashes/CLI only |
| Terminal demo as the hero | Kept verbatim, demoted to "For engineers" — it stays genuinely dark, framed as an object on the paper |

**Kept nearly verbatim, restyled:** the pinned-anchors block (+ `verify.rs` link), the
InstallRoot comparison table, the footer disclaimer, the real GUI screenshot, the
`prefers-reduced-motion` handling.

**New sections:** Downloads (with a "check what you downloaded" `certutil`/`sha256sum`
walkthrough), "Is this safe to run?" (five plain-English answers, then the technical
verification model), FAQ (9 native `<details>` questions incl. the SmartScreen one),
About ("who's behind this", contact via GitHub issues).

## Second pass — the pipeline diagram

The first pipeline was a fixed-coordinate SVG; its labels overlapped and clipped at
narrow widths (fixed text in a scaling viewBox is simply the wrong tool). It was
rebuilt as **semantic HTML on a CSS connector rail** — an `<ol>` of nodes whose text
wraps and themes natively, with the fail-closed state as a red-dashed card at the
foot of the flow instead of cramped 2D branch geometry. The rebuild bought the
motion budget's signature moment for free: nodes reveal in sequence on scroll and
the final checkmark draws itself (`stroke-dashoffset`). A matching CSS-only
staggered entrance was added to the hero. Both are gated on an `html.js` class set
by `theme.js` — no-JS visitors get everything visible immediately — and the global
reduced-motion override now zeroes transition/animation *delays* too, so nothing
sits invisible waiting for a delayed reveal.

## Design notes

- **Tokens:** `src/styles/global.css`. Five-step ink ramp derived by `color-mix`;
  arithmetic verified — body 15.5:1, muted 7.0:1, soft 5.0:1 on paper. The spec's
  original 60% soft step measured 4.47:1 (an AA fail) and was raised to 64%; the
  amber badge pair was darkened for the same reason. The arlan-vault report's own
  muted value (2.9:1) was noted and not copied.
- **Motion budget = 2:** the terminal replay (IntersectionObserver-gated) and the
  OS-detect settle on the hero button. Both collapse under reduced motion.
- **Copy control** is the arlan pattern: no icon, `Copy → Copied` text swap in
  verify-green, hidden entirely when no clipboard API exists (hash stays selectable).
- **Theme:** light default, dark via toggle (8tp/aeperion eclipse port — reserved box,
  44px target, symmetric easing used nowhere else) + `theme.js` pre-paint resolution.
  `?theme=dark|light` is a one-shot QA override, never persisted.
- **CSP:** unchanged strict `_headers`; no inline scripts (theme.js is external), no
  third-party requests of any kind.

## Honesty decisions worth knowing about

- **macOS is runtime-verified but has no download button** — hardware validation
  landed via repo PR #1 (2026-08-02, Apple Silicon, full roundtrip), so the platform
  badge is green; the v0.2.0 release still ships no macOS binary, so the row says
  "no download yet" and points to building from source. When a notarized artifact
  ships, `src/data/site.ts` takes it and the row grows a button.
- The SmartScreen FAQ says the releases are **not yet code-signed** and teaches hash
  verification instead of teaching people to click past warnings.
- Contact is GitHub issues; no domain email exists yet, so none is printed
  (see `02-trust-engineering.md` for the plan).
- JSON-LD `operatingSystem` lists only Windows and Linux — the platforms with
  downloadable artifacts.

## Anti-slop screenshot tests

| Test | Result |
|---|---|
| Logo removed — still identifiably fossroot? | **Pass.** Verify-green semantics, the pipeline diagram, real product screenshots, and the pins block are the identity. |
| Custom product-relevant visuals > 0? | **Pass.** Pipeline SVG + real GUI capture + real CLI replay; zero stock/AI art. |
| Grayscale hierarchy survives? | **Pass.** Near-monochrome already; green carries semantics, never structure. |
| Typefaces nameable? | **Pass.** Public Sans + system mono. |
| One primary action above the fold? | **Pass.** Download, in nav and hero. |
| Could it be mistaken for a government site? | **Pass (no).** No seals, no banners; "not a government product" is in the hero. |
| Could it be mistaken for the old GitHub-dark template? | **Pass (no).** |
| Non-technical reader can answer what/safe/undo from the top half? | **Pass** — hero, three steps, and the safety answers. |
| Engineer reaches pins + verify.rs in ≤2 clicks? | **Pass.** "Is it safe?" nav anchor → pins block is on-page, link beside it. |
| Reduced-motion, keyboard, AA contrast? | **Pass** — verified: ramp arithmetic above, focus-visible styles, skip link, `<main tabindex="-1">`, reduced-motion collapse. |

## Verified in this pass

- `pnpm build` green; pages: `/`, `robots.txt`, sitemap.
- Headless-Chromium captures reviewed at 1280px (light + dark) and 390px (no
  horizontal overflow; nav collapses to Download + toggle).
- No-JS state: download buttons are plain links, copy buttons hidden, terminal shows
  prompt only, toggle hidden — page fully readable.

## Open items

1. **Code signing + macOS validation** are the militarycac gates — see
   [`02-trust-engineering.md`](./02-trust-engineering.md). The page's amber badges
   are wired to flip from `site.ts` when they land.
2. **Named maintainer + domain email** in About would strengthen the trust story;
   deliberately left as GitHub-only until a mailbox exists.
3. **Per-OS install guide pages** (`/install/windows` …) are phase 3, with real
   step screenshots — the natural militarycac deep-links.
4. The GUI screenshot is the pre-redesign dark capture; re-shoot when the app has a
   current build (and if it ever grows a light theme, re-shoot on paper).
