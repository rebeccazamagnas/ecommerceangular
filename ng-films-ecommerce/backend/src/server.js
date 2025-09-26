
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import multer from 'multer';
import db from './db.js';
import { PORT, UPLOAD_DIR, ORIGIN } from './env.js';
import { makeToken, authMiddleware, adminOnly, findUserByEmail, createUser, verifyPassword } from './auth.js';

const app = express();
app.use(cors({ origin: ORIGIN, credentials: true }));
app.use(express.json());

// Ensure upload dir exists
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });
app.use('/uploads', express.static(path.resolve(UPLOAD_DIR)));

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) { cb(null, UPLOAD_DIR); },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname || '');
    cb(null, unique + ext);
  }
});
const upload = multer({ storage });

// Auth routes
app.post('/auth/register', (req, res) => {
  const { name, email, password, role } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });
  if (role && !['admin','user'].includes(role)) return res.status(400).json({ error: 'Invalid role' });
  const existing = findUserByEmail(email);
  if (existing) return res.status(409).json({ error: 'Email already registered' });
  const user = createUser({ name, email, password, role: role || 'user' });
  const token = makeToken(user);
  res.json({ token, user });
});

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  const user = findUserByEmail(email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  if (!verifyPassword(password, user.password_hash)) return res.status(401).json({ error: 'Invalid credentials' });
  const token = makeToken(user);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

// Upload route (admin only)
app.post('/upload', authMiddleware, adminOnly, upload.single('file'), (req, res) => {
  res.json({ filename: req.file.filename, url: `/uploads/${req.file.filename}` });
});

// Movies CRUD
app.get('/movies', (req, res) => {
  const rows = db.prepare('SELECT * FROM movies ORDER BY datetime(createdAt) DESC').all();
  res.json(rows);
});

app.get('/movies/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM movies WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Not found' });
  res.json(row);
});

app.post('/movies', authMiddleware, adminOnly, (req, res) => {
  const { title, description, price, stock, imageUrl } = req.body || {};
  if (!title || !description || price === undefined || stock === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const stmt = db.prepare('INSERT INTO movies (title, description, price, stock, imageUrl, createdAt) VALUES (?,?,?,?,?,datetime(\'now\'))');
  const info = stmt.run(title, description, price, stock, imageUrl || null);
  const movie = db.prepare('SELECT * FROM movies WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(movie);
});

app.put('/movies/:id', authMiddleware, adminOnly, (req, res) => {
  const id = req.params.id;
  const existing = db.prepare('SELECT * FROM movies WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  const { title, description, price, stock, imageUrl } = req.body || {};
  const stmt = db.prepare('UPDATE movies SET title = COALESCE(?, title), description = COALESCE(?, description), price = COALESCE(?, price), stock = COALESCE(?, stock), imageUrl = COALESCE(?, imageUrl) WHERE id = ?');
  stmt.run(title, description, price, stock, imageUrl, id);
  const updated = db.prepare('SELECT * FROM movies WHERE id = ?').get(id);
  res.json(updated);
});

app.delete('/movies/:id', authMiddleware, adminOnly, (req, res) => {
  const id = req.params.id;
  const existing = db.prepare('SELECT * FROM movies WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  db.prepare('DELETE FROM movies WHERE id = ?').run(id);
  res.status(204).send();
});

app.get('/', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
