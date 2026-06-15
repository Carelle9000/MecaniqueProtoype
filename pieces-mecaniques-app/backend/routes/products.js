import express from 'express';
import { Product } from '../models/Product.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// GET all products with filters
router.get('/', async (req, res, next) => {
  try {
    const { category, search, limit, offset, featured } = req.query;
    const products = await Product.findAll({
      category,
      search,
      limit: parseInt(limit) || 50,
      offset: parseInt(offset) || 0,
      featured: featured === 'true'
    });
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// GET single product
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// GET products by category
router.get('/category/:category', async (req, res, next) => {
  try {
    const products = await Product.findAll({ category: req.params.category });
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// GET categories list
router.get('/categories/list/all', async (req, res, next) => {
  try {
    const categories = await Product.getCategories();
    res.json(categories);
  } catch (err) {
    next(err);
  }
});

// POST create product (admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const { name, reference, oem_reference, category, subcategory, description, image_url, availability, compatible_vehicles } = req.body;

    if (!name || !reference || !category) {
      return res.status(400).json({ error: 'Champs requis manquants' });
    }

    const product = await Product.create({
      name, reference, oem_reference, category, subcategory, description, image_url, availability, compatible_vehicles
    });

    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
});

// PUT update product (admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const product = await Product.update(req.params.id, req.body);
    if (!product) {
      return res.status(404).json({ error: 'Produit non trouvé' });
    }
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// DELETE product (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    await Product.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
