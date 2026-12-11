const LEGACY_STORAGE_HOST = /\.supabase\.co$/i;

/**
 * Serve stored files through the same Lovable Cloud endpoint used by the API.
 * Older records contain absolute supabase.co URLs, which some desktop networks
 * block even though the rest of the application remains reachable.
 */
export function resolveStorageUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined;

  const cloudUrl = import.meta.env.VITE_SUPABASE_URL;
  if (!cloudUrl) return url;

  try {
    const storedUrl = new URL(url);
    if (!LEGACY_STORAGE_HOST.test(storedUrl.hostname) || !storedUrl.pathname.startsWith("/storage/")) {
      return url;
    }

    const cloudOrigin = new URL(cloudUrl).origin;
    return new URL(`${storedUrl.pathname}${storedUrl.search}${storedUrl.hash}`, cloudOrigin).toString();
  } catch {
    return url;
  }
}
