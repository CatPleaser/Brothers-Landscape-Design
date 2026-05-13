/**
 * Seed Database — Brothers Landscape & Design
 * Copies demo data from data/demo_quotes.json and data/demo_bookings.json
 * into the active database files in data/db/
 */

const fs = require('fs');
const path = require('path');

const DB_DIR     = path.join(__dirname, '..', 'data', 'db');
const QUOTES_DB   = path.join(DB_DIR, 'quotes.json');
const BOOKINGS_DB = path.join(DB_DIR, 'bookings.json');
const DEMO_QUOTES   = path.join(__dirname, '..', 'data', 'demo_quotes.json');
const DEMO_BOOKINGS = path.join(__dirname, '..', 'data', 'demo_bookings.json');

function loadDemo(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  return data.records || [];
}

// Overwrite DB with demo records
const quotesDb = { records: loadDemo(DEMO_QUOTES), schema_version: 1 };
const bookingsDb = { records: loadDemo(DEMO_BOOKINGS), schema_version: 1 };

fs.mkdirSync(DB_DIR, { recursive: true });
fs.writeFileSync(QUOTES_DB, JSON.stringify(quotesDb, null, 2));
fs.writeFileSync(BOOKINGS_DB, JSON.stringify(bookingsDb, null, 2));

console.log('✅ Demo data seeded into data/db/');
console.log(`   Quotes:   ${quotesDb.records.length} records`);
console.log(`   Bookings: ${bookingsDb.records.length} records`);
