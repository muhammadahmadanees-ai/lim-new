/**
 * /faq — Server-rendered FAQ Page
 *
 * Renders the homepage layout with the FAQ section in focus.
 * Canonical: https://www.limfactory.co/faq
 * Zero hash in URL.
 */

import { fetchAllCollections, fetchAllProducts } from '../../src/lib/supabase-server';
import HomeClient from '../../src/components/HomeClient';
import HomepageProductsJsonLd from '../../src/components/HomepageProductsJsonLd';
import { buildMetadata } from '../../src/lib/seo';

export const revalidate = 3600; // ISR: 1 hour

export const metadata = buildMetadata({
  title: 'Terrazzo Tiles FAQ | Samples, Installation & Maintenance | LIM Factory',
  description:
    'Find answers about LIM Factory terrazzo tiles in Pakistan, including terrazzo tile samples, custom orders, installation, maintenance, delivery, and terrazzo chips.',
  path: '/faq',
  ogImageAlt: 'Frequently asked questions about LIM Factory terrazzo tiles',
});

export default async function FAQPage() {
  let collections = [];
  let products = [];

  try {
    [collections, products] = await Promise.all([
      fetchAllCollections(),
      fetchAllProducts(),
    ]);
  } catch (error) {
    console.error('Error fetching FAQ page data:', error);
  }

  // Pre-compute dynamic sizes for FAQ
  const allSizes = new Set();
  products.forEach((prod) => {
    const sizes =
      prod.sizes || prod.size || prod.availablesizes || prod.available_sizes || '';
    if (typeof sizes === 'string' && sizes.trim()) {
      sizes.split(',').forEach((s) => {
        const trimmed = s.trim();
        if (trimmed) allSizes.add(trimmed);
      });
    }
  });
  const sizesArray = Array.from(allSizes).filter((s) => s.length > 0);
  let initialSizes = null;
  if (sizesArray.length > 0) {
    const formatted = sizesArray.map((s) => `<strong>${s.replace(/x/gi, '×')} cm</strong>`);
    if (formatted.length === 1) {
      initialSizes = formatted[0];
    } else if (formatted.length === 2) {
      initialSizes = `${formatted[0]} and ${formatted[1]}`;
    } else {
      const last = formatted.pop();
      initialSizes = `${formatted.join(', ')}, and ${last}`;
    }
  }

  return (
    <>
      <HomepageProductsJsonLd collections={collections} products={products} />
      <HomeClient
        initialCollections={collections}
        initialProducts={products}
        initialSizes={initialSizes}
        initialSection="faq"
      />
    </>
  );
}
