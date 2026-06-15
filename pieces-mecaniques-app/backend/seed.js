import { initDatabase, getDatabase } from './config/database.js';
import { Product } from './models/Product.js';
import { FAQ } from './models/FAQ.js';
import { QuoteRequest } from './models/QuoteRequest.js';

const sampleProducts = [
  // Pièces Auto
  {
    name: 'Plaquettes de frein avant Toyota Corolla',
    reference: 'AUTO-001-PF',
    oem_reference: '04465-02300',
    category: 'Pièces auto',
    subcategory: 'Freinage',
    description: 'Plaquettes de frein OEM pour Toyota Corolla 2010-2019. Excellente performance de freinage et durabilité. Produit neuf garanti.',
    image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b8d5?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Toyota Corolla (2010-2019), Toyota Camry (2011-2018)'
  },
  {
    name: 'Filtre à air moteur Peugeot 206',
    reference: 'AUTO-002-FA',
    oem_reference: '1444.W4',
    category: 'Pièces auto',
    subcategory: 'Filtration',
    description: 'Filtre à air de remplacement pour moteurs Peugeot. Haute efficacité de filtration. Améliore la performance du moteur.',
    image_url: 'https://images.unsplash.com/photo-1517420879433-6ba4ea266dbb?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Peugeot 206, Peugeot 207, Peugeot 308'
  },
  {
    name: 'Batterie 12V 60Ah pour voiture',
    reference: 'AUTO-003-BAT',
    oem_reference: 'BAT-60-12V',
    category: 'Pièces auto',
    subcategory: 'Électricité',
    description: 'Batterie automobile 12V 60Ah haute capacité. Puissante et durable. Garantie 2 ans. Démarrage garantid par tous les temps.',
    image_url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Voitures légères (80% compatibilité)'
  },
  {
    name: 'Alternateur Renault Logan',
    reference: 'AUTO-004-ALT',
    oem_reference: '8200704191',
    category: 'Pièces auto',
    subcategory: 'Électricité',
    description: 'Alternateur de remplacement pour Renault Logan. Production électrique optimale. Compatible avec systèmes 12V et 14V.',
    image_url: 'https://images.unsplash.com/photo-1517420879433-6ba4ea266dbb?w=500&h=500&fit=crop',
    availability: 'on_order',
    compatible_vehicles: 'Renault Logan (2004-2020), Renault Sandero'
  },
  {
    name: 'Plaquettes de frein arrière Honda Civic',
    reference: 'AUTO-005-PFR',
    oem_reference: '43022-SVE-A01',
    category: 'Pièces auto',
    subcategory: 'Freinage',
    description: 'Plaquettes de frein arrière pour Honda Civic. Fourniture OEM de qualité. Réduction de bruit garantie.',
    image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b8d5?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Honda Civic (2006-2018), Honda Accord'
  },
  {
    name: 'Disque de frein ventilé Nissan Qashqai',
    reference: 'AUTO-006-DF',
    oem_reference: '40206-6N000',
    category: 'Pièces auto',
    subcategory: 'Freinage',
    description: 'Disque de frein ventilé haute performance. Dissipation thermique optimale. Produit neuf non percé.',
    image_url: 'https://images.unsplash.com/photo-1486462295969-0e98721ba212?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Nissan Qashqai (2006-2020), Nissan X-Trail'
  },
  {
    name: 'Filtre à huile universel',
    reference: 'AUTO-007-FH',
    oem_reference: 'FH-UNI-001',
    category: 'Pièces auto',
    subcategory: 'Filtration',
    description: 'Filtre à huile universel compatible avec 90% des véhicules. Haute capacité de filtration. Filetage 75mm.',
    image_url: 'https://images.unsplash.com/photo-1488092657642-5f97e0a3a163?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Compatibilité universelle (vérifier filetage)'
  },
  {
    name: 'Courroie de distribution Toyota Avensis',
    reference: 'AUTO-008-CD',
    oem_reference: '13568-37050',
    category: 'Pièces auto',
    subcategory: 'Transmission',
    description: 'Courroie de distribution OEM. Longueur: 1290mm. Durée de vie: 150,000 km. Qualité garantie.',
    image_url: 'https://images.unsplash.com/photo-1517420879433-6ba4ea266dbb?w=500&h=500&fit=crop',
    availability: 'on_order',
    compatible_vehicles: 'Toyota Avensis (2003-2008)'
  },

  // Pièces Camion
  {
    name: 'Plaquettes de frein pour Mercedes Actros',
    reference: 'CAMION-001-PF',
    oem_reference: '4420K7',
    category: 'Pièces camion',
    subcategory: 'Freinage',
    description: 'Plaquettes de frein pour poids lourd Mercedes Actros. Adhérence supérieure. Durée de vie 80,000 km.',
    image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b8d5?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Mercedes Actros (1996-2015), Mercedes Atego'
  },
  {
    name: 'Filtre à air pour Volvo FH',
    reference: 'CAMION-002-FA',
    oem_reference: '21715632',
    category: 'Pièces camion',
    subcategory: 'Filtration',
    description: 'Filtre à air primaire pour moteur Volvo. Efficacité: 99.8%. Réduction de maintenance.',
    image_url: 'https://images.unsplash.com/photo-1517420879433-6ba4ea266dbb?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Volvo FH (2012-2021), Volvo FM'
  },
  {
    name: 'Batterie 12V 225Ah pour camion',
    reference: 'CAMION-003-BAT',
    oem_reference: 'BAT-225-12V',
    category: 'Pièces camion',
    subcategory: 'Électricité',
    description: 'Batterie camion 12V 225Ah. Puissance de démarrage: 1400A. Résistance aux vibrations.',
    image_url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Camions poids lourd (majorité des marques)'
  },
  {
    name: 'Alternateur Iveco Stralis',
    reference: 'CAMION-004-ALT',
    oem_reference: '0124655015',
    category: 'Pièces camion',
    subcategory: 'Électricité',
    description: 'Alternateur 14V 150A pour Iveco. Rendement énergétique optimisé. Garantie 1 an.',
    image_url: 'https://images.unsplash.com/photo-1517420879433-6ba4ea266dbb?w=500&h=500&fit=crop',
    availability: 'on_order',
    compatible_vehicles: 'Iveco Stralis (2003-2012)'
  },

  // Pièces Engins BTP
  {
    name: 'Filtre à hydraulique Caterpillar 320',
    reference: 'BTP-001-FH',
    oem_reference: '139-8619',
    category: 'Pièces engins BTP',
    subcategory: 'Filtration',
    description: 'Filtre hydraulique pour pelle Caterpillar 320D. Capacité: 150 microns. Garantie performance.',
    image_url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Caterpillar 320 (toutes générations)'
  },
  {
    name: 'Batterie 12V 100Ah pour engin',
    reference: 'BTP-002-BAT',
    oem_reference: 'BAT-100-ENGIN',
    category: 'Pièces engins BTP',
    subcategory: 'Électricité',
    description: 'Batterie pour équipements BTP. Robustesse garantie. Résistance aux chocs et vibrations.',
    image_url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Engins de chantier (JCB, Komatsu, CAT)'
  },
  {
    name: 'Courroie moteur John Deere 7530',
    reference: 'BTP-003-CM',
    oem_reference: 'R123456',
    category: 'Pièces engins BTP',
    subcategory: 'Transmission',
    description: 'Courroie moteur pour tracteur John Deere. Longueur: 2500mm. Résistance UV supérieure.',
    image_url: 'https://images.unsplash.com/photo-1517420879433-6ba4ea266dbb?w=500&h=500&fit=crop',
    availability: 'on_order',
    compatible_vehicles: 'John Deere 7530, Massey Ferguson 390'
  },

  // Pièces Motos
  {
    name: 'Chaîne de transmission moto 520H',
    reference: 'MOTO-001-CH',
    oem_reference: 'CHAIN-520H-120',
    category: 'Pièces motos',
    subcategory: 'Transmission',
    description: 'Chaîne de moto 520H robuste. Longueur: 120 mailles. Lubrifiée. Durée de vie: 20,000 km.',
    image_url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Yamaha YZF-R1, Honda CB500, Suzuki GSX-R750'
  },
  {
    name: 'Plaquettes de frein moto avant',
    reference: 'MOTO-002-PF',
    oem_reference: 'BRAKE-MOTO-F',
    category: 'Pièces motos',
    subcategory: 'Freinage',
    description: 'Plaquettes de frein avant pour motos sportives. Haute performance thermique. Sécurité garantie.',
    image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b8d5?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Motos sportives (majorité des modèles)'
  },
  {
    name: 'Batterie moto 12V 9Ah',
    reference: 'MOTO-003-BAT',
    oem_reference: 'BAT-12V-9AH',
    category: 'Pièces motos',
    subcategory: 'Électricité',
    description: 'Batterie moto 12V 9Ah avec acide. Démarrage puissant. Petite taille, haute capacité.',
    image_url: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Motos 125cc-650cc'
  },
  {
    name: 'Pneu moto Yamaha 120/70-17',
    reference: 'MOTO-004-PNEU',
    oem_reference: 'TIRE-120-70-17',
    category: 'Pièces motos',
    subcategory: 'Accessoires',
    description: 'Pneu de route pour moto sportive. Dimension: 120/70-17. Excellente adhérence. Durée de vie: 15,000 km.',
    image_url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500&h=500&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Yamaha YZF-R1, Yamaha MT-07, motos compatibles'
  }
];

