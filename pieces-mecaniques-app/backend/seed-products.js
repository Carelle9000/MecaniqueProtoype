import { initDatabase, getDatabase } from './config/database.js';
import { Product } from './models/Product.js';

const productsData = [
  {
    name: 'Alternateur 120A',
    reference: 'ALT-120-001',
    oem_reference: 'OEM-ALT-120',
    category: 'Électrique',
    subcategory: 'Alternateurs',
    description: 'Alternateur haute performance 120A compatible avec la plupart des véhicules',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Mercedes, BMW, Audi',
    featured: 1
  },
  {
    name: 'Filtre à Air Premium',
    reference: 'FIL-AIR-001',
    oem_reference: 'OEM-AIR-001',
    category: 'Filtration',
    subcategory: 'Filtres à air',
    description: 'Filtre à air haute performance pour moteur essence et diesel',
    image_url: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Toyota, Honda, Mazda',
    featured: 1
  },
  {
    name: 'Plaquettes de Frein Avant',
    reference: 'FRE-PAD-001',
    oem_reference: 'OEM-BRAKE-001',
    category: 'Freinage',
    subcategory: 'Plaquettes',
    description: 'Ensemble de plaquettes de frein avant haute qualité avec pastille de cuivre',
    image_url: 'https://images.unsplash.com/photo-1486262715619-67b519e0edd0?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Volkswagen, Ford, Renault',
    featured: 1
  },
  {
    name: 'Batterie Voiture 12V 60Ah',
    reference: 'BAT-12V-60',
    oem_reference: 'OEM-BATT-60',
    category: 'Électrique',
    subcategory: 'Batteries',
    description: 'Batterie automobile 12V 60Ah avec technologie sans maintenance',
    image_url: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Tous véhicules',
    featured: 1
  },
  {
    name: 'Courroie de Distribution',
    reference: 'COU-DIST-001',
    oem_reference: 'OEM-BELT-001',
    category: 'Moteur',
    subcategory: 'Courroies',
    description: 'Courroie de distribution renforcée pour moteurs 1.6L et 2.0L',
    image_url: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Citroën, Peugeot, Fiat',
    featured: 1
  },
  {
    name: 'Filtre à Huile',
    reference: 'FIL-OIL-001',
    oem_reference: 'OEM-OIL-001',
    category: 'Filtration',
    subcategory: 'Filtres à huile',
    description: 'Filtre à huile premium avec filetage standard',
    image_url: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Tous véhicules essence',
    featured: 1
  },
  {
    name: 'Capteur ABS Avant',
    reference: 'CAP-ABS-001',
    oem_reference: 'OEM-ABS-001',
    category: 'Électrique',
    subcategory: 'Capteurs',
    description: 'Capteur ABS (antiblocage) avant compatible avec systèmes modernes',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Hyundai, Kia, Chevrolet',
    featured: 1
  },
  {
    name: 'Disque de Frein Ventilé',
    reference: 'DIS-FRE-001',
    oem_reference: 'OEM-DISC-001',
    category: 'Freinage',
    subcategory: 'Disques',
    description: 'Disque de frein ventilé avant haute performance',
    image_url: 'https://images.unsplash.com/photo-1486262715619-67b519e0edd0?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Nissan, Lexus, Toyota',
    featured: 1
  },
  {
    name: 'Thermostat Moteur',
    reference: 'THER-MOT-001',
    oem_reference: 'OEM-THERMO-001',
    category: 'Moteur',
    subcategory: 'Refroidissement',
    description: 'Thermostat moteur 87°C haute précision',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'BMW, Mercedes, Audi',
    featured: 1
  },
  {
    name: 'Bobine d\'Allumage',
    reference: 'BOB-ALL-001',
    oem_reference: 'OEM-COIL-001',
    category: 'Électrique',
    subcategory: 'Allumage',
    description: 'Bobine d\'allumage haute tension pour moteur essence',
    image_url: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Volkswagen, Audi, Skoda',
    featured: 1
  },
  {
    name: 'Amortisseur Avant Gauche',
    reference: 'AMO-AV-GAUC-001',
    oem_reference: 'OEM-SHOCK-LEFT',
    category: 'Suspension',
    subcategory: 'Amortisseurs',
    description: 'Amortisseur avant gauche avec ressort intégré',
    image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Ford, GM, Chrysler',
    featured: 1
  },
  {
    name: 'Tuyau de Radiateur',
    reference: 'TUY-RAD-001',
    oem_reference: 'OEM-HOSE-001',
    category: 'Refroidissement',
    subcategory: 'Tuyauterie',
    description: 'Tuyau de radiateur silicone haute température',
    image_url: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400&h=300&fit=crop',
    availability: 'in_stock',
    compatible_vehicles: 'Tous véhicules',
    featured: 1
  }
];

async function seedProducts() {
  try {
    await initDatabase();
    const db = getDatabase();

    // Supprimer les produits existants (optionnel)
    await db.exec('DELETE FROM products');
    console.log('🗑️  Produits existants supprimés');

    // Ajouter les nouveaux produits
    for (const product of productsData) {
      await Product.create(product);
    }

    console.log(`✅ ${productsData.length} produits ajoutés avec succès`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors du seed:', error);
    process.exit(1);
  }
}

seedProducts();
