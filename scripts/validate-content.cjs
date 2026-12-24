const fs = require('node:fs');  
const vm = require('node:vm');  
const path = require('node:path');  
  
const dataPath = path.join(\_\_dirname, '..', 'src', 'data.js');  
const source = fs.readFileSync(dataPath, 'utf8');  
const context = {};  
vm.createContext(context);  
vm.runInContext(\`${source}\\n;globalThis.\_\_courses = COURSES;\`, context, {  
 filename: 'src/data.js',  
 timeout: 10000  
});  
  
const courses = context.\_\_courses;  
const errors = \[\];  
let sceneCount = 0;  
let quizCount = 0;  
const placeholder = /зачем соединять ветки|зачем этот стык|часть \[2-4\]$/i;  
  
for (const course of courses) {  
 if (\!Array.isArray(course.scenes) || course.scenes.length \< 4) {  
 errors.push(\`Course ${course.id} has fewer than four scenes\`);  
 continue;  
 }  
 sceneCount += course.scenes.length;  
 const sceneTexts = new Set();  
 for (const \[index, scene\] of course.scenes.entries()) {  
 if (\!scene.h || \!scene.t || scene.t.trim().length \< 40) {  
 errors.push(\`Course ${course.id}, scene ${index + 1} is empty or too short\`);  
 }  
 if (placeholder.test(scene.h)) {  
 errors.push(\`Course ${course.id}, scene ${index + 1} still has placeholder heading: ${scene.h}\`);  
 }  
 if (sceneTexts.has(scene.t.trim())) {  
 errors.push(\`Course ${course.id} contains duplicate scene text\`);  
 }  
 sceneTexts.add(scene.t.trim());  
 }  
  
 if (\!Array.isArray(course.quizzes) || course.quizzes.length \!== 5) {  
 errors.push(\`Course ${course.id} must have exactly five quiz questions\`);  
 continue;  
 }  
 quizCount += course.quizzes.length;  
 for (const \[index, quiz\] of course.quizzes.entries()) {  
 if (\!quiz || \!Array.isArray(quiz.opts) || quiz.opts.length \< 3 ||  
 \!Number.isInteger(quiz.ans) || quiz.ans \< 0 || quiz.ans \>= quiz.opts.length) {  
 errors.push(\`Course ${course.id}, quiz ${index + 1} has invalid options or answer index\`);  
 continue;  
 }  
 if (new Set(quiz.opts).size \!== quiz.opts.length) {  
 errors.push(\`Course ${course.id}, quiz ${index + 1} has duplicate options\`);  
 }  
 const correct = quiz.opts\[quiz.ans\];  
 if (typeof quiz.exp \!== 'string' || \!quiz.exp.includes(correct)) {  
 errors.push(\`Course ${course.id}, quiz ${index + 1} explanation does not match the marked correct answer\`);  
 }  
 }  
}  
  
if (courses.length \!== 114) errors.push(\`Expected 114 courses, found ${courses.length}\`);  
if (sceneCount \!== 457) errors.push(\`Expected 457 scenes, found ${sceneCount}\`);  
if (quizCount \!== 570) errors.push(\`Expected 570 quiz questions, found ${quizCount}\`);  
  
if (errors.length) {  
 console.error(\`Content validation failed (${errors.length} issue(s)):\`);  
 errors.forEach(error =\> console.error(\` - ${error}\`));  
 process.exitCode = 1;  
} else {  
 console.log(\`Content validation passed: ${courses.length} courses, ${sceneCount} unique scene texts, ${quizCount} aligned quiz questions, no placeholder scenes.\`);  
}  