const sampleFAQs = [
  {
    question_fr: 'Comment passer une commande?',
    question_en: 'How to place an order?',
    answer_fr: 'Vous pouvez passer une commande de deux façons: 1) Via notre formulaire de devis en ligne, 2) Par appel téléphonique ou WhatsApp directement. Nous répondons dans les 24 heures.',
    answer_en: 'You can place an order in two ways: 1) Via our online quote form, 2) By calling or WhatsApp us directly. We respond within 24 hours.'
  },
  {
    question_fr: 'Quels sont les délais de livraison?',
    question_en: 'What are the delivery times?',
    answer_fr: 'Livraison à Douala: 24-48h. Livraison hors Douala (Yaoundé, Buea, Limbe): 2-5 jours. Livraison nationale complète possible.',
    answer_en: 'Delivery in Douala: 24-48 hours. Delivery outside Douala (Yaounde, Buea, Limbe): 2-5 days. Full national delivery available.'
  },
  {
    question_fr: 'Livrez-vous partout au Cameroun?',
    question_en: 'Do you deliver everywhere in Cameroon?',
    answer_fr: 'Oui, nous livrons partout au Cameroun. Frais de livraison variables selon la localité. Livraison gratuite pour les commandes > 50,000 FCFA à Douala.',
    answer_en: 'Yes, we deliver everywhere in Cameroon. Shipping costs vary by location. Free delivery for orders > 50,000 FCFA in Douala.'
  },
  {
    question_fr: 'Comment vérifier la compatibilité d\'une pièce?',
    question_en: 'How to verify part compatibility?',
    answer_fr: 'Utilisez notre outil de recherche par véhicule (marque, modèle, année) ou contactez-nous avec votre référence véhicule. Notre équipe confirmera la compatibilité.',
    answer_en: 'Use our vehicle search tool (brand, model, year) or contact us with your vehicle reference. Our team will confirm compatibility.'
  },
  {
    question_fr: 'Quels modes de paiement acceptez-vous?',
    question_en: 'What payment methods do you accept?',
    answer_fr: 'Nous acceptons: Espèces (à la livraison), Virement bancaire, MTN Mobile Money, Orange Money, Wave. Paiement 100% sécurisé.',
    answer_en: 'We accept: Cash (on delivery), Bank transfer, MTN Mobile Money, Orange Money, Wave. 100% secure payment.'
  },
  {
    question_fr: 'Les pièces sont-elles neuves ou d\'occasion?',
    question_en: 'Are parts new or used?',
    answer_fr: 'Toutes nos pièces sont 100% NEUVES et ORIGINALES (OEM ou équivalent). Garantie qualité sur tous nos produits.',
    answer_en: 'All our parts are 100% NEW and ORIGINAL (OEM or equivalent). Quality guarantee on all products.'
  },
  {
    question_fr: 'Puis-je retourner une pièce commandée par erreur?',
    question_en: 'Can I return a part ordered by mistake?',
    answer_fr: 'Oui, délai de rétractation: 7 jours (pièce non utilisée, dans son emballage d\'origine). Remboursement ou échange possible.',
    answer_en: 'Yes, return period: 7 days (unused part, original packaging). Refund or exchange possible.'
  },
  {
    question_fr: 'Avez-vous une garantie sur les pièces?',
    question_en: 'Do you offer warranty on parts?',
    answer_fr: 'Garantie 100% qualité. Pièces défectueuses remplacées gratuitement. Contacter notre service client dans les 30 jours.',
    answer_en: '100% quality warranty. Defective parts replaced free of charge. Contact our customer service within 30 days.'
  },
  {
    question_fr: 'Comment obtenir une facture?',
    question_en: 'How to get an invoice?',
    answer_fr: 'Une facture est générée automatiquement lors de chaque commande. Format PDF envoyé par email ou SMS. Demande rétroactive possible.',
    answer_en: 'An invoice is automatically generated with each order. PDF format sent by email or SMS. Retroactive request possible.'
  },
  {
    question_fr: 'Proposez-vous des tarifs professionnels?',
    question_en: 'Do you offer professional rates?',
    answer_fr: 'Oui! Tarifs réduits pour garagistes, revendeurs et entreprises. Volume: remise progressive. Contacter ventes@pieces-mecaniques.cm',
    answer_en: 'Yes! Reduced rates for mechanics, resellers and businesses. Volume: progressive discount. Contact sales@pieces-mecaniques.cm'
  }
];

