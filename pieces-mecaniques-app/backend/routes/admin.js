import express from 'express';
import { User } from '../models/User.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// GET all users (super_admin only)
router.get('/users', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    if (req.user.role !== 'super_admin') {
      return res.status(403).json({ error: 'Seul un super admin peut voir les utilisateurs' });
    }
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// POST create user (super_admin only)
router.post('/users', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    if (req.user.role !== 'super_admin') {
      return res.status(403).json({ error: 'Accès refusé' });
    }

    const { email, password, name, role } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' });
    }

    const user = await User.create({ email, password, name, role });
    res.status(201).json(user);
  } catch (err) {
    if (err.message.includes('UNIQUE')) {
      return res.status(400).json({ error: 'Email déjà utilisé' });
    }
    next(err);
  }
});

// PUT update user (super_admin only)
router.put('/users/:id', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    if (req.user.role !== 'super_admin' && req.user.id !== parseInt(req.params.id)) {
      return res.status(403).json({ error: 'Accès refusé' });
    }

    const user = await User.update(req.params.id, req.body);
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
});

// DELETE user (super_admin only)
router.delete('/users/:id', authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    if (req.user.role !== 'super_admin') {
      return res.status(403).json({ error: 'Accès refusé' });
    }
    await User.delete(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// GET current user
router.get('/me', authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    next(err);
  }
});

export default router;
