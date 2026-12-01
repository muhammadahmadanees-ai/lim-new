/**
 * /room-visualizer — Server-rendered Room Visualizer Page
 */

import { fetchAllCollections, fetchAllProducts } from '../../src/lib/supabase-server';
import HomeClient from '../../src/components/HomeClient';
import HomepageProductsJsonLd from '../../src/components/HomepageProductsJsonLd';
import { buildMetadata } from '../../src/lib/seo';

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: 'Room Visualizer — Terrazzo Tile Simulator | LIM Factory',
  description:
    'Experience handcrafted terrazzo tiles in your space with LIM Factory’s interactive room visualizer. Preview patterns, chip densities, and finishes.',
  path: '/room-visualizer',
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
