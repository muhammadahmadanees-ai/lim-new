/**
 * /about — Server-rendered About LIM Factory Page
 */

import Link from 'next/link';
import { buildMetadata } from '../../src/lib/seo';
import Breadcrumbs from '../../src/components/Breadcrumbs';

export const revalidate = 86400;

export const metadata = buildMetadata({
  title: 'About LIM Factory | Architect-Led Terrazzo Surfaces',
  description:
    'Learn about LIM Factory, a Mustafabad, Lahore-originated terrazzo brand creating premium terrazzo tiles, terrazzo chips, and custom architectural surfaces.',
  path: '/about',
  ogImageAlt: 'About LIM Factory — Architect-led terrazzo brand in Mustafabad, Lahore',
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
          About LIM Factory
        </h1>
        <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: '#444', marginBottom: '1.5rem' }}>
          Founded by architects and originated in Mustafabad, Lahore, Punjab, Pakistan, LIM Factory is an architect-led
          terrazzo brand dedicated to bringing permanence, texture, and authenticity back to modern architectural
          surfaces. Rather than chasing disposable surface trends, we craft premium terrazzo tiles, terrazzo chips, and
          custom terrazzo surfaces designed to age gracefully with the buildings they inhabit.
        </p>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.55rem', fontWeight: 700, marginBottom: '0.6rem' }}>
            100% Recycled Marble &amp; Precision Hydraulic Pressing
          </h2>
          <p style={{ lineHeight: 1.75, color: '#444' }}>
            Every LIM Factory surface begins with reclaimed natural marble chips paired with mineral pigments and
            high-strength cementitious binders. Through precision pressing and curing, our Mustafabad, Lahore terrazzo
            craftsmen achieve dense, durable tiles suited for living rooms, kitchens, bathrooms, lobbies, and demanding
            commercial environments.
          </p>
        </section>

        <section style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.55rem', fontWeight: 700, marginBottom: '0.6rem' }}>
            Serving Projects in Lahore, Punjab, Pakistan &amp; Globally
          </h2>
          <p style={{ lineHeight: 1.75, color: '#444' }}>
            We partner with homeowners, interior designers, architects, and developers across{' '}
            <Link href="/terrazzo-tiles-lahore" style={{ color: '#8a6d3b', fontWeight: 600 }}>Lahore</Link>,{' '}
            <Link href="/terrazzo-tiles-punjab" style={{ color: '#8a6d3b', fontWeight: 600 }}>Punjab</Link>, and{' '}
            <Link href="/terrazzo-tiles-pakistan" style={{ color: '#8a6d3b', fontWeight: 600 }}>Pakistan</Link>—as well as
            international clients—offering physical terrazzo tile samples, interactive{' '}
            <Link href="/room-visualizer" style={{ color: '#8a6d3b', fontWeight: 600 }}>terrazzo room visualizer</Link>{' '}
            previews, and custom sizing up to 60×120 cm.
          </p>
        </section>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link
            href="/collections"
            style={{ background: '#111', color: '#fff', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Browse terrazzo tiles and collections
          </Link>
          <Link
            href="/contact"
            style={{ background: '#fff', color: '#111', border: '1px solid #ccc', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Request terrazzo tile samples
          </Link>
        </div>
      </main>
    </div>
  );
}
