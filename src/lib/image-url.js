/**
 * Helper to normalize image URLs pointing to Supabase storage
 * and generate responsive WebP/AVIF srcset strings.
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

/**
 * Given a base optimized image URL (e.g. .../cream-terrazzo-tile-800.webp),
 * returns responsive 400w / 800w / 1600w srcset if it follows the dimension naming convention.
 */
export function getResponsiveSrcSet(url) {
  if (!url || typeof url !== 'string') return undefined;
  const match = url.match(/^(.*)-(400|800|1600)\.(webp|avif)(\?.*)?$/i);
  if (!match) return undefined;
  const [, prefix, , ext, query = ''] = match;
  return `${prefix}-400.${ext}${query} 400w, ${prefix}-800.${ext}${query} 800w, ${prefix}-1600.${ext}${query} 1600w`;
}
