/**
 * /collections — Server-rendered Collections Page
 *
 * Renders the homepage layout with the Collections section in focus.
 * Canonical: https://www.limfactory.co/collections
 * Zero hash in URL.
 */

import { fetchAllCollections, fetchAllProducts } from '../../src/lib/supabase-server';
import HomeClient from '../../src/components/HomeClient';
import HomepageProductsJsonLd from '../../src/components/HomepageProductsJsonLd';
import { buildMetadata } from '../../src/lib/seo';

export const revalidate = 3600; // ISR: 1 hour

export const metadata = buildMetadata({
  title: 'Terrazzo Tiles & Terrazzo Chips | LIM Factory',
  description:
    'Browse premium terrazzo tiles, terrazzo chips, and custom surface collections by LIM Factory. Request samples for your next project.',
  path: '/collections',
  ogImageAlt: 'LIM Factory terrazzo tile collections and terrazzo chips catalog',
});

export default async function CollectionsPage() {
  let collections = [];
  let products = [];

  try {
    [collections, products] = await Promise.all([
      fetchAllCollections(),
      fetchAllProducts(),
    ]);
  } catch (error) {
    console.error('Error fetching collections page data:', error);
  }

  return (
    <>
      <HomepageProductsJsonLd collections={collections} path="/collections" />
      <HomeClient
        initialCollections={collections}
        initialProducts={products}
        initialSection="collections"
      />
    </>
  );
}
