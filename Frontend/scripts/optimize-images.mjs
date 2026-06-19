#!/usr/bin/env node

/**
 * Image Optimization Script using Sharp
 * 
 * Converts all .jpg, .jpeg, .png images in:
 *   - src/assets/  → creates .webp alongside originals
 *   - public/      → creates .webp alongside originals
 * 
 * Settings:
 *   - Max width: 1920px
 *   - WebP quality: 80
 *   - Effort: 6 (good compression balance)
 */

import sharp from 'sharp';
import { readdir, stat } from 'node:fs/promises';
import { join, extname, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, '..');

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png'];
const MAX_WIDTH = 1920;
const WEBP_QUALITY = 80;
const WEBP_EFFORT = 6;

/**
 * Recursively find all image files in a directory
 */
async function findImages(dir) {
  const images = [];
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      if (entry.isDirectory()) {
        images.push(...await findImages(fullPath));
      } else if (IMAGE_EXTENSIONS.includes(extname(entry.name).toLowerCase())) {
        images.push(fullPath);
      }
    }
  } catch (err) {
    // Directory doesn't exist, skip
  }
  return images;
}

/**
 * Get file size in bytes
 */
async function getFileSize(filePath) {
  try {
    const s = await stat(filePath);
    return s.size;
  } catch {
    return 0;
  }
}

/**
 * Format bytes to human-readable string
 */
function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

/**
 * Optimize a single image file
 */
async function optimizeImage(inputPath) {
  const ext = extname(inputPath);
  const outputPath = inputPath.replace(ext, '.webp');
  
  const originalSize = await getFileSize(inputPath);
  
  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();
    
    // Resize if wider than MAX_WIDTH, maintaining aspect ratio
    let pipeline = image;
    if (metadata.width && metadata.width > MAX_WIDTH) {
      pipeline = pipeline.resize(MAX_WIDTH, null, {
        withoutEnlargement: true,
        fit: 'inside',
      });
    }
    
    // Convert to WebP
    await pipeline
      .webp({ quality: WEBP_QUALITY, effort: WEBP_EFFORT })
      .toFile(outputPath);
    
    const newSize = await getFileSize(outputPath);
    const savings = ((1 - newSize / originalSize) * 100).toFixed(1);
    
    return {
      input: inputPath,
      output: outputPath,
      originalSize,
      newSize,
      savings: `${savings}%`,
      status: 'success',
    };
  } catch (err) {
    return {
      input: inputPath,
      output: outputPath,
      originalSize,
      newSize: 0,
      savings: '0%',
      status: 'error',
      error: err.message,
    };
  }
}

// ── Main ──────────────────────────────────────────────────────────────
async function main() {
  console.log('\n🖼️  Sharp Image Optimizer');
  console.log('━'.repeat(60));
  
  const directories = [
    join(ROOT, 'src', 'assets'),
    join(ROOT, 'public'),
  ];
  
  // Collect all images
  let allImages = [];
  for (const dir of directories) {
    const images = await findImages(dir);
    allImages.push(...images);
  }
  
  if (allImages.length === 0) {
    console.log('✅ No images to optimize.');
    return;
  }
  
  console.log(`\n📂 Found ${allImages.length} images to optimize\n`);
  
  let totalOriginal = 0;
  let totalNew = 0;
  let successCount = 0;
  let errorCount = 0;
  
  for (const imgPath of allImages) {
    const result = await optimizeImage(imgPath);
    
    const relativePath = imgPath.replace(ROOT, '').replace(/\\/g, '/');
    
    if (result.status === 'success') {
      console.log(
        `  ✅ ${relativePath}` +
        `\n     ${formatBytes(result.originalSize)} → ${formatBytes(result.newSize)} (${result.savings} saved)`
      );
      totalOriginal += result.originalSize;
      totalNew += result.newSize;
      successCount++;
    } else {
      console.log(`  ❌ ${relativePath} — ${result.error}`);
      errorCount++;
    }
  }
  
  console.log('\n' + '━'.repeat(60));
  console.log(`\n📊 Summary:`);
  console.log(`   Images optimized: ${successCount}`);
  if (errorCount > 0) console.log(`   Errors: ${errorCount}`);
  console.log(`   Total original:   ${formatBytes(totalOriginal)}`);
  console.log(`   Total optimized:  ${formatBytes(totalNew)}`);
  console.log(`   Total saved:      ${formatBytes(totalOriginal - totalNew)} (${((1 - totalNew / totalOriginal) * 100).toFixed(1)}%)`);
  console.log('');
}

main().catch(console.error);