const sampleQuotes = [
  {
    first_name: 'Pierre',
    last_name: 'Kameni',
    phone: '+237612345678',
    email: 'pierre.kameni@email.com',
    city: 'Douala',
    client_type: 'garage',
    product_references: 'AUTO-001-PF, AUTO-002-FA',
    description: 'Besoin pour réparation Toyota Corolla 2015. Urgent pour client.',
    quantity: 1,
    status: 'new'
  },
  {
    first_name: 'Marie',
    last_name: 'Djomo',
    phone: '+237678901234',
    email: null,
    city: 'Yaoundé',
    client_type: 'particular',
    product_references: 'AUTO-003-BAT',
    description: 'Batterie pour ma voiture. Livrer à mon adresse à Yaoundé.',
    quantity: 1,
    status: 'in_progress'
  },
  {
    first_name: 'Jean',
    last_name: 'Tamfu',
    phone: '+237690123456',
    email: 'jean.tamfu@business.com',
    city: 'Douala',
    client_type: 'company',
    product_references: 'CAMION-001-PF, CAMION-002-FA',
    description: 'Fourniture pour flotte de camions Mercedes. Contrat annuel envisagé.',
    quantity: 10,
    status: 'processed'
  },
  {
    first_name: 'Amélie',
    last_name: 'Sango',
    phone: '+237621456789',
    email: null,
    city: 'Buea',
    client_type: 'reseller',
    product_references: 'MOTO-001-CH, MOTO-002-PF, MOTO-003-BAT',
    description: 'Revendeur de pièces motos. Intéressé par tarif de gros.',
    quantity: 25,
    status: 'new'
  },
  {
    first_name: 'Alphonse',
    last_name: 'Teko',
    phone: '+237699876543',
    email: 'alphonse@btp-equipment.cm',
    city: 'Douala',
    client_type: 'company',
    product_references: 'BTP-001-FH',
    description: 'Pièces de rechange pour Caterpillar 320. Livraison en chantier.',
    quantity: 3,
    status: 'new'
  }
];

