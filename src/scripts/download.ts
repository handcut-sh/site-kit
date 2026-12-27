export interface DownloadConfig {
  repoSlug: string;
  files: {
    macos: RegExp;
    windows: RegExp;
    linux: RegExp;
  };
}

export function initDownload(config: DownloadConfig) {
  const platform = (
    (navigator as Navigator & { userAgentData?: { platform: string } }).userAgentData?.platform ||
    navigator.platform ||
    navigator.userAgent
  ).toLowerCase();

  const system = platform.includes("mac")
    ? "macos"
    : platform.includes("win")
      ? "windows"
      : platform.includes("linux") && !/android/i.test(navigator.userAgent)
        ? "linux"
        : null;

  const labels = {
    macos: "Download for macOS",
    windows: "Download for Windows",
    linux: "Download for Linux",
  };

  const buttons = document.querySelectorAll<HTMLAnchorElement>("[data-download], [data-download-small]");
  if (system) {
    document.querySelectorAll<HTMLElement>("[data-download-label]").forEach((label) => {
      label.textContent = labels[system];
    });
    document.querySelectorAll<HTMLElement>("[data-download-icon]").forEach((icon) => {
      icon.hidden = icon.dataset.downloadIcon !== system;
    });
  }

  fetch(`https://api.github.com/repos/${config.repoSlug}/releases/latest`)
    .then((response) => (response.ok ? response.json() : null))
    .then((release) => {
      if (!release) return;
      const version = release.tag_name.replace(/^v/, "");
      const wanted = system && config.files[system];
      const file = wanted && release.assets.find((a: { name: string }) => wanted.test(a.name));
      if (file) buttons.forEach((button) => (button.href = file.browser_download_url));

      const pill = document.getElementById("release-pill") as HTMLAnchorElement | null;
      const pillText = document.getElementById("release-text");
      if (pill && pillText) {
        pill.href = release.html_url;
        pillText.textContent = `Version ${version} is out`;
      }

      const note = document.getElementById("version-note");
      if (!note) return;
      note.textContent = `Version ${version} · `;
      const link = document.createElement("a");
      link.href = release.html_url;
      link.className = "text-link hover:underline";
      link.textContent = "What's new";
      note.append(link);
    })
    .catch(() => {});
}
