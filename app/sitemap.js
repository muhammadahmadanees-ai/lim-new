import { fetchAllCollections, fetchAllProducts } from '../src/lib/supabase-server';
import { slugify } from '../src/lib/slugify';

const BASE_URL = 'https://www.limfactory.co';

export const revalidate = 86400; // ISR: 24 hours

const staticRoutes = [
  { url: `${BASE_URL}/` },
  { url: `${BASE_URL}/collections` },
  { url: `${BASE_URL}/terrazzo-tiles-pakistan` },
  { url: `${BASE_URL}/terrazzo-tiles-punjab` },
  { url: `${BASE_URL}/terrazzo-tiles-lahore` },
  { url: `${BASE_URL}/room-visualizer` },
  { url: `${BASE_URL}/about` },
  { url: `${BASE_URL}/faq` },
  { url: `${BASE_URL}/contact` },
  { url: `${BASE_URL}/privacy-policy` },
  { url: `${BASE_URL}/terms-of-service` },
];

export default async function sitemap() {
  try {
    const [collections, products] = await Promise.all([
      fetchAllCollections(),
      fetchAllProducts(),
    ]);

    const collectionEntries = collections
      .filter((col) => col.type !== 'category')
      .map((col) => ({
        url: `${BASE_URL}/collections/${slugify(col.name)}`,
      }))
      .filter((entry) => !entry.url.endsWith('/collections/'));

    const productEntries = products
      .map((prod) => ({
        url: `${BASE_URL}/products/${slugify(prod.name)}`,
      }))
      .filter((entry) => !entry.url.endsWith('/products/'));

    return [
      ...staticRoutes,
      ...collectionEntries,
      ...productEntries,
    ];
  } catch (error) {
    console.error('Error generating dynamic sitemap:', error);
    return staticRoutes;
  }
}
