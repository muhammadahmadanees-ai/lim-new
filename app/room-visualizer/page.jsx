/**
 * /room-visualizer — Server-rendered Room Visualizer Page
 */

import { fetchAllCollections, fetchAllProducts } from '../../src/lib/supabase-server';
import HomeClient from '../../src/components/HomeClient';
import HomepageProductsJsonLd from '../../src/components/HomepageProductsJsonLd';
import { buildMetadata } from '../../src/lib/seo';

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: 'Terrazzo Room Visualizer | Preview Tiles in Your Space | LIM Factory',
  description:
    'Use LIM Factory’s terrazzo room visualizer to preview premium terrazzo tiles and chips in your living room, kitchen, or bathroom. Explore collections and request samples.',
  path: '/room-visualizer',
  ogImageAlt: 'Interactive terrazzo room visualizer by LIM Factory',
});

export default async function RoomVisualizerPage() {
  let collections = [];
  let products = [];

  try {
    [collections, products] = await Promise.all([
      fetchAllCollections(),
      fetchAllProducts(),
    ]);
  } catch (error) {
    console.error('Error fetching room-visualizer data:', error);
  }

  return (
    <>
      <HomepageProductsJsonLd collections={collections} products={products} />
      <HomeClient
        initialCollections={collections}
        initialProducts={products}
        initialSection="visualizer"
      />
    </>
  );
}
