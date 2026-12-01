import { fetchAllCollections, fetchAllProducts } from '../src/lib/supabase-server';
import { slugify } from '../src/lib/slugify';

const BASE_URL = 'https://www.limfactory.co';

export const revalidate = 86400; // ISR: 24 hours

export default async function sitemap() {
  try {
    const [collections, products] = await Promise.all([
      fetchAllCollections(),
      fetchAllProducts(),
    ]);

    const now = new Date();

    const staticRoutes = [
      { url: `${BASE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
      { url: `${BASE_URL}/collections`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
      { url: `${BASE_URL}/terrazzo-tiles-pakistan`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
      { url: `${BASE_URL}/terrazzo-tiles-punjab`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
      { url: `${BASE_URL}/terrazzo-tiles-lahore`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
      { url: `${BASE_URL}/room-visualizer`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
      { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
      { url: `${BASE_URL}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
      { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
      { url: `${BASE_URL}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
      { url: `${BASE_URL}/terms-of-service`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    ];

    const collectionEntries = collections
      .filter((col) => col.type !== 'category')
      .map((col) => ({
        url: `${BASE_URL}/collections/${slugify(col.name)}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.85,
      }))
      .filter((entry) => !entry.url.endsWith('/collections/'));

    const productEntries = products
      .map((prod) => ({
        url: `${BASE_URL}/products/${slugify(prod.name)}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: 0.85,
      }))
      .filter((entry) => !entry.url.endsWith('/products/'));

    return [
      ...staticRoutes,
      ...collectionEntries,
      ...productEntries,
    ];
  } catch (error) {
    console.error('Error generating dynamic sitemap:', error);
    return [
      {
        url: `${BASE_URL}/`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 1.0,
      },
    ];
  }
}
