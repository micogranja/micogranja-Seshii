const express = require('express');
const { getDb } = require('../config/database');
const { adminRequired } = require('../middleware/auth');

const router = express.Router();

// ── Categories & Tags ──────────────────────────────────────
router.get('/categories', (req, res) => {
    res.json(getDb().prepare('SELECT * FROM article_categories ORDER BY name').all());
});

router.get('/tags', (req, res) => {
    res.json(getDb().prepare('SELECT * FROM tags ORDER BY name').all());
});

// ── Articles ───────────────────────────────────────────────
router.get('/articles', (req, res) => {
    const db = getDb();
    let sql = `SELECT a.*, u.first_name || ' ' || u.last_name AS author_name, u.username AS author_username,
               ac.name AS category_name, ac.name_en AS category_name_en, ac.slug AS category_slug
               FROM articles a JOIN users u ON a.author_id = u.id
               LEFT JOIN article_categories ac ON a.category_id = ac.id
               WHERE a.is_published = 1`;
    const params = [];
    if (req.query.category) { sql += ' AND ac.slug = ?'; params.push(req.query.category); }
    if (req.query.q) { sql += ' AND (a.title LIKE ? OR a.title_en LIKE ?)'; params.push(`%${req.query.q}%`, `%${req.query.q}%`); }
    sql += ' ORDER BY a.created_at DESC';
    if (req.query.limit) { sql += ' LIMIT ?'; params.push(parseInt(req.query.limit)); }

    const articles = db.prepare(sql).all(...params);

    if (req.query.tag) {
        const taggedIds = db.prepare(`
            SELECT at2.article_id FROM article_tags at2 JOIN tags t ON at2.tag_id = t.id WHERE t.slug = ?
        `).all(req.query.tag).map(r => r.article_id);
        return res.json(articles.filter(a => taggedIds.includes(a.id)));
    }

    for (const a of articles) {
        a.tags = db.prepare('SELECT t.* FROM tags t JOIN article_tags at2 ON t.id = at2.tag_id WHERE at2.article_id = ?').all(a.id);
    }
    res.json(articles);
});

router.get('/articles/:slug', (req, res) => {
    const db = getDb();
    const article = db.prepare(`
        SELECT a.*, u.first_name || ' ' || u.last_name AS author_name, u.username AS author_username,
        ac.name AS category_name, ac.name_en AS category_name_en, ac.slug AS category_slug
        FROM articles a JOIN users u ON a.author_id = u.id
        LEFT JOIN article_categories ac ON a.category_id = ac.id
        WHERE a.slug = ? AND a.is_published = 1
    `).get(req.params.slug);
    if (!article) return res.status(404).json({ error: 'Artículo no encontrado.' });

    article.tags = db.prepare('SELECT t.* FROM tags t JOIN article_tags at2 ON t.id = at2.tag_id WHERE at2.article_id = ?').all(article.id);

    article.related = db.prepare(`
        SELECT id, title, title_en, slug, excerpt, excerpt_en, created_at FROM articles
        WHERE is_published = 1 AND category_id = ? AND id != ? ORDER BY created_at DESC LIMIT 3
    `).all(article.category_id, article.id);

    res.json(article);
});

// ── Admin ──────────────────────────────────────────────────
router.post('/articles', adminRequired, (req, res) => {
    const { title, title_en, slug, excerpt, excerpt_en, content, content_en, category_id, author_id, is_published, tag_ids } = req.body;
    if (!title || !slug || !excerpt || !content || !author_id) return res.status(400).json({ error: 'Datos incompletos.' });
    const db = getDb();
    const result = db.prepare(
        `INSERT INTO articles (title, title_en, slug, excerpt, excerpt_en, content, content_en, category_id, author_id, is_published, published_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(title, title_en || '', slug, excerpt, excerpt_en || '', content, content_en || '', category_id || null, author_id, is_published ? 1 : 0, is_published ? new Date().toISOString() : null);
    const articleId = result.lastInsertRowid;
    if (tag_ids && tag_ids.length) {
        const ins = db.prepare('INSERT INTO article_tags (article_id, tag_id) VALUES (?, ?)');
        for (const tid of tag_ids) ins.run(articleId, tid);
    }
    res.status(201).json(db.prepare('SELECT * FROM articles WHERE id = ?').get(articleId));
});

router.post('/categories', adminRequired, (req, res) => {
    const { name, name_en, slug } = req.body;
    if (!name || !slug) return res.status(400).json({ error: 'Datos incompletos.' });
    const db = getDb();
    const result = db.prepare('INSERT INTO article_categories (name, name_en, slug) VALUES (?, ?, ?)').run(name, name_en || '', slug);
    res.status(201).json(db.prepare('SELECT * FROM article_categories WHERE id = ?').get(result.lastInsertRowid));
});

router.post('/tags', adminRequired, (req, res) => {
    const { name, name_en, slug } = req.body;
    if (!name || !slug) return res.status(400).json({ error: 'Datos incompletos.' });
    const db = getDb();
    const result = db.prepare('INSERT INTO tags (name, name_en, slug) VALUES (?, ?, ?)').run(name, name_en || '', slug);
    res.status(201).json(db.prepare('SELECT * FROM tags WHERE id = ?').get(result.lastInsertRowid));
});

module.exports = router;
