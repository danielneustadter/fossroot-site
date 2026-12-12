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
  // Contact is GitHub issues until a domain mailbox exists.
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
  version: "0.4.1",
  tag: "v0.4.1",
  date: "2026-12-12",
  url: "https://github.com/danielneustadter/fossroot/releases/tag/v0.4.1",
  checksumsNote:
    "Hashes below are copied from the checksum files published with the release itself. Every file also carries a signed build-provenance attestation: gh attestation verify <file> --repo danielneustadter/fossroot",
  downloads: [
    {
      os: "Windows",
      file: "fossroot-0.4.1-windows-x86_64.exe",
      href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.1/fossroot-0.4.1-windows-x86_64.exe",
      size: "5.0 MB",
      sha256: "be293ccdaa1c0c34171a6135b7eff70a201c5f49ad977e619b8bd934bc916e13",
      alternates: [
        {
          label: "Command-line version (fossroot-cli.exe)",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.1/fossroot-cli-0.4.1-windows-x86_64.exe",
          sha256: "d64ff9f131066ba1d17ff1d5b1fc31eae98fca4057f55b2239110acafb151888",
        },
        {
          label: "ARM64",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.1/fossroot-0.4.1-windows-arm64.exe",
          sha256: "8d4c8a00a6ec7756fe2071651b963cb79ce67c3372aa2fd3c44bf29f9e177c61",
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
      file: "Fossroot-0.4.1-macos-universal.dmg",
      href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.1/Fossroot-0.4.1-macos-universal.dmg",
      size: "5.8 MB",
      sha256: "c3628da2aa75022b932a373f3a8df378d6d06808e43a2f25547d09ccd33dfded",
      alternates: [
        {
          label: "zip",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.1/Fossroot-0.4.1-macos-universal.zip",
          sha256: "7fb637c32b17ca57156e5d17ba112098621dc4ce291bd17992ed73b4ed0bf89d",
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
      file: "fossroot_0.4.1-1_amd64.deb",
      href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.1/fossroot_0.4.1-1_amd64.deb",
      size: "3.1 MB",
      sha256: "98cd954c4662473f706db03eab66ad83f26af083a49377a7734a42270d4e07c1",
      alternates: [
        {
          label: "RPM",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.1/fossroot-0.4.1-1.x86_64.rpm",
          sha256: "c6e46d3a161a891b0704047ab87867d0e2213b352f49745eac9965e17030e7ec",
        },
        {
          label: "AppImage",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.4.1/Fossroot-0.4.1-x86_64.AppImage",
          sha256: "b3df74d087155ecbc1ee5379b067bef985d73469ce0982ce09a10178a69ebe0a",
        },
        {
          label: "arm64 / aarch64 builds",
          href: "https://github.com/danielneustadter/fossroot/releases/tag/v0.4.1",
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
