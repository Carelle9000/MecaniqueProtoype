// Node 22+ supporte fetch nativement

// URLs Unsplash pour chaque type de pièce (optimisées pour les images réelles)
const productsWithSearchTerms = [
  {
    name: 'Alternateur 120A',
    reference: 'ALT-120-001',
    searchTerm: 'car alternator generator'
  },
  {
    name: 'Filtre à Air Premium',
    reference: 'FIL-AIR-001',
    searchTerm: 'car air filter engine'
  },
  {
    name: 'Plaquettes de Frein Avant',
    reference: 'FRE-PAD-001',
    searchTerm: 'brake pads car parts'
  },
  {
    name: 'Batterie Voiture 12V 60Ah',
    reference: 'BAT-12V-60',
    searchTerm: 'car battery automotive'
  },
  {
    name: 'Courroie de Distribution',
    reference: 'COU-DIST-001',
    searchTerm: 'timing belt car engine'
  },
  {
    name: 'Filtre à Huile',
    reference: 'FIL-OIL-001',
    searchTerm: 'oil filter automotive car'
  },
  {
    name: 'Capteur ABS Avant',
    reference: 'CAP-ABS-001',
    searchTerm: 'abs sensor car parts'
  },
  {
    name: 'Disque de Frein Ventilé',
    reference: 'DIS-FRE-001',
    searchTerm: 'brake disc rotor car'
  },
  {
    name: 'Thermostat Moteur',
    reference: 'THER-MOT-001',
    searchTerm: 'car engine thermostat cooling'
  },
  {
    name: 'Bobine d\'Allumage',
    reference: 'BOB-ALL-001',
    searchTerm: 'ignition coil spark plug'
  },
  {
    name: 'Amortisseur Avant Gauche',
    reference: 'AMO-AV-GAUC-001',
    searchTerm: 'shock absorber suspension car'
  },
  {
    name: 'Tuyau de Radiateur',
    reference: 'TUY-RAD-001',
    searchTerm: 'radiator hose cooling system'
  }
];

// Fonction pour obtenir une URL Unsplash optimisée
function getUnsplashUrl(searchTerm) {
  // Utilise les URLs de source Unsplash qui ne nécessitent pas de clé API
  const query = encodeURIComponent(searchTerm);
  return `https://source.unsplash.com/600x400/?${query}`;
}

// Fonction pour obtenir une image via l'API Unsplash (gratuit jusqu'à 50 requêtes/heure)
async function fetchFromUnsplashAPI(searchTerm) {
  try {
    // URL directe de recherche Unsplash qui retourne une redirection
    const response = await fetch(
      `https://unsplash.com/napi/search/photos?query=${encodeURIComponent(searchTerm)}&per_page=1`,
      { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0' } }
    );

    if (response.ok) {
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        const photo = data.results[0];
        // Retourne l'URL optimisée de la photo
        return `${photo.urls.raw}&w=600&h=400&fit=crop&q=80`;
      }
    }
  } catch (error) {
    console.log(`  ⚠️  API call échouée pour "${searchTerm}", utilisation fallback...`);
  }

  // Fallback vers source.unsplash.com
  return getUnsplashUrl(searchTerm);
}

async function generateImageUrls() {
  console.log('🔍 Récupération des images depuis Unsplash...\n');

  const results = [];

  for (const product of productsWithSearchTerms) {
    process.stdout.write(`  ${product.name}... `);
    const imageUrl = await fetchFromUnsplashAPI(product.searchTerm);
    console.log('✅');

    results.push({
      ...product,
      imageUrl
    });

    // Délai pour respecter les limites de l'API
    await new Promise(resolve => setTimeout(resolve, 200));
  }

  console.log('\n📋 URLs Unsplash générées:\n');
  console.log(JSON.stringify(results, null, 2));

  // Affiche aussi un script SQL prêt à utiliser
  console.log('\n\n💾 Script de mise à jour SQL:\n');
  results.forEach((product, index) => {
    console.log(`UPDATE products SET image_url = '${product.imageUrl}' WHERE reference = '${product.reference}';`);
  });
}

generateImageUrls().catch(console.error);
