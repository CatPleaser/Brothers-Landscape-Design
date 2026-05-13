/**
 * Sitemap Generator — Brothers Landscape & Design
 * Reads data/sitemap.json and writes public/sitemap.xml
 */

const fs = require('fs');
const path = require('path');

const SITEMAP_FILE = path.join(__dirname, '..', 'public', 'sitemap.xml');
const SITEMAP_JSON = path.join(__dirname, '..', 'data', 'sitemap.json');

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, c => ({
    '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;'
  }[c]));
}

async function generate() {
  const data = JSON.parse(fs.readFileSync(SITEMAP_JSON, 'utf8'));
  const base = data.base_url.replace(/\/$/, '');
  const today = new Date().toISOString().split('T')[0];

  const urls = data.pages.map(p => `
    <url>
      <loc>${base}${p.slug}</loc>
      <lastmod>${today}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>${p.slug === '/' ? '1.0' : '0.8'}</priority>
    </url>`).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  fs.mkdirSync(path.dirname(SITEMAP_FILE), { recursive: true });
  fs.writeFileSync(SITEMAP_FILE, xml.trim(), 'utf8');
  console.log(`✅ sitemap.xml written to ${SITEMAP_FILE}`);
}

generate().catch(console.error);
