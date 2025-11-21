const express = require('express');
const router = express.Router();

// GET /api/products - Get all products
router.get('/', (req, res) => {
    const query = 'SELECT * FROM products ORDER BY created_at DESC';
    req.db.query(query, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(results);
    });
});

// GET /api/products/:id - Get single product with feedback
router.get('/:id', (req, res) => {
    const productId = req.params.id;
    const productQuery = 'SELECT * FROM products WHERE id = ?';
    const feedbackQuery = 'SELECT * FROM feedback WHERE product_id = ? ORDER BY created_at DESC';

    req.db.query(productQuery, [productId], (err, productResults) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }
        if (productResults.length === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }

        req.db.query(feedbackQuery, [productId], (err, feedbackResults) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Database error' });
            }
            const product = productResults[0];
            product.feedback = feedbackResults;
            res.json(product);
        });
    });
});

// POST /api/products/:id/feedback - Submit feedback
router.post('/:id/feedback', (req, res) => {
    const productId = req.params.id;
    const { user_name, rating, comment } = req.body;

    if (!user_name || !rating) {
        return res.status(400).json({ error: 'Name and rating are required' });
    }

    const query = 'INSERT INTO feedback (product_id, user_name, rating, comment) VALUES (?, ?, ?, ?)';
    req.db.query(query, [productId, user_name, rating, comment], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Database error' });
        }
        res.status(201).json({ message: 'Feedback submitted', id: result.insertId });
    });
});

module.exports = router;
