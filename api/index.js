/**
 * Vercel Serverless API — Brothers Landscape & Design
 * Wraps Express app as a single serverless function.
 * File: api/index.js
 *
 * Endpoints:
 *   POST   /api/quotes
 *   GET    /api/quotes
 *   GET    /api/quotes/:id
 *   PATCH  /api/quotes/:id
 *   POST   /api/bookings
 *   GET    /api/bookings
 *   GET    /api/bookings/:id
 *   PATCH  /api/bookings/:id
 */

const express = require('express');
const { createServer } = require('http');
const { parse } = require('url');

// Reuse server logic but adapt for Vercel
const server = express();
server.use(express.json());

// Disable security headers that interfere with static file serving in dev
server.disable('x-powered-by');

// Static files — for local dev only; Vercel serves frontend from separate deployment
server.use(express.static(__dirname + '/..'));

// --- Copy of routes from server.js (keep in sync) ---
const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');

const quoteSchema = require('../data/schemas/quote.json');
const bookingSchema = require('../data/schemas/booking.json');
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);
const validateQuote = ajv.compile(quoteSchema);
const validateBooking = ajv.compile(bookingSchema);

const DB_DIR = path.join(__dirname, '..', 'data', 'db');
const QUOTES_FILE = path.join(DB_DIR, 'quotes.json');
const BOOKINGS_FILE = path.join(DB_DIR, 'bookings.json');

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

// Quotes
server.post('/api/quotes', async (req, res) => {
  const valid = validateQuote(req.body);
  if (!valid) return res.status(400).json({ errors: validateQuote.errors });
  const quote = { ...req.body, id: uuidv4(), submitted_at: new Date().toISOString(), status: 'new' };
  const db = await readDB(QUOTES_FILE);
  db.records.push(quote);
  await writeDB(QUOTES_FILE, db);
  res.status(201).json({ id: quote.id, status: 'created' });
});

server.get('/api/quotes', async (req, res) => {
  const db = await readDB(QUOTES_FILE);
  const { status } = req.query;
  const records = status ? db.records.filter(q => q.status === status) : db.records;
  res.json(records);
});

server.get('/api/quotes/:id', async (req, res) => {
  const db = await readDB(QUOTES_FILE);
  const quote = db.records.find(q => q.id === req.params.id);
  if (!quote) return res.status(404).json({ error: 'Not found' });
  res.json(quote);
});

server.patch('/api/quotes/:id', async (req, res) => {
  const db = await readDB(QUOTES_FILE);
  const idx = db.records.findIndex(q => q.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.records[idx] = { ...db.records[idx], ...req.body, updated_at: new Date().toISOString() };
  await writeDB(QUOTES_FILE, db);
  res.json(db.records[idx]);
});

// Bookings
server.post('/api/bookings', async (req, res) => {
  const valid = validateBooking(req.body);
  if (!valid) return res.status(400).json({ errors: validateBooking.errors });
  const booking = { ...req.body, id: uuidv4(), created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
  const db = await readDB(BOOKINGS_FILE);
  db.records.push(booking);
  await writeDB(BOOKINGS_FILE, db);
  res.status(201).json({ id: booking.id, status: 'created' });
});

server.get('/api/bookings', async (req, res) => {
  const db = await readDB(BOOKINGS_FILE);
  res.json(db.records);
});

server.get('/api/bookings/:id', async (req, res) => {
  const db = await readDB(BOOKINGS_FILE);
  const booking = db.records.find(b => b.id === req.params.id);
  if (!booking) return res.status(404).json({ error: 'Not found' });
  res.json(booking);
});

server.patch('/api/bookings/:id', async (req, res) => {
  const db = await readDB(BOOKINGS_FILE);
  const idx = db.records.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.records[idx] = { ...db.records[idx], ...req.body, updated_at: new Date().toISOString() };
  await writeDB(BOOKINGS_FILE, db);
  res.json(db.records[idx]);
});

// --- Vercel handler ---
module.exports = (req, res) => {
  const parsedUrl = parse(req.url, true);
  req.url = parsedUrl.pathname + (parsedUrl.search || '');
  return server(req, res);
};
