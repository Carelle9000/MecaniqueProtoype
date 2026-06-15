# Guide d'Utilisation - Tableau de Bord Administrateur

## Accès

L'administration est accessible à l'adresse : `http://localhost:5173/admin` (en développement)

### Identifiants par défaut

- **Email** : admin@example.com
- **Mot de passe** : admin123

⚠️ **IMPORTANT** : Changez ces identifiants après la première connexion en production.

---

## Navigation

Le tableau de bord comporte 4 sections principales :

### 1️⃣ Tableau de Bord
- Vue d'ensemble des statistiques
- Nombre de produits en stock
- Nombre total de devis reçus
- Devis en attente de traitement
- Devis déjà traités

### 2️⃣ Gestion des Produits
- Voir la liste de tous les produits
- Ajouter un nouveau produit
- Modifier les informations d'un produit
- Supprimer un produit
- Gérer la disponibilité (En stock / Sur commande / Indisponible)

#### Informations requises pour un produit
- **Nom** : Désignation de la pièce
- **Référence interne** : Code unique interne
- **Référence OEM** (optionnel) : Code constructeur
- **Catégorie** : Pièces auto / Camion / BTP / Motos
- **Sous-catégorie** (optionnel) : Moteur, Freinage, etc.
- **Description technique** : Détails et spécifications
- **Photo** : Image du produit (JPG/PNG, <200 KB)
- **Disponibilité** : En stock ou Sur commande
- **Véhicules compatibles** : Marques et modèles

### 3️⃣ Gestion des Devis
- Voir toutes les demandes reçues
- Consulter les détails de chaque demande
- Marquer un devis comme "Traité"
- Archiver les demandes anciennes

#### Statuts des devis
- **Nouveau** (🔴) : Demande venant d'arriver, à traiter en priorité
- **En cours** (🟡) : Devis en cours de traitement
- **Traité** (🟢) : Devis auquel on a répondu

### 4️⃣ Gestion FAQ
- Voir et éditer les questions/réponses
- Ajouter une nouvelle question-réponse
- Supprimer une entrée FAQ
- Réorganiser l'ordre des questions
- Gérer les versions FR et EN de chaque question

#### Ajouter une FAQ

1. Cliquez sur "Ajouter"
2. Remplissez la question **en français** et sa réponse
3. Remplissez la question **en anglais** et sa réponse
4. Validez

---

## Tâches Courantes

### Ajouter un produit

1. Allez dans **Produits**
2. Cliquez sur **Ajouter un produit**
3. Remplissez le formulaire complet
4. Téléchargez une photo
5. Validez

### Mettre à jour un produit existant

1. Allez dans **Produits**
2. Cliquez sur **Éditer** à côté du produit
3. Modifiez les champs nécessaires
4. Validez

### Traiter une demande de devis

1. Allez dans **Devis**
2. Cliquez sur **Détails** pour voir la demande complète
3. Notez les informations du client
4. **Contactez le client par téléphone ou WhatsApp**
5. Retournez dans l'admin et marquez comme **Traité**

### Ajouter une FAQ

1. Allez dans **FAQ**
2. Cliquez sur **Ajouter une question**
3. Remplissez en français ET en anglais
4. Validez

---

## Points Importants

### Images des produits
- Format : JPG ou PNG
- Taille maximale : 200 KB
- Recommandation : fond blanc, image carrée (1:1)
- Outil de compression : TinyPNG, ImageOptim

### Textes
- Gardez les descriptions claires et concises
- Mentionnez les marques de véhicules compatibles explicitement
- Évitez les fautes d'orthographe
- Utilisez un langage professionnel

### Contact avec les clients
- Répondez rapidement (idéalement dans les 24h)
- Utilisez WhatsApp pour une communication plus rapide
- Notez le prix selon votre tarification
- Proposez les délais de livraison

### Sauvegarde des données
- Les données sont sauvegardées automatiquement toutes les semaines
- Une copie est conservée en sécurité
- Vous pouvez demander une restauration en cas de besoin

---

## Dépannage

### Je ne peux pas me connecter
- Vérifiez que le serveur backend est en cours d'exécution
- Assurez-vous que l'URL est correcte
- Réinitialisez votre mot de passe (contactez le développeur)

### Un produit n'apparaît pas en ligne
- Vérifiez que le produit a une photo
- Vérifiez que tous les champs requis sont remplis
- Attendez quelques minutes (cache navigateur)
- Videz le cache de votre navigateur

### Une demande de devis ne s'affiche pas
- Attendez quelques secondes et rafraîchissez la page
- Vérifiez qu'elle n'a pas déjà été marquée comme traitée
- Vérifiez votre connexion internet

---

## Support

En cas de problème technique :
1. Notez l'erreur exacte affichée
2. Faites une capture d'écran
3. Contactez le développeur avec ces informations

---

**Dernière mise à jour** : 11 juin 2026
