---
name: spec-to-app
description: >
  Génère une application complète et fonctionnelle à partir d'un cahier des charges (CdC).
  Utiliser ce skill dès que l'utilisateur mentionne un "cahier des charges", "CdC", "specs", "spécifications fonctionnelles", "requirements", ou demande de "créer une app à partir de", "développer selon", "implémenter ce document". Déclencher aussi si l'utilisateur colle un document décrivant des fonctionnalités à développer, même sans mentionner explicitement un "cahier des charges". Ce skill prend en charge toute la chaîne : analyse → architecture → code → fichiers livrables prêts à lancer.
---

# Spec-to-App

Ce skill transforme un cahier des charges (CDC) en une application fonctionnelle prête à être lancée.

---

## Vue d'ensemble du processus

```
CDC (texte / fichier) 
  → Analyse & Clarification
  → Choix de la stack technique
  → Architecture & plan de fichiers
  → Génération du code
  → Tests de cohérence
  → Livraison (fichiers téléchargeables)
```

---

## Étape 1 — Ingestion du CDC

Le CDC peut arriver sous plusieurs formes :

| Format | Action |
|--------|--------|
| Texte collé dans le chat | Lire directement |
| Fichier `.pdf` | Consulter le skill `pdf-reading` pour l'extraction |
| Fichier `.docx` | Consulter le skill `docx` pour l'extraction |
| Fichier `.txt` / `.md` | `bash_tool` → `cat` |
| URL | `web_fetch` |

Après lecture, **résumer le CDC en bullet points** et le confirmer avec l'utilisateur avant de continuer.

---

## Étape 2 — Analyse structurée du CDC

Extraire et organiser ces informations :

### 2.1 Domaine & Objectif
- Quel problème l'app résout-elle ?
- Qui sont les utilisateurs cibles ?

### 2.2 Fonctionnalités (MoSCoW)
- **Must have** : indispensables au lancement
- **Should have** : importantes mais pas bloquantes
- **Could have** : bonus si le temps le permet
- **Won't have** : explicitement hors périmètre

