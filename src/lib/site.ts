export function createSiteHelpers(baseUrl: string) {
  const base = baseUrl.replace(/\/?$/, "/");
  return {
    asset: (path: string) => `${base}${path.replace(/^\/+/, "")}`,
    page: (path: string) => `${base}${path.replace(/^\/+/, "")}`,
  };
}

/** Classes of a secondary (outlined) button. */
export const secondaryButton =
  "inline-flex h-12 items-center justify-center max-sm:w-full gap-2.5 border border-border bg-background px-6 font-semibold transition-colors hover:bg-muted";
