# 🎬 DÉMO DU PROTOTYPE

Ce document décrit en détail ce que vous verrez une fois le prototype lancé.

---

## 🌐 **SITE PUBLIC** (http://localhost:5173)

### **Page Accueil (`/`)**

```
╔════════════════════════════════════════════════════════════════════════╗
║  🔧 Pièces Mécaniques    [Catalogue] [Recherche] [Devis] [FAQ] [Admin]║
╚════════════════════════════════════════════════════════════════════════╝

    ╔════════════════════════════════════════════════════════════════╗
    ║  Pièces Mécaniques Cameroun                                   ║
    ║  Votre partenaire de confiance pour toutes vos pièces auto    ║
    ║  [ Explorer le catalogue ]                                    ║
    ╚════════════════════════════════════════════════════════════════╝

    📦 500+ Produits | 🚚 Livraison Cameroun | 💬 Support 24/7 | ✓ Originales

    ╔════════════════════════════════════════════════════════════════╗
    ║  À la une                                                      ║
    ├─ Plaquettes frein Toyota      ├─ Batterie 12V 60Ah
    ├─ Filtre air Peugeot           ├─ Alternateur Renault
    └─ Disque frein Nissan          └─ Chaîne moto 520H
    ╚════════════════════════════════════════════════════════════════╝
```

---

### **Page Catalogue** (`/catalogue`)

```
╔════════════════════════════════════════════════════════════════════════╗
║  Catalogue Complet                                                     ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  Catégories:           Affichage:                                     ║
║  ☑ Tous               [🔍 Rechercher........................]           ║
║  ○ Pièces auto       ┌──────────────┬──────────────┬──────────────┐ ║
║  ○ Pièces camion     │ Plaquettes   │ Filtre air   │ Alternateur  │ ║
║  ○ Pièces BTP        │ frein        │ Peugeot      │ Renault      │ ║
║  ○ Pièces motos      │ Toyota       │ Ref: AUTO-002│ Ref: AUTO-004│ ║
║                      │ Ref: AUTO-001│ ✓ En stock   │ 📦 Commande  │ ║
║                      │ ✓ En stock   │ En savoir+   │ En savoir+   │ ║
║                      │ En savoir+   └──────────────┴──────────────┘ ║
║                      ┌──────────────┬──────────────┬──────────────┐ ║
║                      │ Batterie 60Ah│ Disque frein │ Filtre huile │ ║
║                      │ Ref: AUTO-003│ Nissan       │ universel    │ ║
║                      │ ✓ En stock   │ Ref: AUTO-006│ Ref: AUTO-007│ ║
║                      │ En savoir+   │ ✓ En stock   │ ✓ En stock   │ ║
║                      │              │ En savoir+   │ En savoir+   │ ║
║                      └──────────────┴──────────────┴──────────────┘ ║
║                      [Page 2 →] 16 produits au total               ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

### **Fiche Produit** (`/produit/1`)

```
╔════════════════════════════════════════════════════════════════════════╗
║  [← Retour au catalogue]                                              ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  ┌──────────────────────────┐  Plaquettes frein avant Toyota Corolla  ║
║  │                          │                                         ║
║  │   [Image Produit]        │  Référence: AUTO-001-PF                ║
║  │                          │  Réf. OEM: 04465-02300                 ║
║  │                          │  Catégorie: Pièces auto / Freinage     ║
║  │                          │                                         ║
║  └──────────────────────────┘  ✓ EN STOCK                             ║
║                                                                        ║
║  Description:                                                         ║
║  Plaquettes de frein OEM pour Toyota Corolla 2010-2019. Excellente   ║
║  performance de freinage et durabilité. Produit neuf garanti.        ║
║                                                                        ║
║  Véhicules compatibles:                                               ║
║  Toyota Corolla (2010-2019), Toyota Camry (2011-2018)                ║
║                                                                        ║
║  ┌──────────────────────────┬──────────────────────────┐             ║
║  │ [Demander un devis]      │ [❤ Ajouter favoris]      │             ║
║  └──────────────────────────┴──────────────────────────┘             ║
║                                                                        ║
║  ╔════════════════════════════════════════════════════════════════╗   ║
║  ║ Des questions?            [💬 Contacter sur WhatsApp]         ║   ║
║  ╚════════════════════════════════════════════════════════════════╝   ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

### **Recherche par Véhicule** (`/recherche-vehicule`)

