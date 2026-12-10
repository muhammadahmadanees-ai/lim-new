import Link from 'next/link';
import { getResponsiveSrcSet } from '../lib/image-url';
import { slugify } from '../lib/slugify';
import CollectionCardContent from './CollectionCardContent';
import styles from './TerrazzoLanding.module.css';

export function TerrazzoCollectionCards({ collections }) {
  if (!collections.length) return null;

  return (
    <div id="tile-collections" className={styles.collectionCards}>
      {collections.map((collection) => (
        <Link key={collection.id} href={`/collections/${slugify(collection.name)}`} className="collection-card explorer-card">
          <CollectionCardContent item={collection} sizes="(max-width: 620px) 90vw, (max-width: 1100px) 45vw, 510px">
            <span className="link view-products-btn">
              View Products <span className="arrow-icon" aria-hidden="true">&rarr;</span>
            </span>
          </CollectionCardContent>
        </Link>
      ))}
    </div>
  );
}

export function TerrazzoActions({ location }) {
  const sampleMessage = `Hello LIM Factory, I’d like to request physical terrazzo tile samples. My delivery area is ${location}. The tile names or references I’m interested in are: `;
  const quoteMessage = `Hello LIM Factory, I’d like a terrazzo tile quote. My project is in ${location}. I can share my tile reference, preferred size, approximate area and delivery location.`;

  return (
    <div className={styles.actions}>
      <a className={styles.primary} href={`https://wa.me/923164934687?text=${encodeURIComponent(sampleMessage)}`}>
        Request samples
      </a>
      <a className={styles.secondary} href={`https://wa.me/923164934687?text=${encodeURIComponent(quoteMessage)}`}>
        Get a WhatsApp quote
      </a>
    </div>
  );
}

export function TerrazzoSwatches({ products, collections }) {
  const collectionNames = new Map(collections.map(({ id, name }) => [id, name]));
  if (!products.length) return null;

  return (
    <ul className={styles.swatches}>
      {products.map((product) => (
        <li key={product.id}>
          <Link href={`/products/${slugify(product.name)}`} className={styles.swatch}>
            {product.img && (
              <img
                src={product.img}
                srcSet={getResponsiveSrcSet(product.img)}
                sizes="(max-width: 720px) 45vw, 245px"
                width={400}
                height={400}
                loading="lazy"
                decoding="async"
                alt=""
              />
            )}
            <div className={styles.swatchLabel}>
              <strong>{product.name.trim()}</strong>
              <span>{[product.refcode, collectionNames.get(product.collection_id)].filter(Boolean).join(' · ')}</span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
