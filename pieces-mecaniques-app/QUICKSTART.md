# 🚀 Démarrage Rapide

Suivez ces étapes pour lancer l'application localement.

---

## 📋 Prérequis

Installez d'abord :
- **Node.js v18+** — https://nodejs.org
- **Git** (optionnel) — https://git-scm.com
- **Un navigateur web** — Chrome, Firefox, Safari ou Edge

---

## ⚡ Installation (2 minutes)

### 1. Naviguer dans le dossier

```bash
cd pieces-mecaniques-app
```

### 2. Installer toutes les dépendances

```bash
npm run install:all
```

Cela va installer les dépendances du backend, du frontend et du projet root.

---

## 🎮 Lancement

Ouvrez **deux terminaux** (ou deux onglets dans VS Code).

### Terminal 1 — Backend

```bash
cd backend
npm run dev
```

Vous devriez voir :
```
✅ Base de données initialisée
✅ Utilisateur administrateur créé
🚀 Serveur lancé sur http://localhost:8000
📚 API disponible sur http://localhost:8000/api
ℹ️  Admin login: admin@example.com
```

### Terminal 2 — Frontend

```bash
cd frontend
npm run dev
```

Vous devriez voir :
```
VITE ... ready in XXX ms

➜  Local:   http://localhost:5173/
```

---

## 🌐 Accès

Ouvrez votre navigateur et allez à :

- **Site web** : http://localhost:5173
- **Administration** : http://localhost:5173/admin
- **API** : http://localhost:8000/api

---

## 🔑 Identifiants de Test

**Admin Panel** (`/admin`) :
- Email : `admin@example.com`
- Mot de passe : `admin123`

---

## 📁 Fichiers à configurer

Avant la première utilisation, copiez et éditez les fichiers `.env` :

### Backend
```bash
cp backend/.env.example backend/.env
# Éditez backend/.env avec vos valeurs
```

### Frontend
```bash
cp frontend/.env.example frontend/.env
# Éditez frontend/.env si nécessaire
```

---

## ✅ Checklist de Lancement

- [ ] Node.js v18+ installé
- [ ] Dépendances installées (`npm run install:all`)
- [ ] Fichiers `.env` configurés
- [ ] Backend lancé sur port 8000
- [ ] Frontend lancé sur port 5173
- [ ] Site accessible à http://localhost:5173
- [ ] Admin accessible à http://localhost:5173/admin

---

## 🛠️ Commandes Utiles

### Développement
```bash
# Lancer backend + frontend ensemble
npm run dev

# Lancer backend uniquement
npm run dev:backend

# Lancer frontend uniquement
npm run dev:frontend
```

### Production
```bash
# Build frontend optimisé
npm run build

# Preview du build
npm run preview
```

---

## 🐛 Dépannage

### "Port 8000 déjà utilisé"
```bash
# Tuer le process
lsof -ti:8000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :8000   # Windows

# Ou utiliser un port différent
PORT=8001 npm run dev:backend
```

### "Port 5173 déjà utilisé"
Vite choisira automatiquement le port suivant.

### "Module not found"
```bash
# Réinstallez les dépendances
rm -rf node_modules package-lock.json
npm install
```

### "Base de données corrompue"
```bash
# Supprimez et réinitialisez
rm backend/pieces.db
cd backend && npm run dev  # Recréera la BD
```

---

## 📚 Ressources

- [README principal](./README.md) — Vue d'ensemble complète
- [Guide Admin](./docs/GUIDE_ADMIN.md) — Utilisation du tableau de bord
- [Stack Quickstart](./spec-to-app/references/stack-quickstart.md) — Commandes par stack

---

## 🎓 Prochaines Étapes

1. **Ajouter des produits** → Admin Panel > Produits
2. **Configurer les FAQ** → Admin Panel > FAQ
3. **Tester le formulaire de devis** → `/devis`
4. **Vérifier mobile** → DevTools → Mode responsive

---

**Besoin d'aide ?** Consultez le README ou créez une issue.

Bon développement! 🚀
