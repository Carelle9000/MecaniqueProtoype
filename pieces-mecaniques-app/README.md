# Site Vitrine — Pièces Mécaniques Cameroun

Application web moderne pour la vente de pièces mécaniques automobiles au Cameroun.

**Stack** : React 18 + Vite (frontend) · Express.js (backend) · SQLite (base de données)

---

## 📋 Prérequis

- Node.js v18+
- npm ou yarn
- Git

---

## ⚡ Installation rapide

### 1. Cloner / extraire le projet

```bash
cd pieces-mecaniques-app
```

### 2. Installer les dépendances (root)

```bash
npm install
```

### 3. Configuration des variables d'environnement

#### Backend
```bash
cp backend/.env.example backend/.env
```
Éditer `backend/.env` avec vos valeurs :
```env
PORT=8000
NODE_ENV=development
DATABASE_URL=sqlite:///./pieces.db
JWT_SECRET=votre-secret-très-sécurisé
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
WHATSAPP_NUMBER=+237XXXXXXXXX
```

#### Frontend
```bash
cp frontend/.env.example frontend/.env
```
Éditer `frontend/.env` :
```env
VITE_API_URL=http://localhost:8000/api
```

---

## 🚀 Lancer l'application

### Terminal 1 — Backend

```bash
cd backend
npm install
npm run dev
```

✅ Backend : `http://localhost:8000`  
📚 Docs API : `http://localhost:8000/api/docs`

### Terminal 2 — Frontend

```bash
cd frontend
npm install
npm run dev
```

✅ Frontend : `http://localhost:5173`

---

## 📖 Accès et premier use

### Utilisateurs

- **Visiteur** : Accès catalogue, devis, FAQ, WhatsApp
- **Admin** : `/admin` → Login avec email/password

#### Identifiants de test (à changer en production)
- Email : `admin@example.com`
- Mot de passe : `admin123`

---

## 📁 Structure du projet

Voir [Architecture & Plan](#) ci-dessus.

---

## 🔧 Scripts disponibles

### Backend
```bash
npm run dev      # Mode développement avec hot-reload
npm run build    # Production build
npm start        # Lancer en production
npm run seed     # Initialiser BD avec données d'exemple
```

### Frontend
```bash
npm run dev      # Mode développement (Vite)
npm run build    # Build optimisé
npm run preview  # Aperçu du build
```

---

## 🌍 Fonctionnalités principales

✅ Catalogue produits par catégorie  
✅ Recherche textuelle + filtres  
✅ Fiches produits détaillées  
✅ Formulaire demande de devis  
✅ Bouton WhatsApp flottant  
✅ FAQ gérée depuis l'admin  
✅ Back-office administration  
✅ Bilingue FR/EN  
✅ Responsive mobile-first  
✅ Performance optimisée (images compressées, lazy-load)

---

## 📊 API Documentation

L'API Express expose les endpoints :

### Produits
- `GET /api/products` — Liste tous les produits
- `GET /api/products/:id` — Détail d'un produit
- `GET /api/products/category/:category` — Produits par catégorie
- `POST /api/products` — Créer (admin)
- `PUT /api/products/:id` — Modifier (admin)
- `DELETE /api/products/:id` — Supprimer (admin)

### Devis
- `GET /api/quotes` — Liste devis (admin)
- `POST /api/quotes` — Soumettre devis
- `PUT /api/quotes/:id` — Marquer comme traité (admin)

### FAQ
- `GET /api/faq` — Lister FAQ
- `POST /api/faq` — Ajouter (admin)
- `PUT /api/faq/:id` — Modifier (admin)
- `DELETE /api/faq/:id` — Supprimer (admin)

### Authentification
- `POST /api/auth/login` — Login admin
- `POST /api/auth/logout` — Logout

---

## 🛡️ Sécurité

- JWT pour authentification admin
- HTTPS recommandé en production
- Variables sensibles dans `.env`
- Validation/sanitization des entrées côté serveur
- CORS configuré pour origins autorisées
- Compression réponses

---

## 📱 Responsive Design

| Appareil | Breakpoint |
|----------|-----------|
| Mobile   | 320px – 767px |
| Tablette | 768px – 1024px |
| Desktop  | 1025px+ |

Testé sur : iPhone SE, Samsung Galaxy A series, Chrome, Firefox, Safari.

---

## 🚢 Déploiement

### Heroku / Railway
```bash
# Deployer backend + frontend
git push heroku main
```

### VPS (OVH, DigitalOcean, etc.)
```bash
# Frontend : build + servir via nginx
# Backend : PM2 pour persistance
pm2 start backend/main.js --name "pieces-api"
```

---

## 📖 Guide d'utilisation admin

Voir `/docs/GUIDE_ADMIN.md`

---

## 📞 Support & Contact

Pour questions / bugs : créer une issue dans le dépôt.

---

**© 2026 — Pièces Mécaniques Cameroun**  
*Version 1.0 — 11 juin 2026*
