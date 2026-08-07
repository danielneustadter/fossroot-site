# Master brief — fossroot.com redesign

**Product:** Fossroot — open-source, cross-platform replacement for DISA InstallRoot
**Repo:** github.com/danielneustadter/fossroot · **Site:** fossroot.com (Cloudflare Pages)
**Strategic goal (private, not site copy):** be listed on militarycac.com as a recommended
install tool. Everything in this redesign is judged against one question:
*would a militarycac.com visitor — and Michael Danberry himself — trust this page?*

---

## The audience is not who the current site talks to

militarycac.com traffic is service members, spouses, retirees, reservists, and DoD
civilians on **personal Windows and Mac machines**, mid-task, frustrated, trying to reach
OWA / myPay / MilConnect. They arrive from a link, they are not developers, and they
decide in seconds whether a page looks safe enough to download an installer from.

| Audience | Priority | What they need |
|----------|----------|----------------|
| **End users (militarycac referral)** | 1 | Download button for their OS, plain-English "what this does / is this safe / how do I undo it", step-by-step install, a human to contact |
| **Technical verifiers** (the skeptical NCO, the unit ISSO, HN/reddit) | 2 | Trust model, pinned hashes, source links, CLI reference, checksums, signing status |
| **Gatekeepers** (Danberry, bloggers, sysadmins deciding whether to recommend it) | 3 | Both of the above, plus longevity/maintenance signals and a clear "who is behind this" |

The current site serves audience 2 almost exclusively. **The primary CTA is "View on
GitHub" and there is no download anywhere on the page.** That is the single biggest gap.

---

## Evaluation of the current site

### What's genuinely good (keep the substance)

- **Product truth everywhere** — real GUI/CLI screenshots, a real `fossroot status`
  replay, the actual SHA-256 pins with a link to `verify.rs`. This passes the
  anti-slop "custom visuals > 0" test and most sites never get there.
- Honest copy: the "don't trust it, verify it" framing, the unofficial disclaimer,
  the amber "hardware validation pending" badges instead of overclaiming.
- The InstallRoot comparison table — right idea, right content.
- Solid fundamentals: strict CSP `_headers`, reduced-motion support, semantic tables,
  zero-build deploy.

### What fails against the goal

1. **No download path.** No releases section, no per-OS buttons, no checksums, no
   signing status. A militarycac visitor bounces immediately.
2. **GitHub-cosplay aesthetic.** The palette is literally GitHub Primer dark
   (`#0d1117` / `#f0883e` / `#3fb950`). Screenshot test — "remove the logo, is it a
   specific brand?" — fails: it reads as the statistical median of OSS devtool landing
   pages. Worse, for a non-technical audience, **dark hacker-terminal chrome reads as
   sketchy**, not trustworthy. The people we most need to reassure associate dark
   neon terminals with the thing they're afraid of.
3. **Slop-adjacent skeletons:** centered hero + two buttons + 4-stat vanity row,
   four equal numbered step cards, three equal product cards. Straight from the ban list.
4. **Engineer-first information order.** "Memory-safe Rust", "CMS-signed manifest",
   "clippy and fmt on every push" appear before any plain-English sentence about what
   happens when you run it. The technical trust model is a *feature* — but it's layer 2,
   not the lede.
5. **The "Suite" section dilutes trust.** A page asking permission to touch your trust
   store should not also pitch a "Planned" PDF signer. Vaporware next to a root-CA
   installer is a red flag to exactly the gatekeepers we care about.
6. **No humans.** No maintainer identity, no contact, no support path, no FAQ. For this
   product category, anonymity is disqualifying — militarycac works *because* there's a
   named retired soldier behind it answering email.

---

## The new thesis (one sentence)

> **A calm, light, document-like page that feels like a well-run public-interest
> project — civic paper, not hacker terminal — that gets a non-technical visitor to a
> verified download in one click, and lets a skeptical engineer go as deep as the
> pinned hashes without leaving the page.**

Aesthetic: **"civic paper"** — per the anti-slop decision tree this is a *trust product*,
which maps to playbook Recipe 2 (semantic trust tool: Astro/plain HTML, custom type,
almost no JS chrome, real screenshots, no 3D). Light-first with a proper dark mode.
Full tokens in [`01-design-system.md`](./01-design-system.md).

Explicitly **not**: GitHub-dark clone (current), neon terminal, purple SaaS, glass,
neo-brutal, and — critically — **not government cosplay**. No eagles, no DoD seals, no
.gov-lookalike banners. The disclaimer says unofficial; the design must agree with it.
Unofficial-but-auditable is the brand: *"We're not the government. That's why you can
read our code."*

