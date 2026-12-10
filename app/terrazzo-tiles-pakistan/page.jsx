/**
 * /terrazzo-tiles-pakistan — Dedicated Pakistan Terrazzo Landing Page
 */

import Link from 'next/link';
import { fetchAllCollections, fetchAllProducts } from '../../src/lib/supabase-server';
import { buildMetadata, buildFaqSchema } from '../../src/lib/seo';
import Breadcrumbs from '../../src/components/Breadcrumbs';
import { TerrazzoActions, TerrazzoCollectionCards, TerrazzoSwatches } from '../../src/components/TerrazzoLanding';
import styles from '../../src/components/TerrazzoLanding.module.css';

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
  {
    question: 'What affects the price of terrazzo tiles in Pakistan?',
    answer:
      'Your quote depends on the tile design and size, the quantity, any custom work, and the delivery destination. Share the design reference, preferred size, approximate area and delivery city so the team can quote your project.',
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
  const featuredProducts = products.filter((product) => product.img && product.name?.trim()).slice(0, 8);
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
          LIM Factory makes architectural terrazzo tiles and custom surfaces from recycled marble in Lahore and ships
          across Pakistan. Compare Single Body and Dual Body designs, then request a physical sample or get a quote
          for delivery to your project city.
        </p>
        <TerrazzoActions location="Pakistan" />

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '1rem' }}>
            Explore terrazzo tile designs
          </h2>
          <TerrazzoSwatches products={featuredProducts} collections={leafCollections} />
          <TerrazzoCollectionCards collections={leafCollections} />
          <Link href="/collections" style={{ color: '#86181b', textDecoration: 'underline' }}>
            Browse the full terrazzo catalogue
          </Link>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '0.65rem' }}>
            Compare Single Body and Dual Body terrazzo
          </h2>
          <div className={styles.comparison}>
            <article>
              <h3><Link href="/collections/single-body-tiles">Single Body Tiles</Link></h3>
              <p>Explore designs with geometric marble inlays. <Link href="/products/black-cadence">Black Cadence</Link> pairs white marble inlays with a charcoal base.</p>
              <p><strong>Black Cadence sizes</strong><br />30×30, 30×60, 60×60 and 60×120 cm</p>
            </article>
            <article>
              <h3><Link href="/collections/dual-body-tiles">Dual Body Tiles</Link></h3>
              <p>Explore hydraulically pressed chip patterns. <Link href="/products/noir-veil">Noir Veil</Link> combines a white base with scattered black chips.</p>
              <p><strong>Noir Veil size</strong><br />45×45 cm</p>
            </article>
          </div>
          <p>Sizes vary by design. Open the product page to see its listed sizes and request a sample to check the finish in person.</p>
        </section>

        <section style={{ marginBottom: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1.5rem' }}>
          <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.6rem' }}>Terrazzo Tile Samples Nationwide</h2>
            <p style={{ lineHeight: 1.7, color: '#444' }}>
              We dispatch samples and crated tile orders across Pakistan, including Karachi, Islamabad, Rawalpindi,
              Faisalabad and Multan. Share your city when enquiring to confirm freight and timing. You can also{' '}
              <Link href="/room-visualizer" style={{ color: '#86181b', textDecoration: 'underline' }}>preview a tile in your room</Link>.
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

        <TerrazzoActions location="Pakistan" />
      </main>
    </div>
  );
}
