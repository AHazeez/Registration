// server.js - Beginner-friendly Node + Express + MySQL example
// Before running: configure MySQL connection below to match XAMPP (default user: root, password: '', database: hero_db)
// Commands to run:
// 1) npm install
// 2) Create DB using db.sql (phpMyAdmin or mysql CLI)
// 3) npm start
const express = require('express');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const app = express();
const PORT = process.env.PORT || 3000;

// --- Configure your MySQL connection here (XAMPP default: user 'root', no password) ---
const DB_CONFIG = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'hero_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Utility to get a connection pool
let pool;
async function getPool() {
  if (!pool) {
    pool = mysql.createPool(DB_CONFIG);
  }
  return pool;
}

// API: Register user
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ ok:false, message: 'All fields are required.' });
    }
    // basic password rule
    if (password.length < 6) {
      return res.status(400).json({ ok:false, message: 'Password must be at least 6 characters.' });
    }

    const pool = await getPool();
    const [rows] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (rows.length) return res.status(409).json({ ok:false, message: 'Email already registered.' });

    const hash = await bcrypt.hash(password, 10);
    await pool.query('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)', [name, email, hash]);
    res.status(201).json({ ok:true, message: 'Registered successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok:false, message: 'Server error.' });
  }
});

// API: Login (simple response, no sessions)
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ ok:false, message: 'Email and password required.' });

    const pool = await getPool();
    const [rows] = await pool.query('SELECT id, name, password_hash FROM users WHERE email = ?', [email]);
    if (!rows.length) return res.status(401).json({ ok:false, message: 'Invalid credentials.' });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ ok:false, message: 'Invalid credentials.' });

    // For beginner level we return a simple success message. In production, issue a session or JWT.
    res.json({ ok:true, message: 'Login successful.', user: { id: user.id, name: user.name, email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok:false, message: 'Server error.' });
  }
});

app.get('/api/health', (req,res) => res.json({ ok:true, now: new Date() }));

// Serve index.html by default (public/index.html)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
