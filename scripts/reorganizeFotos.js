import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = 'C:\\Users\\kevin\\Downloads\\Cortes';
const destDir = path.join(__dirname, '../public/gallery');

function reorganizeFiles() {
    if (!fs.existsSync(sourceDir)) {
        console.error('No se encontró la carpeta original.');
        return;
    }

    if (fs.existsSync(destDir)) {
        fs.rmSync(destDir, { recursive: true, force: true });
    }
    fs.mkdirSync(destDir, { recursive: true });

    const files = fs.readdirSync(sourceDir).filter(file => {
        return file.match(/\.(jpg|jpeg|png|webp)$/i);
    });

    // Group files by timestamp
    const groups = {};
    files.forEach(file => {
        // Example: WhatsApp Image 2026-03-28 at 3.09.26 PM (1).jpeg
        // Regex to extract "2026-03-28 at 3.09.26 PM"
        const match = file.match(/WhatsApp Image (.+?)(?: \(\d+\))?\.(?:jpg|jpeg|png|webp)$/i);
        if (match && match[1]) {
            const timestamp = match[1];
            if (!groups[timestamp]) {
                groups[timestamp] = [];
            }
            groups[timestamp].push(file);
        } else {
            // Unmatched files go to a 'Misc' group or their own
            groups[file] = [file];
        }
    });

    let counter = 1;
    for (const [timestamp, groupFiles] of Object.entries(groups)) {
        const folderName = `Corte_${counter}`;
        const folderPath = path.join(destDir, folderName);
        fs.mkdirSync(folderPath, { recursive: true });
        
        groupFiles.forEach((file, index) => {
            const ext = path.extname(file);
            const isVideo = file.toLowerCase().includes('video');
            const prefix = isVideo ? 'vid' : 'img';
            const newFileName = `${prefix}_${index}${ext}`;
            fs.copyFileSync(path.join(sourceDir, file), path.join(folderPath, newFileName));
        });
        counter++;
    }

    console.log(`¡Archivos reorganizados con éxito! Se crearon ${Object.keys(groups).length} grupos basados en la hora exacta de las fotos/videos.`);
}

reorganizeFiles();
