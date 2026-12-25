// Ловит повреждения при переносе файлов: обрезанный код, лишние слэши, двоичный мусор
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const files = ['src/app.js', 'src/extras.js', 'src/data.js', 'src/glossary.js', 'src/storage.js', 'src/styles.css', 'index.html'];
let bad = 0;
const fail = (file, why) => { console.error(`${file}: ${why}`); bad++; };
for (const file of files) {
  const text = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  if (/[\x00-\x08\x0e-\x1f]/.test(text)) fail(file, 'двоичный мусор');
  if (/\\_|\\!==|\\#[0-9a-fA-F]{3}/.test(text)) fail(file, 'лишние обратные слэши');
  if (file.endsWith('.js')) {
    try { new vm.Script(text); } catch (e) { fail(file, `синтаксис: ${e.message}`); }
  }
}
if (bad) process.exitCode = 1; else console.log('Файлы целы.');
