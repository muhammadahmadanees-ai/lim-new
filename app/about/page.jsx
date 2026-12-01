/**
 * /about — Server-rendered About LIM Factory Page
 */

import Link from 'next/link';
import { buildMetadata } from '../../src/lib/seo';
import Breadcrumbs from '../../src/components/Breadcrumbs';

export const revalidate = 86400;

export const metadata = buildMetadata({
  title: 'About LIM Factory | Architectural Terrazzo Manufacturer in Pakistan',
  description:
    'Founded by architects in Lahore, LIM Factory handcrafts sustainable terrazzo tiles and terrazzo chips from 100% recycled marble for residential and commercial spaces.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8f7f5', color: '#222' }}>
      <main style={{ maxWidth: '960px', margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'About', url: '/about' },
          ]}
        />

        <h1 style={{ fontSize: '2.3rem', fontWeight: 700, marginBottom: '1rem', color: '#111' }}>
          About LIM Factory — Timeless Terrazzo Craftsmanship
        </h1>
        <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: '#444', marginBottom: '1.5rem' }}>
          Founded by architects, LIM Factory was born in Lahore from a desire to restore permanence and authenticity to
          modern architectural surfaces. Rather than chasing short-lived trends, we craft terrazzo tiles and marble
          aggregates that age gracefully and anchor spaces with quiet character.
        </p>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.55rem', fontWeight: 700, marginBottom: '0.6rem' }}>
            100% Recycled Marble &amp; Precision Pressing
          </h2>
          <p style={{ lineHeight: 1.75, color: '#444' }}>
            Every LIM Factory tile is produced using reclaimed marble offcuts sourced from stone yards, combined with
            high-strength cementitious binders and hydraulic pressing at our manufacturing facility on Lahore–Kasur Road.
            This circular process reduces stone waste while delivering dense, durable tiles for indoor and outdoor use.
          </p>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.55rem', fontWeight: 700, marginBottom: '0.6rem' }}>
            Serving Architects, Homeowners &amp; Commercial Projects
          </h2>
          <p style={{ lineHeight: 1.75, color: '#444' }}>
            From custom residences in Lahore, Islamabad, and Karachi to boutique hospitality and commercial interiors
            across Asia, our team supports projects with physical sample boxes, custom color matching, and nationwide
            logistics.
          </p>
        </section>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link
            href="/collections"
            style={{ background: '#111', color: '#fff', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Browse Collections
          </Link>
          <Link
            href="/contact"
            style={{ background: '#fff', color: '#111', border: '1px solid #ccc', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Contact Our Team
          </Link>
        </div>
      </main>
    </div>
  );
}
