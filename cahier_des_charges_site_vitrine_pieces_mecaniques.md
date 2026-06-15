# CAHIER DES CHARGES TECHNIQUE
## Site Vitrine — Vente de Pièces Mécaniques au Cameroun

---

**Document** : Cahier des charges v1.0  
**Date** : 11 juin 2026  
**Statut** : Draft — À valider avec le prestataire  
**Destinataires** : Maître d'ouvrage, développeur/agence web

---

## SOMMAIRE

1. Contexte et présentation du projet
2. Objectifs
3. Périmètre fonctionnel
4. Architecture technique recommandée
5. Spécifications UI/UX
6. Arborescence du site
7. Exigences non-fonctionnelles
8. Livrables attendus
9. Planning prévisionnel
10. Budget et contraintes financières
11. Critères de recette
12. Annexes

---

## 1. CONTEXTE ET PRÉSENTATION DU PROJET

### 1.1 Présentation de l'activité

Le commanditaire est un commerçant camerounais spécialisé dans la vente de **pièces mécaniques et automobiles**. L'activité couvre l'ensemble du territoire camerounais et propose une gamme complète de références pour quatre familles de véhicules :

- Voitures légères (particuliers et professionnels)
- Camions et poids lourds
- Engins de chantier et engins agricoles (BTP, tracteurs, groupes électrogènes)
- Motos et tricycles

### 1.2 Problématique

En l'absence de présence en ligne, l'activité repose entièrement sur le bouche-à-oreille et la vente physique. Le projet vise à **donner une vitrine numérique professionnelle** à l'entreprise, afin de :

- Toucher une clientèle plus large à l'échelle nationale
- Légitimer l'activité face aux clients professionnels (garagistes, flottes d'entreprise, revendeurs)
- Faciliter la prise de contact et les demandes de devis

### 1.3 Nature du projet

Il s'agit d'un **site vitrine avec catalogue produits**. Aucun paiement en ligne n'est prévu à ce stade. Les commandes et règlements s'effectuent hors ligne (téléphone, WhatsApp, boutique physique).

---

## 2. OBJECTIFS

### 2.1 Objectifs métiers

- Accroître la visibilité de l'entreprise sur internet au Cameroun
- Présenter le catalogue complet (100 à 500 références) de manière claire et navigable
- Permettre aux clients de trouver rapidement la pièce compatible avec leur véhicule
- Générer des demandes de devis et des contacts qualifiés via le site
- Positionner l'entreprise comme un acteur fiable et professionnel du secteur

### 2.2 Objectifs techniques

