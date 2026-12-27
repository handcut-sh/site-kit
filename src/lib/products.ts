export interface HandcutProduct {
  id: string;
  name: string;
  displayName: string;
  tagline: string;
  summary: string;
  accent: string;
  repo: string;
  repoSlug: string;
  siteUrl: string;
  homebrewCask: string;
  scoopApp: string;
  language: string;
  license: string;
  platforms: string[];
  ditherScene: string;
}

export const HANDCUT_ORG = "https://github.com/handcut-sh";
export const HANDCUT_SITE = "https://handcut-sh.github.io/";
export const HANDCUT_BRAND = "https://github.com/handcut-sh/brand";
export const HOMEBREW_TAP = "https://github.com/handcut-sh/homebrew-tap";
export const SCOOP_BUCKET = "https://github.com/handcut-sh/scoop-bucket";

export const PRODUCTS: HandcutProduct[] = [
  {
    id: "shinku",
    name: "Shinku",
    displayName: "Shinku 真紅",
    tagline: "Your disk is full. See what can go.",
    summary:
      "Fast, native disk usage analyzer and cleaner for Windows, macOS, Linux and WSL. Marks replaceable builds, caches, node_modules and AI models in red.",
    accent: "#b81128",
    repo: "https://github.com/handcut-sh/shinku",
    repoSlug: "handcut-sh/shinku",
    siteUrl: "https://handcut-sh.github.io/shinku/",
    homebrewCask: "handcut-sh/tap/shinku",
    scoopApp: "handcut/shinku",
    language: "Blood",
    license: "MIT",
    platforms: ["Windows 10+", "macOS 15+", "Linux", "WSL 2"],
    ditherScene: "shinku-mark",
  },
  {
    id: "tenon",
    name: "Tenon",
    displayName: "Tenon",
    tagline: "The git client that keeps up.",
    summary:
      "Fast, GPU-accelerated Git client for Windows, WSL, macOS and Linux. Instant live refresh, native-speed WSL repos, worktrees, rich previews and optional AI commit messages.",
    accent: "#0f7a6f",
    repo: "https://github.com/handcut-sh/tenon",
    repoSlug: "handcut-sh/tenon",
    siteUrl: "https://handcut-sh.github.io/tenon/",
    homebrewCask: "handcut-sh/tap/tenon",
    scoopApp: "handcut/tenon",
    language: "Rust",
    license: "Apache-2.0",
    platforms: ["Windows 10+", "macOS 11+", "Linux", "WSL 2"],
    ditherScene: "tenon-mark",
  },
];

export const siblingProducts = (currentId?: string) =>
  PRODUCTS.filter((p) => p.id !== currentId);