### 2.3 Contraintes techniques
- Stack imposée ? (si non → passer à l'étape 3)
- Base de données spécifiée ?
- Déploiement cible (local, web, mobile) ?
- Authentification requise ?
- Intégrations externes (API, webhooks) ?

### 2.4 Livrables attendus
- Type de livrable : webapp, API, script, CLI, mobile ?
- Format de sortie attendu par l'utilisateur ?

---

## Étape 3 — Choix de la stack technique

Si le CDC ne spécifie pas de stack, appliquer cette grille de décision :

| Type d'app | Stack recommandée |
|------------|-------------------|
| **App web full-stack simple** | React + Vite (frontend) · FastAPI ou Express (backend) · SQLite |
| **Dashboard / data viz** | React + Recharts ou Streamlit (Python) |
| **API REST** | FastAPI (Python) ou Express (Node.js) |
| **Script / automatisation** | Python pur |
| **App mobile** | React Native (si demandé explicitement) |
| **Prototype rapide** | HTML + JS vanilla dans un seul fichier |

**Principe** : choisir la stack la plus simple qui couvre le besoin. Éviter la surarchitecture.

Présenter le choix à l'utilisateur avec justification courte avant de coder.

---

## Étape 4 — Architecture & plan de fichiers

Avant d'écrire une seule ligne de code, produire un **plan de fichiers** commenté :

```
mon-app/
├── README.md              # Instructions de lancement
├── requirements.txt       # (si Python)
├── package.json           # (si Node/React)
├── .env.example           # Variables d'environnement nécessaires
├── backend/
│   ├── main.py            # Point d'entrée
│   ├── models.py          # Modèles de données
│   ├── routes/
│   │   ├── users.py
│   │   └── items.py
│   └── database.py
└── frontend/
    ├── index.html
    ├── App.jsx
    └── components/
        └── ...
```

Adapter la structure au projet. Valider avec l'utilisateur si la structure est complexe.

---

## Étape 5 — Génération du code

### Règles de génération

1. **Créer chaque fichier avec `create_file`** dans `/home/claude/mon-app/` (remplacer `mon-app` par le nom du projet)
2. **Commencer par les fondations** : configuration, modèles de données, puis logique métier, puis UI
3. **Chaque fichier doit être complet** — pas de `# TODO` ni de `...` laissés sans implémentation
4. **Inclure les imports nécessaires** en haut de chaque fichier
5. **Gestion des erreurs** : toujours inclure des try/catch ou équivalent pour les opérations critiques
6. **Variables d'environnement** : ne jamais hardcoder secrets ou credentials — utiliser `.env`

### Ordre de génération recommandé

```
1. README.md (avec instructions de lancement)
2. Fichiers de configuration (package.json, requirements.txt, .env.example)
3. Modèles / schémas de données
4. Logique backend / métier
5. Routes / controllers
6. Interface utilisateur
7. Fichier de lancement principal (main.py, index.js, etc.)
```

### Pattern README obligatoire

Chaque projet **doit** avoir un `README.md` avec :

```markdown
# Nom du projet

## Prérequis
- Node.js v18+ / Python 3.10+ / etc.

## Installation
```bash
# Cloner / décompresser le projet
cd mon-app

# Installer les dépendances
npm install        # ou pip install -r requirements.txt

# Copier et configurer les variables d'env
cp .env.example .env
# Éditer .env avec vos valeurs

## Lancer l'application
npm run dev        # ou python main.py
```

## Accès
- Frontend : http://localhost:3000
- API : http://localhost:8000
- Docs API : http://localhost:8000/docs
```

---

## Étape 6 — Vérification de cohérence

Avant livraison, vérifier mentalement (ou avec `bash_tool`) :

- [ ] Tous les fichiers référencés dans le code existent bien
- [ ] Les imports sont cohérents entre les fichiers
- [ ] Les variables d'environnement dans `.env.example` couvrent tous les usages dans le code
- [ ] Le README permet de lancer l'app sans intervention supplémentaire
- [ ] Les fonctionnalités "Must have" du CDC sont toutes couvertes

Si un écart est détecté : corriger avant livraison.

---

## Étape 7 — Livraison

### 7.1 Packaging

Créer une archive ZIP du projet :

```bash
cd /home/claude
zip -r mon-app.zip mon-app/
cp mon-app.zip /mnt/user-data/outputs/
```

### 7.2 Présentation

Utiliser `present_files` pour livrer le ZIP à l'utilisateur.

Inclure un **résumé de livraison** dans le chat :

```
✅ Application générée : [Nom]

📁 Fichiers créés : N fichiers
🔧 Stack : [technologies]
⚡ Pour lancer : [commande principale]

Fonctionnalités implémentées :
• [feature 1]
• [feature 2]
• ...

Fonctionnalités hors périmètre (Could have) :
• [feature optionnelle non implémentée]
```

---

## Clarifications à demander (si ambiguïté bloquante)

Ne poser une question que si l'information est **vraiment indispensable** pour avancer. Regrouper les questions en une seule interaction. Exemples de questions légitimes :

- "L'authentification est-elle requise ou peut-on commencer sans ?"
- "Doit-on persister les données entre les sessions (base de données) ou la mémoire suffit ?"
- "Stack imposée ou libre choix ?"

**Ne pas demander** : des détails stylistiques, des couleurs, des choix UX secondaires — prendre une décision raisonnable et documenter-la dans le README.

---

## Référence rapide : commandes de démarrage par stack

Voir `references/stack-quickstart.md` pour les commandes exactes d'installation et de lancement pour chaque stack supportée.

---

## Principes directeurs

- **Fonctionnel avant tout** : l'app doit tourner à la première exécution des commandes du README
- **Simplicité** : la stack la plus légère qui répond au besoin
- **Complétude** : aucun fichier incomplet livré
- **Transparence** : informer l'utilisateur de ce qui a été implémenté et de ce qui ne l'a pas été
