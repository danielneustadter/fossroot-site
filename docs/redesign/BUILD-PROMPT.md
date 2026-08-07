# Build orchestration prompt — fossroot.com redesign

Copy everything below the line as the primary task prompt for the implementation pass.
Work in this repo root (`fossroot-site`).

---

## PROMPT START

You are the lead engineer + design implementer for a full redesign of fossroot.com.

### Read first, in order

1. `docs/redesign/00-brief.md` — audience, evaluation, IA (authoritative)
2. `docs/redesign/01-design-system.md` — **design source of truth**
3. `docs/redesign/02-trust-engineering.md` — what the Downloads section may honestly claim
4. `docs/redesign/03-arlan-vault-notes.md` — component-craft reference notes (if present)
5. `~/src/sites/8tp.dev/docs/anti-slop/06-anti-slop-playbook.md` + skim `00-index.md`
6. `~/src/sites/8tp.dev/docs/redesign/CHANGELOG-REDESIGN.md` — the quality bar and the
   mistakes already made once (default-LLM skeletons, contrast arithmetic, fake thumbnails)
7. Current site: `index.html`, `styles.css`, `app.js`, `_headers`, `README.md`
8. Product facts: github.com/danielneustadter/fossroot README and `crates/fossroot-core/src/verify.rs`

### Non-negotiables

- **Thesis: civic paper.** Light-first, document-like, Public Sans + system mono,
  verify-green as the only accent, per the design system. The GitHub-dark look dies.
- **Primary CTA is Download**, OS-detected, with static no-JS fallback. "View on
  GitHub" becomes secondary.
- **Never government cosplay.** No seals, eagles, flags, .gov-style banners.
- **Plain English above the fold**; technical depth layered below via `<details>` /
  anchored sections — cut nothing technical, re-order everything.
- **Keep verbatim (restyled only):** the pinned-anchors block, the real terminal
  replay (demoted to the engineers section), the comparison table content, the footer
  disclaimer, real screenshots (re-capture/tone-map, never generate).
- **Cut:** stat row, numbered step cards, the Suite section (one quiet footer line to
  the GitHub org at most).
- **New:** verification-pipeline SVG diagram (with the fail-closed branch drawn),
  Downloads section with real release data + SHA-256 + honest signing-status badges,
  FAQ (native `<details>`), About/contact block.
- Facts only. If a release/signing/validation claim isn't true yet, the page says so
  honestly (amber badge) — never aspirationally.

### Stack

Astro 6, fully static, hand-authored tokens-first CSS (no Tailwind). Client JS limited
to: terminal replay island, OS-detect on the download button, copy-hash buttons, theme
toggle (port the 8tp/aeperion eclipse-toggle implementation details). Site works fully
with JS disabled. Keep and extend `_headers` (strict CSP, no third-party requests,
self-hosted subset Public Sans).

### Order of work

1. Scaffold Astro; port `_headers`; tokens + global CSS from the design system
2. Wordmark/favicon re-ink + OG image + head/meta/JSON-LD (SoftwareApplication)
3. Pipeline diagram SVG
4. Sections per the IA in `00-brief.md`, top to bottom
5. Downloads wired to real GitHub release data at build time
6. Screenshot re-capture + tone-mapping pipeline (sharp), per the 8tp method
7. Responsive + a11y pass (AA arithmetic verified, keyboard, reduced-motion, VoiceOver
   list semantics)
8. Anti-slop screenshot tests from `01-design-system.md` — run them explicitly
9. `docs/redesign/CHANGELOG-REDESIGN.md` — what changed, how to update version/hashes
   per release, what remains open

### Definition of done

- [ ] Old look gone; new system matches design.md; build green; Lighthouse ≥ 95 ×4
- [ ] A non-technical reader reaches a correct download in one click from the hero
- [ ] An engineer reaches pins + verify.rs in ≤2 clicks
- [ ] Every claim on the page is currently true
- [ ] All screenshot tests pass, checked off in the changelog

## PROMPT END
