const fs = require('fs');
const path = require('path');

const galleryDir = path.join(__dirname, 'public', 'gallery');
let html = `
<!DOCTYPE html>
<html>
<head>
    <title>Gallery Images</title>
    <style>
        body { font-family: sans-serif; background: #222; color: #fff; padding: 20px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
        .card { background: #333; padding: 10px; border-radius: 8px; text-align: center; }
        .card img { max-width: 100%; height: auto; display: block; margin-bottom: 10px; }
        .path { font-size: 12px; word-break: break-all; color: #aaa; }
    </style>
</head>
<body>
    <h1>Gallery Images</h1>
    <div class="grid">
`;

function traverse(currentDir) {
    const files = fs.readdirSync(currentDir);
    for (const file of files) {
        const fullPath = path.join(currentDir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            traverse(fullPath);
        } else {
            const ext = path.extname(file).toLowerCase();
            if (['.jpg', '.jpeg', '.png', '.mp4'].includes(ext)) {
                // Get path relative to public for the src
                const relSrc = fullPath.replace(path.join(__dirname, 'public'), '').replace(/\\/g, '/');
                html += `
        <div class="card">
            <img src="${relSrc}" alt="${file}">
            <div class="path">${relSrc}</div>
        </div>`;
            }
        }
    }
}

traverse(galleryDir);

html += `
    </div>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'public', 'view_gallery.html'), html);
console.log('view_gallery.html generated successfully.');
