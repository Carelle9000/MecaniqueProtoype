# 📸 Guide Complet - Chargement des Images

## 📁 Structure des Dossiers

```
pieces-mecaniques-app/
├── frontend/
│   ├── public/
│   │   └── images/              ← Images statiques (accessibles directement)
│   └── src/
│       └── assets/
│           └── images/          ← Images importables en React/JS
└── backend/
    ├── public/
    │   └── images/              ← Images servies par le backend
    └── uploads/                 ← Images uploadées dynamiquement
```

---

## 🎯 OPTION 1: Images Statiques Frontend (RECOMMANDÉ)

### Où stocker les images?
```
frontend/public/images/
├── hero-background.jpg
├── logo.png
├── products/
│   ├── alternator.jpg
│   ├── filter.jpg
│   └── brake-pads.jpg
└── icons/
    ├── delivery.svg
    └── support.svg
```

### Comment les utiliser?

**Dans le CSS:**
```css
.hero {
  background-image: url('/images/hero-background.jpg');
}
```

**Dans le HTML:**
```html
<img src="/images/logo.png" alt="Logo" />
<img src="/images/products/alternator.jpg" alt="Alternateur" />
```

**Dans React:**
```jsx
<img src="/images/logo.png" alt="Logo" />
<img src={`/images/products/${productName}.jpg`} />
```

### Avantages:
✅ Simple et rapide
✅ Pas de traitement serveur
✅ Cache navigateur optimal
✅ URLs courtes

---

## 🎯 OPTION 2: Images Backend (Pour Produits Dynamiques)

### Où stocker les images?
```
backend/public/images/
├── products/
│   ├── ALT-120-001.jpg
│   ├── FIL-AIR-001.jpg
│   └── FRE-PAD-001.jpg
└── categories/
    ├── electrical.jpg
    └── filtration.jpg
```

### Configurer le Backend pour servir les images

**Dans backend/main.js (Express):**
```javascript
// Ajouter après app.use(express.json())
app.use(express.static('public'));

// Ou spécifiquement:
app.use('/images', express.static('public/images'));
```

### Comment les utiliser?

**URL directe:**
```
http://localhost:8000/images/products/ALT-120-001.jpg
```

**Dans React:**
```jsx
const productImage = `http://localhost:8000/images/products/${product.reference}.jpg`;
<img src={productImage} alt={product.name} />
```

**Dans la base de données:**
```javascript
// Stocker simplement le chemin
{
  name: "Alternateur 120A",
  image_url: "/images/products/ALT-120-001.jpg"
}

// Puis construire l'URL complète au frontend:
const fullUrl = `http://localhost:8000${product.image_url}`;
```

### Avantages:
✅ Images persistantes sur le serveur
✅ Peut être sauvegardé en base de données
✅ Facile à gérer côté backend

---

## 🎯 OPTION 3: Upload Dynamique (Pour Admin)

### Endpoint Backend (À ajouter dans backend/routes/)

**backend/routes/upload.js:**
```javascript
import express from 'express';
import multer from 'multer';
import path from 'path';

const router = express.Router();

// Configuration multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/images/uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    if (extname) {
      return cb(null, true);
    }
    cb(new Error('Fichier non valide'));
  }
});

// Route upload
router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Aucun fichier envoyé' });
  }
  
  const imageUrl = `/images/uploads/${req.file.filename}`;
  res.json({ 
    success: true, 
    url: imageUrl,
    filename: req.file.filename 
  });
});

export default router;
```

**Dans backend/main.js, ajouter:**
```javascript
import uploadRouter from './routes/upload.js';
app.use('/api/upload', uploadRouter);
```

### Frontend - Upload depuis Admin

**Component React:**
```jsx
const [file, setFile] = useState(null);

const handleUpload = async (e) => {
  e.preventDefault();
  const formData = new FormData();
  formData.append('image', file);
  
  const response = await fetch('http://localhost:8000/api/upload', {
    method: 'POST',
    body: formData
  });
  
  const data = await response.json();
  console.log('Image uploadée:', data.url);
  // Utiliser data.url pour sauvegarder en base de données
};

