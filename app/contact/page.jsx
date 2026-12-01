/**
 * /contact — Server-rendered Contact Page
 *
 * Renders the homepage layout with the Contact section in focus.
 * Canonical: https://www.limfactory.co/contact
 * Zero hash in URL.
 */

import { fetchAllCollections, fetchAllProducts } from '../../src/lib/supabase-server';
import HomeClient from '../../src/components/HomeClient';
import HomepageProductsJsonLd from '../../src/components/HomepageProductsJsonLd';
import { buildMetadata } from '../../src/lib/seo';

export const revalidate = 3600; // ISR: 1 hour

export const metadata = buildMetadata({
  title: 'Contact LIM Factory | Request Terrazzo Tile Samples & Quotes',
  description:
    'Contact LIM Factory to request terrazzo tile samples, discuss custom projects, or get a quote for premium terrazzo tiles and terrazzo chips in Pakistan and worldwide.',
  path: '/contact',
  ogImageAlt: 'Contact LIM Factory for terrazzo tile samples and architectural quotes',
});

export default async function ContactPage() {
  let collections = [];
  let products = [];

  try {
    [collections, products] = await Promise.all([
      fetchAllCollections(),
      fetchAllProducts(),
    ]);
  } catch (error) {
    console.error('Error fetching contact page data:', error);
  }

  return (
    <>
      <HomepageProductsJsonLd collections={collections} products={products} />
      <HomeClient
        initialCollections={collections}
        initialProducts={products}
        initialSection="contact"
      />
    </>
  );
}
