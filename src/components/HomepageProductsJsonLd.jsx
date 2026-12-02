import { canonicalUrl } from '../lib/seo';
import { slugify } from '../lib/slugify';

export default function HomepageProductsJsonLd({ collections, path }) {
  const entries = collections
    .filter((collection) => collection.type !== 'category')
    .map((collection) => ({ name: collection.name, slug: slugify(collection.name) }))
    .filter(({ slug }) => slug);

  if (entries.length === 0) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': canonicalUrl(path) + '#collections-list',
    name: 'LIM Factory Terrazzo Tile Collections',
    itemListElement: entries.map(({ name, slug }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      url: canonicalUrl('/collections/' + slug),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  );
}