```
╔════════════════════════════════════════════════════════════════════════╗
║  Rechercher par véhicule                                              ║
║  Trouvez les pièces compatibles avec votre véhicule                   ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  ┌──────────────┬──────────────┬──────────────────────────┐          ║
║  │ Type         │ Marque       │ Modèle                   │          ║
║  │ [▼ Voiture]  │ [▼ Toyota]   │ [Corolla              ▼] │          ║
║  └──────────────┴──────────────┴──────────────────────────┘          ║
║                                                                        ║
║  [ 🔍 Chercher les pièces ]                                           ║
║                                                                        ║
║  Résultats: 8 pièces compatibles pour Toyota Corolla                 ║
║  - Plaquettes frein avant ✓                                           ║
║  - Filtre à air ✓                                                     ║
║  - Batterie 12V ✓                                                     ║
║  - Disque frein ✓                                                     ║
║  ...                                                                  ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

### **Formulaire Devis** (`/devis`)

```
╔════════════════════════════════════════════════════════════════════════╗
║  Demander un Devis                                                    ║
║  Remplissez ce formulaire pour recevoir votre devis                   ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  Prénom *                  │ Nom *                                    ║
║  [Pierre...................]│[Kameni...................]             ║
║                                                                        ║
║  Téléphone * (+237)        │ Email                                    ║
║  [+237612345678............]│[pierre@email.com.............]          ║
║                                                                        ║
║  Ville * Douala.....      │ Type de client: [Garagiste]             ║
║                                                                        ║
║  Référence produit * (ex: AUTO-001, CAMION-002)                       ║
║  [AUTO-001-PF, AUTO-002-FA...........................]                 ║
║                                                                        ║
║  Description du besoin:                                               ║
║  ┌─────────────────────────────────────────────────────────────────┐ ║
║  │ Besoin pour réparation Toyota Corolla 2015. Urgent pour client. │ ║
║  └─────────────────────────────────────────────────────────────────┘ ║
║                                                                        ║
║  Quantité: [1.....]                                                   ║
║                                                                        ║
║  [ ✈️ Envoyer ]                                                        ║
║                                                                        ║
║  ✓ Devis envoyé avec succès!                                          ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

### **FAQ** (`/faq`)

```
╔════════════════════════════════════════════════════════════════════════╗
║  Questions Fréquemment Posées                                         ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  ▼ Comment passer une commande?                                       ║
║    Vous pouvez passer une commande de deux façons: 1) Via notre      ║
║    formulaire de devis en ligne, 2) Par appel téléphonique ou        ║
║    WhatsApp directement. Nous répondons dans les 24 heures.          ║
║                                                                        ║
║  ► Quels sont les délais de livraison?                               ║
║  ► Livrez-vous partout au Cameroun?                                  ║
║  ► Comment vérifier la compatibilité d'une pièce?                    ║
║  ► Quels modes de paiement acceptez-vous?                            ║
║  ► Les pièces proposées sont-elles neuves ou d'occasion?             ║
║  ► Puis-je retourner une pièce commandée par erreur?                ║
║  ► Avez-vous une garantie sur les pièces?                            ║
║  ► Comment obtenir une facture?                                      ║
║  ► Proposez-vous des tarifs professionnels?                          ║
║                                                                        ║
║  ╔═════════════════════════════════════════════════════════════════╗  ║
║  ║ Vous n'avez pas trouvé votre réponse?                          ║  ║
║  ║ [💬 Nous contacter]                                            ║  ║
║  ╚═════════════════════════════════════════════════════════════════╝  ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

### **Page Contact** (`/contact`)

```
╔════════════════════════════════════════════════════════════════════════╗
║  Nous Contacter                                                       ║
║  Nous sommes ici pour répondre à vos questions                        ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  Formulaire de contact    │  Informations de Contact                 ║
║  ┌──────────────────────┐ │  📍 Douala, Cameroun                     ║
║  │ Nom *                │ │  ☎️  +237 6XX XXX XXX                     ║
║  │ [...]                │ │  📧 contact@pieces-mecaniques.cm         ║
║  │                      │ │  💬 WhatsApp: +237 6XX XXX XXX            ║
║  │ Email *              │ │                                          ║
║  │ [...]                │ │  Heures d'Ouverture:                     ║
║  │                      │ │  Lun-Ven: 8h-17h                         ║
║  │ Sujet *              │ │  Samedi: 9h-13h                          ║
║  │ [...]                │ │  Dimanche: Fermé                         ║
║  │                      │ │                                          ║
║  │ Message *            │ │                                          ║
║  │ ┌──────────────────┐ │ │                                          ║
║  │ │ Votre message... │ │ │                                          ║
║  │ └──────────────────┘ │ │                                          ║
║  │                      │ │                                          ║
║  │ [Envoyer]            │ │                                          ║
║  └──────────────────────┘ │                                          ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

## 🔐 **ADMIN PANEL** (http://localhost:5173/admin)

### **Login Admin**

```
╔════════════════════════════════════════════════════════════════════════╗
║                                                                        ║
║                        Administration                                 ║
║                 Connectez-vous pour accéder au                        ║
║                    tableau de bord                                    ║
║                                                                        ║
║  Email                                                                 ║
║  [admin@example.com...........................]                        ║
║                                                                        ║
║  Mot de passe                                                          ║
║  [admin123...........................]                                 ║
║                                                                        ║
║  [ Se connecter ]                                                     ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

### **Tableau de Bord Admin**

```
╔════════════════════════════════════════════════════════════════════════╗
║  Tableau de Bord                              [Déconnexion]           ║
╠════════════════════════════════════════════════════════════════════════╣
║  [Tableau de Bord] [Produits] [Devis] [FAQ]                           ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  Bienvenue!                                                            ║
║                                                                        ║
║  ╔──────────────╗  ╔──────────────╗  ╔──────────────╗  ╔──────────────╗
║  ║ 📦           ║  ║ 📧           ║  ║ ⏱️            ║  ║ ✓            ║
║  ║ 16           ║  ║ 5            ║  ║ 2            ║  ║ 3            ║
║  ║ Produits     ║  ║ Devis total  ║  ║ Nouveaux     ║  ║ Traités      ║
║  ║              ║  ║              ║  ║ devis        ║  ║              ║
║  ╚──────────────╝  ╚──────────────╝  ╚──────────────╝  ╚──────────────╝
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

