// Тексты для озвучки: имя mp3-файла; урок; текст. Запуск: node scripts/export-voice.cjs
const fs = require('fs'), vm = require('vm');
const x = { window: {} }; vm.createContext(x);
vm.runInContext(fs.readFileSync('src/data.js', 'utf8'), x);
const all = vm.runInContext('[INTRO_COURSE, ...COURSES]', x);
const q = v => '"' + String(v).replace(/"/g, '""') + '"';
const rows = ['file;lesson;text'];
all.forEach(c => c.scenes.forEach(s => rows.push([s.audio || '', c.title, s.t].map(q).join(';'))));
fs.writeFileSync('voice-texts.csv', '\ufeff' + rows.join('\r\n'));
console.log('voice-texts.csv:', rows.length - 1, 'строк');