async function seedDatabase() {
  try {
    await initDatabase();
    const db = getDatabase();

    console.log('\n🌱 Seeding de la base de données...\n');

    // Ajouter les produits
    console.log('📦 Ajout des produits...');
    for (const product of sampleProducts) {
      await Product.create(product);
    }
    console.log(`✅ ${sampleProducts.length} produits ajoutés`);

    // Ajouter les FAQ
    console.log('\n❓ Ajout des FAQ...');
    for (const faq of sampleFAQs) {
      await FAQ.create(faq);
    }
    console.log(`✅ ${sampleFAQs.length} questions FAQ ajoutées`);

    // Ajouter les demandes de devis
    console.log('\n📧 Ajout des demandes de devis...');
    for (const quote of sampleQuotes) {
      await QuoteRequest.create(quote);
    }
    console.log(`✅ ${sampleQuotes.length} demandes de devis ajoutées`);

    // Récapitulatif
    const stats = await db.get(`
      SELECT
        (SELECT COUNT(*) FROM products) as products,
        (SELECT COUNT(*) FROM faq) as faqs,
        (SELECT COUNT(*) FROM quotes) as quotes
    `);

    console.log('\n📊 Récapitulatif de la base de données:');
    console.log(`   - ${stats.products} produits`);
    console.log(`   - ${stats.faqs} questions FAQ`);
    console.log(`   - ${stats.quotes} demandes de devis`);
    console.log('\n✨ Base de données prête pour le prototype!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors du seed:', error);
    process.exit(1);
  }
}

seedDatabase();
