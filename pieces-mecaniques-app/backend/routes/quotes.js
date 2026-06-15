import express from 'express';
import { QuoteRequest } from '../models/QuoteRequest.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// GET all quotes (admin only)
router.get('/', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const { status, limit, offset } = req.query;
    const quotes = await QuoteRequest.findAll({
      status,
      limit: parseInt(limit) || 50,
      offset: parseInt(offset) || 0
    });
    res.json(quotes);
  } catch (err) {
    next(err);
  }
});

// GET quote stats (admin only)
router.get('/stats/summary', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const stats = await QuoteRequest.getStats();
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

// GET single quote (admin only)
router.get('/:id', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const quote = await QuoteRequest.findById(req.params.id);
    if (!quote) {
      return res.status(404).json({ error: 'Demande non trouvée' });
    }
    res.json(quote);
  } catch (err) {
    next(err);
  }
});

// POST create quote (public)
router.post('/', async (req, res, next) => {
  try {
    const { first_name, last_name, phone, email, city, client_type, product_references, description, quantity } = req.body;

    if (!first_name || !last_name || !phone || !city) {
      return res.status(400).json({ error: 'Champs requis manquants' });
    }

    const quote = await QuoteRequest.create({
      first_name, last_name, phone, email, city, client_type, product_references, description, quantity
    });

    // TODO: Envoyer email au contact_email
    res.status(201).json(quote);
  } catch (err) {
    next(err);
  }
});

// PUT update quote status (admin only)
router.put('/:id/status', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['new', 'in_progress', 'processed'].includes(status)) {
      return res.status(400).json({ error: 'Statut invalide' });
    }
    const quote = await QuoteRequest.updateStatus(req.params.id, status);
    res.json(quote);
  } catch (err) {
    next(err);
  }
});

// DELETE quote (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    await QuoteRequest.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

export default router;
