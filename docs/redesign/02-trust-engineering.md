# Trust engineering & militarycac readiness

> Non-visual work that makes the redesigned page *true*. Most of this lives in the
> fossroot product repo, not this site repo — but the site's Downloads section can only
> say what the release process actually does. **This file is planning material; nothing
> about militarycac.com goes on the site until they feature us.**

---

## Why this file exists

The redesign's Downloads section promises verifiable, signed artifacts. Today the
funnel is "View on GitHub." Between here and a militarycac.com listing sit a set of
release-engineering tasks, roughly ordered by how fast their absence would kill the
recommendation:

## 1. Code signing (blocking — do first)

| Platform | Task | Notes |
|----------|------|-------|
| Windows | **Authenticode-sign the exe** (EV or standard OV cert, e.g. via Azure Trusted Signing / SSL.com / Certum OSS) | An unsigned exe recommended to military families trips SmartScreen with "unrecognized app" — that single dialog undoes every word of the site. Standard OV builds SmartScreen reputation over downloads; EV/Trusted Signing starts closer to clean. Budget real money for this. |
| macOS | **Developer ID sign + notarize + staple**, hardened runtime | Unsigned = right-click-open gymnastics that militarycac would have to document; notarized = double-click works. Apple Developer Program $99/yr. |
| Linux | Sign release artifacts (minisign or GPG) + document verification | Audience is small but the most likely to actually check. |

Until signing lands, the site's signing-status badge says so honestly (amber
"unsigned — verify the SHA-256 below"), and documents the expected SmartScreen/Gatekeeper
dialog with a screenshot so nobody is surprised. Honesty about the gap is itself a
trust signal; silence about it is not.

## 2. Release verifiability

- Every GitHub release ships `SHA256SUMS` + per-artifact hashes printed in the release
  notes; the site's Downloads section shows the same hash (fetched at build time or
  pinned per release — never hand-copied twice).
- **GitHub artifact attestation** (`gh attestation verify`, Sigstore-backed) wired into
  the release workflow — one YAML block buys cryptographic build provenance and a
  one-command verification story for the FAQ.
- Builds happen only in CI from tagged commits; the release workflow file is linked
  from the site ("watch it being built").
- Optional later: reproducible-build notes (Rust gets close with pinned toolchain +
  `--locked`).
- Per-release VirusTotal links. Pre-scan before publishing; a root-CA installer *will*
  get sandbox-flagged occasionally, better to know first and address it in the FAQ.

## 3. Identity & contact surface

- **Email on the domain** (e.g. `hello@` / `security@fossroot.com`) — Cloudflare Email
  Routing is free and this repo's stack already lives there. A gmail contact undercuts
  the whole page.
- `/.well-known/security.txt` on the site + `SECURITY.md` in the repo (report channel,
  response expectation, scope).
- A short human "who maintains this and why" on the About section. Name, background
  one-liner, the origin story (one sentence). militarycac is trusted because it's
  visibly one accountable person; borrow that.
- Privacy statement: three sentences. No telemetry, no analytics, no cookies — on the
  site *and* true of the site itself (keep it analytics-free, or use CF's server-side
  counts only).

## 4. Product gates before outreach

- [x] **macOS validated on real hardware** — done 2026-08-02 via
      [PR #1](https://github.com/danielneustadter/fossroot/pull/1): full
      install/status/remove roundtrip on Apple Silicon, keychain residue zero after
      remove, `security verify-cert` cycle confirmed. Site badges flipped to green.
      **Remaining macOS gate: a prebuilt, signed + notarized .dmg/binary in the
      release** — Mac is the headline feature for the militarycac audience and
      "build from source" is not an answer for them.
- [ ] Linux validation same treatment (lower stakes, same honesty).
- [ ] `fossroot remove` round-trip tested and screenshotted for the guides.
- [ ] A tagged, signed, attested release ≥ v1.0-ish that a stranger can verify
      end-to-end following only the site's instructions.

## 5. The outreach itself (phase 3, after gates)

- militarycac.com is Michael Danberry (ret. Army CW4-ish, runs it solo, answers email,
  famously practical). The pitch that fits: short email, no marketing voice —
  what it is, that it's open source with pinned-root verification, **that it solves
  Mac + the InstallRoot deprecation**, signed downloads, offer to answer anything,
  link to the "Is this safe?" section. One follow-up max.
- Have the per-OS install guide pages live first — his model is step-by-step
  screenshots; give him pages he can link directly (`fossroot.com/install/mac`).
- Expect and welcome hard questions about why anyone should trust a third party with
  trust stores; the site's layered trust section is the answer sheet.
- Parallel low-cost surface: r/MilitaryFinance, r/AirForce et al. threads about
  OWA/myPay cert errors are where the audience already asks; participate honestly as
  the author when relevant, never astroturf.

## 6. Site-repo hygiene that supports trust

- Keep the strict CSP `_headers`; add `Permissions-Policy` denials; mention "this site
  sets a strict Content-Security-Policy and loads nothing from third parties" in the FAQ.
- No third-party requests at all: fonts self-hosted, no CDN, no analytics scripts.
- Uptime/longevity signals: changelog page or link to releases feed; "last updated"
  honesty; avoid anything that looks abandoned (the exact InstallRoot critique).
