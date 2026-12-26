const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const dataPath = path.join(__dirname, '..', 'src', 'data.js');
const source = fs.readFileSync(dataPath, 'utf8');
const context = {};
vm.createContext(context);
vm.runInContext(`${source}\n;globalThis.__courses = COURSES;`, context, { filename: 'src/data.js', timeout: 10000 });

const courses = context.__courses;
const errors = [];
let sceneCount = 0, quizCount = 0, factCount = 0;
const placeholder = /зачем соединять ветки|зачем этот стык|часть [2-4]$/i;
const templateQuiz = /Какой вариант корректно описывает|С чем связан смысл блока|Что на практике означает тезис|В чём ключевая суть раздела|Какой вывод точнее всего отражает|Какое суждение лучше всего раскрывает|Учитывает .* и границы применимости|без искажений\?/i;
const validMoods = new Set(['spark', 'wow', 'think', 'cool', 'aha', 'warn']);

for (const course of courses) {
  if (!Array.isArray(course.scenes) || course.scenes.length < 4) { errors.push(`Course ${course.id} <4 scenes`); continue; }
  sceneCount += course.scenes.length;
  const sceneTexts = new Set();
  let cFacts = 0;
  for (const [i, s] of course.scenes.entries()) {
    if (!s.h || !s.t || s.t.trim().length < 40) errors.push(`Course ${course.id} scene ${i+1} empty/short`);
    if (placeholder.test(s.h)) errors.push(`Course ${course.id} scene ${i+1} placeholder heading: ${s.h}`);
    if (s.v && /^(пример|ловушка)$/i.test(String(s.v).trim())) errors.push(`Course ${course.id} scene ${i+1} generic v badge`);
    if (!s.mood || !validMoods.has(s.mood)) errors.push(`Course ${course.id} scene ${i+1} invalid mood`);
    if (!s.ref || s.ref.indexOf(';') < 0) errors.push(`Course ${course.id} scene ${i+1} needs >=2 refs`);
    if (s.fact && String(s.fact).trim().length >= 30) { cFacts++; factCount++; }
    if (sceneTexts.has(s.t.trim())) errors.push(`Course ${course.id} duplicate scene text`);
    sceneTexts.add(s.t.trim());
  }
  if (cFacts < 2) errors.push(`Course ${course.id} has <2 facts (${cFacts})`);
  if (!Array.isArray(course.quizzes) || course.quizzes.length !== 5) { errors.push(`Course ${course.id} must have 5 quizzes`); continue; }
  quizCount += course.quizzes.length;
  const seenQ = new Set();
  for (const [i, q] of course.quizzes.entries()) {
    if (!q || !Array.isArray(q.opts) || q.opts.length < 3 || !Number.isInteger(q.ans) || q.ans < 0 || q.ans >= q.opts.length) {
      errors.push(`Course ${course.id} quiz ${i+1} invalid`); continue;
    }
    if (templateQuiz.test(q.q) || templateQuiz.test(q.exp)) errors.push(`Course ${course.id} quiz ${i+1} template pattern`);
    if (seenQ.has(q.q.trim().toLowerCase())) errors.push(`Course ${course.id} duplicate quiz question`);
    seenQ.add(q.q.trim().toLowerCase());
    if (new Set(q.opts).size !== q.opts.length) errors.push(`Course ${course.id} quiz ${i+1} dup opts`);
    if (typeof q.exp !== 'string' || !q.exp.includes(q.opts[q.ans])) errors.push(`Course ${course.id} quiz ${i+1} exp mismatch`);
  }
}
if (courses.length !== 114) errors.push(`Expected 114 courses, found ${courses.length}`);
if (sceneCount !== 685) errors.push(`Expected 685 scenes, found ${sceneCount}`);
if (quizCount !== 570) errors.push(`Expected 570 quizzes, found ${quizCount}`);
if (errors.length) { console.error(`Content validation failed (${errors.length}):`); errors.forEach(e => console.error(` - ${e}`)); process.exitCode = 1; }
else console.log(`Content validation passed: ${courses.length} courses, ${sceneCount} scenes, ${factCount} facts, ${quizCount} aligned quiz Qs.`);
