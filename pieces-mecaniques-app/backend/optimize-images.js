const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = 'public/images/products';
const outputDir = 'public/images/products';

// Créer le dossier s'il n'existe pas
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Vérifier que le dossier d'entrée existe
if (!fs.existsSync(inputDir)) {
  console.log('❌ Le dossier n\'existe pas:', inputDir);
  console.log('📂 Créez d\'abord le dossier et placez vos images dedans');
  process.exit(1);
}

// Lister les images
const images = fs.readdirSync(inputDir)
  .filter(file => /\.(jpg|jpeg|png)$/i.test(file));

if (images.length === 0) {
  console.log('ℹ️  Aucune image trouvée dans:', inputDir);
  console.log('📂 Placez d\'abord vos images JPG/PNG dans ce dossier');
  process.exit(0);
}

console.log(`🎨 Optimisation de ${images.length} image(s)...\n`);

let completed = 0;
let errors = 0;

images.forEach(file => {
  const inputPath = path.join(inputDir, file);
  const outputPath = path.join(outputDir, file);

  const inputStats = fs.statSync(inputPath);
  const inputSize = inputStats.size / 1024;

  sharp(inputPath)
    .resize(800, 800, {
      fit: 'inside',
      withoutEnlargement: true
    })
    .jpeg({ quality: 85, progressive: true })
    .toFile(outputPath)
    .then(info => {
      const outputSize = info.size / 1024;
      const reduction = ((1 - (info.size / inputStats.size)) * 100).toFixed(1);

      console.log(`✅ ${file}`);
      console.log(`   Avant: ${inputSize.toFixed(0)}KB → Après: ${outputSize.toFixed(0)}KB (-${reduction}%)`);

      completed++;
      if (completed + errors === images.length) {
        printSummary();
      }
    })
    .catch(err => {
      console.error(`❌ Erreur: ${file}`);
      console.error(`   ${err.message}`);
      errors++;

      if (completed + errors === images.length) {
        printSummary();
      }
    });
});

function printSummary() {
  console.log('\n' + '='.repeat(50));
  console.log(`✨ Optimisation terminée!`);
  console.log(`✅ ${completed} image(s) optimisée(s)`);
  if (errors > 0) {
    console.log(`❌ ${errors} erreur(s)`);
  }
  console.log('='.repeat(50));
  console.log('\n📸 Les images sont prêtes à l\'emploi!');
  console.log(`📂 Emplacement: ${outputDir}/\n`);

  if (errors === 0) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}
