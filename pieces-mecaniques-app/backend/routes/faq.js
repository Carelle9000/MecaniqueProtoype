import express from 'express';
import { FAQ } from '../models/FAQ.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// GET all FAQ (public)
router.get('/', async (req, res, next) => {
  try {
    const faqItems = await FAQ.findAll();
    res.json(faqItems);
  } catch (err) {
    next(err);
  }
});

// GET single FAQ item (admin only)
router.get('/:id', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const item = await FAQ.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'FAQ non trouvée' });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

// POST create FAQ (admin only)
router.post('/', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const { question_fr, question_en, answer_fr, answer_en } = req.body;

    if (!question_fr || !question_en || !answer_fr || !answer_en) {
      return res.status(400).json({ error: 'Champs requis manquants (FR et EN)' });
    }

    const item = await FAQ.create({ question_fr, question_en, answer_fr, answer_en });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

// PUT update FAQ (admin only)
router.put('/:id', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const item = await FAQ.update(req.params.id, req.body);
    if (!item) {
      return res.status(404).json({ error: 'FAQ non trouvée' });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
});

// DELETE FAQ (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    await FAQ.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// PUT reorder FAQ items (admin only)
router.put('/reorder/all', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: 'Items doit être un tableau' });
    }
    await FAQ.reorder(items);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

export default router;
