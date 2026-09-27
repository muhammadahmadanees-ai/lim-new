/**
 * Helper to normalize image URLs pointing to Supabase storage.
 * If an image URL contains a legacy/defunct Supabase project hostname,
 * it replaces it with the currently active Supabase host.
 */
export function normalizeImageUrl(url) {
  if (!url || typeof url !== 'string') return url;

  const activeBaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wgthxkqhjaxjccmeitwt.supabase.co';
  try {
    const activeHost = new URL(activeBaseUrl).hostname;
    // Replace defunct or alternate Supabase hostnames with active host
    return url.replace(/kagimdnkyqfduhcbkceo\.supabase\.co|wqkdkypfpgvubxfzokmg\.supabase\.co/g, activeHost);
  } catch (e) {
    return url;
  }
}
