require('dotenv').config();
const express = require('express');
const path = require('path');
const { getDb, initDb } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, 'public')));

// ── API Routes ─────────────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));
app.use('/api/shop', require('./routes/shop'));
app.use('/api/research', require('./routes/research'));
app.use('/api/cultivation', require('./routes/cultivation'));
app.use('/api/blog', require('./routes/blog'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/carousel', require('./routes/carousel'));

// ── SPA fallback ───────────────────────────────────────────
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Error handler ──────────────────────────────────────────
app.use((err, req, res, next) => {
    console.error(`[ERROR] ${new Date().toISOString()} – ${err.message}`);
    res.status(500).json({ error: 'Ocurrió un error, intenta nuevamente.' });
});

// ── Start (async for sql.js init) ──────────────────────────
(async () => {
    await initDb();
    app.listen(PORT, () => {
        console.log(`✔  Micogranja Seshi running at http://localhost:${PORT}`);
    });
})();
