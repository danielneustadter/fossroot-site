/**
 * Site-wide facts. Everything the page claims about releases lives here —
 * update this file (only) when a new release ships. Hashes come from the
 * release's own .sha256 / SHA256SUMS assets; never retype them by hand,
 * copy-paste from the published files.
 */

export const site = {
  url: "https://fossroot.com",
  title: "Fossroot — install DoD certificates on your own computer",
  description:
    "Fossroot is a free, open-source replacement for DISA InstallRoot. It installs the DoD certificates your personal Windows, Mac, or Linux computer needs to reach military websites — fetched live from DISA and verified against roots pinned in public source code.",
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
  version: "0.2.0",
  tag: "v0.2.0",
  date: "2026-08-02",
  url: "https://github.com/danielneustadter/fossroot/releases/tag/v0.2.0",
  checksumsNote:
    "Hashes below are copied from the checksum files published with the release itself.",
  downloads: [
    {
      os: "Windows",
      file: "fossroot.exe",
      href: "https://github.com/danielneustadter/fossroot/releases/download/v0.2.0/fossroot.exe",
      size: "4.8 MB",
      sha256: "4b0c0126ffc287fc545d3bac97918018f2e884adf6ab534caf4fb22cde84df71",
      signing: {
        state: "unsigned",
        note: "Not yet code-signed — Windows SmartScreen will warn on first run. Verify the SHA-256 above instead, or build from source.",
      },
    },
    {
      os: "macOS",
      file: null,
      href: null,
      size: null,
      sha256: null,
      signing: { state: "none", note: "" },
      validated: true,
      note: "macOS support is validated on real hardware (Apple Silicon — full install, status, and remove roundtrip, PR #1). A prebuilt, notarized download isn't published yet; until it is, build from source with one command: cargo build --release.",
    },
    {
      os: "Linux",
      file: "fossroot_0.2.0-1_amd64.deb",
      href: "https://github.com/danielneustadter/fossroot/releases/download/v0.2.0/fossroot_0.2.0-1_amd64.deb",
      size: "3.2 MB",
      sha256: "6519202a9854a24f5e2977ccaf868b64d3d400708727ebe5692f3bd32fb1afc3",
      alternates: [
        {
          label: "RPM",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.2.0/fossroot-0.2.0-1.x86_64.rpm",
          sha256: "a73a912ee7b87f8785267059ad8f05464b609421e9a519469b6fc46b60f78502",
        },
        {
          label: "AppImage",
          href: "https://github.com/danielneustadter/fossroot/releases/download/v0.2.0/Fossroot-0.2.0-x86_64.AppImage",
          sha256: "0539206c1eb3c002a27b7907308328f9a29aa40210b09aa89946e550d015b4be",
        },
      ],
      signing: {
        state: "unsigned",
        note: "Packages are not yet signed; a SHA256SUMS file ships with the release. Hardware validation of the Linux trust-store integration is still in progress.",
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
