/**
 * Automated Image Optimization Pipeline (Sharp + Supabase Storage)
 *
 * Usage:
 *   1. Local folder mode:
 *      node scripts/optimize-images.js
 *      Reads from ./original-images, outputs 400w / 800w / 1600w WebP & AVIF to ./optimized-images
 *
 *   2. Supabase Storage sync & optimize mode:
 *      node scripts/optimize-images.js --upload
 *      Also uploads generated WebP files to Supabase Storage `images/optimized/`
 *      with `Cache-Control: public, max-age=31536000, immutable`.
 */

import sharp from 'sharp';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config({ path: '.env.local' });

const inputFolder = './original-images';
const outputFolder = './optimized-images';
const WIDTHS = [
  { width: 400, quality: 75 },
  { width: 800, quality: 78 },
  { width: 1600, quality: 78 },
];

const shouldUpload = process.argv.includes('--upload');

async function main() {
  if (!fs.existsSync(inputFolder)) {
    fs.mkdirSync(inputFolder, { recursive: true });
    console.log(`Created ${inputFolder}. Place raw images there and re-run.`);
    return;
  }

  if (!fs.existsSync(outputFolder)) {
    fs.mkdirSync(outputFolder, { recursive: true });
  }

  const files = fs
    .readdirSync(inputFolder)
    .filter((file) => /\.(jpg|jpeg|png|webp|tiff)$/i.test(file));

  if (files.length === 0) {
    console.log(`No images found in ${inputFolder}.`);
    return;
  }

  let supabase = null;
  if (shouldUpload) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) {
      throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or Supabase key in .env.local');
    }
    supabase = createClient(url, key, { auth: { persistSession: false } });
  }

  for (const file of files) {
    const inputPath = path.join(inputFolder, file);
    const baseName = path.parse(file).name.toLowerCase().replace(/[^a-z0-9-_]+/g, '-');

    for (const { width, quality } of WIDTHS) {
      const webpName = `${baseName}-${width}.webp`;
      const webpOut = path.join(outputFolder, webpName);

      await sharp(inputPath)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toFile(webpOut);

      const avifName = `${baseName}-${width}.avif`;
      const avifOut = path.join(outputFolder, avifName);

      await sharp(inputPath)
        .resize({ width, withoutEnlargement: true })
        .avif({ quality: Math.max(50, quality - 18) })
        .toFile(avifOut);

      if (supabase) {
        for (const [outPath, fileName, contentType] of [
          [webpOut, webpName, 'image/webp'],
          [avifOut, avifName, 'image/avif'],
        ]) {
          const buffer = fs.readFileSync(outPath);
          const storagePath = `optimized/${fileName}`;
          const { error } = await supabase.storage
            .from('images')
            .upload(storagePath, buffer, {
              contentType,
              cacheControl: 'public, max-age=31536000, immutable',
              upsert: true,
            });
          if (error) {
            console.error(`Failed uploading ${storagePath}:`, error.message);
          } else {
            console.log(`Uploaded ${storagePath}`);
          }
        }
      }
    }

    console.log(`Optimized ${file} -> 400w, 800w, 1600w (WebP + AVIF)`);
  }

  console.log('Images optimized successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
