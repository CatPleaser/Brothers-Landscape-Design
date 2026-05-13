/**
 * Placeholder Image Generator — Brothers Landscape & Design
 * Creates simple SVG placeholder images for development.
 * Run this BEFORE optimize-images.js.
 */

const fs = require('fs');
const path = require('path');

const IMG_DIR = path.join(__dirname, '..', 'assets', 'images');
const FILES = [
  'logo.svg', 'logo-white.svg',
  'hero-bg-1.jpg', 'hero-bg-2.jpg', 'hero-bg-3.jpg',
  'service-masonry.jpg', 'service-sodding.jpg', 'service-seeding.jpg',
  'service-new-construction.jpg', 'service-renovation.jpg',
  'project-001.jpg', 'project-002.jpg', 'project-003.jpg',
  'project-004.jpg', 'project-005.jpg', 'project-006.jpg',
  'og-home.jpg', 'og-services.jpg', 'og-projects.jpg',
  'og-about.jpg', 'og-contact.jpg',
  'team-placeholder.jpg',
  'page-hero-bg.jpg', 'services-hero.jpg', 'projects-hero.jpg', 'about-hero.jpg', 'contact-hero.jpg'
];

function svgPlaceholder(label, width = 800, height = 600) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#2C4A2E"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
        font-family="system-ui, sans-serif" font-size="${Math.min(width, height) * 0.08}px"
        fill="#FDFCFA" font-weight="bold">${label}</text>
</svg>`;
}

// For all files, write a minimal SVG placeholder. Sharp can read SVG regardless of file extension.
// The actual image dimensions can be set via viewBox; sharp will respect size.
function makePlaceholder(file) {
  const base = path.basename(file, path.extname(file)).replace(/-/g, ' ');
  const label = base.toUpperCase();
  // Default size 800x600; for logos smaller
  const isLogo = file.includes('logo');
  const width = isLogo ? 200 : 800;
  const height = isLogo ? 100 : 600;
  return svgPlaceholder(label, width, height);
}

// For all files, write a simple SVG placeholder. Sharp can read SVG regardless of file extension.
fs.mkdirSync(IMG_DIR, { recursive: true });

FILES.forEach(file => {
  const full = path.join(IMG_DIR, file);
  if (fs.existsSync(full)) return;
  const content = makePlaceholder(file);
  fs.writeFileSync(full, content);
  console.log(`✓ placeholder: ${file}`);
});

console.log('\n✅ All placeholder images created in assets/images/');
console.log('   Next: run "node scripts/optimize-images.js" to generate WebP versions.');
