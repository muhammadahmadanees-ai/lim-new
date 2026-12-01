/**
 * Centralized SEO Metadata & JSON-LD Utility
 *
 * Ensures every indexable page has:
 * - Unique <title> and <meta name="description">
 * - Canonical URL on https://www.limfactory.co
 * - Open Graph & Twitter Card tags
 * - Robots directives (no keywords meta tag)
 */

export const BASE_URL = 'https://www.limfactory.co';
export const DEFAULT_OG_IMAGE = `${BASE_URL}/tiles_cover.png`;
export const SITE_NAME = 'LIM Factory';

export function canonicalUrl(path = '/') {
  if (!path || path === '/') return `${BASE_URL}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_URL}${normalized}`;
}

export function buildMetadata({
  title,
  description,
  path = '/',
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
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
  const url = canonicalUrl(path);
  const imageUrl = ogImage || DEFAULT_OG_IMAGE;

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
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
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
