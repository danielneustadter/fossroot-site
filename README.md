# fossroot-site

Marketing / demo site for [Fossroot](https://github.com/danielneustadter/fossroot) —
the open-source, cross-platform replacement for DISA InstallRoot.

Zero-build static site: plain HTML + CSS + a small vanilla-JS terminal animation.
No framework, no dependencies, no build step. Designed for Cloudflare Pages.

![Fossroot site hero](docs/hero.png)

## What's on the page

- **Animated terminal** replaying a real `fossroot status` run (fetch → verify → diff)
- **InstallRoot vs Fossroot** comparison table
- **Trust model walkthrough** — never ships certs, pinned-root CMS verification, fail-closed —
  including the actual SHA-256 pins from
  [`verify.rs`](https://github.com/danielneustadter/fossroot/blob/main/crates/fossroot-core/src/verify.rs)
- **Real screenshots** of the GUI and CLI (copied from the fossroot repo's `docs/`)
- **CLI reference**, platform-support matrix, and the wider CAC/PKI suite roadmap
- Unofficial-tool disclaimer in the footer

<details>
<summary>Full-page screenshot</summary>

![Full page](docs/full.png)

</details>

## Local development

```bash
python -m http.server 4337 --directory .
```

Then open http://localhost:4337. There is nothing to install or build.

## Deploying to Cloudflare Pages

1. Push this repo to GitHub and connect it in **Cloudflare Dashboard → Workers & Pages →
   Create → Pages → Connect to Git**.
2. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
3. Add the custom domain (`fossroot.com`) under the project's **Custom domains** tab.

The [`_headers`](_headers) file sets a strict Content-Security-Policy and the usual
security headers — Cloudflare Pages picks it up automatically.

## Structure

```
index.html      the whole site (single page)
styles.css      dark theme, no framework
app.js          typed-terminal animation (respects prefers-reduced-motion)
_headers        Cloudflare Pages security headers (CSP, XFO, etc.)
assets/         GUI + CLI screenshots from the fossroot repo
favicon.svg     shield mark
docs/           README screenshots
```

> **Note:** Fossroot is an unofficial community tool, not affiliated with, endorsed by, or
> supported by the U.S. Department of War, DISA, or any government agency. The site's footer
> carries the same disclaimer.
