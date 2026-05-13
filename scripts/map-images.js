/**
 * Map user-provided "Street View 360 *.jpg" images to expected project filenames
 * and copy them into assets/images/ with correct names.
 */

const fs = require('fs');
const path = require('path');

const SOURCE_DIR = path.join(__dirname, '..', 'assets', 'images', 'raw');
const TARGET_DIR = path.join(__dirname, '..', 'assets', 'images');

// Ensure source direction exists (user should place files there)
if (!fs.existsSync(SOURCE_DIR)) {
  fs.mkdirSync(SOURCE_DIR, { recursive: true });
  console.log(`📁 Created ${SOURCE_DIR}`);
  console.log('   Please place your "Street View 360 *.jpg" files in this directory.');
  process.exit(0);
}

// Map: target filename → source filename pattern
const MAPPING = [
  // Hero stack (home page)
  { target: 'hero-bg-1.jpg',    source: 'Street View 360.jpg' },
  { target: 'hero-bg-2.jpg',    source: 'Street View 360 2.jpg' },
  { target: 'hero-bg-3.jpg',    source: 'Street View 360 3.jpg' },

  // Service showcase images (5)
  { target: 'service-masonry.jpg',            source: 'Street View 360 4.jpg' },
  { target: 'service-sodding.jpg',            source: 'Street View 360 5.jpg' },
  { target: 'service-seeding.jpg',            source: 'Street View 360 6.jpg' },
  { target: 'service-new-construction.jpg',   source: 'Street View 360 7.jpg' },
  { target: 'service-renovation.jpg',         source: 'Street View 360 8.jpg' },

  // Project portfolio (6)
  { target: 'project-001.jpg', source: 'Street View 360 9.jpg' },
  { target: 'project-002.jpg', source: 'Street View 360 10.jpg' },
  { target: 'project-003.jpg', source: 'Street View 360 11.jpg' },
  { target: 'project-004.jpg', source: 'Street View 360 12.jpg' },
  { target: 'project-005.jpg', source: 'Street View 360 13.jpg' },
  { target: 'project-006.jpg', source: 'Street View 360 14.jpg' },

  // Page hero backgrounds
  { target: 'services-hero.jpg', source: 'Street View 360 15.jpg' },
  { target: 'projects-hero.jpg', source: 'Street View 360 16.jpg' },
  { target: 'about-hero.jpg',    source: 'Street View 360.jpg' },   // reuse main panoramic
  { target: 'contact-hero.jpg',  source: 'Street View 360 2.jpg' },
  { target: 'page-hero-bg.jpg',  source: 'Street View 360 3.jpg' },

  // Open Graph social images
  { target: 'og-home.jpg',      source: 'Street View 360.jpg' },
  { target: 'og-services.jpg',  source: 'Street View 360 15.jpg' },
  { target: 'og-projects.jpg',  source: 'Street View 360 16.jpg' },
  { target: 'og-about.jpg',     source: 'Street View 360.jpg' },
  { target: 'og-contact.jpg',   source: 'Street View 360 2.jpg' },

  // Team placeholder
  { target: 'team-placeholder.jpg', source: 'Street View 360 4.jpg' }, // reuse masonry
];

let copied = 0;
for (const { target, source } of MAPPING) {
  const srcPath = path.join(SOURCE_DIR, source);
  const dstPath = path.join(TARGET_DIR, target);

  if (!fs.existsSync(srcPath)) {
    console.warn(`⚠️  Missing source: ${source}`);
    continue;
  }

  fs.copyFileSync(srcPath, dstPath);
  console.log(`✓ ${source} → ${target}`);
  copied++;
}

console.log(`\n✅ ${copied} images mapped to assets/images/`);
console.log('   Next: run "npm run optimize-images" to generate WebP versions.');
