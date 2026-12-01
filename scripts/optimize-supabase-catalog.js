/**
 * Batch-optimize all existing Supabase `collections` and `products` images:
 * - Downloads each raw image (currently ~8-9 MB JPEGs)
 * - Generates 400w, 800w, and 1600w WebP via Sharp (~20-120 KB)
 * - Uploads to `images/optimized/<slug>-{400,800,1600}.webp` with 1-year immutable cache
 * - Updates the DB `img` column to the `-800.webp` URL (preserving originals in `images/products/`)
 */

import sharp from 'sharp';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import { slugify } from '../src/lib/slugify.js';

dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or Supabase key in .env.local');
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false },
});

const WIDTHS = [
  { width: 400, quality: 75 },
  { width: 800, quality: 78 },
  { width: 1600, quality: 78 },
];

async function optimizeAndUpload(table, row) {
  if (!row.img || typeof row.img !== 'string') return;
  if (row.img.includes('/optimized/') && row.img.endsWith('-800.webp')) {
    console.log(`[skip] ${table} "${row.name}" already optimized`);
    return;
  }

  const slug = slugify(row.name) || row.id;
  const res = await fetch(row.img);
  if (!res.ok) {
    console.warn(`[warn] Failed to fetch ${row.img}: ${res.status}`);
    return;
  }

  const inputBuffer = Buffer.from(await res.arrayBuffer());
  const originalMB = (inputBuffer.length / 1024 / 1024).toFixed(2);
  let url800 = null;

  for (const { width, quality } of WIDTHS) {
    const outBuffer = await sharp(inputBuffer)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();

    const storagePath = `optimized/${table}/${slug}-${width}.webp`;
    const { error: uploadErr } = await supabase.storage
      .from('images')
      .upload(storagePath, outBuffer, {
        contentType: 'image/webp',
        cacheControl: 'public, max-age=31536000, immutable',
        upsert: true,
      });

    if (uploadErr) {
      console.error(`[error] Upload failed for ${storagePath}:`, uploadErr.message);
      return;
    }

    if (width === 800) {
      const { data: pub } = supabase.storage.from('images').getPublicUrl(storagePath);
      url800 = pub.publicUrl;
      const kb = (outBuffer.length / 1024).toFixed(1);
      console.log(`[ok] ${table} "${row.name}": ${originalMB} MB -> ${kb} KB (800w WebP)`);
    }
  }

  if (url800) {
    const { error: updateErr } = await supabase
      .from(table)
      .update({ img: url800 })
      .eq('id', row.id);

    if (updateErr) {
      console.error(`[error] DB update failed for ${table} "${row.name}":`, updateErr.message);
    }
  }
}

async function main() {
  const { data: collections, error: colErr } = await supabase.from('collections').select('id,name,img');
  if (colErr) throw colErr;

  for (const col of collections || []) {
    await optimizeAndUpload('collections', col);
  }

  const { data: products, error: prodErr } = await supabase.from('products').select('id,name,img');
  if (prodErr) throw prodErr;

  for (const prod of products || []) {
    await optimizeAndUpload('products', prod);
  }

  console.log('Done optimizing all catalog images!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