### **Gestion des Produits**

```
╔════════════════════════════════════════════════════════════════════════╗
║  Gestion des Produits                      [+ Ajouter]                ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  Référence      │ Nom                          │ Catégorie      │ Dispo║
║  ─────────────────────────────────────────────────────────────────────║
║  AUTO-001-PF    │ Plaquettes de frein Toyota   │ Pièces auto    │ ✓   ║
║                 │ [Éditer] [Supprimer]                                 ║
║  AUTO-002-FA    │ Filtre à air Peugeot         │ Pièces auto    │ ✓   ║
║                 │ [Éditer] [Supprimer]                                 ║
║  AUTO-003-BAT   │ Batterie 12V 60Ah            │ Pièces auto    │ ✓   ║
║                 │ [Éditer] [Supprimer]                                 ║
║  AUTO-004-ALT   │ Alternateur Renault          │ Pièces auto    │ 📦  ║
║                 │ [Éditer] [Supprimer]                                 ║
║  CAMION-001-PF  │ Plaquettes poids lourd       │ Pièces camion  │ ✓   ║
║                 │ [Éditer] [Supprimer]                                 ║
║  ... (11 autres produits)                                              ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

### **Gestion des Devis**

```
╔════════════════════════════════════════════════════════════════════════╗
║  Demandes de Devis                                                    ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  Nom              │ Téléphone        │ Ville     │ Date       │ Statut║
║  ─────────────────────────────────────────────────────────────────────║
║  Pierre Kameni    │ +237612345678    │ Douala    │ 11/06/2026 │ 🔴   ║
║  [Détails]                                                             ║
║                                                                        ║
║  Marie Djomo      │ +237678901234    │ Yaoundé   │ 10/06/2026 │ 🟡   ║
║  [Détails]                                                             ║
║                                                                        ║
║  Jean Tamfu       │ +237690123456    │ Douala    │ 09/06/2026 │ 🟢   ║
║  [Détails]                                                             ║
║                                                                        ║
║  Amélie Sango     │ +237621456789    │ Buea      │ 08/06/2026 │ 🔴   ║
║  [Détails]                                                             ║
║                                                                        ║
║  Alphonse Teko    │ +237699876543    │ Douala    │ 07/06/2026 │ 🔴   ║
║  [Détails]                                                             ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

### **Gestion FAQ**

```
╔════════════════════════════════════════════════════════════════════════╗
║  Gestion des FAQ                           [+ Ajouter]                ║
╠════════════════════════════════════════════════════════════════════════╣
║                                                                        ║
║  ▼ Comment passer une commande?                                       ║
║  Vous pouvez passer une commande de deux façons: 1) Via notre        ║
║  formulaire...                                                         ║
║  [Éditer] [Supprimer]                                                 ║
║                                                                        ║
║  ▼ Quels sont les délais de livraison?                               ║
║  Livraison à Douala: 24-48h...                                        ║
║  [Éditer] [Supprimer]                                                 ║
║                                                                        ║
║  ▼ Livrez-vous partout au Cameroun?                                   ║
║  Oui, nous livrons partout au Cameroun...                             ║
║  [Éditer] [Supprimer]                                                 ║
║                                                                        ║
║  ... (7 autres questions)                                             ║
║                                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

---

## 🎨 **FONCTIONNALITÉS VISIBLES**

### **Bilingue FR/EN**
En haut à droite: **FR | EN**
- Basculer entre français et anglais
- Toute l'interface change instantanément

### **Bouton WhatsApp Flottant** 
En bas à droite: 💬 vert
- Clique pour ouvrir WhatsApp Web
- Message prérempli contextualisé

### **Responsive**
- Vue complète sur desktop
- Sidebar réduite sur tablet
- Menu compact sur mobile

### **Design Professionnel**
- Couleurs cohérentes (rouge/gris/vert)
- Typographie moderne
- Animations fluides

---

## ✨ **CE QUE VOUS POUVEZ FAIRE IMMÉDIATEMENT**

✅ Parcourir les 16 produits  
✅ Filtrer par catégorie  
✅ Rechercher par texte  
✅ Voir les fiches détaillées  
✅ Soumettre une demande de devis  
✅ Consulter les 10 FAQ  
✅ Basculer FR/EN  
✅ Contacter via WhatsApp  
✅ Accéder à l'admin  
✅ Voir les statistiques admin  
✅ Ajouter/éditer/supprimer produits  
✅ Voir les devis reçus  
✅ Gérer la FAQ  

---

## 🎉 **PRÊT POUR LA DÉMO!**

Lancez le prototype et explorez tous les écrans ci-dessus.

Bon test! 🚀
