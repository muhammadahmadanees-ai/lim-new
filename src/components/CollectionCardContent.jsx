import { getResponsiveSrcSet } from '../lib/image-url';

export default function CollectionCardContent({ item, children, sizes = '(max-width: 768px) 100vw, 33vw' }) {
  const isCategory = item.type === 'category';
  const icon = isCategory ? 'fa-folder' : 'fa-layer-group';

  return (
    <>
      <div className="img-placeholder explorer-card-img" style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#fff' }}>
        {item.img ? (
          <img
            src={item.img}
            srcSet={getResponsiveSrcSet(item.img)}
            sizes={sizes}
            width={800}
            height={800}
            alt={`${item.name} — terrazzo ${isCategory ? 'tile collection' : 'chips tile'} by LIM Factory`}
            loading="lazy"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', padding: '1.5rem' }}
          />
        ) : (
          <i className={`fas ${icon} fa-4x`} aria-hidden="true" style={{ color: '#ccc' }} />
        )}
      </div>
      <div className="card-content">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <i className={`fas ${icon}`} aria-hidden="true" style={{ color: 'var(--accent-color)' }} />
          <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#888' }}>
            {isCategory ? 'Category' : 'Collection'}
          </span>
        </div>
        <h3 style={{ fontWeight: 'bold' }}>{item.name}</h3>
        <p className="card-desc">{item.desc || item.description}</p>
        {children}
      </div>
    </>
  );
}
