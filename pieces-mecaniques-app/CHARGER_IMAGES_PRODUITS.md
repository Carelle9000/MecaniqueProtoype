# 📸 Guide Complet - Charger les Images Haute Résolution

## 🎯 15 Images de Pièces Mécaniques

Tu as 15 excellentes images haute résolution :

### Moteurs & Composants
1. **Moteur complexe avec détails** - 6000x4000px - Alternateur, courroies, tuyaux
2. **Amortisseur ÖHLINS** - 8256x5504px - Suspension jaune/or premium
3. **Moteur avec bougies rouges** - 4240x2384px - Système d'allumage détaillé
4. **Moteur rouge blanc détaillé** - 5074x3383px - Bobines d'allumage rouges
5. **Moteur précision** - 6048x4024px - Vue détaillée et claire

### Freinage
6. **Disque frein Brembo** - 4240x2832px - Système de freinage haute performance
7. **Plaquettes de frein** - 3504x2336px - Pièces de freinage
8. **Système de freinage blanc** - 4608x2592px - Disques et étriers

### Filtration & Système
9. **Filtres et composants** - 6000x3376px - Éléments de filtration
10. **Batterie automobile** - 6000x4000px - Batterie 12V
11. **Moteur BMW blanc** - 6720x4480px - Moteur complet assemblé
12. **Moteur précision** - 6000x4000px - Vue technique
13. **Filtre K&N** - 6240x4160px - Filtre à air haute performance

### Pièces Usinées
14. **Pièces usinées blueprint** - 3024x4032px - Pièces mécaniques + schéma
15. **Électrique/Moteur** - 4240x2384px - Composants électriques

---

## 📂 ÉTAPES POUR CHARGER LES IMAGES

### ÉTAPE 1: PRÉPARER LES IMAGES

**Télécharger les images du navigateur:**
```
Les images sont affichées dans la conversation
Clic droit sur chaque image > "Enregistrer l'image sous..."
```

**Nommer les images selon le type:**
```
backend/public/images/products/

Moteurs:
- engine-detailed-1.jpg
- engine-red-white.jpg
- engine-suspension-parts.jpg
- engine-precision.jpg
- engine-bmw-white.jpg

Freinage:
- brake-disc-brembo.jpg
- brake-pads-system.jpg
- brake-system-complete.jpg

Filtration:
- filters-system-complete.jpg
- air-filter-kn.jpg
- oil-filter-system.jpg

Batterie:
- battery-12v.jpg

Pièces Usinées:
- machined-parts-blueprint.jpg
- electrical-components.jpg
- suspension-shock-ohlin.jpg
```

### ÉTAPE 2: OPTIMISER LES IMAGES

**Créer un script d'optimisation (Node.js):**

```bash
npm install --save-dev sharp
```

**Créer le fichier: backend/optimize-images.js**

```javascript
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = 'public/images/products';
const outputDir = 'public/images/products';

// Créer le dossier s'il n'existe pas
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Lister les images
const images = fs.readdirSync(inputDir)
  .filter(file => /\.(jpg|jpeg|png)$/i.test(file));

console.log(`Optimizing ${images.length} images...`);

images.forEach(file => {
  const inputPath = path.join(inputDir, file);
  const outputPath = path.join(outputDir, file);

  sharp(inputPath)
    .resize(800, 800, {
      fit: 'inside',
      withoutEnlargement: true
    })
    .jpeg({ quality: 85, progressive: true })
    .toFile(outputPath)
    .then(info => {
      console.log(`✅ ${file} optimized`);
      console.log(`   Before: ${fs.statSync(inputPath).size / 1024}KB`);
      console.log(`   After: ${info.size / 1024}KB`);
    })
    .catch(err => {
      console.error(`❌ Error optimizing ${file}:`, err);
    });
});
```

**Exécuter l'optimisation:**
```bash
cd backend
npm install --save-dev sharp
node optimize-images.js
```

### ÉTAPE 3: CRÉER LES ENREGISTREMENTS EN BASE DE DONNÉES

**Créer le script: backend/add-product-images.js**

