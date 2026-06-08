const express = require('express');
const { authRequired, adminRequired } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();
const carouselDir = path.join(__dirname, '..', 'public', 'img', 'carousel');

// Ensure directory exists
if (!fs.existsSync(carouselDir)) {
    fs.mkdirSync(carouselDir, { recursive: true });
}

const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => cb(null, carouselDir),
        filename: (req, file, cb) => {
            const ext = path.extname(file.originalname).toLowerCase();
            const name = `carousel-${Date.now()}${ext}`;
            cb(null, name);
        }
    }),
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const allowed = /jpeg|jpg|png|gif|webp/;
        cb(null, allowed.test(path.extname(file.originalname).toLowerCase()));
    }
});

// GET /api/carousel – List all carousel images
router.get('/', (req, res) => {
    const files = fs.readdirSync(carouselDir)
        .filter(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f))
        .map(f => ({ name: f, url: `/img/carousel/${f}` }));
    res.json(files);
});

// POST /api/carousel – Upload new image (admin only)
router.post('/', authRequired, adminRequired, upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No se envió ninguna imagen.' });
    res.json({ name: req.file.filename, url: `/img/carousel/${req.file.filename}` });
});

// DELETE /api/carousel/:name – Delete image (admin only)
router.delete('/:name', authRequired, adminRequired, (req, res) => {
    const name = req.params.name;
    // Prevent path traversal
    if (name.includes('..') || name.includes('/') || name.includes('\\')) {
        return res.status(400).json({ error: 'Nombre inválido.' });
    }
    const filePath = path.join(carouselDir, name);
    if (!fs.existsSync(filePath)) {
        return res.status(404).json({ error: 'Imagen no encontrada.' });
    }
    fs.unlinkSync(filePath);
    res.json({ message: 'Imagen eliminada.' });
});

module.exports = router;
