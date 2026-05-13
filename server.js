/**
 * Express Server — Brothers Landscape & Design
 * Serves static files and exposes API endpoints for quotes/bookings.
 * Validates against JSON Schemas using AJV.
 */

const express    = require('express');
const fs         = require('fs').promises;
const path       = require('path');
const { v4: uuidv4 } = require('uuid');
const Ajv        = require('ajv');
const addFormats = require('ajv-formats');
const basicAuth  = require('express-basic-auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(__dirname));

// Load JSON schemas
const quoteSchema   = require('./data/schemas/quote.json');
const bookingSchema = require('./data/schemas/booking.json');
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv); // adds email, date, date-time, etc.
const validateQuote   = ajv.compile(quoteSchema);
const validateBooking = ajv.compile(bookingSchema);

// DB file paths
const DB_DIR  = path.join(__dirname, 'data', 'db');
const QUOTES_FILE  = path.join(DB_DIR, 'quotes.json');
const BOOKINGS_FILE = path.join(DB_DIR, 'bookings.json');

// Helper: read/write JSON DB
async function readDB(file) {
  try {
    const data = await fs.readFile(file, 'utf8');
    return JSON.parse(data);
  } catch {
    return { records: [], schema_version: 1 };
  }
}
async function writeDB(file, data) {
  await fs.writeFile(file, JSON.stringify(data, null, 2), 'utf8');
}

// ── API: Quotes ─────────────────────────────────────────────────
app.post('/api/quotes', async (req, res) => {
  const valid = validateQuote(req.body);
  if (!valid) {
    return res.status(400).json({ errors: validateQuote.errors });
  }
  const quote = {
    ...req.body,
    id: uuidv4(),
    submitted_at: new Date().toISOString(),
    status: 'new'
  };
  const db = await readDB(QUOTES_FILE);
  db.records.push(quote);
  await writeDB(QUOTES_FILE, db);
  res.status(201).json({ id: quote.id, status: 'created' });
});

app.get('/api/quotes', basicAuth({
  users: { [process.env.ADMIN_USER || 'admin']: process.env.ADMIN_PASS || 'admin' },
  challenge: true
}), async (req, res) => {
  const db = await readDB(QUOTES_FILE);
  const { status } = req.query;
  const records = status ? db.records.filter(q => q.status === status) : db.records;
  res.json(records);
});

app.get('/api/quotes/:id', basicAuth({
  users: { [process.env.ADMIN_USER || 'admin']: process.env.ADMIN_PASS || 'admin' },
  challenge: true
}), async (req, res) => {
  const db = await readDB(QUOTES_FILE);
  const quote = db.records.find(q => q.id === req.params.id);
  if (!quote) return res.status(404).json({ error: 'Not found' });
  res.json(quote);
});

app.patch('/api/quotes/:id', basicAuth({
  users: { [process.env.ADMIN_USER || 'admin']: process.env.ADMIN_PASS || 'admin' },
  challenge: true
}), async (req, res) => {
  const db = await readDB(QUOTES_FILE);
  const idx = db.records.findIndex(q => q.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.records[idx] = { ...db.records[idx], ...req.body, updated_at: new Date().toISOString() };
  await writeDB(QUOTES_FILE, db);
  res.json(db.records[idx]);
});

// ── API: Bookings ───────────────────────────────────────────────
app.post('/api/bookings', async (req, res) => {
  const valid = validateBooking(req.body);
  if (!valid) {
    return res.status(400).json({ errors: validateBooking.errors });
  }
  const booking = {
    ...req.body,
    id: uuidv4(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };
  const db = await readDB(BOOKINGS_FILE);
  db.records.push(booking);
  await writeDB(BOOKINGS_FILE, db);
  res.status(201).json({ id: booking.id, status: 'created' });
});

app.get('/api/bookings', basicAuth({
  users: { [process.env.ADMIN_USER || 'admin']: process.env.ADMIN_PASS || 'admin' },
  challenge: true
}), async (req, res) => {
  const db = await readDB(BOOKINGS_FILE);
  res.json(db.records);
});

app.get('/api/bookings/:id', basicAuth({
  users: { [process.env.ADMIN_USER || 'admin']: process.env.ADMIN_PASS || 'admin' },
  challenge: true
}), async (req, res) => {
  const db = await readDB(BOOKINGS_FILE);
  const booking = db.records.find(b => b.id === req.params.id);
  if (!booking) return res.status(404).json({ error: 'Not found' });
  res.json(booking);
});

app.patch('/api/bookings/:id', basicAuth({
  users: { [process.env.ADMIN_USER || 'admin']: process.env.ADMIN_PASS || 'admin' },
  challenge: true
}), async (req, res) => {
  const db = await readDB(BOOKINGS_FILE);
  const idx = db.records.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.records[idx] = { ...db.records[idx], ...req.body, updated_at: new Date().toISOString() };
  await writeDB(BOOKINGS_FILE, db);
  res.json(db.records[idx]);
});

// ── Start ───────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🌎 Brothers Landscape & Design server running at http://localhost:${PORT}`);
  console.log(`📁 Serving static files from ${__dirname}`);
  console.log(`🔌 API endpoints: POST /api/quotes, GET/PATCH /api/quotes/:id`);
});
