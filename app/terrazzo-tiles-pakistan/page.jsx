/**
 * /terrazzo-tiles-pakistan — Dedicated Pakistan Terrazzo Landing Page
 */

import Link from 'next/link';
import { fetchAllCollections, fetchAllProducts } from '../../src/lib/supabase-server';
import { slugify } from '../../src/lib/slugify';
import { buildMetadata, buildFaqSchema } from '../../src/lib/seo';
import Breadcrumbs from '../../src/components/Breadcrumbs';

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: 'Terrazzo Tiles in Pakistan | Premium Surfaces | LIM Factory',
  description:
    'Explore premium terrazzo tiles and terrazzo chips in Pakistan by LIM Factory. Browse collections, request samples, and enquire about custom projects.',
  path: '/terrazzo-tiles-pakistan',
  ogImageAlt: 'Premium terrazzo tiles and terrazzo chips in Pakistan by LIM Factory',
});

const PAKISTAN_FAQS = [
  {
    question: 'Where are LIM Factory terrazzo tiles manufactured in Pakistan?',
    answer:
      'LIM Factory originated in Mustafabad, Lahore, Punjab, Pakistan, where our architect-led team crafts precast terrazzo tiles and terrazzo chips from 100% recycled marble.',
  },
  {
    question: 'Does LIM Factory deliver terrazzo tiles across Pakistan?',
    answer:
      'Yes. We dispatch crated terrazzo floor tiles and physical terrazzo tile sample boxes nationwide across Lahore, Islamabad, Rawalpindi, Karachi, Multan, Faisalabad, and surrounding regions.',
  },
  {
    question: 'Can I order custom terrazzo tiles and 60x60 formats in Pakistan?',
    answer:
      'Yes. Standard sizes include 30×30 cm, 30×60 cm, 45×45 cm, 60×60 cm, and 60×120 cm, with custom chip colors and sizing available on order (minimum order 20 sqft).',
  },
];

export default async function TerrazzoTilesPakistanPage() {
  let collections = [];
  let products = [];

  try {
    [collections, products] = await Promise.all([
      fetchAllCollections(),
      fetchAllProducts(),
    ]);
  } catch (error) {
    console.error('Error fetching Pakistan page data:', error);
  }

  const leafCollections = collections.filter((c) => c.type !== 'category');
  const featuredProducts = products.slice(0, 8);
  const faqSchema = buildFaqSchema(PAKISTAN_FAQS);

  return (
    <div style={{ minHeight: '100vh', background: '#f8f7f5', color: '#222' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'Terrazzo Tiles in Pakistan', url: '/terrazzo-tiles-pakistan' },
          ]}
        />

        <h1 style={{ fontSize: '2.35rem', fontWeight: 700, marginBottom: '1rem', color: '#111' }}>
          Premium Terrazzo Tiles in Pakistan
        </h1>
        <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: '#444', marginBottom: '2rem' }}>
          Originated in Mustafabad, Lahore, LIM Factory is a trusted terrazzo tile supplier in Pakistan crafting
          architectural terrazzo floor tiles, terrazzo chips tiles, and custom terrazzo surfaces from 100% recycled
          marble. Engineered for residential kitchens, bathrooms, living rooms, and commercial developments, our tiles
          combine traditional stone longevity with modern hydraulic precision.
        </p>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '1rem' }}>
            Explore Terrazzo Collections &amp; Featured Designs
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.25rem' }}>
            {leafCollections.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${slugify(col.name)}`}
                style={{
                  background: '#fff',
                  border: '1px solid #ddd',
                  padding: '0.75rem 1.2rem',
                  borderRadius: '6px',
                  color: '#111',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Explore {col.name} collection &rarr;
              </Link>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
            {featuredProducts.map((prod) => (
              <Link
                key={prod.id}
                href={`/products/${slugify(prod.name)}`}
                style={{
                  background: '#fff',
                  border: '1px solid #e5e5e5',
                  borderRadius: '8px',
                  padding: '1rem',
                  color: '#111',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                {prod.name} terrazzo tile &rarr;
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.6rem' }}>Terrazzo Tile Samples Nationwide</h2>
            <p style={{ lineHeight: 1.7, color: '#444' }}>
              Request physical terrazzo tile samples via our <Link href="/contact" style={{ color: '#8a6d3b' }}>contact page</Link> or
              preview textures first in our <Link href="/room-visualizer" style={{ color: '#8a6d3b' }}>terrazzo room visualizer</Link>.
            </p>
          </div>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.6rem' }}>Regional Coverage in Punjab &amp; Lahore</h2>
            <p style={{ lineHeight: 1.7, color: '#444' }}>
              Explore dedicated local information for{' '}
              <Link href="/terrazzo-tiles-punjab" style={{ color: '#8a6d3b' }}>terrazzo tiles in Punjab</Link> and{' '}
              <Link href="/terrazzo-tiles-lahore" style={{ color: '#8a6d3b' }}>terrazzo tiles in Lahore</Link>.
            </p>
          </div>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '1rem' }}>
            Frequently Asked Questions — Terrazzo Tiles Pakistan
          </h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {PAKISTAN_FAQS.map((faq) => (
              <div key={faq.question} style={{ background: '#fff', padding: '1.25rem', borderRadius: '8px', border: '1px solid #e5e5e5' }}>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 700, marginBottom: '0.4rem' }}>{faq.question}</h3>
                <p style={{ color: '#444', lineHeight: 1.65, margin: 0 }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Link
            href="/contact"
            style={{ background: '#111', color: '#fff', padding: '0.9rem 1.6rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Request terrazzo tile samples
          </Link>
          <a
            href="https://wa.me/923164934687"
            target="_blank"
            rel="noreferrer"
            style={{ background: '#25D366', color: '#fff', padding: '0.9rem 1.6rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            WhatsApp +92 316 4934687
          </a>
          <Link
            href="/collections"
            style={{ background: '#fff', color: '#111', border: '1px solid #ccc', padding: '0.9rem 1.6rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Browse terrazzo tile collections
          </Link>
        </div>
      </main>
    </div>
  );
}
