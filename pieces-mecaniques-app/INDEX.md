# 📑 Index de Documentation

Tous les documents du projet **Pièces Mécaniques Cameroun**.

---

## 🚀 **LANCEMENT (Commencer ici)**

### 1. **[START_HERE.md](START_HERE.md)** ⭐
**Pour**: Lancer le prototype maintenant  
**Temps**: 5 minutes  
**Contenu**: 3 étapes d'installation simple  
👉 **LISEZ CECI EN PREMIER**

### 2. **[QUICKSTART.md](QUICKSTART.md)**
**Pour**: Démarrage détaillé étape par étape  
**Temps**: 10 minutes  
**Contenu**: Installation + lancement + accès

### 3. **[INSTALL.bat](INSTALL.bat)** & **[install.sh](install.sh)**
**Pour**: Installation automatisée  
**Temps**: 2 minutes  
**Contenu**: Scripts Windows/macOS/Linux  
**Utilisation**:
- Windows: Double-cliquez sur `INSTALL.bat`
- macOS/Linux: `bash install.sh`

---

## 📖 **DOCUMENTATION PRINCIPALE**

### 4. **[README.md](README.md)**
**Pour**: Vue d'ensemble complète du projet  
**Temps**: 15 minutes  
**Contenu**:
- Vue générale
- Stack technique
- API documentation
- Déploiement
- Commandes utiles

### 5. **[PROTOTYPE.md](PROTOTYPE.md)**
**Pour**: Guide détaillé du prototype avec checklist  
**Temps**: 20 minutes  
**Contenu**:
- Données incluses
- Checklist de test
- Dépannage
- Customisation rapide

### 6. **[DEMO.md](DEMO.md)**
**Pour**: Visualiser les écrans  
**Temps**: 15 minutes  
**Contenu**:
- ASCII mockups de chaque page
- Formulaires
- Admin panel
- Fonctionnalités visibles

---

## 🔧 **GUIDES UTILISATEUR**

### 7. **[GUIDE_ADMIN.md](docs/GUIDE_ADMIN.md)**
**Pour**: Apprendre à utiliser le tableau de bord admin  
**Temps**: 10 minutes  
**Contenu**:
- Accès et login
- Navigation admin
- Gestion produits
- Gestion devis
- Gestion FAQ
- Dépannage

---

## 📊 **RÉSUMÉS & RÉCAPS**

### 8. **[PROJET_RESUME.txt](PROJET_RESUME.txt)**
**Pour**: Vue d'ensemble technique du projet  
**Temps**: 5 minutes  
**Contenu**:
- Statistiques (fichiers, lignes de code)
- Structure complète
- Fonctionnalités implémentées
- Données d'exemple
- Design & UX
- Checklist qualité

### 9. **[RESUME_PROTOTYPE.txt](RESUME_PROTOTYPE.txt)**
**Pour**: Résumé d'exécution du prototype  
**Temps**: 5 minutes  
**Contenu**:
- Contenu généré
- Lancement en 3 étapes
- Données incluses
- Fonctionnalités prêtes
- Checklist test
- Support

---

## 🎯 **FICHIERS DE CONFIGURATION**

### 10. **[.env.example](.env.example)**
**Pour**: Variables d'environnement globales  
**Utilisation**: `cp .env.example .env`

### 11. **[backend/.env.example](backend/.env.example)**
**Pour**: Variables d'environnement backend  
**Utilisation**: `cp backend/.env.example backend/.env`

### 12. **[frontend/.env.example](frontend/.env.example)**
**Pour**: Variables d'environnement frontend  
**Utilisation**: `cp frontend/.env.example frontend/.env`

### 13. **[.gitignore](.gitignore)**
**Pour**: Configuration Git (ne pas committer certains fichiers)

---

## 🗂️ **DONNÉES & SCRIPTS**

### 14. **[backend/seed.js](backend/seed.js)**
**Pour**: Peupler la base de données avec données d'exemple  
**Utilisation**: `npm run seed`  
**Contenu**:
- 16 produits réalistes
- 10 questions FAQ bilingues
- 5 demandes de devis

### 15. **[backend/data/vehicles.json](backend/data/vehicles.json)**
**Pour**: Référentiel des marques et modèles de véhicules  
**Contenu**: 
- Voitures (Toyota, Peugeot, Renault, etc.)
- Camions (Mercedes, Volvo, DAF, etc.)
- Engins BTP (Caterpillar, Komatsu, etc.)
- Motos (Yamaha, Honda, Suzuki, etc.)

---

## 📋 **VUE D'ENSEMBLE DES TYPES DE DOCUMENTS**

| Type | Fichier | Durée | Pour qui |
|------|---------|-------|----------|
| **Lancement** | START_HERE.md | 5 min | Tout le monde (commencer ici!) |
| **Installation** | QUICKSTART.md | 10 min | Développeur |
| **Prototype** | PROTOTYPE.md | 20 min | Testeur |
| **Visuel** | DEMO.md | 15 min | Designer/UX |
| **Admin** | GUIDE_ADMIN.md | 10 min | Administrateur |
| **Tech** | README.md | 15 min | Développeur |
| **Résumé** | PROJET_RESUME.txt | 5 min | Manager |
| **Config** | .env.example | 2 min | Développeur |