return (
  <form onSubmit={handleUpload}>
    <input type="file" onChange={(e) => setFile(e.target.files[0])} />
    <button type="submit">Uploader</button>
  </form>
);
```

### Installation multer (si nécessaire):
```bash
cd backend
npm install multer
```

---

## 📝 Exemple Complet: Ajouter Image Hero

### 1. Placer l'image
```
Copier votre image JPG dans:
frontend/public/images/hero-mechanical-parts.jpg
```

### 2. Mettre à jour Home.css
```css
.hero {
  background-image: url('/images/hero-mechanical-parts.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}
```

### 3. Accès à l'image
```
http://localhost:5173/images/hero-mechanical-parts.jpg
```

---

## 📝 Exemple Complet: Images de Produits

### 1. Placer les images
```
backend/public/images/products/
├── ALT-120-001.jpg
├── FIL-AIR-001.jpg
├── FRE-PAD-001.jpg
├── BAT-12V-60.jpg
└── ...
```

### 2. Mettre à jour la base de données
```javascript
// Dans seed-products.js ou admin
{
  name: "Alternateur 120A",
  reference: "ALT-120-001",
  image_url: "/images/products/ALT-120-001.jpg"
}
```

### 3. Accès aux images
```
http://localhost:8000/images/products/ALT-120-001.jpg
```

### 4. Utilisation en React
```jsx
// Dans le Catalogue
const imageUrl = `http://localhost:8000${product.image_url}`;
<img src={imageUrl} alt={product.name} />
```

---

## 🔧 Checklist Configuration

### Frontend (Vite)
- [ ] `frontend/public/images/` - Créé ✅
- [ ] Images placées dans le dossier
- [ ] CSS/HTML utilise `/images/nom-image`

### Backend (Express)
- [ ] `backend/public/images/` - Créé ✅
- [ ] `app.use(express.static('public'));` dans main.js
- [ ] Images accessibles via `http://localhost:8000/images/`

### Database
- [ ] Column `image_url` dans table products
- [ ] URLs relative ou absolue stockées

---

## 🚀 Exemples d'URLs

### Frontend Images
```
/images/logo.png
/images/hero.jpg
/images/products/alternator.jpg
```

### Backend Images
```
http://localhost:8000/images/products/ALT-120-001.jpg
http://localhost:8000/images/categories/electrical.jpg
http://localhost:8000/images/uploads/1234567890-custom.jpg
```

---

## 📊 Recommandations

| Type d'Image | Dossier | Format | Accès |
|---|---|---|---|
| **Hero/Background** | `frontend/public/images/` | JPG/PNG | `/images/hero.jpg` |
| **Logo/Icons** | `frontend/public/images/icons/` | PNG/SVG | `/images/icons/logo.png` |
| **Produits** | `backend/public/images/products/` | JPG | `http://localhost:8000/images/products/...` |
| **Upload utilisateur** | `backend/public/images/uploads/` | JPG/PNG | `http://localhost:8000/images/uploads/...` |
| **Assets React** | `frontend/src/assets/images/` | Tous | Import JS |

---

## 💾 Optimisation Images

### Tailles recommandées:
- **Hero**: 1600x900px (max 500KB)
- **Produits**: 400x400px (max 200KB)
- **Thumbnails**: 150x150px (max 50KB)
- **Icons**: 64x64px (SVG préféré)

### Outils:
- TinyPNG: https://tinypng.com (compress)
- ImageOptim: Réduire taille
- Squoosh: https://squoosh.app (format WebP)

---

## ✨ Prêt à l'emploi!

Tous les dossiers sont créés. Vous pouvez maintenant:
1. ✅ Placer vos images dans les dossiers appropriés
2. ✅ Mettre à jour les URLs dans CSS/HTML/React
3. ✅ Relancer le serveur si nécessaire
4. ✅ Voir vos images s'afficher!
