import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = 'C:\\Users\\kevin\\Downloads\\Cortes';
const destDir = path.join(__dirname, '../public/gallery');

const foldersToCreate = [
    'Burst Taper',
    'Fade Clásico',
    'Mullet Moderno',
    'Pompadour',
    'French Crop',
    'Buzz Cut',
    'Taper Texturizado',
    'Slick Back'
];

function importFiles() {
    if (!fs.existsSync(sourceDir)) {
        console.error('No se encontró la carpeta original: ' + sourceDir);
        return;
    }

    if (fs.existsSync(destDir)) {
        fs.rmSync(destDir, { recursive: true, force: true });
    }
    fs.mkdirSync(destDir, { recursive: true });

    // Ensure subfolders exist
    foldersToCreate.forEach(folder => {
        fs.mkdirSync(path.join(destDir, folder), { recursive: true });
    });

    const files = fs.readdirSync(sourceDir).filter(file => {
        return file.match(/\.(jpg|jpeg|png|webp|mp4|webm)$/i);
    });

    if (files.length === 0) {
        console.log('No hay imágenes o videos válidos en Descargas.');
        return;
    }

    // Distribute files round-robin
    files.forEach((file, index) => {
        const targetFolder = foldersToCreate[index % foldersToCreate.length];
        const sourcePath = path.join(sourceDir, file);
        
        // Sanitize destination filename to avoid problematic characters on web
        const ext = path.extname(file);
        const newFileName = `media_${index}${ext}`;
        const destPath = path.join(destDir, targetFolder, newFileName);

        fs.copyFileSync(sourcePath, destPath);
    });

    console.log(`¡Importación exitosa! Se copiaron y agruparon ${files.length} archivos en 8 cortes de ejemplo.`);
}

importFiles();
