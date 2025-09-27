
import db from './src/db.js';
import bcrypt from 'bcryptjs';

function ensureAdmin() {
  const existing = db.prepare('SELECT * FROM users WHERE email = ?').get('admin@films.local');
  if (!existing) {
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)")
      .run('Admin', 'admin@films.local', hash, 'admin');
    console.log('Admin created: admin@films.local / admin123');
  } else {
    console.log('Admin already exists');
  }
}

function seedMovies() {
  const count = db.prepare('SELECT COUNT(*) as c FROM movies').get().c;
  if (count === 0) {
    const samples = [
      { title: 'Inception', price: 29.9, stock: 5, description: 'A mind-bending heist through dreams.', imageUrl: null },
      { title: 'The Matrix', price: 24.9, stock: 10, description: 'Reality is a simulation. Neo awakens.', imageUrl: null },
      { title: 'Interstellar', price: 34.9, stock: 7, description: 'A voyage through space to save humanity.', imageUrl: null }
    ];
    const stmt = db.prepare("INSERT INTO movies (title, description, price, stock, imageUrl, createdAt) VALUES (?,?,?,?,?,datetime('now'))");
    for (const m of samples) stmt.run(m.title, m.description, m.price, m.stock, m.imageUrl);
    console.log('Seeded movies');
  } else {
    console.log('Movies already present');
  }
}

ensureAdmin();
seedMovies();
process.exit(0);
