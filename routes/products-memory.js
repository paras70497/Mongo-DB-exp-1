const express = require('express');
const router = express.Router();
const MemoryDatabase = require('../memory-db');

// Create database instance
const db = new MemoryDatabase();

// GET /api/products - Retrieve all products with optional filtering and sorting
router.get('/', async (req, res) => {
    try {
        const result = await db.findAll(req.query);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
});

// GET /api/products/:id - Retrieve a single product by ID
router.get('/:id', async (req, res) => {
    try {
        const result = await db.findById(req.params.id);
        
        if (!result.success) {
            return res.status(404).json(result);
        }
        
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
});

// POST /api/products - Create a new product
router.post('/', async (req, res) => {
    try {
        const result = await db.create(req.body);
        
        if (!result.success) {
            return res.status(400).json(result);
        }
        
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
});

// PUT /api/products/:id - Update a product by ID
router.put('/:id', async (req, res) => {
    try {
        const result = await db.update(req.params.id, req.body);
        
        if (!result.success) {
            const status = result.message === 'Product not found' ? 404 : 400;
            return res.status(status).json(result);
        }
        
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
});

// DELETE /api/products/:id - Delete a product by ID
router.delete('/:id', async (req, res) => {
    try {
        const result = await db.delete(req.params.id);
        
        if (!result.success) {
            return res.status(404).json(result);
        }
        
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
});

module.exports = router;