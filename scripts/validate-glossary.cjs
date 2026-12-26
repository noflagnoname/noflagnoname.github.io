const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const glossaryPath = path.join(__dirname, '..', 'src', 'glossary.js');
const dataPath = path.join(__dirname, '..', 'src', 'data.js');
const htmlPath = path.join(__dirname, '..', 'index.html');

const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(glossaryPath, 'utf8'), context, { filename: 'src/glossary.js', timeout: 10000 });
vm.runInContext(`${fs.readFileSync(dataPath, 'utf8')}\n;globalThis.__courses = COURSES;`, context, { filename: 'src/data.js', timeout: 10000 });

const glossary = context.window.GLOSSARY;
const courses = context.__courses;
const html = fs.readFileSync(htmlPath, 'utf8');
const validCourseIds = new Set(courses.map(c => c.id));
const sceneTexts = new Set(courses.flatMap(c => c.scenes.map(s => s.t.trim().toLowerCase())));

const errors = [];
const seen = new Set();
if (!Array.isArray(glossary) || glossary.length === 0) errors.push('GLOSSARY missing or empty');
else {
  glossary.forEach((item, idx) => {
    if (!item || typeof item.term !== 'string' || !item.term.trim() || typeof item.desc !== 'string' || !item.desc.trim()) {
      errors.push(`Glossary item ${idx} invalid`); return;
    }
    const key = item.term.trim().toLowerCase();
    if (seen.has(key)) errors.push(`Duplicate glossary term: ${item.term}`);
    seen.add(key);
    if (sceneTexts.has(item.desc.trim().toLowerCase())) errors.push(`Glossary copies scene text: ${item.term}`);
    if (item.courseId != null && !validCourseIds.has(item.courseId)) errors.push(`Bad courseId on ${item.term}`);
  });
}
const gi = html.indexOf('./src/glossary.js');
const ai = html.indexOf('./src/app.js');
if (gi < 0 || ai < 0 || gi > ai) errors.push('index.html must load glossary.js before app.js');
if (errors.length) { console.error(`Glossary validation failed (${errors.length}):`); errors.forEach(e => console.error(` - ${e}`)); process.exitCode = 1; }
else console.log(`Glossary validation passed: ${glossary.length} clean terms, zero scene copies.`);
