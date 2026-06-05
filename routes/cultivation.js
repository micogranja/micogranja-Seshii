const express = require('express');
const { getDb } = require('../config/database');
const { adminRequired } = require('../middleware/auth');

const router = express.Router();

// ── Methods ────────────────────────────────────────────────
router.get('/methods', (req, res) => {
    const db = getDb();
    res.json(db.prepare('SELECT * FROM cultivation_methods ORDER BY name').all());
});

// ── Guides ─────────────────────────────────────────────────
router.get('/guides', (req, res) => {
    const db = getDb();
    let sql = `SELECT g.*, u.first_name || ' ' || u.last_name AS author_name, u.username AS author_username,
               cm.name AS method_name, cm.name_en AS method_name_en, cm.slug AS method_slug
               FROM guides g JOIN users u ON g.author_id = u.id
               LEFT JOIN cultivation_methods cm ON g.method_id = cm.id
               WHERE g.is_published = 1`;
    const params = [];
    if (req.query.method) { sql += ' AND cm.slug = ?'; params.push(req.query.method); }
    if (req.query.difficulty) { sql += ' AND g.difficulty = ?'; params.push(req.query.difficulty); }
    sql += ' ORDER BY g.created_at DESC';
    if (req.query.limit) { sql += ' LIMIT ?'; params.push(parseInt(req.query.limit)); }
    res.json(db.prepare(sql).all(...params));
});

router.get('/guides/:slug', (req, res) => {
    const db = getDb();
    const guide = db.prepare(`
        SELECT g.*, u.first_name || ' ' || u.last_name AS author_name, u.username AS author_username,
        cm.name AS method_name, cm.name_en AS method_name_en
        FROM guides g JOIN users u ON g.author_id = u.id
        LEFT JOIN cultivation_methods cm ON g.method_id = cm.id
        WHERE g.slug = ? AND g.is_published = 1
    `).get(req.params.slug);
    if (!guide) return res.status(404).json({ error: 'Guía no encontrada.' });
    res.json(guide);
});

// ── Admin ──────────────────────────────────────────────────
router.post('/guides', adminRequired, (req, res) => {
    const { title, title_en, slug, summary, summary_en, content, content_en, method_id, difficulty, author_id, is_published } = req.body;
    if (!title || !slug || !summary || !content || !author_id) return res.status(400).json({ error: 'Datos incompletos.' });
    const db = getDb();
    const result = db.prepare(
        `INSERT INTO guides (title, title_en, slug, summary, summary_en, content, content_en, method_id, difficulty, author_id, is_published)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(title, title_en || '', slug, summary, summary_en || '', content, content_en || '', method_id || null, difficulty || 'beginner', author_id, is_published ? 1 : 0);
    res.status(201).json(db.prepare('SELECT * FROM guides WHERE id = ?').get(result.lastInsertRowid));
});

router.post('/methods', adminRequired, (req, res) => {
    const { name, name_en, slug, description, description_en } = req.body;
    if (!name || !slug) return res.status(400).json({ error: 'Datos incompletos.' });
    const db = getDb();
    const result = db.prepare('INSERT INTO cultivation_methods (name, name_en, slug, description, description_en) VALUES (?, ?, ?, ?, ?)').run(name, name_en || '', slug, description || '', description_en || '');
    res.status(201).json(db.prepare('SELECT * FROM cultivation_methods WHERE id = ?').get(result.lastInsertRowid));
});

module.exports = router;