```javascript
import { initDatabase, getDatabase } from './config/database.js';
import { Product } from './models/Product.js';

const productsToAdd = [
  {
    name: 'Moteur Haute Performance',
    reference: 'ENG-HP-001',
    category: 'Moteur',
    description: 'Moteur complet avec alternateur, courroies et système détaillé',
    image_url: '/images/products/engine-detailed-1.jpg',
    featured: 1
  },
  {
    name: 'Amortisseur ÖHLINS Premium',
    reference: 'AMO-OHL-001',
    category: 'Suspension',
    description: 'Amortisseur haute performance ÖHLINS doré',
    image_url: '/images/products/suspension-shock-ohlin.jpg',
    featured: 1
  },
  {
    name: 'Système de Freinage Brembo',
    reference: 'FRE-BREM-001',
    category: 'Freinage',
    description: 'Disque de frein Brembo haute performance',
    image_url: '/images/products/brake-disc-brembo.jpg',
    featured: 1
  },
  {
    name: 'Plaquettes de Frein Haute Qualité',
    reference: 'FRE-PAD-002',
    category: 'Freinage',
    description: 'Ensemble plaquettes de frein professionnel',
    image_url: '/images/products/brake-pads-system.jpg',
    featured: 1
  },
  {
    name: 'Moteur Rouge et Blanc',
    reference: 'ENG-RW-001',
    category: 'Moteur',
    description: 'Moteur avec système d\'allumage détaillé bobines rouges',
    image_url: '/images/products/engine-red-white.jpg',
    featured: 1
  },
  {
    name: 'Filtre à Air K&N Performance',
    reference: 'FIL-KN-001',
    category: 'Filtration',
    description: 'Filtre à air haute performance K&N',
    image_url: '/images/products/air-filter-kn.jpg',
    featured: 1
  },
  {
    name: 'Batterie 12V Automobile',
    reference: 'BAT-12V-PRO',
    category: 'Électrique',
    description: 'Batterie automobile 12V haute performance',
    image_url: '/images/products/battery-12v.jpg',
    featured: 1
  },
  {
    name: 'Moteur BMW Complet',
    reference: 'ENG-BMW-001',
    category: 'Moteur',
    description: 'Moteur BMW blanc complet assemblé',
    image_url: '/images/products/engine-bmw-white.jpg',
    featured: 1
  },
  {
    name: 'Pièces Usinées Precision',
    reference: 'PCE-USI-001',
    category: 'Pièces Usinées',
    description: 'Pièces mécaniques usinées avec schéma technique',
    image_url: '/images/products/machined-parts-blueprint.jpg',
    featured: 1
  },
  {
    name: 'Système de Filtration Complet',
    reference: 'FIL-SYS-001',
    category: 'Filtration',
    description: 'Système de filtration complet moteur',
    image_url: '/images/products/filters-system-complete.jpg',
    featured: 1
  }
];

async function addProducts() {
  try {
    await initDatabase();
    
    for (const product of productsToAdd) {
      await Product.create(product);
      console.log(`✅ Added: ${product.name}`);
    }
    
    console.log(`\n✨ ${productsToAdd.length} products added successfully!`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

addProducts();
```

**Exécuter l'ajout:**
```bash
cd backend
node add-product-images.js
```

### ÉTAPE 4: PLACER LES IMAGES DANS LES DOSSIERS

**Chemins finaux:**

```
backend/public/images/products/
├── engine-detailed-1.jpg
├── engine-red-white.jpg
├── engine-suspension-parts.jpg
├── engine-precision.jpg
├── engine-bmw-white.jpg
├── suspension-shock-ohlin.jpg
├── brake-disc-brembo.jpg
├── brake-pads-system.jpg
├── brake-system-complete.jpg
├── filters-system-complete.jpg
├── air-filter-kn.jpg
├── oil-filter-system.jpg
├── battery-12v.jpg
├── machined-parts-blueprint.jpg
└── electrical-components.jpg
```

### ÉTAPE 5: VÉRIFIER L'AFFICHAGE

**Tester dans le Catalogue:**
```
http://localhost:5173/catalogue
```

Les images devraient s'afficher avec :
- URL: `http://localhost:8000/images/products/engine-detailed-1.jpg`
- Format optimisé (800x800px max)
- Qualité 85% (bon équilibre taille/qualité)

---

## 📊 RÉSUMÉ DES IMAGES

| # | Nom | Type | Dimensions | Cas d'Usage |
|---|---|---|---|---|
| 1 | engine-detailed-1 | Moteur | 6000x4000 | Hero, Featured |
| 2 | suspension-shock-ohlin | Suspension | 8256x5504 | Premium, Detail |
| 3 | engine-red-white | Moteur | 5074x3383 | Featured |
| 4 | brake-disc-brembo | Freinage | 4240x2832 | Featured |
| 5 | engine-bmw-white | Moteur | 6720x4480 | Hero, Featured |
| 6 | air-filter-kn | Filtration | 6240x4160 | Detail |
| 7 | battery-12v | Électrique | 6000x4000 | Featured |
| 8 | machined-parts-blueprint | Pièces | 3024x4032 | Technical |
| 9 | filters-system | Filtration | 6000x3376 | Featured |
| 10 | electrical-components | Électrique | 4240x2384 | Detail |

---

## ⚡ PROCÉDURE RAPIDE

```bash
1. Enregistrer les 15 images dans: backend/public/images/products/

2. Optimiser:
   cd backend && npm install --save-dev sharp
   node optimize-images.js

3. Ajouter en BD:
   node add-product-images.js

4. Vérifier:
   http://localhost:5173/catalogue
   
✨ Prêt!
```

---

## 🎨 BONUS: Utiliser une Image comme Hero

**Pour changer l'image hero:**

1. Copier `engine-detailed-1.jpg` dans `frontend/public/images/`
2. Renommer en `hero-engine.jpg`
3. Mettre à jour `Home.css`:

```css
.hero {
  background-image: url('/images/hero-engine.jpg');
}
```

---

## 💾 FORMATS & TAILLES

**Optimisation recommandée:**
- Images de produit: 800x800px, JPEG 85%
- Images hero: 1600x900px, JPEG 80%
- Taille max par image: 150-200KB

**Gains de compression:**
- Avant: 1-3MB par image haute résolution
- Après: 150-300KB optimisé
- Économie: 80-90% de réduction!

---

**Tu es maintenant prêt à charger toutes les images! 🚀**
