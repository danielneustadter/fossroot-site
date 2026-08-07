# arlan.me/vault — component-craft reference notes

> Research addendum referenced by [`01-design-system.md`](./01-design-system.md).
> Compiled 2026-08-06 from the live site's server-rendered DOM and compiled CSS tokens
> (not visually rendered — spacing/motion *feel* is inferred, not observed).

## What the vault actually is

**Arlan Marat** (arlan.me, GitHub `arla6ka`, design engineer at Human Delta — note: *not*
"Arlan Rakhmetzhanov"; `github.com/arlanrakh` is a different person). The vault
(https://www.arlan.me/vault) is **not a component library** — it's a dated log of 16
self-contained visual-effect studies (one technique each, ~weekly since June 2026),
all his own builds, many reverse-engineering effects from Apple / Dia Browser /
Figma / Midjourney / Amo.

**Distribution model:** no npm package, no repos (`arla6ka` has 0 public), no zips.
Each entry has a **"Copy prompt"** button that copies the complete source as an
LLM-ready payload ("Ask me to modify, explain, or port any part"). License is a single
footer line: "MIT → free to copy" — fine for a few declarations and patterns; don't
wholesale-reuse without asking him.

**Stack:** React/TS + Next.js + Tailwind v4; ~11/16 entries are Canvas/WebGL with
hand-written engines (no framer-motion/GSAP/three). Only `color-depth` and `typer`
ship genuinely vanilla standalone versions. **No dark mode exists anywhere** — nothing
to copy for fossroot's dark theme.

## Why it reads "clean" (the transferable analysis)

- **Two weights, one family** (PP Neue Montreal Regular + Semibold — commercial, don't
  use; the *discipline* is the takeaway) carry the entire site.
- **Near-monochrome warm-neutral chrome**: `#fcfcfc` page, `#fff` surface, hairline
  `#f0f0f0` borders, 5-step text ramp. **The only saturated chrome color is the
  copy-confirmation green (`#1aa251`)** — everything expressive lives inside demo
  canvases, never in page furniture.
- **One shadow token**: `0 0 0 1px rgba(28,40,64,.08), 0 1px 3px rgba(28,40,64,.10)` —
  hairline ring + 1px lift, in a *blue-tinted* black that keeps it from going muddy.
- Radii small and few (.375/.5/.75rem). Default transition 150ms; chrome barely moves.
- His stated restraint rule (from `color-depth.css`):
  > "No scale/lift on the button itself — each material animates only its own look
  > (a glint, a glow) on hover/press."
- **Writing voice**: mechanism-first, deflationary, zero adjectives — *"It looks
  expensive and hard to build. It is neither. The whole trick is a mask."* / *"Did it
  the dumb way first … and it choked exactly when you moved your cursor."*

## Borrow for fossroot (high confidence)

1. **Vault-index row pattern → Downloads section.** `title · date` hairline rows, no
   cards/icons/thumbnails. Adapt to `Windows · v · size · SHA-256 · signing badge ·
   release link`. Proof that a download list doesn't need a card grid.
2. **CopyButton → the SHA-256 copy control.** No icon (the word is the affordance);
   confirmation is a **text swap `Copy → Copied` in green, not a toast**. His
   `#1aa251` ≈ fossroot's `--verify #1a7f37`, so copying a hash turns the same green
   that means "verified" everywhere else — free brand reinforcement.
3. **The shadow token, re-tinted warm** (e.g. `rgba(40,34,28,…)`) to agree with the
   warm paper ground — same hairline-ring + 1px-lift technique.
4. **Extend fossroot's ink ramp from 3 → 5 steps, structurally only.** His actual
   values fail AA (`#9b9b9b` on `#fcfcfc` ≈ 2.9:1) — derive from `--ink` and verify
   in-browser.
5. **`.depth-btn` shared base only**: `inline-flex; isolation:isolate;
   overflow:hidden; -webkit-tap-highlight-color:transparent;` + the no-lift rule.
   **Reject all ten "depth" material recipes** (gradients/bevels — off-thesis).
6. **The writing voice for "Is this safe?"** — highest-value, zero-cost item. Target
   register: *"It sounds like it needs admin rights. It doesn't. The whole trick is
   that it only writes to your own user's trust store."*
7. **"How to use this code" block structure** for the pinned-anchors / verify.rs
   sections: 3–4 plain bullets, then the literal artifact, unedited.
8. **Two-weight discipline**: Public Sans 400 + 700, never a third.

## Conditional / rejected

- `superellipse.ts` (dependency-free, clean) — **skip**: imperceptible at fossroot's
  6px radius; revisit only for a large favicon/wordmark form.
- `ghosty-reveal` screenshot reveal — **skip for v1**: motion budget is full; solve
  screenshot-on-paper with tone-mapping/framing, not motion.
- All 11 canvas/WebGL entries — off-budget JS; `dia-gradient` is literally the
  negative-reference glow; `amo` fetches video on button hover (perf + trust smell).
- Tailwind v4 source — anything borrowed must be de-utility'd into token CSS.

## Process note

To consume anything: use the entry's "Copy prompt," paste to an agent, ask for the
specific piece "as vanilla CSS on these custom properties, no Tailwind, no gradient
recipes." Nothing is installable; that's by design.