---

## 🔑 **CLÉS ET ACCÈS**

### Accès local
- **Site public**: http://localhost:5173
- **Admin panel**: http://localhost:5173/admin
- **API backend**: http://localhost:8000/api

### Identifiants admin
- **Email**: `admin@example.com`
- **Mot de passe**: `admin123`

⚠️ À CHANGER EN PRODUCTION!

---

## 📂 **STRUCTURE DES FICHIERS**

```
pieces-mecaniques-app/
│
├── 📖 Documentation (à lire dans cet ordre)
│   ├── START_HERE.md ⭐ (LISEZ CECI FIRST!)
│   ├── QUICKSTART.md
│   ├── README.md
│   ├── PROTOTYPE.md
│   ├── DEMO.md
│   ├── PROJET_RESUME.txt
│   ├── RESUME_PROTOTYPE.txt
│   └── INDEX.md (ce fichier)
│
├── 🔧 Configuration
│   ├── .env.example
│   ├── .gitignore
│   ├── INSTALL.bat (Windows)
│   └── install.sh (macOS/Linux)
│
├── 📚 Documentation admin
│   └── docs/
│       └── GUIDE_ADMIN.md
│
├── 🔧 Backend (Express + SQLite)
│   ├── main.js
│   ├── seed.js ✨
│   ├── package.json
│   ├── .env.example
│   ├── config/ (database.js)
│   ├── models/ (Product, Quote, User, FAQ)
│   ├── middleware/ (auth, errorHandler)
│   ├── routes/ (products, quotes, faq, auth, admin)
│   └── data/ (vehicles.json)
│
├── ⚛️ Frontend (React + Vite)
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── i18n.js (FR/EN)
│   │   ├── api/ (api.js)
│   │   ├── styles/ (CSS)
│   │   ├── components/ (Header, Footer, etc.)
│   │   └── pages/ (Home, Catalogue, Admin, etc.)
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
│
└── 📦 Root
    └── package.json (scripts root)
```

---

## ⚡ **PARCOURS RECOMMANDÉ**

### 👤 **Je veux juste tester**
1. Lire: [START_HERE.md](START_HERE.md)
2. Lancer: `npm run install:all && cd backend && npm run seed`
3. Tester: http://localhost:5173

### 👨‍💻 **Je suis développeur**
1. Lire: [START_HERE.md](START_HERE.md)
2. Lire: [README.md](README.md)
3. Lancer: [QUICKSTART.md](QUICKSTART.md)
4. Explorer: Code source
5. Modifier: Selon besoins

### 👨‍💼 **Je suis administrateur**
1. Lire: [START_HERE.md](START_HERE.md)
2. Lancer: Application
3. Lire: [GUIDE_ADMIN.md](docs/GUIDE_ADMIN.md)
4. Tester: Admin panel (localhost:5173/admin)

### 🎨 **Je suis designer/UX**
1. Lire: [DEMO.md](DEMO.md) (mockups ASCII)
2. Lancer: Application
3. Tester: Tous les écrans
4. Proposer: Modifications design

### 📊 **Je suis manager/stakeholder**
1. Lire: [PROJET_RESUME.txt](PROJET_RESUME.txt)
2. Regarder: [DEMO.md](DEMO.md)
3. Lancer: Application pour démo

---

## 🔗 **RESSOURCES RAPIDES**

### Scripts utiles
```bash
npm run install:all      # Installer tout
npm run dev             # Lancer frontend + backend
npm run dev:backend     # Backend seul
npm run dev:frontend    # Frontend seul
npm run seed            # Seeder les données
npm run reset           # Réinitialiser la BD
npm run build           # Build production frontend
```

### Accès
- 🌐 Site: `http://localhost:5173`
- 🔐 Admin: `http://localhost:5173/admin`
- 📚 API: `http://localhost:8000/api`

### Identifiants
- Email: `admin@example.com`
- Password: `admin123`

---

## ❓ **FAQ Documentaire**

**Q: Par où commencer?**  
A: [START_HERE.md](START_HERE.md)

**Q: Comment lancer le prototype?**  
A: [QUICKSTART.md](QUICKSTART.md)

**Q: Comment utiliser l'admin?**  
A: [GUIDE_ADMIN.md](docs/GUIDE_ADMIN.md)

**Q: Quelles données sont incluses?**  
A: [PROTOTYPE.md](PROTOTYPE.md) ou [PROJET_RESUME.txt](PROJET_RESUME.txt)

**Q: Comment modifier les couleurs?**  
A: [PROTOTYPE.md](PROTOTYPE.md) section "Customisation rapide"

**Q: J'ai une erreur, que faire?**  
A: [PROTOTYPE.md](PROTOTYPE.md) section "Dépannage"

**Q: Quel est le status du projet?**  
A: [PROJET_RESUME.txt](PROJET_RESUME.txt) ou [RESUME_PROTOTYPE.txt](RESUME_PROTOTYPE.txt)

---

## ✨ **Bonne lecture!**

**Commencez par**: [START_HERE.md](START_HERE.md) ⭐

Puis explorez les autres documents selon votre rôle et besoins.

---

*Document généré: 11 juin 2026*  
*Version: 1.0*  
*Status: Production-Ready Prototype*
