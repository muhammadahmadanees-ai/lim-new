/**
 * /terrazzo-tiles-lahore — Lahore Origin & Local Supply Page
 */

import Link from 'next/link';
import { buildMetadata } from '../../src/lib/seo';
import Breadcrumbs from '../../src/components/Breadcrumbs';

export const revalidate = 86400;

export const metadata = buildMetadata({
  title: 'Terrazzo Tiles in Lahore | Handcrafted in Lahore | LIM Factory',
  description:
    'LIM Factory originates in Lahore—producing custom terrazzo floor tiles, wall tiles, and marble terrazzo chips on Lahore–Kasur Road for DHA, Gulberg, Bahria Town, and commercial projects.',
  path: '/terrazzo-tiles-lahore',
});

export default function TerrazzoTilesLahorePage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8f7f5', color: '#222' }}>
      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'Pakistan', url: '/terrazzo-tiles-pakistan' },
            { name: 'Lahore', url: '/terrazzo-tiles-lahore' },
          ]}
        />

        <h1 style={{ fontSize: '2.3rem', fontWeight: 700, marginBottom: '1rem', color: '#111' }}>
          Terrazzo Tiles in Lahore — Made at Our Lahore–Kasur Road Facility
        </h1>
        <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: '#444', marginBottom: '2rem' }}>
          LIM Factory was founded by architects in Lahore and manufactures every tile at our facility on Main
          Lahore–Kasur Road. Whether you are designing a residence in DHA Lahore, Gulberg, Model Town, or Bahria Town,
          or outfitting a boutique cafe or office, you can order directly from the manufacturer with same-city sample
          delivery and site consultation.
        </p>

        <section style={{ marginBottom: '2rem', background: '#fff', padding: '1.75rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Local Lahore Services &amp; Turnaround
          </h2>
          <ul style={{ lineHeight: 1.8, color: '#444', paddingLeft: '1.25rem' }}>
            <li><strong>Direct Factory Samples:</strong> Fast sample drop-off or studio review for Lahore architects and homeowners.</li>
            <li><strong>Custom Color &amp; Aggregate Matching:</strong> Tailor marble chip sizes and matrix pigments to your interior palette.</li>
            <li><strong>Direct Site Delivery:</strong> Scheduled flatbed/loader delivery across Greater Lahore with zero middleman markup.</li>
          </ul>
        </section>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Link
            href="/collections"
            style={{ background: '#111', color: '#fff', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Explore Collections
          </Link>
          <a
            href="https://wa.me/923164934687"
            target="_blank"
            rel="noreferrer"
            style={{ background: '#25D366', color: '#fff', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            WhatsApp Lahore Team
          </a>
          <Link
            href="/contact"
            style={{ background: '#fff', color: '#111', border: '1px solid #ccc', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Book a Consultation
          </Link>
        </div>
      </main>
    </div>
  );
}
