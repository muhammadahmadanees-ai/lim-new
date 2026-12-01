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
    'Buy premium handcrafted terrazzo tiles and terrazzo chips in Pakistan from LIM Factory. 100% recycled marble tiles with nationwide delivery to Lahore, Islamabad, and Karachi.',
  path: '/terrazzo-tiles-pakistan',
});

const PAKISTAN_FAQS = [
  {
    question: 'Does LIM Factory deliver terrazzo tiles across Pakistan?',
    answer:
      'Yes. From our manufacturing facility on Lahore–Kasur Road, we dispatch palletized terrazzo tiles and physical sample boxes nationwide to Lahore, Islamabad, Rawalpindi, Karachi, Faisalabad, Multan, and Peshawar.',
  },
  {
    question: 'How can I request terrazzo tile samples in Pakistan?',
    answer:
      'You can request physical samples through our Contact page or WhatsApp (+92-316-4934687). Our team helps you select chip colors, finishes, and tile sizes before production.',
  },
  {
    question: 'What is the minimum order quantity and lead time in Pakistan?',
    answer:
      'Our minimum order quantity is 20 sq. ft. Made-to-order terrazzo batches typically take 2 to 4 weeks depending on volume and custom sizing.',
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
          LIM Factory is a Lahore-based architectural terrazzo manufacturer producing precast terrazzo floor tiles, wall
          tiles, and graded marble terrazzo chips for projects across Pakistan. Handcrafted from 100% recycled Pakistani
          marble aggregates, our tiles are engineered to withstand Pakistan&apos;s climate while delivering timeless
          architectural character.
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
                View {col.name} &rarr;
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
                {prod.name} &rarr;
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.6rem' }}>Sample Request Process</h2>
            <p style={{ lineHeight: 1.7, color: '#444' }}>
              Share your project location and preferred designs via our <Link href="/contact" style={{ color: '#8a6d3b' }}>contact form</Link> or
              WhatsApp. We ship physical terrazzo tile samples so architects and homeowners can review stone tones in
              natural site lighting.
            </p>
          </div>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.6rem' }}>Nationwide Supply &amp; Delivery</h2>
            <p style={{ lineHeight: 1.7, color: '#444' }}>
              Crated and palletized shipments leave our Lahore–Kasur Road factory for residential, retail, and commercial
              sites across <Link href="/terrazzo-tiles-punjab" style={{ color: '#8a6d3b' }}>Punjab</Link>,{' '}
              <Link href="/terrazzo-tiles-lahore" style={{ color: '#8a6d3b' }}>Lahore</Link>, Islamabad, and Karachi.
            </p>
          </div>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '1rem' }}>
            Frequently Asked Questions — Terrazzo Tiles in Pakistan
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
            Request Samples / Quote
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
            Browse Collections
          </Link>
        </div>
      </main>
    </div>
  );
}