- Livrer un site responsive (mobile-first), rapide et accessible sur les réseaux camerounais (3G/4G)
- Mettre en place un back-office d'administration simple, utilisable sans compétences techniques
- Assurer un référencement naturel (SEO) de base optimisé pour les recherches locales
- Site bilingue français / anglais (bascule manuelle par l'utilisateur)

---

## 3. PÉRIMÈTRE FONCTIONNEL

### 3.1 Module Catalogue Produits

#### Description
Affichage organisé des pièces mécaniques disponibles, classées par catégories et sous-catégories.

#### Spécifications fonctionnelles

- Affichage en grille ou liste, avec photo, nom, référence et disponibilité (en stock / sur commande)
- **Catégories principales** : Pièces auto | Pièces camion/poids lourds | Pièces engins BTP/Agricoles | Pièces motos
- **Sous-catégories types** : Moteur, Transmission, Freinage, Suspension, Filtration, Électricité, Carrosserie, Accessoires
- Fiche produit détaillée avec : photo(s), désignation, référence OEM/constructeur, marques compatibles, description technique, statut de disponibilité, bouton « Demander un devis »
- Pagination ou chargement progressif (lazy loading) pour les listes

#### Données produit minimales par article

| Champ | Obligatoire | Type |
|---|---|---|
| Nom de la pièce | Oui | Texte |
| Référence interne | Oui | Texte |
| Référence OEM (constructeur) | Non | Texte |
| Catégorie / Sous-catégorie | Oui | Liste |
| Marque(s) / Modèle(s) de véhicule compatibles | Oui | Texte libre ou liste |
| Photo principale | Oui | Image JPG/PNG |
| Photos supplémentaires | Non | Images |
| Description technique | Non | Texte riche |
| Disponibilité | Oui | En stock / Sur commande |

---

### 3.2 Module Recherche par Véhicule

#### Description
Fonctionnalité de filtrage permettant à un utilisateur de saisir son type de véhicule pour afficher uniquement les pièces compatibles.

#### Spécifications fonctionnelles

- Filtres en cascade : **Type de véhicule → Marque → Modèle → Année** (sélecteurs déroulants interdépendants)
- Les données de compatibilité sont saisies lors de la création de chaque produit dans l'administration
- Résultats filtrés affichés dans le catalogue standard
- Recherche textuelle globale (barre de recherche) par nom de pièce, référence ou marque
- Combinaison possible des filtres véhicule et de la recherche textuelle

#### Référentiel véhicules initial à couvrir (exemples)

- **Voitures** : Toyota (Corolla, Land Cruiser, Hilux, Avensis…), Peugeot (206, 301, 308, 307…), Renault (Logan, Clio, Duster…), Honda, Nissan, Hyundai, Kia, Mercedes, BMW
- **Camions** : Mercedes Actros/Atego, MAN, Volvo, DAF, Iveco, Isuzu, Mitsubishi Fuso
- **Engins** : Caterpillar, Komatsu, JCB, John Deere, Massey Ferguson
- **Motos** : Yamaha, Honda, Suzuki, Bajaj, TVS

---

### 3.3 Module Demande de Devis

#### Description
Formulaire permettant à un visiteur de soumettre une demande de disponibilité ou de prix pour une ou plusieurs pièces.

#### Spécifications fonctionnelles

- Formulaire accessible depuis la fiche produit (bouton « Demander un devis ») et depuis une page dédiée
- **Champs du formulaire** :
  - Nom et prénom (obligatoire)
  - Numéro de téléphone (obligatoire) — format camerounais (+237)
  - Adresse email (optionnel)
  - Ville / localisation (obligatoire)
  - Type de client : Particulier | Garagiste | Entreprise | Revendeur
  - Référence(s) de la pièce demandée (préremplie si accès depuis la fiche produit)
  - Description du besoin (champ texte libre)
  - Quantité souhaitée
- Validation des champs côté client (JavaScript) et côté serveur
- Envoi des demandes par email à l'administrateur + confirmation par email/SMS au client (optionnel)
- Archivage des demandes dans l'interface d'administration

---

### 3.4 Module Intégration WhatsApp

#### Description
Bouton flottant WhatsApp permettant un contact direct et immédiat avec le vendeur.

#### Spécifications fonctionnelles

- Bouton flottant visible en permanence en bas à droite de toutes les pages
- Au clic, ouverture de WhatsApp (app mobile ou WhatsApp Web) avec un message prérempli contextuel : *« Bonjour, je vous contacte depuis votre site web. Je souhaite avoir des informations sur [nom de la pièce si contexte fiche produit]. »*
- Numéro de téléphone WhatsApp configurable dans l'administration
- Compatible iOS et Android

---

### 3.5 Module FAQ

#### Description
Section questions/réponses pour informer les clients sur les aspects pratiques de l'activité.

#### Contenu type

- Comment passer une commande ?
- Quels sont les délais de livraison par ville ?
- Livrez-vous partout au Cameroun ?
- Comment vérifier la compatibilité d'une pièce avec mon véhicule ?
- Quels modes de paiement acceptez-vous ?
- Les pièces proposées sont-elles neuves ou d'occasion ?
- Comment obtenir une facture ?
- Puis-je retourner une pièce commandée par erreur ?

#### Spécifications fonctionnelles

- Affichage en accordéon (une question = un bloc dépliable)
- Questions et réponses gérables depuis l'administration (ajout, modification, suppression, réordonnancement)
- Bilingue FR/EN

---

### 3.6 Interface d'Administration (Back-Office)

#### Description
Tableau de bord permettant au propriétaire du site de gérer l'intégralité du contenu sans compétences en développement.

#### Modules d'administration

**Gestion du catalogue :**
- Ajout / modification / suppression de produits
- Gestion des catégories et sous-catégories
- Téléchargement de photos produits
- Gestion de la disponibilité (En stock / Sur commande / Indisponible)
- Mise en avant de produits (« À la une », « Promotions »)

**Gestion des demandes de devis :**
- Liste des demandes reçues avec statut (Nouveau / En cours / Traité)
- Affichage des détails de chaque demande
- Marquage et archivage

**Gestion du contenu éditorial :**
- Modification des textes de présentation (À propos, accueil)
- Gestion des entrées FAQ
- Mise à jour des coordonnées et informations de contact
- Configuration du numéro WhatsApp

**Paramètres généraux :**
- Gestion des utilisateurs administrateurs (au moins 2 niveaux : Super Admin / Éditeur)
- Configuration de l'email de réception des devis
- Activation/désactivation du mode bilingue

---

## 4. ARCHITECTURE TECHNIQUE RECOMMANDÉE

> ⚠️ **Note sur le budget :** Le budget déclaré de 100 000 FCFA (~160 USD) est très contraint pour un site de cette envergure. Les recommandations ci-dessous sont optimisées pour ce budget, en privilégiant des solutions open source. Un budget de 300 000 à 500 000 FCFA permettrait un résultat significativement plus soigné.

### 4.1 Solution recommandée : WordPress + WooCommerce (mode catalogue)

| Composant | Solution recommandée | Coût estimé |
|---|---|---|
| CMS | WordPress (gratuit, open source) | 0 FCFA |
| Catalogue produits | WooCommerce (mode vitrine, sans checkout) | 0 FCFA |
| Thème | OceanWP ou Astra Pro (premium) | 10 000 – 30 000 FCFA |
| Recherche par véhicule | Plugin WCPA ou ACF + filtrage personnalisé | 0 – 15 000 FCFA |
| Formulaire de devis | WPForms ou Contact Form 7 (version gratuite) | 0 FCFA |
| Bouton WhatsApp | Plugin Click To Chat (gratuit) | 0 FCFA |
| Bilingue FR/EN | Plugin Polylang (version gratuite) | 0 FCFA |
| Hébergement mutualisé (1 an) | Ex : OVH, LWS, Hostinger | 15 000 – 30 000 FCFA |
| Nom de domaine .com (1 an) | Ex : monentreprise.com | 5 000 – 8 000 FCFA |
| **TOTAL estimé (hors développement)** | | **~30 000 – 83 000 FCFA** |

### 4.2 Stack alternative (développement sur mesure — hors budget actuel)

Pour un budget supérieur (300 000 FCFA+), une stack sur mesure offrirait plus de maîtrise :

- **Frontend** : Next.js (React) — SEO-friendly, rapide, modern
- **Backend / CMS headless** : Strapi ou Directus (open source, auto-hébergeable)
- **Base de données** : PostgreSQL ou MySQL
- **Hébergement** : VPS OVH ou DigitalOcean (à partir de ~6 000 FCFA/mois)

### 4.3 Hébergement

**Exigences minimales du serveur :**

| Paramètre | Minimum requis |
|---|---|
| PHP | 8.1 ou supérieur |
| MySQL | 5.7 ou MariaDB 10.4+ |
| RAM | 512 MB (1 GB recommandé) |
| Espace disque | 5 GB (pour le catalogue avec photos) |
| SSL/HTTPS | Obligatoire (Let's Encrypt ou certificat inclus) |
| Bande passante | Illimitée ou 50 GB/mois minimum |
| Localisation serveur | Europe (France) ou Afrique de l'Ouest pour latence optimale |

### 4.4 Nom de domaine

- **Extension recommandée** : `.com` (ex : `monauto-pieces.com`) ou `.cm` (domaine camerounais, plus local mais plus cher ~15 000 FCFA/an)
- L'enregistrement doit être fait au **nom du propriétaire de l'entreprise**, pas du prestataire
- Renouvellement annuel à prévoir dans le budget de maintenance

### 4.5 Sécurité de base

- Certificat SSL obligatoire (HTTPS sur l'ensemble du site)
- Sauvegarde automatique hebdomadaire de la base de données et des fichiers
- Plugin sécurité WordPress : Wordfence (version gratuite) ou iThemes Security
- Protection anti-spam sur les formulaires : reCAPTCHA v3 (Google, gratuit)
- Mises à jour WordPress et plugins : au moins une fois par mois

---

## 5. SPÉCIFICATIONS UI/UX

### 5.1 Style visuel

**Registre graphique** : Moderne et dynamique — secteur automobile professionnel.

- **Palette de couleurs** :
  - Couleur principale : Rouge/Orange vif (#E63946 ou #FF6B00) — énergie, dynamisme, secteur mécanique
  - Couleur secondaire : Gris anthracite (#2D3142) — sérieux, professionnel, industriel
  - Couleur d'accentuation : Blanc cassé (#F8F8F8) — fond propre, lisibilité
  - Couleur d'appel à l'action : Vert WhatsApp (#25D366) — bouton WhatsApp

- **Typographie** :
  - Titres : Police sans-serif moderne (ex. Montserrat Bold, Raleway)
  - Corps de texte : Police lisible (ex. Open Sans, Roboto 16px minimum)

- **Iconographie** : Icônes flat/linéaires (FontAwesome ou Material Icons)

- **Photographie** : Photos réalistes des pièces sur fond blanc ou gris clair; bannières avec images haute qualité de véhicules en action

### 5.2 Principes UX

- **Mobile-first** : Plus de 70% des internautes camerounais naviguent sur mobile. Le design doit être conçu et testé d'abord sur mobile (écrans 360px à 414px), puis tablette et desktop.
- **Performance sur réseau lent** : Optimisation obligatoire des images (compression WebP), chargement différé (lazy load), mise en cache navigateur
- **Accessibilité** : Contraste texte/fond conforme aux standards WCAG AA minimum
- **CTA (appels à l'action) clairs** : Boutons « Demander un devis », « Contacter sur WhatsApp », « Voir le catalogue » visibles et contrastés
- **Navigation intuitive** : Menu de navigation simple, fil d'Ariane sur les pages catalogue et fiche produit

### 5.3 Responsive Design

| Breakpoint | Largeur cible |
|---|---|
| Mobile | 320px – 767px |
| Tablette | 768px – 1024px |
| Desktop | 1025px et plus |

---

## 6. ARBORESCENCE DU SITE

```
Accueil (/)
│
├── Catalogue (/catalogue)
│   ├── Pièces Auto (/catalogue/pieces-auto)
│   │   ├── Moteur
│   │   ├── Freinage
│   │   ├── Suspension
│   │   ├── Filtration
│   │   ├── Transmission
│   │   ├── Électricité
│   │   └── Carrosserie & Accessoires
│   ├── Pièces Camion / Poids Lourds (/catalogue/pieces-camion)
│   ├── Pièces Engins BTP & Agricoles (/catalogue/pieces-engins)
│   └── Pièces Motos (/catalogue/pieces-motos)
│
├── Recherche par Véhicule (/recherche-vehicule)
│
├── Demande de Devis (/devis)
│
├── À Propos (/a-propos)
│
├── FAQ (/faq)
│
├── Contact (/contact)
│
└── Administration (/wp-admin ou /admin) [accès restreint]
```

**Pages accessibles sur chaque URL produit :**
`/catalogue/{categorie}/{slug-produit}`

---

## 7. EXIGENCES NON-FONCTIONNELLES

### 7.1 Performance

| Indicateur | Objectif cible |
|---|---|
| Temps de chargement de la page d'accueil | < 3 secondes sur réseau 4G |
| Score Google PageSpeed (mobile) | ≥ 70/100 |
| Poids total d'une page | < 2 MB |
| Taille maximale d'une image produit | < 200 KB (après compression) |

### 7.2 SEO (Référencement naturel)

- Balises `<title>` et méta-description uniques sur chaque page
- Balises Hn respectées (H1 unique par page, H2/H3 pour la hiérarchie)
- URL sémantiques et lisibles (ex. `/catalogue/pieces-auto/plaquettes-frein-toyota-corolla`)
- Sitemap XML généré automatiquement et soumis à Google Search Console
- Fichier `robots.txt` correctement configuré
- Balisage structuré Schema.org (Product, LocalBusiness, FAQPage) pour le rich snippet Google
- Inscription sur Google My Business recommandée en parallèle du site
- Mots-clés cibles : « pièces auto Cameroun », « pièces mécaniques Douala », « pièces auto Yaoundé », noms de marques de véhicules + « pièces de rechange »

### 7.3 Sécurité

- HTTPS obligatoire (certificat SSL valide)
- Protection CSRF sur tous les formulaires
- Validation et assainissement (sanitization) des entrées utilisateur côté serveur
- Limite de tentatives de connexion à l'administration (anti brute-force)
- Pas de données sensibles dans les URL (pas de numéros de téléphone ou emails en GET)
- Sauvegarde automatique base de données : fréquence hebdomadaire minimum
- Journal d'activité administrateur (qui a modifié quoi et quand)

### 7.4 Compatibilité navigateurs

| Navigateur | Support requis |
|---|---|
| Chrome (Android) | ✅ Dernières 2 versions |
| Firefox | ✅ Dernières 2 versions |
| Safari (iOS) | ✅ Dernières 2 versions |
| Opera Mini | ✅ Version récente |
| Chrome (Desktop) | ✅ Dernières 2 versions |
| Edge (Desktop) | ✅ Dernières 2 versions |

### 7.5 Maintenance et évolutivité

- Le code ou la configuration doit permettre l'ajout futur d'un module de paiement en ligne (MTN Mobile Money, Orange Money) sans refonte complète
- Documentation succincte (guide d'utilisation du back-office) remise au client à la livraison
- Mises à jour de sécurité WordPress/plugins : responsabilité du prestataire pendant la période de garantie

---

## 8. LIVRABLES ATTENDUS

| # | Livrable | Format | Délai |
|---|---|---|---|
| L1 | Maquettes graphiques (wireframes + design) | Figma ou PDF | Phase 1 |
| L2 | Référentiel marques/modèles de véhicules (fichier de référence) | Excel / Google Sheet | Phase 1 |
| L3 | Site complet fonctionnel en recette (environnement de test) | URL temporaire | Phase 2 |
| L4 | Import initial du catalogue (minimum 50 produits) | Sur le site | Phase 2 |
| L5 | Site mis en production sur le nom de domaine définitif | URL finale | Phase 3 |
| L6 | Guide d'utilisation du back-office | PDF | Phase 3 |
| L7 | Formation administrateur (2h) | Présentiel ou visio | Phase 3 |
| L8 | Code source et accès FTP/hébergement remis au client | Archive + credentials | Phase 3 |

---

## 9. PLANNING PRÉVISIONNEL

> Le délai de livraison est flexible selon la disponibilité du prestataire et la réactivité du commanditaire pour la validation des étapes.

| Phase | Durée estimée | Tâches clés |
|---|---|---|
| **Phase 0 — Cadrage** | 1 semaine | Signature du contrat, ouverture hébergement, achat domaine, collecte du contenu (photos, textes, liste produits) |
| **Phase 1 — Design** | 1 – 2 semaines | Création de la charte graphique, maquettes desktop et mobile des pages principales (accueil, catalogue, fiche produit, contact), validation par le client |
| **Phase 2 — Développement** | 2 – 4 semaines | Installation CMS, intégration du thème, développement des modules (catalogue, recherche, formulaire devis, WhatsApp, FAQ, administration), import catalogue initial |
| **Phase 3 — Recette & Livraison** | 1 semaine | Tests fonctionnels et cross-navigateurs, corrections, mise en production, formation, remise des accès |
| **TOTAL** | **5 – 8 semaines** | |

---

## 10. BUDGET ET CONTRAINTES FINANCIÈRES

### 10.1 Estimation globale du projet

| Poste | Estimation basse | Estimation haute |
|---|---|---|
| Design (charte + maquettes) | Inclus dans développement | 30 000 FCFA |
| Développement & intégration | 60 000 FCFA | 200 000 FCFA |
| Hébergement 1 an | 15 000 FCFA | 30 000 FCFA |
| Nom de domaine 1 an | 5 000 FCFA | 8 000 FCFA |
| Plugins premium (si nécessaire) | 0 FCFA | 30 000 FCFA |
| Formation | Inclus | 15 000 FCFA |
| **TOTAL** | **~80 000 FCFA** | **~313 000 FCFA** |

### 10.2 Recommandation au regard du budget déclaré (100 000 FCFA)

Avec un budget de **100 000 FCFA**, le périmètre réalisable est le suivant :

**Inclus dans le budget :**
- Site WordPress avec thème gratuit ou peu coûteux
- Catalogue de base (catégories + fiches produits)
- Formulaire de devis par email
- Bouton WhatsApp flottant
- Page FAQ
- Administration basique
- Hébergement + domaine pour la première année

**À différer (version 2) :**
- Recherche par véhicule avancée (filtres en cascade)
- Design premium sur mesure
- Balisage Schema.org complet
- Import en masse depuis Excel

**Condition** : Le commanditaire doit fournir lui-même les photos des produits et les textes de présentation pour réduire le travail du prestataire.

---

## 11. CRITÈRES DE RECETTE

Le site sera considéré comme livré et conforme si les critères suivants sont tous validés :

### Fonctionnels

- [ ] Toutes les pages listées dans l'arborescence sont accessibles et affichent le contenu attendu
- [ ] Le catalogue affiche correctement les produits par catégorie
- [ ] La recherche textuelle retourne des résultats pertinents
- [ ] Le formulaire de devis envoie bien un email à l'administrateur à la soumission
- [ ] Le bouton WhatsApp ouvre bien l'application avec le message prérempli
- [ ] La FAQ affiche les questions en accordéon, bilingue FR/EN
- [ ] L'administration permet de créer/modifier/supprimer un produit sans erreur
- [ ] La bascule FR/EN fonctionne sur toutes les pages

### Techniques

- [ ] Le site s'affiche correctement sur mobile (iPhone SE, Samsung Galaxy A series)
- [ ] Le site s'affiche correctement sur les navigateurs Chrome, Firefox, Safari, Opera Mini
- [ ] Le certificat SSL est valide (HTTPS, pas d'alerte sécurité)
- [ ] Le score PageSpeed Insights (mobile) est ≥ 70/100
- [ ] Aucune erreur 404 ni lien cassé sur le site
- [ ] La sauvegarde automatique est configurée et testée

### Livrables

- [ ] Les accès hébergement (FTP/cPanel), base de données, et administration WordPress sont remis au client
- [ ] Le guide d'utilisation du back-office est livré en PDF
- [ ] La formation administrateur a été effectuée

---

## 12. ANNEXES

### Annexe A — Contacts et rôles projet

| Rôle | Nom | Contact |
|---|---|---|
| Maître d'ouvrage (client) | À compléter | À compléter |
| Chef de projet / Développeur | À compléter | À compléter |
| Graphiste (si externe) | À compléter | À compléter |

### Annexe B — Ressources à fournir par le client (avant démarrage)

Le client s'engage à fournir les éléments suivants avant le début du développement :

- [ ] Nom et raison sociale de l'entreprise
- [ ] Logo de l'entreprise (si disponible — format vectoriel SVG ou PNG haute résolution)
- [ ] Adresse(s) physique(s) de la/les boutique(s)
- [ ] Numéro(s) de téléphone et WhatsApp à afficher
- [ ] Adresse email professionnelle pour la réception des devis
- [ ] Photos des produits (minimum 1 photo par produit, fond blanc recommandé)
- [ ] Liste des produits avec leurs informations (référence, catégorie, description, compatibilité véhicule)
- [ ] Texte « À propos » de l'entreprise (présentation, historique, valeurs) — FR et EN si possible
- [ ] Horaires d'ouverture
- [ ] Zones de livraison et conditions de livraison

### Annexe C — Glossaire

| Terme | Définition |
|---|---|
| CMS | Content Management System — Logiciel de gestion de contenu (ex. WordPress) |
| Back-office | Interface d'administration accessible uniquement aux gestionnaires du site |
| Responsive | Design adaptatif qui s'ajuste à la taille de l'écran de l'utilisateur |
| SEO | Search Engine Optimization — Optimisation pour les moteurs de recherche |
| SSL / HTTPS | Protocole de chiffrement sécurisant les échanges entre le navigateur et le serveur |
| Fiche produit | Page dédiée à un produit présentant toutes ses caractéristiques |
| OEM | Original Equipment Manufacturer — Référence d'origine constructeur |
| FCFA | Franc CFA — Monnaie d'Afrique centrale (1 EUR ≈ 655 FCFA) |
| CTA | Call To Action — Bouton ou lien incitant l'utilisateur à une action |
| Lazy loading | Chargement différé des images pour améliorer les performances |

---

*Document produit le 11 juin 2026 — Version 1.0*  
*À compléter et valider conjointement avec le prestataire retenu.*
