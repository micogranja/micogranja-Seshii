const express = require('express');
const bcrypt = require('bcryptjs');
const { getDb } = require('../config/database');
const { authRequired, adminRequired, generateToken } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const router = express.Router();

const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
        filename: (req, file, cb) => cb(null, `avatar-${Date.now()}${path.extname(file.originalname)}`)
    }),
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const allowed = /jpeg|jpg|png|gif|webp/;
        cb(null, allowed.test(path.extname(file.originalname).toLowerCase()));
    }
});

// POST /api/auth/register
router.post('/register', (req, res) => {
    const { username, email, password, first_name, last_name, role } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ error: 'Verifica los datos ingresados.' });
    }
    if (password.length < 8) {
        return res.status(400).json({ error: 'La contraseña debe tener al menos 8 caracteres.' });
    }
    const db = getDb();
    const existsUser = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
    if (existsUser) {
        return res.status(400).json({ error: 'El nombre de usuario ya está en uso.' });
    }
    const existsEmail = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
    if (existsEmail) {
        return res.status(400).json({ error: 'El correo electrónico ya está registrado.' });
    }
    const validRoles = ['client', 'researcher'];
    const userRole = validRoles.includes(role) ? role : 'client';
    const hash = bcrypt.hashSync(password, 10);
    try {
        db.prepare(
            'INSERT INTO users (username, email, password_hash, first_name, last_name, role) VALUES (?, ?, ?, ?, ?, ?)'
        ).run(username, email.toLowerCase(), hash, first_name || '', last_name || '', userRole);

        const user = db.prepare('SELECT id, username, email, first_name, last_name, role FROM users WHERE username = ?').get(username);
        const token = generateToken(user);
        res.status(201).json({ token, user });
    } catch (err) {
        console.error('Register error:', err);
        res.status(500).json({ error: 'Error al crear la cuenta. Intenta de nuevo.' });
    }
});

// POST /api/auth/login
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: 'Verifica los datos ingresados.' });
    }
    const db = getDb();
    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
        return res.status(401).json({ error: 'Usuario o contraseña incorrectos.' });
    }
    const { password_hash, ...safeUser } = user;
    const token = generateToken(user);
    res.json({ token, user: safeUser });
});

// GET /api/auth/profile
router.get('/profile', authRequired, (req, res) => {
    const db = getDb();
    const user = db.prepare('SELECT id, username, email, first_name, last_name, role, bio, institution, phone, avatar, created_at FROM users WHERE id = ?').get(req.user.id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado.' });
    res.json(user);
});

// PUT /api/auth/profile
router.put('/profile', authRequired, upload.single('avatar'), (req, res) => {
    const { first_name, last_name, email, bio, institution, phone } = req.body;
    const db = getDb();
    let avatarPath = '';
    if (req.file) {
        avatarPath = `/uploads/${req.file.filename}`;
    }
    const updateFields = [];
    const values = [];

    if (first_name !== undefined) { updateFields.push('first_name = ?'); values.push(first_name); }
    if (last_name !== undefined) { updateFields.push('last_name = ?'); values.push(last_name); }
    if (email !== undefined) { updateFields.push('email = ?'); values.push(email.toLowerCase()); }
    if (bio !== undefined) { updateFields.push('bio = ?'); values.push(bio); }
    if (institution !== undefined) { updateFields.push('institution = ?'); values.push(institution); }
    if (phone !== undefined) { updateFields.push('phone = ?'); values.push(phone); }
    if (avatarPath) { updateFields.push('avatar = ?'); values.push(avatarPath); }

    if (updateFields.length === 0) {
        return res.status(400).json({ error: 'No hay datos para actualizar.' });
    }

    values.push(req.user.id);
    db.prepare(`UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`).run(...values);

    const user = db.prepare('SELECT id, username, email, first_name, last_name, role, bio, institution, phone, avatar FROM users WHERE id = ?').get(req.user.id);
    res.json(user);
});

// GET /api/auth/users (admin only)
router.get('/users', adminRequired, (req, res) => {
    const db = getDb();
    const users = db.prepare('SELECT id, username, email, first_name, last_name, role, created_at FROM users').all();
    res.json(users);
});

// DELETE /api/auth/users/:id (admin only)
router.delete('/users/:id', adminRequired, (req, res) => {
    const id = parseInt(req.params.id);
    if (id === req.user.id) {
        return res.status(400).json({ error: 'No puedes eliminar tu propia cuenta.' });
    }
    const db = getDb();
    const user = db.prepare('SELECT id, username FROM users WHERE id = ?').get(id);
    if (!user) {
        return res.status(404).json({ error: 'Usuario no encontrado.' });
    }
    db.prepare('DELETE FROM users WHERE id = ?').run(id);
    res.json({ message: `Usuario "${user.username}" eliminado correctamente.` });
});

module.exports = router;
