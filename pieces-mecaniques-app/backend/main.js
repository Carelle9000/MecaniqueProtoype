import express from 'express';
import cors from 'cors';
import compression from 'compression';
import dotenv from 'dotenv';
import { initDatabase, getDatabase } from './config/database.js';
import { errorHandler } from './middleware/errorHandler.js';
import productsRouter from './routes/products.js';
import quotesRouter from './routes/quotes.js';
import faqRouter from './routes/faq.js';
import authRouter from './routes/auth.js';
import adminRouter from './routes/admin.js';
import { User } from './models/User.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(compression());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/products', productsRouter);
app.use('/api/quotes', quotesRouter);
app.use('/api/faq', faqRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// Error handler
app.use(errorHandler);

// Initialize database and start server
async function start() {
  try {
    await initDatabase();
    console.log('✅ Base de données initialisée');

    // Create default admin user if doesn't exist
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const existingAdmin = await User.findByEmail(adminEmail);
    if (!existingAdmin) {
      await User.create({
        email: adminEmail,
        password: process.env.ADMIN_PASSWORD || 'admin123',
        name: 'Administrateur',
        role: 'super_admin'
      });
      console.log('✅ Utilisateur administrateur créé');
    }

    app.listen(PORT, () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
      console.log(`📚 API disponible sur http://localhost:${PORT}/api`);
      console.log(`ℹ️  Admin login: ${adminEmail}`);
    });
  } catch (error) {
    console.error('❌ Erreur lors du démarrage:', error);
    process.exit(1);
  }
}

start();
