/**
 * /terrazzo-tiles-punjab — Punjab Regional Terrazzo Landing Page
 */

import Link from 'next/link';
import { buildMetadata } from '../../src/lib/seo';
import Breadcrumbs from '../../src/components/Breadcrumbs';

export const revalidate = 86400;

export const metadata = buildMetadata({
  title: 'Terrazzo Tiles in Punjab | Factory Direct Supply | LIM Factory',
  description:
    'Factory-direct terrazzo tiles and terrazzo chips across Punjab, Pakistan. Manufactured on Lahore–Kasur Road with delivery to Lahore, Faisalabad, Multan, Gujranwala, and Rawalpindi.',
  path: '/terrazzo-tiles-punjab',
});

export default function TerrazzoTilesPunjabPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8f7f5', color: '#222' }}>
      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'Pakistan', url: '/terrazzo-tiles-pakistan' },
            { name: 'Punjab', url: '/terrazzo-tiles-punjab' },
          ]}
        />

        <h1 style={{ fontSize: '2.3rem', fontWeight: 700, marginBottom: '1rem', color: '#111' }}>
          Terrazzo Tiles &amp; Chips Across Punjab
        </h1>
        <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: '#444', marginBottom: '2rem' }}>
          With our production facility located on Lahore–Kasur Road in Punjab, LIM Factory provides direct-from-factory
          pricing, fast regional dispatch, and custom terrazzo production for architects, builders, and homeowners
          across Lahore, Faisalabad, Multan, Sialkot, Gujranwala, and Rawalpindi.
        </p>

        <section style={{ marginBottom: '2rem', background: '#fff', padding: '1.75rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Why Punjab Architects Choose Precast Terrazzo Tiles
          </h2>
          <ul style={{ lineHeight: 1.8, color: '#444', paddingLeft: '1.25rem' }}>
            <li>Engineered for Punjab&apos;s high summer temperatures and heavy residential/commercial foot traffic.</li>
            <li>Consistent hydraulic pressing eliminates the cracking and uneven grinding common in poured site floors.</li>
            <li>Short regional transit times from Kasur/Lahore reduce freight costs and breakage risk.</li>
          </ul>
        </section>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Link
            href="/collections"
            style={{ background: '#111', color: '#fff', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Browse All Collections
          </Link>
          <Link
            href="/terrazzo-tiles-lahore"
            style={{ background: '#fff', color: '#111', border: '1px solid #ccc', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Terrazzo Tiles in Lahore
          </Link>
          <Link
            href="/contact"
            style={{ background: '#c9a96e', color: '#111', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 700, textDecoration: 'none' }}
          >
            Request Punjab Delivery Quote
          </Link>
        </div>
      </main>
    </div>
  );
}
