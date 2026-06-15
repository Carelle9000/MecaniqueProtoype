import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        catalogue: 'Catalogue',
        search: 'Rechercher par véhicule',
        quote: 'Devis',
        faq: 'FAQ',
        contact: 'Contact',
        admin: 'Administration'
      },
      home: {
        title: 'Pièces Mécaniques Cameroun',
        subtitle: 'Votre partenaire de confiance pour toutes vos pièces automobiles',
        cta: 'Explorer le catalogue',
        featured: 'À la une'
      },
      catalogue: {
        title: 'Catalogue Complet',
        searchPlaceholder: 'Rechercher une pièce...',
        categories: 'Catégories',
        viewDetails: 'Voir les détails',
        inStock: 'En stock',
        onOrder: 'Sur commande',
        unavailable: 'Indisponible'
      },
      quote: {
        title: 'Demander un Devis',
        firstName: 'Prénom',
        lastName: 'Nom',
        phone: 'Téléphone',
        email: 'Email',
        city: 'Ville/Localité',
        clientType: 'Type de client',
        reference: 'Référence produit',
        description: 'Description du besoin',
        quantity: 'Quantité',
        submit: 'Envoyer',
        success: 'Devis envoyé avec succès',
        error: 'Erreur lors de l\'envoi'
      },
      faq: {
        title: 'Questions Fréquemment Posées'
      },
      footer: {
        about: 'À Propos',
        contact: 'Contact',
        whatsapp: 'WhatsApp',
        rights: 'Tous droits réservés'
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: 'Home',
        catalogue: 'Catalog',
        search: 'Search by Vehicle',
        quote: 'Quote',
        faq: 'FAQ',
        contact: 'Contact',
        admin: 'Administration'
      },
      home: {
        title: 'Mechanical Parts Cameroon',
        subtitle: 'Your trusted partner for all your automotive parts',
        cta: 'Explore catalog',
        featured: 'Featured'
      },
      catalogue: {
        title: 'Full Catalog',
        searchPlaceholder: 'Search for a part...',
        categories: 'Categories',
        viewDetails: 'View Details',
        inStock: 'In Stock',
        onOrder: 'On Order',
        unavailable: 'Unavailable'
      },
      quote: {
        title: 'Request a Quote',
        firstName: 'First Name',
        lastName: 'Last Name',
        phone: 'Phone',
        email: 'Email',
        city: 'City/Location',
        clientType: 'Client Type',
        reference: 'Product Reference',
        description: 'Description of needs',
        quantity: 'Quantity',
        submit: 'Send',
        success: 'Quote sent successfully',
        error: 'Error sending quote'
      },
      faq: {
        title: 'Frequently Asked Questions'
      },
      footer: {
        about: 'About',
        contact: 'Contact',
        whatsapp: 'WhatsApp',
        rights: 'All rights reserved'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'fr',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
