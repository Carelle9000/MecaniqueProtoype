# 🎯 Guide Prototype — Lancement Complet

Ce guide vous permet de **lancer le prototype complètement fonctionnel** avec données d'exemple en 5 minutes.

---

## ⚡ **Lancement Rapide (copier-coller)**

### 1️⃣ Préparation

```bash
cd pieces-mecaniques-app

# Installer toutes les dépendances
npm run install:all

# Configurer les variables d'environnement
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 2️⃣ Initialiser la base de données avec données d'exemple

```bash
cd backend
npm run seed
```

Vous devriez voir :
```
🌱 Seeding de la base de données...

📦 Ajout des produits...
✅ 16 produits ajoutés

❓ Ajout des FAQ...
✅ 10 questions FAQ ajoutées

📧 Ajout des demandes de devis...
✅ 5 demandes de devis ajoutées

📊 Récapitulatif de la base de données:
   - 16 produits
   - 10 questions FAQ
   - 5 demandes de devis

✨ Base de données prête pour le prototype!
```

### 3️⃣ Lancer le prototype (2 terminaux)

**Terminal 1 — Backend**
```bash
cd backend
npm run dev
```

Attendez de voir :
```
🚀 Serveur lancé sur http://localhost:8000
📚 API disponible sur http://localhost:8000/api
ℹ️  Admin login: admin@example.com
```

**Terminal 2 — Frontend**
```bash
cd frontend
npm run dev
```

Attendez de voir :
```
➜  Local:   http://localhost:5173/
```

### 4️⃣ Ouvrir dans le navigateur

- 🌐 **Site web** : http://localhost:5173
- 🔐 **Admin** : http://localhost:5173/admin

---

## 📊 **Données d'Exemple Incluses**

### **Produits (16 pièces réalistes)**

#### ✅ Pièces Auto (8)
- Plaquettes de frein Toyota Corolla
- Filtre à air Peugeot 206
- Batterie 12V 60Ah
- Alternateur Renault Logan
- Plaquettes arrière Honda Civic
- Disque de frein Nissan Qashqai
- Filtre à huile universel
- Courroie de distribution Toyota Avensis

#### ✅ Pièces Camion (4)
- Plaquettes pour Mercedes Actros
- Filtre à air Volvo FH
- Batterie 12V 225Ah camion
- Alternateur Iveco Stralis

#### ✅ Pièces Engins BTP (3)
- Filtre hydraulique Caterpillar 320
- Batterie engin 100Ah
- Courroie moteur John Deere

#### ✅ Pièces Motos (4)
- Chaîne 520H pour motos
- Plaquettes de frein moto
- Batterie moto 12V 9Ah
- Pneu moto 120/70-17

### **FAQ (10 questions bilingues FR/EN)**
- Comment passer une commande?
- Quels sont les délais de livraison?
- Livrez-vous partout au Cameroun?
- Comment vérifier la compatibilité?
- Quels modes de paiement?
- Pièces neuves ou d'occasion?
- Politique de retour?
- Garantie sur les pièces?
- Comment obtenir une facture?
- Tarifs professionnels?

### **Demandes de Devis (5 exemples)**
1. **Pierre Kameni** (Garage) - Pièces auto pour Toyota
2. **Marie Djomo** (Particulier) - Batterie à Yaoundé
3. **Jean Tamfu** (Entreprise) - Flotte Mercedes
4. **Amélie Sango** (Revendeur) - Stock motos
5. **Alphonse Teko** (Entreprise) - Pièces BTP

---

## 🧪 **Test du Prototype**

### **1️⃣ Tester la page d'accueil**
- [ ] Accéder à http://localhost:5173
- [ ] Voir les produits en vedette
- [ ] Vérifier les statistiques
- [ ] Tester les CTA (boutons)

### **2️⃣ Parcourir le catalogue**
- [ ] Aller à `/catalogue`
- [ ] Voir les 16 produits
- [ ] Filtrer par catégorie (Pièces auto, Camion, BTP, Motos)
- [ ] Rechercher (ex: "batterie", "frein")
- [ ] Cliquer sur une pièce pour la fiche détaillée

### **3️⃣ Tester la recherche par véhicule**
- [ ] Aller à `/recherche-vehicule`
- [ ] Sélectionner type → marque → modèle
- [ ] Voir les pièces compatibles

### **4️⃣ Demander un devis**
- [ ] Aller à `/devis`
- [ ] Remplir le formulaire avec données d'exemple
- [ ] Soumettre
- [ ] Vérifier en admin que la demande est reçue

### **5️⃣ Consulter la FAQ**
- [ ] Aller à `/faq`
- [ ] Dépenser les 10 questions-réponses
- [ ] Basculer en anglais (EN)
- [ ] Vérifier la traduction

### **6️⃣ Tester le bouton WhatsApp**
- [ ] En bas à droite, cliquer le bouton vert
- [ ] Doit ouvrir WhatsApp Web avec message prérempli

### **7️⃣ Admin Panel**
- [ ] Aller à `/admin`
- [ ] Email: `admin@example.com`
- [ ] Mot de passe: `admin123`
- [ ] Voir le dashboard avec statistiques
- [ ] Voir les 16 produits
- [ ] Voir les 5 demandes de devis
- [ ] Voir les 10 FAQ
- [ ] Essayer d'éditer/ajouter un produit

### **8️⃣ Vérifier responsive**
- [ ] Ouvrir DevTools (F12)
- [ ] Mode responsive
- [ ] Tester sur iPhone SE (375px)
- [ ] Tester sur iPad (768px)
- [ ] Vérifier que tout s'affiche correctement

### **9️⃣ Tester le bilinguisme**
- [ ] En haut à droite, voir FR | EN
- [ ] Cliquer EN
- [ ] Vérifier que toute l'interface change en anglais
- [ ] Retourner en FR

### **🔟 Tester le contact**
- [ ] Aller à `/contact`
- [ ] Remplir et envoyer un message
- [ ] Vérifier le message de succès

---

## 📈 **Performance Checklist**

- [ ] Temps de chargement accueil < 3s
- [ ] Images chargent rapidement (lazy load)
- [ ] Pas d'erreurs console (F12)
- [ ] Navigation fluide entre pages
- [ ] Pas de lag en scrolling
- [ ] Formulaires réactifs

---

## 🔧 **Commandes Utiles**

### Réinitialiser la base de données
```bash
cd backend
npm run reset  # Supprime la BD et relance seed
```

### Relancer seed uniquement
```bash
cd backend
npm run seed
```

### Voir les données en direct (SQLite)
```bash
cd backend
sqlite3 pieces.db
sqlite> SELECT * FROM products;
sqlite> .exit
```

### Vider complètement
```bash
rm backend/pieces.db
npm run seed
```

---

## 📸 **Contenus Visibles Sans Modification**

Tous ces éléments sont **prêts et visibles** :

✅ **16 produits réalistes** avec références OEM  
✅ **Photos placeholder** (remplacer par vraies images)  
✅ **10 FAQ bilingues** (FR/EN)  
✅ **5 demandes de devis** (simulations clients)  
✅ **Catégories complètes** (Auto/Camion/BTP/Motos)  
✅ **Filtrage fonctionnel**  
✅ **Admin panel opérationnel**  
✅ **Formulaires validés**  
✅ **Responsive mobile-first**  

---

## 🎨 **Customisation Rapide**

### Changer les couleurs
Éditer `frontend/src/styles/index.css` :
```css
:root {
  --primary: #E63946;    /* Rouge → votre couleur */
  --secondary: #2D3142;  /* Gris → votre couleur */
  --accent: #25D366;     /* Vert → votre couleur */
}
```

### Changer le logo
Éditer `frontend/src/components/Header.jsx` :
```jsx
<i className="fas fa-tools"></i>  {/* Changer l'icône */}
```

### Changer le numéro WhatsApp
Éditer `frontend/src/components/WhatsAppBtn.jsx` :
```jsx
const WHATSAPP_NUMBER = '+237XXXXXXXXX';  // Votre numéro
```

---

## 🚀 **Prochaines Étapes**

1. **Ajouter vraies images** → Remplacer placeholder URLs
2. **Configurer contact email** → Variables d'env
3. **Ajouter plus de produits** → Admin panel
4. **Personnaliser FAQ** → Admin panel
5. **Tester tous les scénarios**
6. **Déployer en production**

---

## 📞 **Support**

Si quelque chose ne fonctionne pas :

1. **Vérifier les logs console** : F12 → Console
2. **Vérifier les logs serveur** : Terminal backend
3. **Réinitialiser les données** : `npm run reset`
4. **Vider le cache navigateur** : Ctrl+Shift+Delete (ou Cmd+Shift+Delete)
5. **Redémarrer les serveurs**

---

## ✨ **Vous avez maintenant un prototype complet! 🎉**

- ✅ 16 produits réalistes
- ✅ Catalogue avec filtres
- ✅ 10 FAQ bilingues
- ✅ 5 demandes de devis simulées
- ✅ Admin panel fonctionnel
- ✅ Responsive mobile-first
- ✅ API REST complète
- ✅ Design professionnel

**Bon test! 🚀**
