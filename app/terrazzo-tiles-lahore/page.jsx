/**
 * /terrazzo-tiles-lahore — Primary Local Landing Page (Mustafabad, Lahore)
 */

import Link from 'next/link';
import { fetchAllCollections, fetchAllProducts } from '../../src/lib/supabase-server';
import { slugify } from '../../src/lib/slugify';
import { getResponsiveSrcSet } from '../../src/lib/image-url';
import { buildMetadata } from '../../src/lib/seo';
import Breadcrumbs from '../../src/components/Breadcrumbs';

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: 'Terrazzo Tiles in Lahore | Premium Terrazzo Surfaces | LIM Factory',
  description:
    'Explore premium terrazzo tiles in Lahore by LIM Factory, originated in Mustafabad, Lahore. Browse collections, request samples, and enquire about custom terrazzo projects.',
  path: '/terrazzo-tiles-lahore',
  ogImageAlt: 'Premium terrazzo tiles in Mustafabad, Lahore by LIM Factory',
});

export default async function TerrazzoTilesLahorePage() {
  let collections = [];
  let products = [];

  try {
    [collections, products] = await Promise.all([
      fetchAllCollections(),
      fetchAllProducts(),
    ]);
  } catch (e) {}

  const leafCollections = collections.filter((c) => c.type !== 'category');
  const featuredProducts = products.slice(0, 6);

  return (
    <div style={{ minHeight: '100vh', background: '#f8f7f5', color: '#222' }}>
      <main style={{ maxWidth: '1050px', margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        <Breadcrumbs
          items={[
            { name: 'Home', url: '/' },
            { name: 'Terrazzo Tiles in Pakistan', url: '/terrazzo-tiles-pakistan' },
            { name: 'Terrazzo Tiles in Punjab', url: '/terrazzo-tiles-punjab' },
            { name: 'Terrazzo Tiles in Lahore', url: '/terrazzo-tiles-lahore' },
          ]}
        />

        <h1 style={{ fontSize: '2.35rem', fontWeight: 700, marginBottom: '1rem', color: '#111' }}>
          Premium Terrazzo Tiles in Lahore
        </h1>
        <p style={{ fontSize: '1.08rem', lineHeight: 1.75, color: '#444', marginBottom: '2rem' }}>
          LIM Factory is proudly originated in <strong>Mustafabad, Lahore</strong>, crafting architectural terrazzo tiles,
          terrazzo chips tiles, and custom terrazzo surfaces from 100% recycled marble. Founded by architects in Lahore,
          our team supports residential homes, boutique commercial spaces, and architectural studios across DHA Lahore,
          Gulberg, Model Town, Johar Town, Cantt, and Bahria Town with direct factory production and tailored sample
          consultations.
        </p>

        <section style={{ marginBottom: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          <div style={{ background: '#fff', padding: '1.6rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.65rem' }}>
              Originated in Mustafabad, Lahore
            </h2>
            <p style={{ lineHeight: 1.7, color: '#444', margin: 0 }}>
              Every batch of terrazzo tiles is hydraulically pressed using selected marble chips and mineral pigments
              under strict architectural supervision—delivering dense, low-porosity tiles in 30×30 cm, 30×60 cm, 45×45 cm,
              60×60 cm, and 60×120 cm dimensions.
            </p>
          </div>
          <div style={{ background: '#fff', padding: '1.6rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.65rem' }}>
              Terrazzo Tile Samples &amp; Lahore Delivery
            </h2>
            <p style={{ lineHeight: 1.7, color: '#444', margin: 0 }}>
              Request physical terrazzo tile samples directly to your Lahore project site or studio. Standard batches are
              produced in 2–4 weeks with direct site delivery across Greater Lahore and zero middleman markup.
            </p>
          </div>
        </section>

        <section style={{ marginBottom: '2rem', background: '#fff', padding: '1.75rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Applications for Lahore Homes &amp; Commercial Interiors
          </h2>
          <p style={{ lineHeight: 1.7, color: '#444', marginBottom: '1rem' }}>
            Our custom terrazzo tiles in Lahore are crafted for living room flooring, kitchen counters and backsplashes,
            bathrooms, staircases, hotel lobbies, cafes, and offices. Preview tiles in your own room photo using our{' '}
            <Link href="/room-visualizer" style={{ color: '#8a6d3b', fontWeight: 600 }}>
              terrazzo room visualizer
            </Link>.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
            {leafCollections.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${slugify(col.name)}`}
                style={{ background: '#f8f7f5', border: '1px solid #ddd', padding: '0.65rem 1.1rem', borderRadius: '6px', color: '#111', fontWeight: 600, textDecoration: 'none' }}
              >
                View {col.name} &rarr;
              </Link>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {featuredProducts.map((prod) => (
              <Link
                key={prod.id}
                href={`/products/${slugify(prod.name)}`}
                style={{ color: '#644e29', fontWeight: 600, width: '8rem' }}
              >
                {prod.img && (
                  <img src={prod.img} srcSet={getResponsiveSrcSet(prod.img)} sizes="8rem"
                    width="128" height="128" loading="lazy" alt=""
                    style={{ display: 'block', width: '100%', objectFit: 'contain' }} />
                )}
                {prod.name} &rarr;
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: '2rem', background: '#fff', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e5e5e5' }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.5rem' }}>
            Request a terrazzo tile quote in Lahore
          </h2>
          <p>Send the tile name or reference, your approximate floor area and your delivery
            area in Lahore. Include the tile size if you have chosen one.</p>
          <p style={{ lineHeight: 1.7, color: '#444', margin: 0 }}>
            <strong>Phone / WhatsApp:</strong> +92 316 4934 687 &nbsp;|&nbsp; +92 333 7000 737 &nbsp;|&nbsp;{' '}
            <strong>Email:</strong> limfactoryy@gmail.com
          </p>
        </section>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Link
            href="/collections"
            style={{ background: '#111', color: '#fff', padding: '0.85rem 1.5rem', borderRadius: '6px', fontWeight: 600, textDecoration: 'none' }}
          >
            Browse terrazzo tiles and collections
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
            Request terrazzo tile samples
          </Link>
        </div>
      </main>
    </div>
  );
}
