import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const galleryDir = path.join(__dirname, '../public/gallery');
const outputFile = path.join(__dirname, '../src/data/galleryData.json');

function generateGalleryData() {
  if (!fs.existsSync(galleryDir)) {
    console.log('La carpeta public/gallery no existe. Por favor créala y agrega subcarpetas con las imágenes/videos.');
    // Create an empty file to prevent importing errors in React
    fs.mkdirSync(path.dirname(outputFile), { recursive: true });
    fs.writeFileSync(outputFile, JSON.stringify([]));
    return;
  }

  const cuts = fs.readdirSync(galleryDir).filter(name => {
    return fs.statSync(path.join(galleryDir, name)).isDirectory();
  });

  const galleryItems = cuts.map(cutName => {
    const cutDir = path.join(galleryDir, cutName);
    const files = fs.readdirSync(cutDir).filter(file => {
      return file.match(/\.(jpg|jpeg|png|webp|mp4|webm)$/i);
    });

    const media = files.map(file => {
      const type = file.match(/\.(mp4|webm)$/i) ? 'video' : 'image';
      return {
        type,
        src: `/gallery/${cutName}/${file}`
      };
    });

    return {
      name: cutName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      media
    };
  }).filter(item => item.media.length > 0);

  fs.mkdirSync(path.dirname(outputFile), { recursive: true });
  fs.writeFileSync(outputFile, JSON.stringify(galleryItems, null, 2));
  console.log(`¡Datos generados exitosamente! Se encontraron ${galleryItems.length} cortes con media.`);
}

generateGalleryData();
