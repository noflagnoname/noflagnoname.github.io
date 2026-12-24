const fs = require('node:fs');  
const vm = require('node:vm');  
const path = require('node:path');  
  
const dataPath = path.join(\_\_dirname, '..', 'src', 'data.js');  
const source = fs.readFileSync(dataPath, 'utf8');  
const context = {};  
vm.createContext(context);  
vm.runInContext(\`${source}\\n;globalThis.\_\_validation = { courses: COURSES, directions: CORE\_DIRS };\`, context, { filename: 'src/data.js', timeout: 10000 });  
  
const { courses, directions } = context.\_\_validation;  
const errors = \[\];  
const ids = new Set();  
const nodeIds = new Set(\['intro'\]);  
const byNode = new Map();  
  
if (\!Array.isArray(courses) || courses.length === 0) {  
 throw new Error('COURSES must be a non-empty array');  
}  
  
for (const course of courses) {  
 if (\!course || \!Number.isInteger(course.id)) {  
 errors.push('Course has a missing or invalid numeric id');  
 continue;  
 }  
 if (ids.has(course.id)) errors.push(\`Duplicate course id: ${course.id}\`);  
 ids.add(course.id);  
 if (typeof course.nodeId \!== 'string' || \!course.nodeId.trim()) {  
 errors.push(\`Course ${course.id} has no nodeId\`);  
 } else if (nodeIds.has(course.nodeId)) {  
 errors.push(\`Duplicate nodeId: ${course.nodeId}\`);  
 } else {  
 nodeIds.add(course.nodeId);  
 byNode.set(course.nodeId, course);  
 }  
 if (\!Array.isArray(course.scenes) || course.scenes.length === 0) {  
 errors.push(\`Course ${course.id} has no scenes\`);  
 }  
 if (\!Array.isArray(course.quizzes)) {  
 errors.push(\`Course ${course.id} has no quiz array\`);  
 }  
}  
  
for (const course of courses) {  
 for (const requiredNode of course.requires || \[\]) {  
 if (\!nodeIds.has(requiredNode)) {  
 errors.push(\`Course ${course.id} requires missing node: ${requiredNode}\`);  
 }  
 }  
}  
  
if (\!Array.isArray(directions) || directions.length \!== 7) {  
 errors.push('Expected exactly 7 core directions');  
}  
  
if (errors.length) {  
 console.error(\`Data validation failed (${errors.length} issue(s)):\`);  
 errors.forEach(error =\> console.error(\` - ${error}\`));  
 process.exitCode = 1;  
} else {  
 console.log(\`Data validation passed: ${courses.length} courses, no duplicate IDs or broken dependencies.\`);  
}  