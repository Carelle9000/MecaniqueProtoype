# Stack Quickstart — Commandes par technologie

Référence rapide pour les commandes d'installation et de lancement selon la stack choisie.

---

## Python / FastAPI

### Structure minimale
```
mon-api/
├── main.py
├── requirements.txt
├── .env.example
└── routers/
    └── items.py
```

### requirements.txt de base
```
fastapi>=0.110.0
uvicorn[standard]>=0.27.0
python-dotenv>=1.0.0
sqlalchemy>=2.0.0       # si BDD
pydantic>=2.0.0
```

### Lancement
```bash
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
# Docs auto : http://localhost:8000/docs
```

---

## Python / Streamlit (dashboard)

### requirements.txt
```
streamlit>=1.32.0
pandas>=2.0.0
plotly>=5.0.0
```

### Lancement
```bash
pip install -r requirements.txt
streamlit run app.py
# Accès : http://localhost:8501
```

---

## Node.js / Express

### package.json de base
```json
{
  "name": "mon-app",
  "version": "1.0.0",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {
    "express": "^4.18.0",
    "dotenv": "^16.0.0",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "nodemon": "^3.0.0"
  }
}
```

### Lancement
```bash
npm install
npm run dev
# Accès : http://localhost:3000
```

---

## React + Vite (frontend seul)

### Initialisation
```bash
npm create vite@latest mon-app -- --template react
cd mon-app
npm install
npm run dev
# Accès : http://localhost:5173
```

### Dépendances utiles
```bash
npm install axios react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## React + Vite + FastAPI (full-stack)

### Structure
```
mon-app/
├── backend/
│   ├── main.py
│   └── requirements.txt
└── frontend/
    ├── package.json
    └── src/
        └── App.jsx
```

### Lancement (deux terminaux)
```bash
# Terminal 1 — Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev
```

### Configuration CORS backend (main.py)
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

## HTML + JS Vanilla (prototype rapide)

### Un seul fichier — aucune installation
```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <title>Mon App</title>
</head>
<body>
  <!-- contenu -->
  <script>
    // logique
  </script>
</body>
</html>
```

### Lancement
```bash
# Option 1 — Python (disponible partout)
python -m http.server 8080
# Accès : http://localhost:8080

# Option 2 — Node
npx serve .
```

---

## SQLite avec Python (base de données légère)

```python
# database.py
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

DATABASE_URL = "sqlite:///./app.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

### Créer les tables au démarrage
```python
# Dans main.py
from database import Base, engine
Base.metadata.create_all(bind=engine)
```

---

## Variables d'environnement — template .env.example

```env
# Serveur
PORT=8000
DEBUG=true

# Base de données (si applicable)
DATABASE_URL=sqlite:///./app.db

# Sécurité (si auth)
SECRET_KEY=changez-moi-en-production
ACCESS_TOKEN_EXPIRE_MINUTES=30

# APIs externes (si applicable)
EXTERNAL_API_KEY=
EXTERNAL_API_URL=
```
