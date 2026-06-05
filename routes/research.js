const express = require('express');
const { getDb } = require('../config/database');
const { adminRequired } = require('../middleware/auth');

const router = express.Router();

// ── Studies ────────────────────────────────────────────────
router.get('/studies', (req, res) => {
    const db = getDb();
    let sql = `SELECT s.*, u.first_name || ' ' || u.last_name AS author_name, u.username AS author_username,
               rp.title AS project_title, rp.slug AS project_slug
               FROM studies s
               JOIN users u ON s.author_id = u.id
               LEFT JOIN research_projects rp ON s.project_id = rp.id
               WHERE s.is_published = 1`;
    const params = [];
    if (req.query.project) {
        sql += ' AND rp.slug = ?';
        params.push(req.query.project);
    }
    sql += ' ORDER BY s.created_at DESC';
    if (req.query.limit) { sql += ' LIMIT ?'; params.push(parseInt(req.query.limit)); }
    res.json(db.prepare(sql).all(...params));
});

router.get('/studies/:slug', (req, res) => {
    const db = getDb();
    const study = db.prepare(`
        SELECT s.*, u.first_name || ' ' || u.last_name AS author_name, u.username AS author_username,
        u.institution AS author_institution,
        rp.title AS project_title, rp.slug AS project_slug
        FROM studies s JOIN users u ON s.author_id = u.id
        LEFT JOIN research_projects rp ON s.project_id = rp.id
        WHERE s.slug = ? AND s.is_published = 1
    `).get(req.params.slug);
    if (!study) return res.status(404).json({ error: 'Estudio no encontrado.' });
    res.json(study);
});

// ── Projects ───────────────────────────────────────────────
router.get('/projects', (req, res) => {
    const db = getDb();
    const projects = db.prepare('SELECT * FROM research_projects WHERE is_active = 1 ORDER BY start_date DESC').all();
    for (const p of projects) {
        p.researchers = db.prepare(`
            SELECT u.id, u.first_name, u.last_name, u.username, u.institution
            FROM project_researchers pr JOIN users u ON pr.user_id = u.id WHERE pr.project_id = ?
        `).all(p.id);
    }
    res.json(projects);
});

router.get('/projects/:slug', (req, res) => {
    const db = getDb();
    const project = db.prepare('SELECT * FROM research_projects WHERE slug = ? AND is_active = 1').get(req.params.slug);
    if (!project) return res.status(404).json({ error: 'Proyecto no encontrado.' });
    project.researchers = db.prepare(`
        SELECT u.id, u.first_name, u.last_name, u.username, u.institution
        FROM project_researchers pr JOIN users u ON pr.user_id = u.id WHERE pr.project_id = ?
    `).all(project.id);
    project.studies = db.prepare('SELECT id, title, title_en, slug, abstract, abstract_en, created_at FROM studies WHERE project_id = ? AND is_published = 1 ORDER BY created_at DESC').all(project.id);
    res.json(project);
});

// ── Admin ──────────────────────────────────────────────────
router.post('/studies', adminRequired, (req, res) => {
    const { title, title_en, slug, abstract, abstract_en, content, content_en, project_id, author_id, is_published } = req.body;
    if (!title || !slug || !abstract || !content || !author_id) return res.status(400).json({ error: 'Datos incompletos.' });
    const db = getDb();
    const result = db.prepare(
        `INSERT INTO studies (title, title_en, slug, abstract, abstract_en, content, content_en, project_id, author_id, is_published, published_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(title, title_en || '', slug, abstract, abstract_en || '', content, content_en || '', project_id || null, author_id, is_published ? 1 : 0, is_published ? new Date().toISOString() : null);
    res.status(201).json(db.prepare('SELECT * FROM studies WHERE id = ?').get(result.lastInsertRowid));
});

router.post('/projects', adminRequired, (req, res) => {
    const { title, title_en, slug, description, description_en, start_date, end_date, researcher_ids } = req.body;
    if (!title || !slug || !description || !start_date) return res.status(400).json({ error: 'Datos incompletos.' });
    const db = getDb();
    const result = db.prepare(
        `INSERT INTO research_projects (title, title_en, slug, description, description_en, start_date, end_date)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).run(title, title_en || '', slug, description, description_en || '', start_date, end_date || null);
    const projectId = result.lastInsertRowid;
    if (researcher_ids && researcher_ids.length) {
        const ins = db.prepare('INSERT INTO project_researchers (project_id, user_id) VALUES (?, ?)');
        for (const uid of researcher_ids) ins.run(projectId, uid);
    }
    res.status(201).json(db.prepare('SELECT * FROM research_projects WHERE id = ?').get(projectId));
});

module.exports = router;
