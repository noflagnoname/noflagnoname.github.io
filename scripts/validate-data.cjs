const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const dataPath = path.join(__dirname, '..', 'src', 'data.js');
const source = fs.readFileSync(dataPath, 'utf8');
const context = {};
vm.createContext(context);
vm.runInContext(`${source}\n;globalThis.__validation = { courses: COURSES, directions: CORE_DIRS };`, context, { filename: 'src/data.js', timeout: 10000 });

const { courses, directions } = context.__validation;
const errors = [];
const ids = new Set();
const nodeIds = new Set(['intro']);
const shorts = new Set();
const byNode = new Map();

if (!Array.isArray(courses) || courses.length === 0) throw new Error('COURSES must be a non-empty array');

for (const course of courses) {
  if (!course || !Number.isInteger(course.id)) { errors.push('Course has missing/invalid numeric id'); continue; }
  if (ids.has(course.id)) errors.push(`Duplicate course id: ${course.id}`);
  ids.add(course.id);
  if (typeof course.nodeId !== 'string' || !course.nodeId.trim()) errors.push(`Course ${course.id} has no nodeId`);
  else if (nodeIds.has(course.nodeId)) errors.push(`Duplicate nodeId: ${course.nodeId}`);
  else { nodeIds.add(course.nodeId); byNode.set(course.nodeId, course); }
  for (const f of ['title', 'short', 'tag']) {
    if (typeof course[f] !== 'string' || !course[f].trim() || course[f] !== course[f].trim()) {
      errors.push(`Course ${course.id} has empty or untrimmed ${f}`);
    }
  }
  if (shorts.has(course.short)) errors.push(`Duplicate short label: ${course.short} (${course.id})`);
  shorts.add(course.short);
  const reqs = course.requires || [];
  if (new Set(reqs).size !== reqs.length) errors.push(`Course ${course.id} has duplicate requires`);
  if (reqs.includes(course.nodeId)) errors.push(`Course ${course.id} requires itself`);
  if (!Array.isArray(course.scenes) || course.scenes.length === 0) errors.push(`Course ${course.id} has no scenes`);
  if (!Array.isArray(course.quizzes)) errors.push(`Course ${course.id} has no quiz array`);
}
for (const course of courses) {
  for (const r of course.requires || []) {
    if (!nodeIds.has(r)) errors.push(`Course ${course.id} requires missing node: ${r}`);
  }
}
const color = new Map();
function hasCycle(nid) {
  const c = color.get(nid) || 0;
  if (c === 1) return true;
  if (c === 2) return false;
  color.set(nid, 1);
  const node = byNode.get(nid);
  for (const req of (node && node.requires) || []) { if (req !== 'intro' && hasCycle(req)) return true; }
  color.set(nid, 2);
  return false;
}
for (const nid of byNode.keys()) { if (hasCycle(nid)) { errors.push(`Cycle detected involving ${nid}`); break; } }
if (!Array.isArray(directions) || directions.length !== 7) errors.push('Expected exactly 7 core directions');
if (errors.length) { console.error(`Data validation failed (${errors.length}):`); errors.forEach(e => console.error(` - ${e}`)); process.exitCode = 1; }
else console.log(`Data validation passed: ${courses.length} courses, acyclic DAG, unique IDs/shorts.`);