---

## Information architecture (target)

```
Nav        fossroot wordmark · How it works · Is it safe? · Downloads · Docs · GitHub
           [Download — primary button, right-aligned]

Hero       Plain-English headline (access DoD websites from your own computer)
           Subline naming InstallRoot as the thing it replaces, and the three OSes
           Primary: Download for <detected OS> (version, size, SHA-256 short link)
           Secondary: "How it verifies" anchor · "It's open source — read the code"
           One line, visible, not buried: unofficial community tool, MIT/Apache
           Below: real GUI screenshot on the paper ground (not the terminal first)

What it does   3 steps in plain English, illustrated by the custom pipeline diagram:
               fetches from DISA's own server → verifies every byte against DoD roots
               pinned in public code → shows you exactly what will change, then you decide

Downloads      Per-OS rows (Windows / macOS / Linux): file, version, SHA-256,
               signing/notarization status, SmartScreen expectation note,
               link to GitHub release + checksums file. Honest platform-status
               badges carry over (macOS/Linux "validation pending" until closed).

Is this safe?  Layered. Layer 1: plain-English answers (never ships certs, no
               admin needed for per-user, no telemetry, uninstall removes exactly
               what it added, delete the exe and it's gone). Layer 2 (expandable
               or below): the existing trust model — CMS signature, chain
               verification, fail-closed — plus the pinned-anchors block verbatim.
               This section is the soul of the site; the pins stay.

Compare        InstallRoot vs Fossroot table (kept, copy tightened, light restyle)

For engineers  The animated terminal (kept, demoted here), CLI reference,
               platform/trust-store matrix, CI facts. Mono, quiet.

FAQ            Is this official? · Why should I trust an unofficial tool? ·
               Do I need admin? · How do I uninstall? · Firefox/WSL/Java? ·
               Air-gapped machines? · It installed but the site still won't load
               (CAC troubleshooting pointer)

About/contact  Who maintains it, why it exists, contact email on the domain,
               link to SECURITY.md / security.txt, how to report a problem

Footer         Disclaimer (kept), licenses, GitHub, privacy line (no telemetry,
               no analytics — say it, it's true and rare)
```

**Cut:** the 4-stat vanity row (facts move into prose/hero where they belong), the
Suite section (one quiet footer line at most — "Part of a family of open CAC tools" →
GitHub org — until CAC Reset actually ships), the numbered step cards as a component.

**Pages:** stays a single page for v1, plus per-OS install guide pages
(`/install/windows`, `/install/mac`, `/install/linux`) in phase 3 — those guides are
militarycac's love language and the natural deep-link targets.

---

## Strategic notes for the militarycac goal

- **macOS is the headline, not a checkbox.** DISA never shipped InstallRoot for Mac;
  militarycac's Mac guidance is decades of manual keychain workarounds. A verified,
  one-click Mac trust-store installer is the strongest possible pitch — which means
  **closing the "hardware validation pending" gap on macOS is a prerequisite** to
  outreach, and the Mac download deserves first-class treatment on the page.
- **Code signing is non-negotiable before outreach.** An unsigned exe that trips
  SmartScreen, recommended to a quarter-million military families, gets Fossroot
  blacklisted, not featured. See [`02-trust-engineering.md`](./02-trust-engineering.md).
- InstallRoot's deprecation (frozen at 5.6) is the opening; the page should state it
  factually with a date, never gloatingly — Danberry's site links DISA tools today.
- Nothing on the site mentions militarycac.com until they feature us.

---

## Phases

| Phase | Scope | Gate |
|-------|-------|------|
| **1 — Redesign build** | New design system, IA above, downloads section, FAQ, about/contact, custom pipeline diagram, OG/favicon refresh | Anti-slop screenshot tests pass; Lighthouse ≥ 95 across the board |
| **2 — Trust engineering** (repo-side, parallel) | Authenticode + notarization, SHA256SUMS + attestation on releases, security.txt/SECURITY.md, domain email | A release a stranger can verify end-to-end |
| **3 — Guides + outreach prep** | Per-OS install walkthroughs with real screenshots, CAC troubleshooting FAQ growth, then the militarycac pitch email | macOS validated on hardware; signed release live |

---

## Related

- Design system: [`01-design-system.md`](./01-design-system.md)
- Trust engineering & outreach readiness: [`02-trust-engineering.md`](./02-trust-engineering.md)
- Build prompt: [`BUILD-PROMPT.md`](./BUILD-PROMPT.md)
- Research pack (shared): `~/src/sites/8tp.dev/docs/anti-slop/`
