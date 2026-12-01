import Link from 'next/link';
import { buildBreadcrumbSchema } from '../lib/seo';

/**
 * Visible Breadcrumbs + BreadcrumbList JSON-LD
 *
 * @param {{ items: Array<{ name: string, url: string }> }} props
 */
export default function Breadcrumbs({ items = [] }) {
  if (!items || items.length === 0) return null;

  const schema = buildBreadcrumbSchema(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav
        aria-label="Breadcrumb"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.88rem',
          color: '#777',
          marginBottom: '1.5rem',
        }}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <span
              key={`${item.url}-${index}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
            >
              {index > 0 && <span aria-hidden="true">&gt;</span>}
              {isLast ? (
                <span aria-current="page" style={{ color: '#222', fontWeight: 600 }}>
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.url}
                  style={{ color: '#666', textDecoration: 'none' }}
                >
                  {item.name}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
