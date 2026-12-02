/**
 * Centralized SEO Metadata & JSON-LD Utility
 *
 * Reusable across all indexable and non-indexable Next.js App Router pages.
 * Never emits <meta name="keywords"> (Google ignores it).
 * Uses locale `en_PK` and canonical host `https://www.limfactory.co`.
 */

export const BASE_URL = 'https://www.limfactory.co';
export const DEFAULT_OG_IMAGE = `${BASE_URL}/terrazzo-social.jpg`;
export const DEFAULT_OG_IMAGE_ALT = 'LIM Factory — Premium Terrazzo Tiles & Terrazzo Chips in Pakistan';
export const SITE_NAME = 'LIM Factory';

export function canonicalUrl(path = '/') {
  if (!path || path === '/') return `${BASE_URL}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_URL}${normalized}`;
}

export function buildMetadata({
  title,
  description,
  canonicalUrl: explicitCanonical,
  path = '/',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt,
  twitterCard = 'summary_large_image',
  robots = {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}) {
  const url = explicitCanonical || canonicalUrl(path);
  const imageUrl = ogImage || DEFAULT_OG_IMAGE;
  const imageAlt = ogImageAlt || title || DEFAULT_OG_IMAGE_ALT;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots,
    openGraph: {
      type: ogType,
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: 'en_PK',
      images: [
        {
          url: imageUrl,
          ...(imageUrl === DEFAULT_OG_IMAGE ? { width: 1200, height: 630 } : {}),
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: twitterCard,
      title,
      description,
      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
  };
}

export function catalogMetaDescription(description, fallback) {
  const text = description?.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  if (!text || text.length < 50) return fallback;
  if (text.length <= 160) return text;
  const excerpt = text.slice(0, 157).replace(/\s+\S*$/, '');
  return `${excerpt}…`;
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : canonicalUrl(item.url),
    })),
  };
}

export function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answerText || faq.answer,
      },
    })),
  };
}
