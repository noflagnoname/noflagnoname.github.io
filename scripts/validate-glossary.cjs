const fs = require('node:fs');  
const vm = require('node:vm');  
const path = require('node:path');  
  
const glossaryPath = path.join(\_\_dirname, '..', 'src', 'glossary.js');  
const htmlPath = path.join(\_\_dirname, '..', 'index.html');  
  
const source = fs.readFileSync(glossaryPath, 'utf8');  
const html = fs.readFileSync(htmlPath, 'utf8');  
  
const context = { window: {} };  
vm.createContext(context);  
vm.runInContext(source, context, { filename: 'src/glossary.js', timeout: 10000 });  
  
const glossary = context.window.GLOSSARY;  
const errors = \[\];  
const seen = new Set();  
  
if (\!Array.isArray(glossary) || glossary.length === 0) {  
 errors.push('GLOSSARY is not exposed as a non-empty window.GLOSSARY array');  
} else {  
 glossary.forEach((item, index) =\> {  
 if (\!item || typeof item.term \!== 'string' || \!item.term.trim() || typeof item.desc \!== 'string' || \!item.desc.trim()) {  
 errors.push(\`Glossary item ${index} has no term or description\`);  
 return;  
 }  
 const key = item.term.trim().toLowerCase();  
 if (seen.has(key)) errors.push(\`Duplicate glossary term: ${item.term}\`);  
 seen.add(key);  
 });  
}  
  
const glossaryScriptIndex = html.indexOf('./src/glossary.js');  
const appScriptIndex = html.indexOf('./src/app.js');  
if (glossaryScriptIndex \< 0 || appScriptIndex \< 0 || glossaryScriptIndex \> appScriptIndex) {  
 errors.push('index.html must load glossary.js before app.js');  
}  
  
if (errors.length) {  
 console.error(\`Glossary validation failed (${errors.length} issue(s)):\`);  
 errors.forEach(error =\> console.error(\` - ${error}\`));  
 process.exitCode = 1;  
} else {  
 console.log(\`Glossary validation passed: ${glossary.length} terms exported and loaded before app.js.\`);  
}  