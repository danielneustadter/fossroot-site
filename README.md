# fossroot-site

Marketing / trust site for [Fossroot](https://github.com/danielneustadter/fossroot) —
the open-source, cross-platform replacement for DISA InstallRoot.

Astro 6, fully static, hand-authored tokens-first CSS ("civic paper" design system —
see `docs/redesign/`). Client JS is limited to four small things: the theme toggle,
the OS-detected download button, copy-hash buttons, and the animated terminal replay.
The page is fully usable with JS disabled.

![Fossroot site hero](docs/hero.png)

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static output in dist/
pnpm assets     # regenerate favicons + OG card into public/
```

## Updating for a new Fossroot release

Everything the page claims about releases lives in **`src/data/site.ts`** — version,
dates, download URLs, sizes, and SHA-256 hashes (copy them from the release's own
checksum files; never retype). When macOS ships a validated binary, fill in its row
and drop the "no download yet" state; the platform-status badges in the Engineers
section live in `src/components/Engineers.astro`.

## Deploying to Cloudflare Pages

- **Framework preset:** Astro · **Build command:** `pnpm build` ·
  **Output directory:** `dist`
- Custom domain: `fossroot.com`
- `public/_headers` carries the strict Content-Security-Policy and security headers;
  the site loads nothing from third parties (fonts are self-hosted) and has no
  analytics or cookies.

## Structure

```
src/data/site.ts        release facts, pins, URLs — the only file a release touches
src/styles/global.css   design tokens + base styles
src/layouts/Layout.astro
src/components/         Nav · Hero · How · Pipeline (SVG) · Downloads · Safety ·
                        Compare · Engineers · Faq · About · Footer · Mark
src/pages/index.astro   single page; robots.txt.ts generates robots + sitemap link
public/                 _headers, theme.js, favicons, OG card, screenshots
scripts/build-assets.mjs  favicon set + OG card generator (sharp)
docs/redesign/          design system, briefs, changelog
```

> **Note:** Fossroot is an unofficial community tool, not affiliated with, endorsed
> by, or supported by the U.S. Department of War, DISA, or any government agency.
> The site's footer carries the same disclaimer.
