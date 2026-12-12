/**
 * Site-wide facts. Everything the page claims about releases lives here:
 * update this file (only) when a new release ships. Hashes come from the
 * release's own .sha256 / SHA256SUMS assets; never retype them by hand,
 * copy-paste from the published files.
 */

export const site = {
  url: "https://fossroot.com",
  title: "Fossroot: install DoD certificates on your own computer",
  description:
    "Fossroot is a free, open-source replacement for DISA InstallRoot. It installs the DoD certificates your personal Windows, Mac, or Linux computer needs to reach military websites, fetched live from DISA and verified against roots pinned in public source code.",
  repo: "https://github.com/danielneustadter/fossroot",
  // Contact is GitHub issues until a domain mailbox exists (see docs/redesign/02-trust-engineering.md).
  contact: "https://github.com/danielneustadter/fossroot/issues",
};

export type DownloadRow = {
  os: "Windows" | "macOS" | "Linux";
  /** null = no binary for this OS yet; the row says so honestly */
  file: string | null;
  href: string | null;
  size: string | null;
  sha256: string | null;
  /** additional package formats, shown as secondary links */
  alternates?: { label: string; href: string; sha256: string }[];
  signing: { state: "signed" | "unsigned" | "none"; note: string };
  /** trust-store integration validated on real hardware */
  validated?: boolean;
  note?: string;
};

export const release = {
  version: "0.4.0",
  tag: "v0.4.0",
  date: "2026-12-11",
  url: "https://github.com/danielneustadter/fossroot/releases/tag/v0.4.0",
  checksumsNote:
    "Hashes below are copied from the checksum files published with the release itself. Every file also carries a signed build-provenance attestation: gh attestation verify <file> --repo danielneustadter/fossroot",
  downloads: [
    {
      os: "Windows",
      file: "fossroot-0.4.0-windows-x86_64.exe",
      href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.0/fossroot-0.4.0-windows-x86_64.exe",
      size: "4.9 MB",
      sha256: "449e54d0f1173fa303bf890daebb11bff2b58d5dfeac09bb7408237eeb415661",
      alternates: [
        {
          label: "Command-line version (fossroot-cli.exe)",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.0/fossroot-cli-0.4.0-windows-x86_64.exe",
          sha256: "f27d3fcde56b3371df224e754baec94d9074d6a7bce091234e62bae0d0c720c7",
        },
        {
          label: "ARM64",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.0/fossroot-0.4.0-windows-arm64.exe",
          sha256: "a270bdbff862a97b0498acb51dcbbd81747e600d956667baa94e5f868e3fd517",
        },
      ],
      validated: true,
      signing: {
        state: "unsigned",
        note: "Not yet code-signed, so Windows SmartScreen will warn on first run (More info, then Run anyway). Verify the SHA-256 above first. Double-click for the app; use fossroot-cli.exe in a terminal or script.",
      },
    },
    {
      os: "macOS",
      file: "Fossroot-0.4.0-macos-universal.dmg",
      href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.0/Fossroot-0.4.0-macos-universal.dmg",
      size: "5.7 MB",
      sha256: "e152abb4cbb926daa158a08f31ded686047a96107f65ebfae639a35fe292e817",
      alternates: [
        {
          label: "zip",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.0/Fossroot-0.4.0-macos-universal.zip",
          sha256: "ed86c277757fa081d848c2d64646a7b76d2b23726e90bd7e6d98d4e673aebd2d",
        },
      ],
      validated: true,
      signing: {
        state: "unsigned",
        note: "Universal (Apple Silicon and Intel). Signed but not yet notarized: on first launch open System Settings, Privacy & Security, and click Open Anyway.",
      },
    },
    {
      os: "Linux",
      file: "fossroot_0.4.0-1_amd64.deb",
      href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.0/fossroot_0.4.0-1_amd64.deb",
      size: "3.1 MB",
      sha256: "77e25103081999c7da94da53a4b980eff25bfbb1b475794c0a1e1b865142d204",
      alternates: [
        {
          label: "RPM",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.0/fossroot-0.4.0-1.x86_64.rpm",
          sha256: "d34d14365c17fe50eefa810bf01a798b438a4b1e16df040bc29e7f0eaebc5cfa",
        },
        {
          label: "AppImage",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.0/Fossroot-0.4.0-x86_64.AppImage",
          sha256: "e91d9931147dd8920dfaf9a27dc6f573948206ae2f28f4e7599218135fb7151d",
        },
        {
          label: "arm64 / aarch64 builds",
          href: "https://github.com/danielneustadter/fossroot/releases/tag/v0.4.0",
          sha256: "see SHA256SUMS.linux-aarch64",
        },
      ],
      validated: true,
      signing: {
        state: "unsigned",
        note: "Packages are not yet signed; a SHA256SUMS file ships with the release. Install and removal are exercised against a real system trust store in CI on every push.",
      },
    },
  ] as DownloadRow[],
};
/** The four pinned anchors, verbatim from crates/fossroot-core/src/verify.rs */
export const pins = [
  { name: "DoD Root CA 3", sha256: "b107b33f453e5510f68e513110c6f6944bacc263df0137f821c1b3c2f8f863d2" },
  { name: "DoD Root CA 4", sha256: "559a5189452b13f8233f0022363c06f26e3c517c1d4b77445035959df3244f74" },
  { name: "DoD Root CA 5", sha256: "1f4ede9dc2a241f6521bf518424acd49ebe84420e69daf5bac57af1f8ee294a9" },
  { name: "DoD Root CA 6", sha256: "2a5e41aca93df7cc496d2369b7a0a037045d502f1abaaf76975fc07c6660cf93" },
];

export const verifyRsUrl =
  "https://github.com/danielneustadter/fossroot/blob/main/crates/fossroot-core/src/verify.rs";
