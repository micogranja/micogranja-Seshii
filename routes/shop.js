const express = require('express');
const { getDb } = require('../config/database');
const { authRequired, adminRequired } = require('../middleware/auth');

const router = express.Router();

// ── Categories ─────────────────────────────────────────────
router.get('/categories', (req, res) => {
    const db = getDb();
    res.json(db.prepare('SELECT * FROM categories ORDER BY name').all());
});

// ── Products ───────────────────────────────────────────────
router.get('/products', (req, res) => {
    const db = getDb();
    let sql = `SELECT p.*, c.name AS category_name, c.name_en AS category_name_en, c.slug AS category_slug
               FROM products p LEFT JOIN categories c ON p.category_id = c.id
               WHERE p.is_active = 1`;
    const params = [];

    if (req.query.category) {
        sql += ' AND c.slug = ?';
        params.push(req.query.category);
    }
    if (req.query.q) {
        sql += ' AND (p.name LIKE ? OR p.name_en LIKE ?)';
        params.push(`%${req.query.q}%`, `%${req.query.q}%`);
    }
    if (req.query.featured === '1') {
        sql += ' AND p.is_featured = 1';
    }
    sql += ' ORDER BY p.created_at DESC';
    if (req.query.limit) {
        sql += ' LIMIT ?';
        params.push(parseInt(req.query.limit));
    }
    res.json(db.prepare(sql).all(...params));
});

router.get('/products/:slug', (req, res) => {
    const db = getDb();
    const product = db.prepare(`
        SELECT p.*, c.name AS category_name, c.name_en AS category_name_en, c.slug AS category_slug
        FROM products p LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.slug = ? AND p.is_active = 1
    `).get(req.params.slug);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado.' });
    res.json(product);
});

// ── Orders ─────────────────────────────────────────────────
router.post('/orders', authRequired, (req, res) => {
    const { address, notes, items } = req.body;
    if (!address || !items || !items.length) {
        return res.status(400).json({ error: 'Verifica los datos ingresados.' });
    }
    const db = getDb();
    const createOrder = db.transaction(() => {
        const result = db.prepare(
            'INSERT INTO orders (user_id, address, notes) VALUES (?, ?, ?)'
        ).run(req.user.id, address, notes || '');

        const orderId = result.lastInsertRowid;
        let total = 0;
        const insertItem = db.prepare(
            'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)'
        );
        const updateStock = db.prepare('UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?');

        for (const item of items) {
            const product = db.prepare('SELECT * FROM products WHERE id = ? AND is_active = 1').get(item.product_id);
            if (!product) continue;
            if (product.stock < item.quantity) {
                throw new Error(`No hay suficiente stock de ${product.name}.`);
            }
            insertItem.run(orderId, product.id, item.quantity, product.price);
            updateStock.run(item.quantity, product.id, item.quantity);
            total += product.price * item.quantity;
        }

        db.prepare('UPDATE orders SET total = ? WHERE id = ?').run(total, orderId);
        return orderId;
    });

    try {
        const orderId = createOrder();
        const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
        const orderItems = db.prepare(`
            SELECT oi.*, p.name, p.name_en, p.slug, p.image FROM order_items oi
            JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?
        `).all(orderId);
        res.status(201).json({ ...order, items: orderItems });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/orders', authRequired, (req, res) => {
    const db = getDb();
    res.json(db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id));
});

router.get('/orders/:id', authRequired, (req, res) => {
    const db = getDb();
    const order = db.prepare('SELECT * FROM orders WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
    if (!order) return res.status(404).json({ error: 'Orden no encontrada.' });
    order.items = db.prepare(`
        SELECT oi.*, p.name, p.name_en, p.slug, p.image FROM order_items oi
        JOIN products p ON oi.product_id = p.id WHERE oi.order_id = ?
    `).all(order.id);
    res.json(order);
});

// ── Admin: Products CRUD ───────────────────────────────────
router.post('/products', adminRequired, (req, res) => {
    const { name, name_en, slug, description, description_en, price, category_id, stock, is_featured } = req.body;
    if (!name || !slug || !description || price == null) {
        return res.status(400).json({ error: 'Datos incompletos.' });
    }
    const db = getDb();
    const result = db.prepare(
        `INSERT INTO products (name, name_en, slug, description, description_en, price, category_id, stock, is_active, is_featured)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`
    ).run(name, name_en || '', slug, description, description_en || '', price, category_id || null, stock || 0, is_featured ? 1 : 0);
    res.status(201).json(db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid));
});

router.post('/categories', adminRequired, (req, res) => {
    const { name, name_en, slug, description } = req.body;
    if (!name || !slug) return res.status(400).json({ error: 'Datos incompletos.' });
    const db = getDb();
    const result = db.prepare('INSERT INTO categories (name, name_en, slug, description) VALUES (?, ?, ?, ?)').run(name, name_en || '', slug, description || '');
    res.status(201).json(db.prepare('SELECT * FROM categories WHERE id = ?').get(result.lastInsertRowid));
});

module.exports = router;
