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
    image_url: 'https://source.unsplash.com/600x400/?car%20alternator%20generator',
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
    image_url: 'https://source.unsplash.com/600x400/?car%20air%20filter%20engine',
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
    image_url: 'https://source.unsplash.com/600x400/?brake%20pads%20car%20parts',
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
    image_url: 'https://source.unsplash.com/600x400/?car%20battery%20automotive',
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
    image_url: 'https://source.unsplash.com/600x400/?timing%20belt%20car%20engine',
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
    image_url: 'https://source.unsplash.com/600x400/?oil%20filter%20automotive%20car',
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
    image_url: 'https://source.unsplash.com/600x400/?abs%20sensor%20car%20parts',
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
    image_url: 'https://source.unsplash.com/600x400/?brake%20disc%20rotor%20car',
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
    image_url: 'https://source.unsplash.com/600x400/?car%20engine%20thermostat%20cooling',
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
    image_url: 'https://source.unsplash.com/600x400/?ignition%20coil%20spark%20plug',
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
    image_url: 'https://source.unsplash.com/600x400/?shock%20absorber%20suspension%20car',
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
    image_url: 'https://source.unsplash.com/600x400/?radiator%20hose%20cooling%20system',
    availability: 'in_stock',
    compatible_vehicles: 'Tous véhicules',
    featured: 1
  }
];

async function seedProducts() {
  try {
    await initDatabase();
    const db = getDatabase();

    // Supprimer les produits existants
    await db.exec('DELETE FROM products');
    console.log('🗑️  Produits existants supprimés');

    // Ajouter les nouveaux produits avec images Unsplash
    for (const product of productsData) {
      await Product.create(product);
    }

    console.log(`✅ ${productsData.length} produits ajoutés avec images Unsplash`);
    console.log('🎨 Chaque image provient directement de Unsplash');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur lors du seed:', error);
    process.exit(1);
  }
}

seedProducts();
