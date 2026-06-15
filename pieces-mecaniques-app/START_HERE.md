# 🚀 START HERE — Lancer le prototype en 3 étapes

Bienvenue! Ce document vous permet de tester le prototype fonctionnel en **moins de 5 minutes**.

---

## ⚡ **Étape 1: Installer (1 min)**

Ouvrez un terminal et collez ceci:

```bash
cd pieces-mecaniques-app
npm run install:all
```

Attendez la fin (barre de progression 100%).

---

## 🌱 **Étape 2: Seeder les données d'exemple (1 min)**

Dans le même terminal:

```bash
cd backend
npm run seed
```

Vous devriez voir:
```
✅ 16 produits ajoutés
✅ 10 questions FAQ ajoutées
✅ 5 demandes de devis ajoutées
✨ Base de données prête pour le prototype!
```

---

## 🎮 **Étape 3: Lancer l'application (2 min)**

**Ouvrez DEUX nouveaux terminaux** (ou onglets dans VS Code):

### Terminal 1 — Backend
```bash
cd backend
npm run dev
```

Attendez:
```
🚀 Serveur lancé sur http://localhost:8000
```

### Terminal 2 — Frontend
```bash
cd frontend
npm run dev
```

Attendez:
```
➜  Local:   http://localhost:5173/
```

---

## 🌐 **Tester le prototype**

Ouvrez votre navigateur:

### Site public
👉 **http://localhost:5173/**

Vous verrez:
- 🎨 Accueil avec design professionnel
- 📦 16 produits en vedette
- 🔍 Catalogue avec filtres
- 📧 Formulaire de devis
- ❓ FAQ bilingue (FR/EN)
- 💬 Bouton WhatsApp flottant

### Admin panel
👉 **http://localhost:5173/admin**

Connectez-vous avec:
- Email: `admin@example.com`
- Mot de passe: `admin123`

Vous verrez:
- 📊 Dashboard avec stats
- 📦 16 produits (ajouter/éditer/supprimer)
- 📧 5 demandes de devis
- ❓ 10 questions FAQ

---

## ✅ **Checkliste rapide**

- [ ] Accueil chargée avec produits
- [ ] Catalogue affiche 16 pièces
- [ ] Filtrer par catégorie fonctionne
- [ ] Rechercher "batterie" fonctionne
- [ ] Cliquer sur un produit → fiche détaillée
- [ ] Formulaire devis → soumettre → apparaît en admin
- [ ] FAQ dépliable → 10 questions
- [ ] Bouton vert WhatsApp en bas à droite
- [ ] FR/EN en haut à droite → bascule
- [ ] Admin login fonctionne
- [ ] Dashboard affiche stats

---

## 🎯 **Ce que vous avez**

✅ **16 produits réalistes** (pièces auto, camion, BTP, motos)  
✅ **10 questions FAQ** bilingues (FR/EN)  
✅ **5 demandes de devis** simulées  
✅ **Admin panel** complet et opérationnel  
✅ **Design professionnel** responsive  
✅ **API REST** fonctionnelle  
✅ **SQLite** avec données d'exemple  

---

## 🛠️ **Problèmes?**

### "Port 8000 déjà utilisé"
```bash
lsof -ti:8000 | xargs kill -9
```
Puis relancer `npm run dev`

### "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### "Réinitialiser la base de données"
```bash
cd backend
npm run reset
```

### Les images n'apparaissent pas?
Normal - images placeholder. Elles seront remplacées avec vraies photos.

---

## 📚 **Documentation complète**

- **README.md** — Vue d'ensemble
- **PROTOTYPE.md** — Guide détaillé avec tests
- **DEMO.md** — Visualisation des écrans
- **GUIDE_ADMIN.md** — Manuel administrateur
- **QUICKSTART.md** — Lancement step-by-step

---

## 🎉 **Bon test!**

Vous avez maintenant un **prototype complet et fonctionnel** prêt à être testé.

Explorez tous les écrans, testez les formulaires, accédez à l'admin.

**Profitez-en! 🚀**

---

**Besoin d'aide?** Consultez les fichiers .md listés ci-dessus.
