/**
 * /terrazzo-tiles-punjab — Punjab Regional Terrazzo Landing Page
 */

import Link from 'next/link';
import { fetchAllCollections } from '../../src/lib/supabase-server';
import { slugify } from '../../src/lib/slugify';
import { buildMetadata } from '../../src/lib/seo';
import Breadcrumbs from '../../src/components/Breadcrumbs';

export const revalidate = 86400;

export const metadata = buildMetadata({
  title: 'Terrazzo Tiles in Punjab | Premium Terrazzo Surfaces | LIM Factory',
  description:
    'Discover premium terrazzo tiles across Punjab, Pakistan. Explore LIM Factory’s terrazzo collections, request samples, and enquire about custom projects.',
  path: '/terrazzo-tiles-punjab',
  ogImageAlt: 'Premium terrazzo floor tiles across Punjab, Pakistan by LIM Factory',
});

export default async function TerrazzoTilesPunjabPage() {
  let collections = [];
  try {
    collections = await fetchAllCollections();
  } catch (e) {}
  const leafCollections = collections.filter((c) => c.type !== 'category');

  return (
    <div style={{ minHeight: '100vh', background: '#f8f7f5', color: '#222' }}>
      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'Terrazzo Tiles in Pakistan', url: '/terrazzo-tiles-pakistan' },
            { name: 'Terrazzo Tiles in Punjab', url: '/terrazzo-tiles-punjab' },
          ]}
        />

        <h1 style={{ fontSize: '2.3rem', fontWeight: 700, marginBottom: '1rem', color: '#111' }}>
          Premium Terrazzo Tiles in Punjab
        </h1>
        <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: '#444', marginBottom: '2rem' }}>
          Originated in Mustafabad, Lahore, LIM Factory supplies architect-designed terrazzo floor tiles and custom
          terrazzo surfaces across Punjab, Pakistan. From contemporary villas and farmhouses to retail showrooms and
          institutional buildings, our precast recycled-marble tiles deliver consistent thickness, thermal comfort in
          Punjab summers, and decades of wear resistance.
        </p>

        <section style={{ marginBottom: '2rem', background: '#fff', padding: '1.75rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Why Projects Across Punjab Specify Precast Terrazzo Floor Tiles
          </h2>
          <ul style={{ lineHeight: 1.8, color: '#444', paddingLeft: '1.25rem' }}>
            <li>Controlled hydraulic pressing prevents the shrinkage cracks common in site-poured terrazzo floors.</li>
            <li>Available in 30×30 cm, 30×60 cm, 45×45 cm, 60×60 cm, and 60×120 cm sizes with custom aggregate blends.</li>
            <li>Direct factory sample dispatch and scheduled pallet delivery from our Lahore base to sites across Punjab.</li>
          </ul>
        </section>

        {leafCollections.length > 0 && (
          <section style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '0.85rem' }}>
              Collections Available for Punjab Delivery
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              {leafCollections.map((col) => (
                <Link
                  key={col.id}
                  href={`/collections/${slugify(col.name)}`}
                  style={{ background: '#fff', border: '1px solid #ddd', padding: '0.7rem 1.2rem', borderRadius: '6px', color: '#111', fontWeight: 600, textDecoration: 'none' }}
                >
                  Explore {col.name} &rarr;
                </Link>
              ))}
            </div>
          </section>
        )}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Link
            href="/collections"
            style={{ background: '#111', color: '#fff', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Browse terrazzo tiles and collections
          </Link>
          <Link
            href="/terrazzo-tiles-lahore"
            style={{ background: '#fff', color: '#111', border: '1px solid #ccc', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Terrazzo tiles in Lahore
          </Link>
          <Link
            href="/contact"
            style={{ background: '#c9a96e', color: '#111', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 700, textDecoration: 'none' }}
          >
            Request terrazzo tile samples
          </Link>
        </div>
      </main>
    </div>
  );
}
