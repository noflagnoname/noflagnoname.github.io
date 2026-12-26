// Vite не переносит обычные <script> в dist, поэтому копируем статику целиком.
const fs = require('fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
for (const p of ['index.html', 'sw.js', 'manifest.webmanifest', 'media-manifest.json', 'src', 'assets'])
  fs.cpSync(p, 'dist/' + p, { recursive: true });
console.log('dist готов');
