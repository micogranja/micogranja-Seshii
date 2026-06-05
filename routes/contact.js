const express = require('express');
const { getDb } = require('../config/database');

const router = express.Router();

router.post('/', (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
        return res.status(400).json({ error: 'Verifica los datos ingresados.' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Correo electrónico inválido.' });
    }
    const db = getDb();
    db.prepare('INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)').run(name, email.toLowerCase(), subject, message);
    res.status(201).json({ success: true });
});

module.exports = router;
