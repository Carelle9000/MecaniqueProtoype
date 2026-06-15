import { initDatabase } from './config/database.js';
import { Product } from './models/Product.js';

const productsToAdd = [
  {
    name: 'Moteur Haute Performance',
    reference: 'ENG-HP-001',
    category: 'Moteur',
    description: 'Moteur complet avec alternateur, courroies et système détaillé',
    image_url: '/images/products/image1.jpg',
    featured: 1
  },
  {
    name: 'Amortisseur Premium',
    reference: 'AMO-PREM-001',
    category: 'Suspension',
    description: 'Amortisseur haute performance avec ressort jaune/or',
    image_url: '/images/products/image2.jpg',
    featured: 1
  },
  {
    name: 'Moteur avec Bougies Rouges',
    reference: 'ENG-RX-001',
    category: 'Moteur',
    description: 'Moteur avec système d\'allumage détaillé',
    image_url: '/images/products/image3.jpg',
    featured: 1
  },
  {
    name: 'Moteur Rouge et Blanc',
    reference: 'ENG-RW-001',
    category: 'Moteur',
    description: 'Moteur avec bobines d\'allumage rouges',
    image_url: '/images/products/image4.jpg',
    featured: 1
  },
  {
    name: 'Moteur Précision',
    reference: 'ENG-PREC-001',
    category: 'Moteur',
    description: 'Vue technique détaillée du moteur',
    image_url: '/images/products/image5.jpg',
    featured: 1
  },
  {
    name: 'Disque Frein Brembo',
    reference: 'FRE-BREM-001',
    category: 'Freinage',
    description: 'Système de freinage haute performance Brembo',
    image_url: '/images/products/image6.jpg',
    featured: 1
  },
  {
    name: 'Plaquettes Frein Professionnel',
    reference: 'FRE-PAD-001',
    category: 'Freinage',
    description: 'Ensemble plaquettes de frein professionnel',
    image_url: '/images/products/image7.jpg',
    featured: 1
  },
  {
    name: 'Système Freinage Complet',
    reference: 'FRE-SYS-001',
    category: 'Freinage',
    description: 'Système de freinage blanc avec disques et étriers',
    image_url: '/images/products/image8.jpg',
    featured: 1
  },
  {
    name: 'Filtres et Composants',
    reference: 'FIL-SYS-001',
    category: 'Filtration',
    description: 'Système de filtration complet moteur',
    image_url: '/images/products/image9.jpg',
    featured: 1
  },
  {
    name: 'Batterie 12V Automobile',
    reference: 'BAT-12V-001',
    category: 'Électrique',
    description: 'Batterie automobile 12V haute performance',
    image_url: '/images/products/image10.jpg',
    featured: 1
  },
  {
    name: 'Moteur BMW Complet',
    reference: 'ENG-BMW-001',
    category: 'Moteur',
    description: 'Moteur BMW blanc complet assemblé',
    image_url: '/images/products/image11.jpg',
    featured: 1
  },
  {
    name: 'Moteur Électrique',
    reference: 'ENG-ELEC-001',
    category: 'Électrique',
    description: 'Moteur électrique haute performance',
    image_url: '/images/products/image12.jpg',
    featured: 1
  },
  {
    name: 'Courroie Distribution',
    reference: 'COR-DIST-001',
    category: 'Transmission',
    description: 'Courroie de distribution cuivre haute qualité',
    image_url: '/images/products/image13.jpg',
    featured: 1
  },
  {
    name: 'Filtre à Air K&N',
    reference: 'FIL-AIR-KN',
    category: 'Filtration',
    description: 'Filtre à air haute performance K&N',
    image_url: '/images/products/image14.jpg',
    featured: 1
  },
  {
    name: 'Pièces Usinées Précision',
    reference: 'PCE-USI-001',
    category: 'Pièces Usinées',
    description: 'Pièces mécaniques usinées avec schéma technique',
    image_url: '/images/products/image15.jpg',
    featured: 1
  }
];

async function addProducts() {
  try {
    await initDatabase();

    console.log('📦 Ajout des produits en base de données...\n');

    for (const product of productsToAdd) {
      await Product.create(product);
      console.log(`✅ ${product.name}`);
    }

    console.log(`\n✨ ${productsToAdd.length} produits ajoutés avec succès!`);
    console.log('🎯 Les images sont maintenant visibles sur le site!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
}

addProducts();
