// === Иконки разделов (assets/icons) ===
(function useDirIcons() {
  const keys = { 'Обзор': 'bridge', 'Математика и логика': 'math', 'Физика': 'physics', 'Химия': 'chem', 'Биология и генетика': 'bio', 'Философия и общество': 'phil', 'Искусство': 'art', 'ИИ и код': 'code', 'Стык наук': 'bridge', 'Мега-цели': 't25' };
  Object.keys(keys).forEach(dir => {
    if (DIR_META[dir]) DIR_META[dir].icon = '<img src="./assets/icons/' + keys[dir] + '.webp" alt="" class="dir-icon-img" draggable="false" />';
  });
})();
// Основная логика приложения «Гит» (вынесено из монолита)
/* === BUILD DAG NODES, SEMANTIC MODULES & RADIAL CONSTELLATION COORDINATES === */
 const RADIAL_CX = 1030;
 const RADIAL_CY = 1030;
 const RADIAL_VIEW_PAD = 0;
 const RADIAL_VIEW_SIZE = 2060;

 const SKILL_NODES = [
 { id: 'intro', type: 'intro', x: RADIAL_CX, y: RADIAL_CY, rx: RADIAL_CX, ry: RADIAL_CY, gx: RADIAL_CX, gy: RADIAL_CY, label: 'Обзор: Гит', short: 'Гит', dir: 'Обзор', tier: 0, requires: [], desc: 'Стартовый хаб: отсюда расходятся 7 фундаментальных веток и 21 смысловой модуль.' }
 ];

 const SECTOR_ANGLES = {
 'Математика и логика': -90,
 'Физика': -38.5714,
 'Химия': 12.8571,
 'Биология и генетика': 64.2857,
 'Философия и общество': 115.7143,
 'Искусство': 167.1429,
 'ИИ и код': 218.5714
 };

 const BRIDGE_ANGLES = {
 'bridge_ml': -121,
 'bridge_data': -110,
 'bridge_mp': -64.2857,
 'bridge_energy': -12.8571,
 'bridge_biotech': 38.5714,
 'bridge_neuro': 90.0,
 'bridge_story': 141.4286,
 'bridge_vibecode': 192.8571
 };
 const BRIDGE_RADII_CLASSIC = { 'bridge_ml': 574, 'bridge_data': 504 };
 const BRIDGE_RADII_GROUPED = { 'bridge_ml': 756, 'bridge_data': 686 };
 const TIER_RADII = { 1: 148, 2: 248, 3: 356, 4: 462, 5: 554 };

 const TREE_MODULES = [
 { id: 'mod_m_base', dir: 'Математика и логика', slot: 0, title: 'База и алгебра', nodes: ['m1', 'm13', 'm2', 'm14', 'm3', 'm4'] },
 { id: 'mod_m_calc', dir: 'Математика и логика', slot: 1, title: 'Матанализ и ОДУ', nodes: ['m5', 'm6', 'm7', 'm11', 'm12', 'm15'] },
 { id: 'mod_m_prob', dir: 'Математика и логика', slot: 2, title: 'Вероятности и опт.', nodes: ['m9', 'm10', 'm17', 'm8', 'm16'] },

 { id: 'mod_p_mech', dir: 'Физика', slot: 0, title: 'Механика и космос', nodes: ['p1', 'p3', 'p13', 'p14', 'p16'] },
 { id: 'mod_p_elec', dir: 'Физика', slot: 1, title: 'Ток и энергетика', nodes: ['p4', 'p15', 'p5', 'p6', 'p7', 'p8'] },
 { id: 'mod_p_quan', dir: 'Физика', slot: 2, title: 'Волны и кванты', nodes: ['p2', 'p11', 'p9', 'p10', 'p12', 'p17'] },

 { id: 'mod_c_base', dir: 'Химия', slot: 0, title: 'Атом и связи', nodes: ['c1', 'c2', 'c13', 'c3', 'c15'] },
 { id: 'mod_c_phys', dir: 'Химия', slot: 1, title: 'Физхимия и энергия', nodes: ['c4', 'c5', 'c6', 'c14', 'c7', 'c16'] },
 { id: 'mod_c_org', dir: 'Химия', slot: 2, title: 'Органика и материалы', nodes: ['c8', 'c9', 'c10', 'c11', 'c12', 'c17'] },

 { id: 'mod_b_cell', dir: 'Биология и генетика', slot: 0, title: 'Клетка и энергия', nodes: ['b1', 'b2', 'b12', 'b13', 'b16'] },
 { id: 'mod_b_gene', dir: 'Биология и генетика', slot: 1, title: 'Генетика и эволюция', nodes: ['b3', 'b4', 'b5', 'b9', 'b10', 'b11'] },
 { id: 'mod_b_body', dir: 'Биология и генетика', slot: 2, title: 'Организм и мозг', nodes: ['b7', 'b8', 'b14', 'b6', 'b15'] },

 { id: 'mod_ph_mind', dir: 'Философия и общество', slot: 0, title: 'Логика и познание', nodes: ['ph1', 'ph2', 'ph12', 'ph5', 'ph8'] },
 { id: 'mod_ph_eth', dir: 'Философия и общество', slot: 1, title: 'Этика и смыслы', nodes: ['ph3', 'ph4', 'ph9', 'ph16', 'ph11'] },
 { id: 'mod_ph_soc', dir: 'Философия и общество', slot: 2, title: 'Общество и экономика', nodes: ['ph6', 'ph7', 'ph13', 'ph10', 'ph14', 'ph15'] },

 { id: 'mod_a_form', dir: 'Искусство', slot: 0, title: 'Форма, свет и цвет', nodes: ['a1', 'a11', 'a2', 'a12', 'a9'] },
 { id: 'mod_a_des', dir: 'Искусство', slot: 1, title: 'Дизайн и среда', nodes: ['a3', 'a4', 'a8', 'a10', 'a14'] },
 { id: 'mod_a_media', dir: 'Искусство', slot: 2, title: 'Медиа и нарратив', nodes: ['a5', 'a6', 'a13', 'a7', 'a15'] },

 { id: 'mod_it_sys', dir: 'ИИ и код', slot: 0, title: 'Железо и алгоритмы', nodes: ['it1', 'it13', 'it2', 'it3', 'it4'] },
 { id: 'mod_it_web', dir: 'ИИ и код', slot: 1, title: 'Веб, данные и DevOps', nodes: ['it6', 'it5', 'it11', 'it7', 'it14', 'it15', 'it16'] },
 { id: 'mod_it_ai', dir: 'ИИ и код', slot: 2, title: 'ML и нейросети', nodes: ['it17', 'it8', 'it9', 'it10', 'it12'] }
 ];

 const MODULE_LOCAL_OFFSETS = {
 5: [[-44, -22], [44, -22], [-58, 34], [0, 36], [58, 34]],
 6: [[-56, -22], [0, -26], [56, -22], [-56, 34], [0, 38], [56, 34]],
 7: [[-36, -40], [36, -40], [-64, 8], [0, 8], [64, 8], [-36, 56], [36, 56]]
 };

 const MODULE_MAP = {};
 const NODE_MODULE_MAP = {};
 const NODE_GROUPED_POS = {};
 const TREE_MODULE_PODS = [];

 TREE_MODULES.forEach(mod => {
 MODULE_MAP[mod.id] = mod;
 const base = SECTOR_ANGLES[mod.dir] || 0;
 const ang = mod.slot === 0 ? base : (mod.slot === 1 ? base - 12.8 : base + 12.8);
 const dist = mod.slot === 0 ? 305 : 580;
 const rad = ang * Math.PI / 180;
 const px = RADIAL_CX + Math.cos(rad) * dist;
 const py = RADIAL_CY + Math.sin(rad) * dist;
 const offs = MODULE_LOCAL_OFFSETS[mod.nodes.length] || MODULE_LOCAL_OFFSETS[6];
 const xs = [];
 const ys = [];
 mod.nodes.forEach((nid, i) => {
 const pt = offs[i] || [0, 0];
 const nx = px + pt[0];
 const ny = py + pt[1];
 NODE_MODULE_MAP[nid] = mod;
 NODE_GROUPED_POS[nid] = { x: nx, y: ny };
 xs.push(nx);
 ys.push(ny);
 });
 const minX = Math.min.apply(null, xs) - 32;
 const maxX = Math.max.apply(null, xs) + 32;
 const minY = Math.min.apply(null, ys) - 46;
 const maxY = Math.max.apply(null, ys) + 42;
 TREE_MODULE_PODS.push({
 id: mod.id, dir: mod.dir, title: mod.title, nodes: mod.nodes, slot: mod.slot,
 cx: px, cy: py, x: minX, y: minY, w: maxX - minX, h: maxY - minY
 });
 });

 // Place 115 core courses cleanly inside their 7 sectors (both classic rings & grouped islands)
 CORE_DIRS.forEach(dir => {
 const baseAngle = SECTOR_ANGLES[dir];
 const dirCourses = COURSES.filter(c => c.dir === dir);
 [1, 2, 3, 4, 5].forEach(tier => {
 const group = dirCourses.filter(c => c.tier === tier);
 const n = group.length;
 const spread = tier === 5
 ? (n === 1 ? 0 : (n === 2 ? 18 : 24))
 : (n === 1 ? 0 : (n === 2 ? 24 : (n === 3 ? 34 : (n === 4 ? 38 : (n === 5 ? 40 : 44)))));
 group.forEach((c, idx) => {
 const offset = n === 1 ? 0 : (-spread / 2 + (spread / (n - 1)) * idx);
 const rad = (baseAngle + offset) * Math.PI / 180;
 const r = TIER_RADII[tier] + 0;
 const rx = RADIAL_CX + Math.cos(rad) * r;
 const ry = RADIAL_CY + Math.sin(rad) * r;
 const gp = NODE_GROUPED_POS[c.nodeId] || { x: rx, y: ry };
 SKILL_NODES.push({
 id: c.nodeId, type: 'course', courseId: c.id,
 modId: (NODE_MODULE_MAP[c.nodeId] && NODE_MODULE_MAP[c.nodeId].id) || '',
 x: gp.x, y: gp.y, rx: rx, ry: ry, gx: gp.x, gy: gp.y,
 label: c.title, short: c.short, dir: c.dir, tier: c.tier,
 requires: c.requires || []
 });
 });
 });
 });

 // Place 34 unified 'Стык наук' nodes (8 primary sector anchors + 26 expandable outer ring topics)
 const allJunctions = COURSES.filter(c => c.dir === 'Стык наук');
 allJunctions.filter(c => BRIDGE_ANGLES[c.nodeId] != null).forEach(c => {
 const ang = BRIDGE_ANGLES[c.nodeId];
 const rad = ang * Math.PI / 180;
 const rClassic = TIER_RADII[5];
 const rGrouped = BRIDGE_RADII_GROUPED[c.nodeId] || 730;
 const rx = RADIAL_CX + Math.cos(rad) * rClassic;
 const ry = RADIAL_CY + Math.sin(rad) * rClassic;
 const gx = RADIAL_CX + Math.cos(rad) * rGrouped;
 const gy = RADIAL_CY + Math.sin(rad) * rGrouped;
 SKILL_NODES.push({
 id: c.nodeId, type: 'bridge', outerRing: false, courseId: c.id,
 x: gx, y: gy, rx: rx, ry: ry, gx: gx, gy: gy,
 label: c.title, short: c.short, dir: c.dir, tier: c.tier || 5,
 requires: c.requires || []
 });
 });

 const outerJunctions = allJunctions.filter(c => BRIDGE_ANGLES[c.nodeId] == null);
 outerJunctions.forEach((c, idx) => {
 const ang = (-90 + (idx + 0.5) * 360 / Math.max(1, outerJunctions.length)) * Math.PI / 180;
 const rClassic = 660;
 const rGrouped = (idx % 2 === 0) ? 842 : 888;
 const rx = RADIAL_CX + Math.cos(ang) * rClassic;
 const ry = RADIAL_CY + Math.sin(ang) * rClassic;
 const gx = RADIAL_CX + Math.cos(ang) * rGrouped;
 const gy = RADIAL_CY + Math.sin(ang) * rGrouped;
 SKILL_NODES.push({
 id: c.nodeId, type: 'bridge', outerRing: true, courseId: c.id,
 x: gx, y: gy, rx: rx, ry: ry, gx: gx, gy: gy,
 label: c.title, short: c.short, dir: c.dir, tier: c.tier || 6,
 requires: c.requires || []
 });
 });

 // Place 8 composite Mega-Goals on the outer crown ring
 const MEGA_ANGLES = {
 'mega_01': 28,
 'mega_02': -148,
 'mega_03': -48,
 'mega_04': 82,
 'mega_05': -10,
 'mega_06': 118,
 'mega_07': 168,
 'mega_08': -102
 };
 const megaCourses = COURSES.filter(c => c.dir === 'Мега-цели');
 megaCourses.forEach((c, idx) => {
 const ang = (MEGA_ANGLES[c.nodeId] != null ? MEGA_ANGLES[c.nodeId] : (-90 + idx * 45)) * Math.PI / 180;
 const rClassic = 742;
 const rGrouped = 952;
 const rGroupedCompact = 824;
 const rx = RADIAL_CX + Math.cos(ang) * rClassic;
 const ry = RADIAL_CY + Math.sin(ang) * rClassic;
 const gx = RADIAL_CX + Math.cos(ang) * rGrouped;
 const gy = RADIAL_CY + Math.sin(ang) * rGrouped;
 const gcx = RADIAL_CX + Math.cos(ang) * rGroupedCompact;
 const gcy = RADIAL_CY + Math.sin(ang) * rGroupedCompact;
 SKILL_NODES.push({
 id: c.nodeId, type: 'mega', courseId: c.id,
 x: gcx, y: gcy, rx: rx, ry: ry, gx: gx, gy: gy, gcx: gcx, gcy: gcy,
 label: c.title, short: c.short, dir: c.dir, tier: 7,
 requires: c.requires || []
 });
 });

 const NODE_MAP = {};
 SKILL_NODES.forEach((n, idx) => { n._idx = idx; NODE_MAP[n.id] = n; });

 const QUICK_GOALS = [
 'bridge_ml', 'bridge_data', 'bridge_vibecode', 'bridge_story', 'bridge_energy', 'bridge_biotech', 'bridge_mp', 'bridge_neuro',
 'mega_01', 'mega_02', 'mega_03', 'mega_04', 'mega_05', 'mega_06', 'mega_07', 'mega_08'
 ];
 const FRESH_IDS = [801, 33, 806, 108, 709, 14];
 const DEFAULT_SCENE_DUR = 9;
 const RING_CIRCUMFERENCE = 87.96;

 function getNode(id) { return NODE_MAP[id] || null; }
 function isNodeDone(n) {
 if (!n) return false;
 if (n.type === 'intro') return state.introDone;
 return state.completed.includes(n.courseId);
 }

 // Topological DAG path builder: collects all required ancestors + target sorted strictly by depth
 function collectPathIds(targetId) {
 if (!targetId || !NODE_MAP[targetId]) return [];
 const anc = new Set();
 function visit(id) {
 if (anc.has(id) || !NODE_MAP[id]) return;
 anc.add(id);
 (NODE_MAP[id].requires || []).forEach(visit);
 }
 visit(targetId);
 const depth = { intro: 0 };
 function getDepth(id) {
 if (depth[id] !== undefined) return depth[id];
 const reqs = NODE_MAP[id].requires || [];
 const d = reqs.length ? 1 + Math.max.apply(null, reqs.map(getDepth)) : 1;
 depth[id] = d;
 return d;
 }
 anc.forEach(getDepth);
 return Array.from(anc).sort((a, b) => (depth[a] - depth[b]) || (NODE_MAP[a]._idx - NODE_MAP[b]._idx));
 }

 function getUnlocks(nodeId) {
 return SKILL_NODES.filter(n => (n.requires || []).includes(nodeId));
 }

 function readStorage(key, fallback) {
 try { const raw = localStorage.getItem(key); return raw === null ? fallback : raw; } catch (e) { return fallback; }
 }
 function readStorageJSON(key, fallback) {
 try { const raw = localStorage.getItem(key); if (!raw) return fallback; const p = JSON.parse(raw); return p === null ? fallback : p; } catch (e) { return fallback; }
 }
 function readFirstArray(keys) {
 for (let i = 0; i < keys.length; i++) {
 const val = readStorageJSON(keys[i], null);
 if (Array.isArray(val)) return val;
 }
 return [];
 }
 function writeStorage(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
 function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
 function clampNum(v, lo, hi, fb) { const n = Number(v); return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : fb; }
 function todayKey() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
 function computeStreak() {
 const today = todayKey();
 const last = readStorage('v231_last_visit', '');
 let days = clampNum(readStorage('v231_streak_days', '1'), 1, 9999, 1);
 if (!last) { writeStorage('v231_last_visit', today); writeStorage('v231_streak_days', '1'); return 1; }
 if (last !== today) {
 const [ty, tm, td] = today.split('-').map(Number);
 const [ly, lm, ld] = last.split('-').map(Number);
 const diff = Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(ly, lm - 1, ld)) / 86400000);
 days = diff === 1 ? days + 1 : 1;
 writeStorage('v231_last_visit', today); writeStorage('v231_streak_days', String(days));
 }
 return days;
 }

 const SKIN_ASSET_ALIASES = { physicist: 'engineer', architect: 'dev' };
 function isValidSkinId(id) {
 return typeof id === 'string' && Boolean(SKIN_ASSETS[id] || SKIN_ASSET_ALIASES[id]);
 }
 const validCourseIds = new Set(COURSES.map(c => c.id));
 const migratedCompleted = readFirstArray(['v231_done', 'v229_done', 'v229_completed']);
 const migratedBookmarks = readFirstArray(['v231_bm', 'v229_bm', 'v229_bookmarks']);
 const migratedFriends = readFirstArray(['v231_friends', 'v229_friends']);
 const migratedChat = readFirstArray(['v231_chat', 'v229_chat']);
 const initialSkinRaw = readStorage('v231_skin', 'explorer');
 const savedGoalRaw = readStorage('v236_goal', readStorage('v232_goal', 'bridge_ml'));

 const state = {
 tab: 'home',
 treeMode: 'graph',
 activeSector: '',
 treeGrouped: readStorage('v24_tree_grouped', '0') === '1',
 treeCleanEdges: readStorage('v249_tree_clean_edges', '1') !== '0',
 treeShowAllJunctions: readStorage('v251_tree_show_all_junctions', readStorage('v249_tree_show_combos', '0')) === '1',
 treeShowMegas: readStorage('v250_tree_show_megas', '0') === '1',
 dir: 'Все',
 subjectModeDir: '',
 query: '',
 onlyBookmarks: false,
 hideDoneOnHome: false,
 goalId: NODE_MAP[savedGoalRaw] ? savedGoalRaw : 'bridge_ml',
 completed: Array.from(new Set(migratedCompleted.filter(x => Number.isInteger(x) && validCourseIds.has(x)))),
 bookmarks: Array.from(new Set(migratedBookmarks.filter(x => Number.isInteger(x) && validCourseIds.has(x)))),
 introDone: readStorage('v231_intro_done', '0') === '1',
 blitzDone: clampNum(readStorage('v231_blitz_done', '0'), 0, 9999, 0),
 quizBest: readStorageJSON('v231_quiz_best', {}),
 streakDays: computeStreak(),
 skin: isValidSkinId(initialSkinRaw) ? initialSkinRaw : 'explorer',
 previewSkin: isValidSkinId(initialSkinRaw) ? initialSkinRaw : 'explorer',
 friends: migratedFriends.filter(f => f && typeof f.name === 'string' && f.name.trim().length > 0),
 chat: migratedChat.filter(m => m && typeof m.text === 'string' && m.text.trim().length > 0),
 audioMode: readStorage('v230_audio_mode', 'auto') === 'tts' ? 'tts' : 'auto',
 voiceName: readStorage('v230_voice_name', ''),
 ttsPitch: clampNum(readStorage('v230_tts_pitch', '1.06'), 0.85, 1.20, 1.06),
 ttsRate: clampNum(readStorage('v230_tts_rate', '1.06'), 0.88, 1.24, 1.06),
 resetArmed: false
 };

 function saveState() {
 writeStorage('v236_goal', state.goalId || '');
 writeStorage('v232_goal', state.goalId || '');
 writeStorage('v231_done', JSON.stringify(state.completed));
 writeStorage('v231_bm', JSON.stringify(state.bookmarks));
 writeStorage('v231_intro_done', state.introDone ? '1' : '0');
 writeStorage('v231_blitz_done', String(state.blitzDone));
 writeStorage('v231_quiz_best', JSON.stringify(state.quizBest));
 writeStorage('v231_skin', state.skin);
 writeStorage('v231_friends', JSON.stringify(state.friends));
 writeStorage('v231_chat', JSON.stringify(state.chat));
 writeStorage('v230_audio_mode', state.audioMode);
 writeStorage('v230_voice_name', state.voiceName);
 writeStorage('v230_tts_pitch', String(state.ttsPitch));
 writeStorage('v230_tts_rate', String(state.ttsRate));
 }

 function calcXP() { return (state.introDone ? 100 : 0) + state.completed.length * 150 + state.blitzDone * 50; }
 function fmtTime(sec) { const s = Math.max(0, Math.floor(sec || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
 function skinAsset(id) {
 const key = SKIN_ASSET_ALIASES[id] || id;
 return SKIN_ASSETS[key] || SKIN_ASSETS.classic;
 }
 function courseDirBg(dir) { return (DIR_META[dir] || DIR_META['Обзор']).nodeBg; }
 function countDirQuizzes(dir) { return COURSES.filter(c => c.dir === dir).reduce((a, c) => a + ((c.quizzes && c.quizzes.length) || 0), 0); }

 let toastTimer = null;
 function showToast(msg) {
 const el = document.getElementById('toast');
 if (!el) return;
 el.textContent = msg;
 el.classList.add('show');
 clearTimeout(toastTimer);
 toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
 }

 /* THEME */
 const savedTheme = readStorage('v233_theme', 'light');
 if (savedTheme === 'dark') document.body.classList.add('dark-theme');
 function syncThemeIcon() {
 const btn = document.getElementById('theme-toggle-btn');
 if (btn) btn.textContent = document.body.classList.contains('dark-theme') ? '☀' : '☾';
 }
 function toggleTheme() {
 document.body.classList.toggle('dark-theme');
 writeStorage('v233_theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
 syncThemeIcon();
 showToast(document.body.classList.contains('dark-theme') ? 'Тёмная тема' : 'Светлая тема');
 }

 function applySkinToDOM() {
 const asset = skinAsset(state.skin);
 ['topbar-avatar-img', 'ring-avatar-img'].forEach(id => { const el = document.getElementById(id); if (el) el.src = asset.avatar; });
 ['hero-mascot-img', 'quiz-hero-mascot', 'vp-mascot-img', 'quiz-mascot-img'].forEach(id => { const el = document.getElementById(id); if (el) el.src = asset.full; });
 }

 function updateProgressBadgesStep1() {
 const done = state.completed.length;
 const total = COURSES.length;
 const sEl = document.getElementById('top-streak');
 const xEl = document.getElementById('top-xp');
 if (sEl) sEl.textContent = state.streakDays + ' дн.';
 if (xEl) xEl.textContent = calcXP() + ' XP';
 const ring = document.getElementById('top-ring-fg');
 if (ring) ring.style.strokeDashoffset = String((RING_CIRCUMFERENCE * (1 - done / total)).toFixed(2));
 const bmC = document.getElementById('bm-count');
 if (bmC) bmC.textContent = String(state.bookmarks.length);
 }

 function switchTab(tab) {
 if (!['home', 'tree', 'quizzes', 'glossary', 'profile'].includes(tab)) return;
 state.tab = tab;
 document.querySelectorAll('.tab-pane').forEach(el => el.classList.toggle('active', el.id === 'tab-' + tab));
 document.querySelectorAll('.nav-btn').forEach(el => el.classList.toggle('active', el.dataset.tab === tab));
 const scroller = document.getElementById('main-scroll');
 if (scroller) scroller.scrollTop = 0;
 if (tab === 'home') renderHome();
 if (tab === 'tree') {
 setTreeMode(state.treeMode, true);
 if (state.treeMode === 'graph') requestAnimationFrame(window.fitGoalPath || fitRadialView);
 }
 if (tab === 'quizzes') renderQuizzesTab();
 if (tab === 'glossary') renderGlossary();
 if (tab === 'profile') renderProfile();
 }

 function openTreeListMode() { state.treeMode = 'list'; switchTab('tree'); }
 function setTreeMode(mode, skipFit) {
 state.treeMode = mode === 'list' ? 'list' : 'graph';
 document.getElementById('seg-graph-btn').classList.toggle('active', state.treeMode === 'graph');
 document.getElementById('seg-list-btn').classList.toggle('active', state.treeMode === 'list');
 document.getElementById('tree-graph-view').classList.toggle('hidden', state.treeMode !== 'graph');
 document.getElementById('tree-list-view').classList.toggle('hidden', state.treeMode !== 'list');
 if (state.treeMode === 'graph') {
 renderSectorStrip();
 renderRadialTree();
 if (!skipFit) requestAnimationFrame(window.fitGoalPath || fitRadialView);
 } else {
 renderFilters();
 renderCourses();
 }
 }

 /* GOAL & HOME */
 function setGoalByIdxStep1(i) {
 const n = SKILL_NODES[i];
 if (!n) return;
 state.goalId = n.id;
 saveState();
 showToast('Цель: «' + n.label + '»');
 closeDirSheet();
 if (state.tab === 'home') renderHome();
 if (state.tab === 'tree') renderRadialTree();
 }
 function selectQuickGoalIdx(i) {
 const gid = QUICK_GOALS[i];
 if (!gid || !NODE_MAP[gid]) return;
 state.goalId = gid;
 saveState();
 showToast('Маршрут к «' + NODE_MAP[gid].label + '»');
 renderHome();
 }
 function clearGoal() {
 state.goalId = '';
 saveState();
 if (state.tab === 'tree') renderRadialTree();
 if (state.tab === 'home') renderHome();
 showToast('Цель сброшена');
 }
 function toggleHideDone() {
 state.hideDoneOnHome = !state.hideDoneOnHome;
 renderHome();
 }
 function onHeroCta() {
 const goalId = state.goalId || 'bridge_ml';
 const pathIds = collectPathIds(goalId);
 const nextId = pathIds.find(id => !isNodeDone(getNode(id)));
 if (nextId) {
 const nd = getNode(nextId);
 if (nd.type === 'intro') openIntro();
 else openCourse(nd.courseId);
 } else {
 switchTab('tree');
 }
 }

 function renderHomeStep1() {
 applySkinToDOM();
 updateProgressBadges();
 const goalId = state.goalId || 'bridge_ml';
 const goalNode = getNode(goalId);
 const pathIds = collectPathIds(goalId);
 const doneCnt = pathIds.filter(id => isNodeDone(getNode(id))).length;

 document.getElementById('hero-badge').textContent = 'Активная цель • ' + doneCnt + '/' + pathIds.length;
 document.getElementById('hero-title').textContent = goalNode ? goalNode.label : 'Привет! Я Гит';
 document.getElementById('hero-sub').textContent = doneCnt >= pathIds.length
 ? 'Весь маршрут закрыт! Выбирай новую цель на графе.'
 : 'Осталось ' + (pathIds.length - doneCnt) + ' шагов по точной цепочке зависимостей.';
 document.getElementById('hero-cta-text').textContent = doneCnt >= pathIds.length ? 'Выбрать новую цель' : 'Продолжить путь';
 document.getElementById('home-path-title').textContent = 'Твой путь к цели';

 document.getElementById('home-goal-chips').innerHTML = QUICK_GOALS.map((gid, i) => {
 const gn = getNode(gid);
 if (!gn) return '';
 const act = goalId === gid;
 const isMega = gn.type === 'mega';
 return '<button class="goal-quick-chip ' + (isMega ? 'mega-chip ' : '') + (act ? 'active' : '') + '" type="button" onclick="selectQuickGoalIdx(' + i + ')">' +
 (isMega ? '✦ ' : (act ? '★ ' : '☆ ')) + esc(gn.short) + '</button>';
 }).join('');

 const hdBtn = document.getElementById('hide-done-btn');
 if (hdBtn) hdBtn.classList.toggle('active', state.hideDoneOnHome);
 const visibleIds = state.hideDoneOnHome ? pathIds.filter(id => !isNodeDone(getNode(id)) || id === goalId) : pathIds;
 document.getElementById('home-path-meta').textContent = 'Пройдено ' + doneCnt + ' из ' + pathIds.length + ' шагов';
 renderGoalTrackMap(visibleIds, pathIds);

 document.getElementById('home-fresh').innerHTML = FRESH_IDS.map(id => {
 const c = COURSES.find(x => x.id === id);
 if (!c) return '';
 const m = DIR_META[c.dir] || DIR_META['Обзор'];
 const isBm = state.bookmarks.includes(c.id);
 const isDone = state.completed.includes(c.id);
 return (
 '<div class="fresh-card" onclick="openCourse(' + c.id + ')">' +
 '<div class="fresh-top">' +
 '<div class="dir-squircle" style="background:' + m.nodeBg + '">' + m.icon + '</div>' +
 '<button class="icon-btn ' + (isBm ? 'bookmarked' : '') + '" type="button" onclick="toggleBookmarkById(' + c.id + ', event)" aria-label="Закладка">' + (isBm ? ICONS.bookmarkFill : ICONS.bookmark) + '</button>' +
 '</div>' +
 '<div class="fresh-title">' + esc(c.title) + '</div>' +
 '<div class="fresh-meta">' + esc(c.tag) + ' • ' + fmtTime(c.scenes.length * (c.sceneDur || DEFAULT_SCENE_DUR)) + (isDone ? ' • ✓' : '') + '</div>' +
 '</div>'
 );
 }).join('');
 }

 function drawTrackPath() {
 const host = document.getElementById('track-map');
 const pathEl = document.getElementById('track-path-el');
 const svgEl = document.getElementById('track-svg-el');
 if (!host || !pathEl || !svgEl) return;
 const nodes = host.querySelectorAll('.node-circle');
 if (nodes.length < 2) return;
 const hr = host.getBoundingClientRect();
 if (!hr.width || !hr.height) return;
 svgEl.setAttribute('viewBox', '0 0 ' + Math.round(hr.width) + ' ' + Math.round(hr.height));
 const pts = Array.from(nodes).map(el => {
 const r = el.getBoundingClientRect();
 return { x: r.left - hr.left + r.width / 2, y: r.top - hr.top + r.height / 2 };
 });
 let d = 'M ' + pts[0].x.toFixed(1) + ' ' + pts[0].y.toFixed(1);
 for (let i = 1; i < pts.length; i++) {
 const p0 = pts[i - 1], p1 = pts[i], cy = (p0.y + p1.y) / 2;
 d += ' C ' + p0.x.toFixed(1) + ' ' + cy.toFixed(1) + ', ' + p1.x.toFixed(1) + ' ' + cy.toFixed(1) + ', ' + p1.x.toFixed(1) + ' ' + p1.y.toFixed(1);
 }
 pathEl.setAttribute('d', d);
 }

 function renderGoalTrackMap(visibleIds, fullIds) {
 const host = document.getElementById('track-map');
 if (!host) return;
 const posClasses = ['pos-0', 'pos-1', 'pos-2', 'pos-3', 'pos-4'];
 let firstActiveFound = false;

 const rowsHtml = visibleIds.map((nid, visIdx) => {
 const nd = getNode(nid);
 if (!nd) return '';
 const stepNum = fullIds.indexOf(nid) + 1;
 const m = DIR_META[nd.dir] || DIR_META['Стык наук'];
 const done = isNodeDone(nd);
 const isCurrent = !done && !firstActiveFound;
 if (isCurrent) firstActiveFound = true;
 const pos = posClasses[visIdx % posClasses.length];
 const clickJs = nd.type === 'intro' ? 'openIntro()' : ('openCourse(' + nd.courseId + ')');
 const c = nd.type === 'intro' ? INTRO_COURSE : COURSES.find(x => x.id === nd.courseId);
 const meta = (c ? esc(c.tag || 'Старт') : '') + ' • ' + fmtTime((c ? c.scenes.length * (c.sceneDur || DEFAULT_SCENE_DUR) : 4 * DEFAULT_SCENE_DUR));
 return (
 '<button class="track-node-row ' + pos + '" type="button" onclick="' + clickJs + '">' +
 '<div class="node-circle-wrap">' +
 (isCurrent ? '<div class="node-pulse"></div><div class="node-tooltip">Следующий шаг</div>' : '') +
 '<div class="node-circle ' + (done ? 'done' : '') + '" style="--node-bg:' + m.nodeBg + ';--node-dark:' + m.nodeDark + ';">' +
 (done ? ICONS.check : m.icon) +
 '</div>' +
 '</div>' +
 '<div class="node-info">' +
 '<div class="node-num">' + (nd.id === state.goalId ? ((nd.type === 'mega' ? '✦ ' : (nd.type === 'bridge' ? '★ ' : '')) + 'ФИНАЛ ЦЕЛИ') : ('ШАГ ' + String(stepNum).padStart(2, '0') + ' • ' + esc(m.short))) + '</div>' +
 '<div class="node-title">' + esc(nd.label) + '</div>' +
 '<div class="node-meta"><span>' + meta + '</span></div>' +
 '</div>' +
 '</button>'
 );
 }).join('');

 host.innerHTML =
 '<svg id="track-svg-el" class="track-svg" viewBox="0 0 380 460" aria-hidden="true">' +
 '<path id="track-path-el" d="" fill="none" stroke="#CFD6C8" stroke-width="5" stroke-dasharray="9 9" stroke-linecap="round"/>' +
 '</svg>' + rowsHtml;
 requestAnimationFrame(drawTrackPath);
 }

 /* === INTERACTIVE RADIAL CONSTELLATION (Pan + Wheel + 2-Finger Pinch Zoom) === */
 const radialView = { tx: 0, ty: 0, scale: 0.28, minScale: 0.16, maxScale: 1.85 };
 const activePtrs = new Map();
 let rDrag = false, rMoved = false, rSX = 0, rSY = 0, rOTX = 0, rOTY = 0;
 let pinchStartDist = 0, pinchStartScale = 1, pinchMidX = 0, pinchMidY = 0, pinchOTX = 0, pinchOTY = 0;

 function isMegaVisible() {
 const gn = getNode(state.goalId);
 return !!state.treeShowMegas || Boolean(gn && gn.type === 'mega');
 }
 function isOuterJunctionsVisible() {
 const gn = getNode(state.goalId);
 return !!state.treeShowAllJunctions || Boolean(gn && gn.outerRing);
 }
 function isNodeShownOnTree(n, pathSet) {
 if (!n) return false;
 if (n.type === 'mega') return isMegaVisible() || (pathSet && pathSet.has(n.id));
 if (n.outerRing) return isOuterJunctionsVisible() || (pathSet && pathSet.has(n.id));
 return true;
 }
 function syncTreeCoords() {
 const grouped = !!state.treeGrouped;
 const outerOn = isOuterJunctionsVisible() || Boolean(state.goalId && collectPathIds(state.goalId).some(id => { const nd = getNode(id); return nd && nd.outerRing; }));
 SKILL_NODES.forEach(n => {
 if (n.type === 'mega' && grouped) {
 n.x = outerOn ? n.gx : n.gcx;
 n.y = outerOn ? n.gy : n.gcy;
 } else {
 n.x = grouped ? n.gx : n.rx;
 n.y = grouped ? n.gy : n.ry;
 }
 });
 }
 function renderTreeViewBar() {
 const host = document.getElementById('tree-view-bar');
 if (!host) return;
 const showAllJ = isOuterJunctionsVisible();
 const showM = isMegaVisible();
 const totalJ = SKILL_NODES.filter(n => n.type === 'bridge').length;
 const totalM = SKILL_NODES.filter(n => n.type === 'mega').length;
 host.innerHTML =
 '<button class="tree-toggle-chip ' + (state.treeGrouped ? 'active' : '') + '" type="button" onclick="toggleTreeGrouped()">' +
 (state.treeGrouped ? '✓ ' : '') + 'Модули (21)</button>' +
 '<button class="tree-toggle-chip ' + (state.treeCleanEdges ? 'active' : '') + '" type="button" onclick="toggleTreeCleanEdges()">' +
 (state.treeCleanEdges ? '✓ ' : '') + 'Чистые связи</button>' +
 '<button class="tree-toggle-chip junction-toggle ' + (showAllJ ? 'active' : '') + '" type="button" onclick="toggleTreeShowAllJunctions()">' +
 (showAllJ ? '✓ ' : '★ ') + 'Все стыки (' + totalJ + ')</button>' +
 '<button class="tree-toggle-chip mega-toggle ' + (showM ? 'active' : '') + '" type="button" onclick="toggleTreeShowMegas()">' +
 (showM ? '✓ ' : '✦ ') + 'Мега-цели (' + totalM + ')</button>';
 }
 function toggleTreeShowMegas() {
 state.treeShowMegas = !state.treeShowMegas;
 writeStorage('v250_tree_show_megas', state.treeShowMegas ? '1' : '0');
 renderRadialTree();
 requestAnimationFrame(window.fitGoalPath || fitRadialView);
 showToast(state.treeShowMegas ? 'Корона мега-целей (8) открыта' : 'Мега-цели скрыты на карте');
 }
 function toggleTreeGrouped() {
 state.treeGrouped = !state.treeGrouped;
 writeStorage('v24_tree_grouped', state.treeGrouped ? '1' : '0');
 renderRadialTree();
 requestAnimationFrame(window.fitGoalPath || fitRadialView);
 showToast(state.treeGrouped ? 'Режим: смысловые островки' : 'Режим: классические кольца');
 }
 function toggleTreeCleanEdges() {
 state.treeCleanEdges = !state.treeCleanEdges;
 writeStorage('v249_tree_clean_edges', state.treeCleanEdges ? '1' : '0');
 renderRadialTree();
 showToast(state.treeCleanEdges ? 'Фоновые связи скрыты' : 'Показаны все связи DAG');
 }
 function toggleTreeShowAllJunctions() {
 state.treeShowAllJunctions = !state.treeShowAllJunctions;
 writeStorage('v251_tree_show_all_junctions', state.treeShowAllJunctions ? '1' : '0');
 renderRadialTree();
 requestAnimationFrame(window.fitGoalPath || fitRadialView);
 showToast(state.treeShowAllJunctions ? 'Показаны все 34 темы на стыке' : 'Показаны 8 ключевых тем на стыке');
 }

 let radialRafId = 0;
 function applyRadialTransform() {
 if (radialRafId) return;
 radialRafId = requestAnimationFrame(() => {
 radialRafId = 0;
 const stage = document.getElementById('radial-stage');
 if (!stage) return;
 stage.classList.toggle('far', radialView.scale < 0.48);
 stage.classList.toggle('grouped-mode', !!state.treeGrouped);
 stage.style.transform = 'translate3d(' + radialView.tx.toFixed(1) + 'px, ' + radialView.ty.toFixed(1) + 'px, 0) scale(' + radialView.scale.toFixed(3) + ')';
 });
 }
 function fitRadialView() {
 state.activeSector = '';
 renderSectorStrip();
 if (state.treeCleanEdges) renderRadialTree();
 const vpEl = document.getElementById('radial-viewport');
 if (!vpEl) return;
 const r = vpEl.getBoundingClientRect();
 if (!r.width || !r.height) return;
 const showAllJ = isOuterJunctionsVisible();
 const showM = isMegaVisible();
 const span = state.treeGrouped
 ? ((showAllJ && showM) ? 2020 : (showAllJ ? 1860 : (showM ? 1740 : 1560)))
 : (showM ? 1580 : (showAllJ ? 1420 : 1220));
 const s = Math.min(r.width / span, r.height / span) * 0.96;
 radialView.scale = Math.max(radialView.minScale, Math.min(0.85, s));
 radialView.tx = r.width / 2 - (RADIAL_CX + RADIAL_VIEW_PAD) * radialView.scale;
 radialView.ty = r.height / 2 - (RADIAL_CY + RADIAL_VIEW_PAD) * radialView.scale;
 applyRadialTransform();
 }
 function focusSectorIdx(i) {
 const dir = CORE_DIRS[i];
 if (!dir) { fitRadialView(); return; }
 state.activeSector = dir;
 renderSectorStrip();
 if (state.treeCleanEdges) renderRadialTree();
 const vpEl = document.getElementById('radial-viewport');
 if (!vpEl) return;
 const r = vpEl.getBoundingClientRect();
 const rad = SECTOR_ANGLES[dir] * Math.PI / 180;
 const dist = state.treeGrouped ? 455 : 340;
 const frame = state.treeGrouped ? 600 : 470;
 const targetX = RADIAL_CX + Math.cos(rad) * dist;
 const targetY = RADIAL_CY + Math.sin(rad) * dist;
 radialView.scale = Math.max(0.56, Math.min(1.05, Math.min(r.width, r.height) / frame));
 radialView.tx = r.width / 2 - (targetX + RADIAL_VIEW_PAD) * radialView.scale;
 radialView.ty = r.height / 2 - (targetY + RADIAL_VIEW_PAD) * radialView.scale;
 applyRadialTransform();
 }
 function openModuleFromTree(modId) {
 if (rMoved) return;
 openModuleSheet(modId);
 }
 function openModuleSheet(modId) {
 const mod = MODULE_MAP[modId];
 if (!mod) return;
 currentSheetDir = mod.dir;
 const m = DIR_META[mod.dir] || DIR_META['Обзор'];
 const list = mod.nodes.map(nid => {
 const nd = getNode(nid);
 return nd ? COURSES.find(c => c.id === nd.courseId) : null;
 }).filter(Boolean);
 const doneCnt = list.filter(c => state.completed.includes(c.id)).length;
 const leftCnt = Math.max(0, list.length - doneCnt);
 const pct = Math.round((doneCnt / Math.max(1, list.length)) * 100);
 document.getElementById('sheet-title').textContent = mod.title;
 document.getElementById('sheet-body').innerHTML =
 '<div class="module-sheet-meta">' +
 '<span class="tiny-badge" style="background:' + m.nodeBg + '22;color:' + m.nodeBg + ';">' + esc(m.short) + '</span>' +
 '<span class="module-sheet-cnt">' + doneCnt + ' из ' + list.length + ' тем (' + pct + '%)</span>' +
 '</div>' +
 '<div class="module-sheet-bar"><div class="module-sheet-bar-fill" style="width:' + pct + '%;background:' + (leftCnt === 0 ? 'var(--ok)' : m.nodeBg) + ';"></div></div>' +
 (leftCnt > 0
 ? '<button class="btn-primary" style="width:100%;margin-bottom:12px;" type="button" onclick="closeDirSheet(); startModuleChain(\'' + mod.id + '\')">Пройти модуль подряд (осталось ' + leftCnt + ')</button>'
 : '<div class="module-sheet-done">✓ Все темы модуля пройдены!</div>') +
 '<div class="course-list">' + list.map(c => courseCardHtml(c)).join('') + '</div>';
 document.getElementById('track-sheet').classList.remove('hidden');
 }
 function zoomRadial(delta) {
 const vpEl = document.getElementById('radial-viewport');
 if (!vpEl) return;
 const r = vpEl.getBoundingClientRect();
 const cx = r.width / 2, cy = r.height / 2;
 const prev = radialView.scale;
 const next = Math.max(radialView.minScale, Math.min(radialView.maxScale, prev + delta));
 const ratio = next / prev;
 radialView.tx = cx - (cx - radialView.tx) * ratio;
 radialView.ty = cy - (cy - radialView.ty) * ratio;
 radialView.scale = next;
 applyRadialTransform();
 }
 function initRadialPan() {
 const vpEl = document.getElementById('radial-viewport');
 if (!vpEl || vpEl.dataset.panInit === '1') return;
 vpEl.dataset.panInit = '1';

 vpEl.addEventListener('pointerdown', (e) => {
 if (e.target && e.target.closest && e.target.closest('.tree-controls')) return;
 activePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
 if (activePtrs.size === 1) {
 rDrag = true; rMoved = false;
 rSX = e.clientX; rSY = e.clientY;
 rOTX = radialView.tx; rOTY = radialView.ty;
 } else if (activePtrs.size === 2) {
 rDrag = false; rMoved = true;
 const pts = Array.from(activePtrs.values());
 pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
 pinchStartScale = radialView.scale;
 const rect = vpEl.getBoundingClientRect();
 pinchMidX = (pts[0].x + pts[1].x) / 2 - rect.left;
 pinchMidY = (pts[0].y + pts[1].y) / 2 - rect.top;
 pinchOTX = radialView.tx;
 pinchOTY = radialView.ty;
 }
 });

 window.addEventListener('pointermove', (e) => {
 if (!activePtrs.has(e.pointerId)) return;
 activePtrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
 if (activePtrs.size === 2) {
 const pts = Array.from(activePtrs.values());
 const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
 const next = Math.max(radialView.minScale, Math.min(radialView.maxScale, pinchStartScale * (dist / pinchStartDist)));
 const ratio = next / pinchStartScale;
 radialView.tx = pinchMidX - (pinchMidX - pinchOTX) * ratio;
 radialView.ty = pinchMidY - (pinchMidY - pinchOTY) * ratio;
 radialView.scale = next;
 applyRadialTransform();
 } else if (rDrag && activePtrs.size === 1) {
 const dx = e.clientX - rSX, dy = e.clientY - rSY;
 if (Math.abs(dx) > 5 || Math.abs(dy) > 5) rMoved = true;
 radialView.tx = rOTX + dx;
 radialView.ty = rOTY + dy;
 applyRadialTransform();
 }
 });

 function onPtrEnd(e) {
 activePtrs.delete(e.pointerId);
 if (activePtrs.size === 0) {
 rDrag = false;
 setTimeout(() => { rMoved = false; }, 40);
 }
 }
 window.addEventListener('pointerup', onPtrEnd);
 window.addEventListener('pointercancel', onPtrEnd);

 vpEl.addEventListener('wheel', (e) => {
 e.preventDefault();
 zoomRadial(e.deltaY < 0 ? 0.14 : -0.14);
 }, { passive: false });
 }

 function renderSectorStrip() {
 const host = document.getElementById('sector-strip');
 if (!host) return;
 const allBtn = '<button class="sector-chip ' + (!state.activeSector ? 'active' : '') + '" type="button" onclick="fitRadialView()">Всё дерево</button>';
 const items = CORE_DIRS.map((dir, i) => {
 const m = DIR_META[dir];
 const dc = COURSES.filter(c => c.dir === dir);
 const dn = dc.filter(c => state.completed.includes(c.id)).length;
 return '<button class="sector-chip ' + (state.activeSector === dir ? 'active' : '') + '" type="button" onclick="focusSectorIdx(' + i + ')">' +
 '<span class="sector-dot" style="background:' + m.nodeBg + '"></span>' +
 '<span>' + esc(m.short) + ' ' + dn + '/' + dc.length + '</span>' +
 '</button>';
 }).join('');
 host.innerHTML = allBtn + items;
 }

 function openRadialNodeIdx(idx) {
 if (rMoved) return;
 openSkillNodeSheet(idx);
 }
 function openSectorListIdx(i) {
 if (rMoved) return;
 const dir = CORE_DIRS[i];
 if (dir) openDirSheet(dir);
 }

 function buildSectorSlicePath(cx, cy, rInner, rOuter, a1Deg, a2Deg) {
 const a1 = a1Deg * Math.PI / 180;
 const a2 = a2Deg * Math.PI / 180;
 const x1 = cx + Math.cos(a1) * rOuter, y1 = cy + Math.sin(a1) * rOuter;
 const x2 = cx + Math.cos(a2) * rOuter, y2 = cy + Math.sin(a2) * rOuter;
 const x3 = cx + Math.cos(a2) * rInner, y3 = cy + Math.sin(a2) * rInner;
 const x4 = cx + Math.cos(a1) * rInner, y4 = cy + Math.sin(a1) * rInner;
 return 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
 ' A ' + rOuter + ' ' + rOuter + ' 0 0 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
 ' L ' + x3.toFixed(1) + ' ' + y3.toFixed(1) +
 ' A ' + rInner + ' ' + rInner + ' 0 0 0 ' + x4.toFixed(1) + ' ' + y4.toFixed(1) + ' Z';
 }

 function renderRadialTreeStep1() {
 initRadialPan();
 syncTreeCoords();
 renderTreeViewBar();
 const svg = document.getElementById('radial-tree-svg');
 if (!svg) return;
 const cx = RADIAL_CX, cy = RADIAL_CY;
 const grouped = !!state.treeGrouped;
 const cleanEdges = !!state.treeCleanEdges;
 const showAllJ = isOuterJunctionsVisible();
 const showMegas = isMegaVisible();

 const pathSet = new Set(state.goalId ? collectPathIds(state.goalId) : []);
 const hasGoal = pathSet.size > 0;
 const activeSector = state.activeSector || '';

 let bgHtml = '';
 let podsHtml = '';

 if (grouped) {
 const slices = CORE_DIRS.map(dir => {
 const m = DIR_META[dir];
 const base = SECTOR_ANGLES[dir];
 const half = 360 / 14;
 const dPath = buildSectorSlicePath(cx, cy, 52, 688, base - half, base + half);
 const isFocus = activeSector && activeSector === dir;
 const isFaded = activeSector && activeSector !== dir;
 return '<path class="sector-slice' + (isFocus ? ' focused' : '') + (isFaded ? ' faded' : '') + '" d="' + dPath + '" fill="' + m.nodeBg + '" stroke="' + m.nodeBg + '"/>';
 }).join('');
 const outerInPath = hasGoal && Array.from(pathSet).some(id => { const nd = getNode(id); return nd && nd.outerRing; });
 const megaRingR = (showAllJ || outerInPath) ? 952 : 824;
 const guideRings = '<circle class="radial-ring" cx="' + cx + '" cy="' + cy + '" r="688"/>' +
 ((showAllJ || outerInPath) ? '<circle class="radial-ring radial-ring-outer" cx="' + cx + '" cy="' + cy + '" r="865"/>' : '') +
 (showMegas ? '<circle class="radial-ring radial-ring-mega" cx="' + cx + '" cy="' + cy + '" r="' + megaRingR + '"/>' : '');
 const spokes = CORE_DIRS.map(dir => {
 const mid = (SECTOR_ANGLES[dir] - 25.7143) * Math.PI / 180;
 const rEnd = (showAllJ || outerInPath) ? 895 : 705;
 const x2 = cx + Math.cos(mid) * rEnd, y2 = cy + Math.sin(mid) * rEnd;
 return '<line class="sector-wedge" x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
 }).join('');
 bgHtml = slices + guideRings + spokes;

 podsHtml = TREE_MODULE_PODS.map(pod => {
 const m = DIR_META[pod.dir] || DIR_META['Обзор'];
 const doneCnt = pod.nodes.filter(nid => isNodeDone(getNode(nid))).length;
 const allDone = doneCnt === pod.nodes.length;
 const hasRoute = hasGoal && pod.nodes.some(nid => pathSet.has(nid));
 const isSectorFocus = !activeSector || activeSector === pod.dir;
 const strokeCol = allDone ? '#1E9A6C' : m.nodeBg;
 const pillTxt = pod.title + ' • ' + doneCnt + '/' + pod.nodes.length;
 const pillW = Math.max(122, Math.min(pod.w + 14, pillTxt.length * 6.9 + 22));
 const pillX = pod.x + (pod.w - pillW) / 2;
 const pillY = pod.y - 13;
 return '<g class="module-pod' + (allDone ? ' done' : '') + (hasRoute ? ' on-route' : '') + (!isSectorFocus ? ' faded' : '') + '" onclick="openModuleFromTree(\'' + pod.id + '\')">' +
 '<rect class="module-pod-box" x="' + pod.x.toFixed(1) + '" y="' + pod.y.toFixed(1) + '" width="' + pod.w.toFixed(1) + '" height="' + pod.h.toFixed(1) + '" rx="26" fill="' + m.nodeBg + '" stroke="' + strokeCol + '"/>' +
 '<rect class="module-pod-pill" x="' + pillX.toFixed(1) + '" y="' + pillY.toFixed(1) + '" width="' + pillW.toFixed(1) + '" height="24" rx="12" fill="' + strokeCol + '"/>' +
 '<text class="module-pod-title" x="' + (pod.x + pod.w / 2).toFixed(1) + '" y="' + (pillY + 15.5).toFixed(1) + '">' + esc(pillTxt) + '</text>' +
 '</g>';
 }).join('');
 } else {
 const rings = [148, 248, 356, 462, 554].map(r => '<circle class="radial-ring" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>').join('');
 const spokes = CORE_DIRS.map(dir => {
 const mid = (SECTOR_ANGLES[dir] - 25.7143) * Math.PI / 180;
 const rEnd = showAllJ ? 690 : 590;
 const x2 = cx + Math.cos(mid) * rEnd, y2 = cy + Math.sin(mid) * rEnd;
 return '<line class="sector-wedge" x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
 }).join('');
 bgHtml = rings + spokes;
 }

 const labelRadius = grouped ? 718 : 512;
 const sectorHeads = CORE_DIRS.map((dir, i) => {
 const m = DIR_META[dir];
 const dc = COURSES.filter(c => c.dir === dir);
 const dn = dc.filter(c => state.completed.includes(c.id)).length;
 const rad = SECTOR_ANGLES[dir] * Math.PI / 180;
 const lx = cx + Math.cos(rad) * labelRadius, ly = cy + Math.sin(rad) * labelRadius;
 return '<text class="sector-label" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" fill="' + m.nodeBg + '" onclick="openSectorListIdx(' + i + ')">' +
 esc(m.short.toUpperCase()) + ' (' + dn + '/' + dc.length + ')</text>';
 }).join('');

 const edges = [];
 SKILL_NODES.forEach(n => {
 if (!isNodeShownOnTree(n, pathSet)) return;
 (n.requires || []).forEach(rid => {
 const src = getNode(rid);
 if (!src) return;
 if (!isNodeShownOnTree(src, pathSet)) return;
 const isCross = src.dir !== n.dir && src.type !== 'intro';
 const isDone = isNodeDone(src) && isNodeDone(n);
 const isOn = hasGoal && pathSet.has(src.id) && pathSet.has(n.id);
 const sameMod = grouped && n.modId && src.modId && n.modId === src.modId;
 const inFocusedSector = activeSector && n.dir === activeSector && (src.dir === activeSector || src.type === 'intro');

 if (cleanEdges && !isOn && !sameMod && !inFocusedSector) return;

 const isDim = hasGoal && !isOn;
 let cls = 'radial-edge';
 if (isCross) cls += ' cross';
 if (sameMod && !isOn) cls += ' intra';
 if (isDone) cls += ' done';
 if (isOn) cls += ' on';
 if (isDim) cls += ' dim';
 edges.push('<line class="' + cls + '" x1="' + src.x.toFixed(1) + '" y1="' + src.y.toFixed(1) + '" x2="' + n.x.toFixed(1) + '" y2="' + n.y.toFixed(1) + '"/>');
 });
 });

 const nodesHtml = SKILL_NODES.map(n => {
 if (!isNodeShownOnTree(n, pathSet)) return '';
 const m = DIR_META[n.dir] || DIR_META['Обзор'];
 const done = isNodeDone(n);
 const on = hasGoal && pathSet.has(n.id);
 const isGoal = state.goalId === n.id;
 const sectorDim = activeSector && n.type !== 'intro' && n.dir !== activeSector && !on;
 const dim = (hasGoal && !on && !activeSector) || sectorDim;
 let cls = 'radial-node';
 if (n.type === 'bridge') cls += ' bridge' + (n.outerRing ? ' outer-bridge' : '');
 if (n.type === 'mega') cls += ' mega';
 if (done) cls += ' done';
 if (on) cls += ' on';
 if (isGoal) cls += ' is-goal';
 if (dim) cls += ' dim';

 const radius = n.type === 'intro' ? 36 : (n.type === 'mega' ? 27 : (n.type === 'bridge' ? (n.outerRing ? 19 : 24) : 16));
 const fill = done ? '#1E9A6C' : (isGoal ? '#EE8336' : m.nodeBg);
 const badgeText = n.type === 'intro' ? 'Гит' : (done ? '✓' : (n.type === 'mega' ? '✦' : (n.type === 'bridge' ? '★' : String(n.tier))));
 const lblOffset = radius + 13;
 const clickJs = n.type === 'intro' ? 'if(!rMoved) openIntro()' : ('openRadialNodeIdx(' + n._idx + ')');

 return '<g class="' + cls + '" onclick="' + clickJs + '">' +
 '<circle cx="' + n.x.toFixed(1) + '" cy="' + n.y.toFixed(1) + '" r="' + radius + '" fill="' + fill + '"/>' +
 '<text class="code" x="' + n.x.toFixed(1) + '" y="' + (n.y + 4).toFixed(1) + '">' + badgeText + '</text>' +
 (n.type === 'intro' ? '' : '<text class="lbl" x="' + n.x.toFixed(1) + '" y="' + (n.y + lblOffset).toFixed(1) + '">' + esc(n.short) + '</text>') +
 '</g>';
 }).join('');

 svg.innerHTML = bgHtml + podsHtml + edges.join('') + sectorHeads + nodesHtml;
 ensureOuterRing();

 const gn = getNode(state.goalId);
 document.getElementById('tree-goal-name').textContent = gn ? gn.label : 'Не выбрана — тапни любой узел';
 document.getElementById('tree-goal-clear').classList.toggle('hidden', !gn);
 }

 function openSkillNodeSheetStep1(i) {
 const n = SKILL_NODES[i];
 if (!n) return;
 currentSheetDir = null;
 const done = isNodeDone(n);
 const isGoal = state.goalId === n.id;
 const c = n.type === 'intro' ? INTRO_COURSE : COURSES.find(x => x.id === n.courseId);
 const m = DIR_META[n.dir] || DIR_META['Обзор'];
 document.getElementById('sheet-title').textContent = n.label;

 const pathLen = collectPathIds(n.id).length;
 const desc = n.desc || (c ? (m.short + ' • ' + c.tag + ' • ' + fmtTime(c.scenes.length * (c.sceneDur || DEFAULT_SCENE_DUR)) + ' • маршрут до этой темы: ' + pathLen + ' шаг.') : '');

 let reqHtml = '';
 if (n.requires && n.requires.length) {
 reqHtml = '<div style="font-size:0.75rem;font-weight:900;color:var(--muted);margin-top:8px;">Нужно до этого:</div><div class="req-list">' +
 n.requires.map(rid => {
 const rn = getNode(rid);
 if (!rn) return '';
 const rDone = isNodeDone(rn);
 return '<div class="req-row ' + (rDone ? 'ok' : '') + '" onclick="openSkillNodeSheet(' + rn._idx + ')">' +
 '<span>' + esc(rn.label) + '</span><span>' + (rDone ? '✓ Готово' : 'Открыть →') + '</span></div>';
 }).join('') + '</div>';
 }

 const unlocks = getUnlocks(n.id);
 let unlockHtml = '';
 if (unlocks.length) {
 unlockHtml = '<div style="font-size:0.75rem;font-weight:900;color:var(--muted);margin-top:6px;">Открывает дальше:</div><div class="req-list">' +
 unlocks.map(un => {
 const uDone = isNodeDone(un);
 return '<div class="req-row ' + (uDone ? 'ok' : '') + '" onclick="openSkillNodeSheet(' + un._idx + ')">' +
 '<span>' + (un.type === 'mega' ? '✦ ' : (un.type === 'bridge' ? '★ ' : '')) + esc(un.label) + '</span><span>→</span></div>';
 }).join('') + '</div>';
 }

 const primaryBtn = n.type === 'intro'
 ? '<button class="btn-primary" style="margin-bottom:8px;" type="button" onclick="closeDirSheet(); openIntro()">Открыть обзор</button>'
 : '<button class="btn-primary" style="margin-bottom:8px;" type="button" onclick="closeDirSheet(); openCourse(' + n.courseId + ')">' + (done ? 'Повторить урок' : 'Открыть урок') + '</button>';

 const goalBtn = isGoal
 ? '<button class="btn-secondary" style="width:100%;" type="button" onclick="closeDirSheet(); clearGoal()">Снять цель</button>'
 : '<button class="btn-orange" type="button" onclick="setGoalByIdx(' + n._idx + ')">★ Сделать целью на Главной (' + pathLen + ' шаг.)</button>';

 const modObj = n.modId ? MODULE_MAP[n.modId] : null;
 const modBtn = modObj
 ? '<button class="btn-secondary" style="width:100%;margin-top:8px;" type="button" onclick="openModuleSheet(\'' + modObj.id + '\')">Модуль «' + esc(modObj.title) + '» →</button>'
 : '';
 document.getElementById('sheet-body').innerHTML =
 '<p style="margin:0 0 10px;font-size:0.84375rem;font-weight:700;color:var(--ink-2);line-height:1.42;">' + esc(desc) + '</p>' +
 primaryBtn + goalBtn + modBtn + reqHtml + unlockHtml;
 document.getElementById('track-sheet').classList.remove('hidden');
 }

 let currentSheetDir = null;
 function openDirSheet(dir) {
 currentSheetDir = dir;
 const learnIdx = LEARN_DIRS.indexOf(dir);
 const m = DIR_META[dir];
 const list = COURSES.filter(c => c.dir === dir);
 const doneCnt = list.filter(c => state.completed.includes(c.id)).length;
 document.getElementById('sheet-title').textContent = (m ? m.short : dir) + ' (' + doneCnt + '/' + list.length + ')';
 document.getElementById('sheet-body').innerHTML =
 '<div class="course-list">' + list.map(c => courseCardHtml(c)).join('') + '</div>' +
 (learnIdx >= 0 ? '<div style="margin-top:14px;display:flex;flex-direction:column;gap:8px;"><button class="btn-primary" style="width:100%;" type="button" onclick="closeDirSheet(); startBranchBossQuiz(LEARN_DIRS[' + learnIdx + '])">Босс-проверка ветки (' + getBranchBossQuestions(dir).length + ' вопр.)</button><button class="btn-secondary" style="width:100%;" type="button" onclick="closeDirSheet(); startDirQuizIdx(' + learnIdx + ')">Пройти квиз по разделу (' + countDirQuizzes(dir) + ' вопр.)</button></div>' : '');
 document.getElementById('track-sheet').classList.remove('hidden');
 }
 function closeDirSheet(ev) {
 if (ev && ev.target && ev.target.id !== 'track-sheet') return;
 document.getElementById('track-sheet').classList.add('hidden');
 currentSheetDir = null;
 }

 /* LIST MODE & BOOKMARKS */
 function selectDirIdx(i) { const d = DIRECTIONS[i]; if (d) { state.dir = d; renderFilters(); renderCourses(); } }
 function startDirQuizIdx(i) { const d = LEARN_DIRS[i]; if (d) startDirQuiz(d); }
 function selectPreviewSkinIdx(i) { const s = SKINS[i]; if (s) { state.previewSkin = s.id; renderWardrobe(); } }

 function toggleBookmarkById(id, ev) {
 if (ev && ev.stopPropagation) ev.stopPropagation();
 const idx = state.bookmarks.indexOf(id);
 if (idx >= 0) { state.bookmarks.splice(idx, 1); showToast('Убрано из закладок'); }
 else { state.bookmarks.push(id); showToast('Сохранено в закладки'); }
 saveState(); updateProgressBadges();
 if (state.tab === 'home') renderHome();
 if (state.tab === 'tree' && state.treeMode === 'list') renderCourses();
 const sheet = document.getElementById('track-sheet');
 if (sheet && !sheet.classList.contains('hidden') && currentSheetDir) openDirSheet(currentSheetDir);
 if (vp.course && !vp.course.isIntro && vp.course.id === id) updateBmIcon();
 }

 function renderFilters() {
 const row = document.getElementById('filter-chips');
 if (!row) return;
 row.innerHTML = DIRECTIONS.map((d, i) => {
 const label = d === 'Все' ? 'Все (' + COURSES.length + ')' : (DIR_META[d] ? DIR_META[d].short : d);
 return '<button class="filter-chip ' + (state.dir === d ? 'active' : '') + '" type="button" onclick="selectDirIdx(' + i + ')">' + esc(label) + '</button>';
 }).join('');
 const bmBtn = document.getElementById('bm-filter-btn');
 if (bmBtn) bmBtn.classList.toggle('active', state.onlyBookmarks);
 }
 function toggleBmFilter() { state.onlyBookmarks = !state.onlyBookmarks; renderFilters(); renderCourses(); }
 function onSearchInput(val) {
 state.query = String(val || '').trim().toLowerCase();
 document.getElementById('search-clear-btn').classList.toggle('hidden', !val);
 renderCourses();
 }
 function clearSearchInput() {
 const inp = document.getElementById('course-search');
 if (inp) inp.value = '';
 state.query = '';
 document.getElementById('search-clear-btn').classList.add('hidden');
 renderCourses();
 }
 function courseCardHtml(c) {
 const m = DIR_META[c.dir] || DIR_META['Обзор'];
 const isDone = state.completed.includes(c.id);
 const isBm = state.bookmarks.includes(c.id);
 return (
 '<div class="course-card" onclick="closeDirSheet(); openCourse(' + c.id + ')">' +
 '<div class="dir-squircle" style="background:' + m.nodeBg + '">' + m.icon + '</div>' +
 '<div class="course-body">' +
 '<div class="course-tags"><span class="tiny-badge">' + esc(c.tag) + '</span>' + (isDone ? '<span class="tiny-badge done">Пройден</span>' : '') + '</div>' +
 '<div class="course-title">' + esc(c.title) + '</div>' +
 '<div class="course-sub">' + esc(m.short) + ' • ' + fmtTime(c.scenes.length * (c.sceneDur || DEFAULT_SCENE_DUR)) + ' • ' + c.scenes.length + ' сцен</div>' +
 '</div>' +
 '<button class="icon-btn ' + (isBm ? 'bookmarked' : '') + '" type="button" onclick="toggleBookmarkById(' + c.id + ', event)" aria-label="Закладка">' + (isBm ? ICONS.bookmarkFill : ICONS.bookmark) + '</button>' +
 '</div>'
 );
 }
 function renderCourses() {
 const host = document.getElementById('courses-list');
 if (!host) return;
 const list = COURSES.filter(c => {
 if (state.dir !== 'Все' && c.dir !== state.dir) return false;
 if (state.onlyBookmarks && !state.bookmarks.includes(c.id)) return false;
 if (state.query) {
 const modTitle = (NODE_MODULE_MAP[c.nodeId] && NODE_MODULE_MAP[c.nodeId].title) || '';
 const hay = (c.title + ' ' + c.tag + ' ' + c.dir + ' ' + c.short + ' ' + modTitle).toLowerCase();
 if (!hay.includes(state.query)) return false;
 }
 return true;
 });
 if (!list.length) {
 host.innerHTML = '<div class="panel-card empty-box">По этому фильтру ничего не нашлось. Попробуй сбросить поиск или закладки.</div>';
 return;
 }
 if (state.treeGrouped && CORE_DIRS.includes(state.dir) && !state.query && !state.onlyBookmarks) {
 const mMeta = DIR_META[state.dir] || DIR_META['Обзор'];
 const mods = TREE_MODULES.filter(mod => mod.dir === state.dir);
 host.innerHTML = mods.map(mod => {
 const modCourses = mod.nodes.map(nid => list.find(c => c.nodeId === nid)).filter(Boolean);
 if (!modCourses.length) return '';
 const doneCnt = modCourses.filter(c => state.completed.includes(c.id)).length;
 const leftCnt = modCourses.length - doneCnt;
 return '<div class="module-list-group">' +
 '<div class="module-list-head">' +
 '<div class="module-list-title-wrap"><span class="sector-dot" style="background:' + mMeta.nodeBg + '"></span>' +
 '<span class="module-list-title">' + esc(mod.title) + '</span>' +
 '<span class="tiny-badge' + (leftCnt === 0 ? ' done' : '') + '">' + doneCnt + '/' + modCourses.length + '</span></div>' +
 (leftCnt > 0 ? '<button class="section-link" type="button" onclick="startModuleChain(\'' + mod.id + '\')">Подряд →</button>' : '<span class="module-list-done">✓ Готово</span>') +
 '</div>' +
 '<div class="course-list">' + modCourses.map(courseCardHtml).join('') + '</div>' +
 '</div>';
 }).join('');
 return;
 }
 host.innerHTML = list.map(courseCardHtml).join('');
 }

 /* QUIZZES & PROFILE */
 function renderQuizzesTabStep1() {
 applySkinToDOM();
 document.getElementById('quiz-packs-grid').innerHTML = LEARN_DIRS.map((d, i) => {
 const m = DIR_META[d];
 const qsCount = countDirQuizzes(d);
 const best = state.quizBest['dir:' + d];
 return (
 '<button class="quiz-pack-card" type="button" onclick="startDirQuizIdx(' + i + ')">' +
 '<div class="dir-squircle" style="background:' + m.nodeBg + '">' + m.icon + '</div>' +
 '<div class="quiz-pack-title">' + esc(m.short) + '</div>' +
 '<div class="quiz-pack-meta">' + (typeof best === 'number' ? ('Рекорд: ' + best + '/' + qsCount) : (qsCount + ' вопр.')) + '</div>' +
 '</button>'
 );
 }).join('');

 document.getElementById('quiz-courses-list').innerHTML = COURSES.map(c => {
 const m = DIR_META[c.dir] || DIR_META['Обзор'];
 const isDone = state.completed.includes(c.id);
 return (
 '<div class="course-card" onclick="openCourseQuizDirect(' + c.id + ')">' +
 '<div class="dir-squircle" style="background:' + m.nodeBg + '">' + m.icon + '</div>' +
 '<div class="course-body">' +
 '<div class="course-tags"><span class="tiny-badge">' + esc(m.short) + '</span>' + (isDone ? '<span class="tiny-badge done">Зачтено</span>' : '') + '</div>' +
 '<div class="course-title">' + esc(c.title) + '</div>' +
 '<div class="course-sub">Мини-тест • ' + (c.quizzes ? c.quizzes.length : 1) + ' вопр.</div>' +
 '</div><span style="font-weight:900;color:var(--teal);">→</span>' +
 '</div>'
 );
 }).join('');
 }

 function renderProfileStep1() {
 renderWardrobe();
 document.getElementById('st-xp').textContent = String(calcXP());
 document.getElementById('st-done').textContent = state.completed.length + '/' + COURSES.length;
 document.getElementById('st-streak').textContent = state.streakDays + ' дн';
 document.getElementById('st-bm').textContent = String(state.bookmarks.length);
 renderFriendsAndChat();
 }

 
 

 // ===== Друзья =====
// Чтобы друзья видели друг друга, впишите адрес и publishable-ключ проекта Supabase (инструкция в supabase.sql)
const FRIENDS_SERVER = { url: 'https://nlvamyrevdeefwztzeot.supabase.co', key: 'sb_publishable_orh2nFHMS07ss5XW1spd_Q_BSYjVfes' };
let friendsSyncedAt = 0;
function friendsReady() { return /^https:\/\//.test(FRIENDS_SERVER.url) && !!FRIENDS_SERVER.key; }
async function friendsRpc(fn, args) {
  const r = await fetch(FRIENDS_SERVER.url.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, {
    method: 'POST', headers: { apikey: FRIENDS_SERVER.key, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
  if (!r.ok) throw new Error('friends ' + r.status);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
function friendSecret() {
  let s = readStorage('git_friend_secret', '');
  if (!s) {
    s = Array.from(crypto.getRandomValues(new Uint8Array(24)), b => b.toString(16).padStart(2, '0')).join('');
    writeStorage('git_friend_secret', s);
  }
  return s;
}
async function syncFriends(force) {
  if (!friendsReady() || (!force && Date.now() - friendsSyncedAt < 30000)) return;
  friendsSyncedAt = Date.now();
  try {
    const nick = readStorage('git_friend_nick', '');
    // на сервер ничего не уходит, пока человек сам не ввёл ник
    if (nick) writeStorage('git_friend_code', await friendsRpc('save_profile', { p_secret: friendSecret(), p_nick: nick, p_xp: calcXP(), p_done: state.completed.length }));
    const codes = state.friends.map(f => f.code).filter(Boolean);
    if (codes.length) {
      const rows = await friendsRpc('get_profiles', { p_codes: codes });
      state.friends.forEach(f => { const row = rows.find(x => x.code === f.code); if (row) Object.assign(f, { name: row.nick, xp: row.xp, done: row.done }); });
      saveState();
    }
    renderFriendsAndChat();
  } catch (e) { showToast('Друзья: нет связи с сервером'); }
}
async function saveFriendNick() {
  const nick = document.getElementById('friend-nick').value.trim().slice(0, 28);
  try {
    if (!nick && readStorage('git_friend_code', '')) {
      await friendsRpc('delete_profile', { p_secret: friendSecret() });
      writeStorage('git_friend_code', '');
    }
    writeStorage('git_friend_nick', nick);
    document.activeElement.blur();
    await syncFriends(true);
    renderFriendsAndChat();
    showToast(nick ? 'Профиль сохранён' : 'Профиль удалён с сервера');
  } catch (e) { showToast('Друзья: нет связи с сервером'); }
}
function renderFriendSelf() {
  const box = document.getElementById('friend-self');
  if (document.activeElement && document.activeElement.id === 'friend-nick') return;
  document.getElementById('friend-input').placeholder = friendsReady() ? 'Код друга...' : 'Ник друга...';
  if (!friendsReady()) { box.innerHTML = '<p class="friend-note">Сервер друзей пока не подключён: список хранится только на этом устройстве.</p>'; return; }
  const code = readStorage('git_friend_code', '');
  box.innerHTML = '<div class="inline-form"><input id="friend-nick" type="text" maxlength="28" placeholder="Мой ник" value="' + esc(readStorage('git_friend_nick', '')) + '"/>' +
    '<button class="btn-secondary" type="button" onclick="saveFriendNick()">Сохранить</button></div>' +
    '<p class="friend-note">' + (code ? 'Мой код: <b>' + esc(code) + '</b>' : 'Введите ник, чтобы получить код. Ник и прогресс увидят те, у кого он есть.') + '</p>';
}
function renderFriendsAndChat() {
  renderFriendSelf();
  syncFriends();
  document.getElementById('friends-count').textContent = String(state.friends.length);
  document.getElementById('friends-list').innerHTML = state.friends.length
    ? state.friends.map((f, i) => (
        '<div class="friend-row"><div class="friend-left"><div class="friend-ava">' + esc(String(f.name || '?').replace(/^@/, '').slice(0, 1).toUpperCase() || '?') + '</div>' +
        '<div><div style="font-size:0.84375rem;font-weight:800;">' + esc(f.name) + '</div><div style="font-size:0.6875rem;color:var(--muted);font-weight:700;">' +
        (f.code ? clampNum(f.xp, 0, 1000000, 0) + ' XP' : 'Локально') + ' • ' + clampNum(f.done, 0, COURSES.length, 0) + '/' + COURSES.length + '</div></div></div>' +
        '<button class="del-btn" type="button" onclick="removeFriend(' + i + ')" aria-label="Удалить">' + ICONS.trash + '</button></div>'
      )).join('')
    : '<div class="empty-box">Список честно пуст — никаких ботов.</div>';

  document.getElementById('chat-list').innerHTML = state.chat.length
 ? state.chat.map((m, i) => (
 '<div class="msg-row"><div style="min-width:0;"><div style="font-size:0.8125rem;font-weight:700;word-break:break-word;">' + esc(m.text) + '</div><div style="font-size:0.6875rem;color:var(--muted);margin-top:2px;">' + esc(m.time || '') + '</div></div>' +
 '<button class="del-btn" type="button" onclick="removeMsg(' + i + ')" aria-label="Удалить">' + ICONS.trash + '</button></div>'
 )).join('')
 : '<div class="empty-box">Заметок пока нет — сохраняй сюда мысли по темам.</div>';
 }
 async function addFriendSubmit(ev) {
  ev.preventDefault();
  const inp = document.getElementById('friend-input');
  const value = (inp.value || '').trim();
  if (!value) return;
  let friend = { name: value, done: 0 };
  if (friendsReady()) {
    const code = value.toUpperCase();
    if (!/^[0-9A-F]{10}$/.test(code)) { showToast('Код — это 10 символов'); return; }
    if (code === readStorage('git_friend_code', '')) { showToast('Это ваш код'); return; }
    if (state.friends.some(f => f.code === code)) { showToast('Этот друг уже есть'); return; }
    let rows;
    try { rows = await friendsRpc('get_profiles', { p_codes: [code] }); } catch (e) { showToast('Друзья: нет связи с сервером'); return; }
    if (!rows.length) { showToast('Код не найден'); return; }
    friend = { name: rows[0].nick, code: code, xp: rows[0].xp, done: rows[0].done };
  } else if (state.friends.some(f => f.name.toLowerCase() === value.toLowerCase())) { showToast('Такой ник уже есть'); return; }
  state.friends.push(friend); inp.value = ''; saveState(); renderFriendsAndChat(); showToast('Друг добавлен');
}
function removeFriend(i) { if (i >= 0 && i < state.friends.length) { state.friends.splice(i, 1); saveState(); renderFriendsAndChat(); } }
 function addMsgSubmit(ev) {
 ev.preventDefault();
 const inp = document.getElementById('chat-input');
 const text = (inp.value || '').trim();
 if (!text) return;
 const now = new Date();
 state.chat.push({ text: text, time: String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0') });
 inp.value = ''; saveState(); renderFriendsAndChat();
 }
 function removeMsg(i) { if (i >= 0 && i < state.chat.length) { state.chat.splice(i, 1); saveState(); renderFriendsAndChat(); } }
 function copyInvite() {
 let txt = 'Зацени «Гит» — ' + COURSES.length + ' коротких разборов и RPG-дерево знаний по 7 наукам!';
  const myCode = readStorage('git_friend_code', '');
  if (myCode) txt += ' Мой код друга: ' + myCode;
 try { navigator.clipboard.writeText(txt).then(() => showToast('Приглашение скопировано')).catch(() => showToast('Скопируй вручную')); }
 catch (e) { showToast('Скопируй вручную'); }
 }
 let resetArmTimer = null;
 function handleResetProgressStep1() {
 const btn = document.getElementById('reset-btn');
 if (!state.resetArmed) {
 state.resetArmed = true; btn.textContent = 'Точно сбросить? Нажми ещё раз';
 clearTimeout(resetArmTimer);
 resetArmTimer = setTimeout(() => { state.resetArmed = false; if (btn) btn.textContent = 'Сбросить прогресс'; }, 4000);
 return;
 }
 clearTimeout(resetArmTimer); resetArmTimer = null;
 state.completed = []; state.bookmarks = []; state.introDone = false; state.blitzDone = 0; state.quizBest = {}; state.goalId = 'bridge_ml'; state.skin = 'explorer'; state.previewSkin = 'explorer'; state.resetArmed = false;
 writeStorage('v238_srs_map', '{}'); writeStorage('v238_lesson_pos', '{}'); writeStorage('v245_caught_terms', '[]');
 btn.textContent = 'Сбросить прогресс'; saveState(); applySkinToDOM(); updateProgressBadges(); renderProfile(); showToast('Прогресс сброшен');
 }

 /* === HYBRID AUDIO & PLAYER ENGINE === */
 const MALE_VOICE_HINTS = ['dmitry', 'dmitri', 'дмитрий', 'maxim', 'максим', 'artem', 'артём', 'pavel', 'павел', 'yuri', 'юрий', 'kirill', 'кирилл', 'alexander', 'александр', 'sergey', 'сергей', 'ivan', 'иван', 'andrey', 'андрей', 'male', 'муж'];
 const FEMALE_VOICE_HINTS = ['irina', 'ирина', 'svetlana', 'светлана', 'milena', 'милена', 'katya', 'катя', 'tatyana', 'татьяна', 'anna', 'анна', 'elena', 'елена', 'olga', 'ольга', 'alisa', 'алиса', 'female', 'жен'];
 const NATURAL_HINTS = ['natural', 'online', 'neural', 'enhanced', 'premium', 'wavenet', 'multilingual'];

 function scoreRussianVoice(v) {
 const name = String(v.name || '').toLowerCase();
 let score = String(v.lang || '').toLowerCase().startsWith('ru-ru') ? 12 : 0;
 if (MALE_VOICE_HINTS.some(k => name.includes(k))) score += 60;
 if (FEMALE_VOICE_HINTS.some(k => name.includes(k))) score -= 50;
 if (NATURAL_HINTS.some(k => name.includes(k))) score += 26;
 if (name.includes('google')) score += 14;
 return score;
 }
 function getRussianVoices() {
 try {
 if (typeof window.speechSynthesis === 'undefined') return [];
 return window.speechSynthesis.getVoices().filter(v => String(v.lang || '').toLowerCase().startsWith('ru')).sort((a, b) => scoreRussianVoice(b) - scoreRussianVoice(a));
 } catch (e) { return []; }
 }
 function pickBestRussianVoice() {
 const list = getRussianVoices();
 if (!list.length) return null;
 return (state.voiceName && list.find(v => v.name === state.voiceName)) || list[0];
 }
 function populateVoiceSelect() {
 const sel = document.getElementById('vp-voice-select');
 if (!sel) return;
 const voices = getRussianVoices();
 if (!voices.length) { sel.innerHTML = '<option value="">Голоса браузера недоступны</option>'; return; }
 const best = pickBestRussianVoice();
 sel.innerHTML = voices.map(v => '<option value="' + esc(v.name) + '"' + (best && best.name === v.name ? ' selected' : '') + '>' + esc(v.name) + '</option>').join('');
 }
 try { if (typeof window.speechSynthesis !== 'undefined') window.speechSynthesis.onvoiceschanged = () => { populateVoiceSelect(); updateAudioSourceUI(); }; } catch (e) {}

 const vp = {
 course: null, quizContext: null, playing: false, elapsed: 0, sceneIdx: 0,
 sceneDur: DEFAULT_SCENE_DUR, sceneDurs: [], speed: 1, voice: true, timer: null,
 lastTick: 0, lastSceneRendered: -1, lastWordIdx: -1,
 audioEl: null, audioCtx: null, analyser: null, analyserData: null, analyserReady: false,
 audioActive: false, audioSrc: '', audioCache: {}, sceneToken: 0,
 panelOpen: false, previewAudio: null,
 quizList: [], quizIdx: 0, quizScore: 0, quizAnswered: false, quizMarks: [], mascotPhase: 0
 };
// Кнопки на экране блокировки и в наушниках
function updateMediaSession() {
  if (!('mediaSession' in navigator) || !vp.course) return;
  const scene = vp.course.scenes[vp.sceneIdx];
  navigator.mediaSession.metadata = new MediaMetadata({ title: scene.h, artist: 'Гит', album: vp.course.title });
  const go = d => { const i = vp.sceneIdx + d; if (i >= 0 && i < vp.course.scenes.length) jumpToScene(i, 0, true); };
  const set = (name, fn) => { try { navigator.mediaSession.setActionHandler(name, fn); } catch (e) {} };
  set('play', () => { if (!vp.playing) togglePlay(); });
  set('pause', () => { if (vp.playing) togglePlay(); });
  set('previoustrack', () => go(-1));
  set('nexttrack', () => go(1));
}


 function ensureAudioEl() {
 if (vp.audioEl) return vp.audioEl;
 const el = new Audio();
 el.preload = 'auto';
 el.addEventListener('ended', () => {
 if (!vp.playing || !vp.course || !vp.audioActive) return;
 const nextIdx = vp.sceneIdx + 1;
 if (nextIdx >= vp.course.scenes.length) finishVideoToQuiz();
 else jumpToScene(nextIdx, 0, true);
 });
 el.addEventListener('play', updateMediaSession);
 vp.audioEl = el;
 return el;
 }
 function connectAnalyser() {
 if (vp.analyserReady || !vp.audioEl) return;
 try {
 const AC = window.AudioContext || window.webkitAudioContext;
 if (!AC) return;
 if (!vp.audioCtx) vp.audioCtx = new AC();
 const srcNode = vp.audioCtx.createMediaElementSource(vp.audioEl);
 const analyser = vp.audioCtx.createAnalyser();
 analyser.fftSize = 256;
 srcNode.connect(analyser); analyser.connect(vp.audioCtx.destination);
 vp.analyser = analyser; vp.analyserData = new Uint8Array(analyser.frequencyBinCount); vp.analyserReady = true;
 } catch (e) { vp.analyserReady = false; }
 }
 function readAudioEnergy() {
 if (!vp.audioActive || !vp.analyserReady || !vp.analyser || !vp.analyserData || !vp.audioEl || vp.audioEl.paused || vp.audioEl.muted) return 0;
 try {
 vp.analyser.getByteTimeDomainData(vp.analyserData);
 let sum = 0;
 for (let i = 0; i < vp.analyserData.length; i++) { const v = (vp.analyserData[i] - 128) / 128; sum += v * v; }
 return Math.sqrt(sum / vp.analyserData.length);
 } catch (e) { return 0; }
 }
 function getCourseTotalDur() { return vp.course ? vp.sceneDurs.reduce((a, b) => a + b, 0) : DEFAULT_SCENE_DUR; }
 function getSceneStart(idx) { let acc = 0; for (let i = 0; i < idx; i++) acc += vp.sceneDurs[i] || vp.sceneDur; return acc; }
 function locateElapsed(sec) {
 const c = vp.course; if (!c) return { idx: 0, offset: 0, dur: DEFAULT_SCENE_DUR };
 let acc = 0;
 for (let i = 0; i < c.scenes.length; i++) {
 const d = vp.sceneDurs[i] || vp.sceneDur;
 if (sec < acc + d || i === c.scenes.length - 1) return { idx: i, offset: Math.max(0, Math.min(d, sec - acc)), dur: d };
 acc += d;
 }
 return { idx: 0, offset: 0, dur: vp.sceneDur };
 }
 function updateAudioSourceUI() {
 const isMp3 = vp.audioActive && state.audioMode !== 'tts';
 const badge = document.getElementById('vp-source-badge');
 if (badge) { badge.textContent = isMp3 ? 'Живой MP3' : 'Голос браузера'; badge.classList.toggle('tts', !isMp3); }
 document.getElementById('mode-auto').classList.toggle('active', state.audioMode === 'auto');
 document.getElementById('mode-tts').classList.toggle('active', state.audioMode === 'tts');
 document.getElementById('vp-pitch-val').textContent = state.ttsPitch.toFixed(2);
 document.getElementById('vp-rate-val').textContent = state.ttsRate.toFixed(2) + 'x';
 document.getElementById('vp-pitch-range').value = String(state.ttsPitch);
 document.getElementById('vp-rate-range').value = String(state.ttsRate);
 }
 function toggleVoicePanel(force) {
 const next = typeof force === 'boolean' ? force : !vp.panelOpen;
 vp.panelOpen = next;
 document.getElementById('vp-voice-panel').classList.toggle('hidden', !next);
 document.getElementById('vp-voice-cfg').classList.toggle('active', next);
 if (next) { populateVoiceSelect(); updateAudioSourceUI(); }
 }
 function openVoiceSettingsGlobal() {
 if (!document.getElementById('player-overlay').classList.contains('hidden')) { toggleVoicePanel(true); return; }
 openIntro(); toggleVoicePanel(true);
 }
 function setAudioMode(mode) {
 state.audioMode = mode === 'tts' ? 'tts' : 'auto'; saveState();
 if (vp.course && vp.playing && document.getElementById('vp-quiz').classList.contains('hidden')) {
 stopAllAudio(); activateSceneAudio(vp.sceneIdx, Math.max(0, vp.elapsed - getSceneStart(vp.sceneIdx)), true);
 }
 updateAudioSourceUI();
 }
 function selectBrowserVoice(name) {
 state.voiceName = String(name || ''); saveState(); updateAudioSourceUI();
 if (vp.course && vp.playing && !vp.audioActive && vp.voice) speak(vp.course.scenes[vp.sceneIdx].t);
 }
 function setTtsPitch(val) { state.ttsPitch = clampNum(val, 0.85, 1.20, 1.06); saveState(); updateAudioSourceUI(); }
 function setTtsRate(val) { state.ttsRate = clampNum(val, 0.88, 1.24, 1.06); saveState(); updateAudioSourceUI(); }
 function stopVoice() { try { if (typeof window.speechSynthesis !== 'undefined') window.speechSynthesis.cancel(); } catch (e) {} }
 function speakForce(text) {
 stopVoice();
 try {
 if (typeof window.speechSynthesis === 'undefined') return;
 const u = new SpeechSynthesisUtterance(text); u.lang = 'ru-RU';
 const chosen = pickBestRussianVoice(); if (chosen) u.voice = chosen;
 u.pitch = state.ttsPitch; u.rate = Math.min(1.8, state.ttsRate * vp.speed);
 window.speechSynthesis.speak(u);
 } catch (e) {}
 }
 function speak(text) { if (vp.voice) speakForce(text); }
 function previewSelectedVoice() {
 const sample = 'Привет! Я утконос Гит. Разбираем семь фундаментальных наук и цели на их стыке.';
 if (vp.playing) togglePlay();
 if (vp.previewAudio) { try { vp.previewAudio.pause(); } catch (e) {} vp.previewAudio = null; }
 speakForce(sample); showToast('Тест голоса браузера');
 }
 function stopAllAudio() {
 stopVoice();
 if (vp.previewAudio) { try { vp.previewAudio.pause(); } catch (e) {} vp.previewAudio = null; }
 if (vp.audioEl) { try { vp.audioEl.pause(); } catch (e) {} }
 }
 function activateSceneAudioStep1(idx, offsetSec, shouldPlay) {
 if (!vp.course) return;
 const scene = vp.course.scenes[idx]; if (!scene) return;
 const token = ++vp.sceneToken;
 if (state.audioMode !== 'tts' && scene.audio && vp.audioCache[scene.audio] !== false) {
 stopVoice();
 const el = ensureAudioEl();
 if (vp.audioSrc !== scene.audio) { vp.audioSrc = scene.audio; el.src = scene.audio; el.load(); }
 el.muted = !vp.voice; el.playbackRate = vp.speed;
 const onReady = () => {
 if (token !== vp.sceneToken) return;
 if (Number.isFinite(el.duration) && el.duration > 0.5) {
 vp.audioCache[scene.audio] = true; vp.sceneDurs[idx] = el.duration;
 document.getElementById('vp-duration').textContent = fmtTime(getCourseTotalDur());
 }
 try { if (offsetSec >= 0 && Number.isFinite(el.duration)) el.currentTime = Math.max(0, Math.min(el.duration - 0.05, offsetSec)); } catch (e) {}
 vp.audioActive = true; updateAudioSourceUI();
 if (shouldPlay && vp.playing) {
 connectAnalyser();
 if (vp.audioCtx && vp.audioCtx.state === 'suspended') vp.audioCtx.resume().catch(() => {});
 el.play().catch(() => { if (token === vp.sceneToken) { vp.audioActive = false; updateAudioSourceUI(); if (vp.voice && vp.playing) speak(scene.t); } });
 }
 };
 const onErr = () => {
 if (token !== vp.sceneToken) return;
 vp.audioCache[scene.audio] = false; vp.audioActive = false; vp.audioSrc = ''; updateAudioSourceUI();
 if (shouldPlay && vp.playing && vp.voice) speak(scene.t);
 };
 if (el.readyState >= 1 && vp.audioCache[scene.audio] === true) onReady();
 else {
 const hR = () => { el.removeEventListener('error', hE); onReady(); };
 const hE = () => { el.removeEventListener('loadedmetadata', hR); onErr(); };
 el.addEventListener('loadedmetadata', hR, { once: true });
 el.addEventListener('error', hE, { once: true });
 }
 return;
 }
 vp.audioActive = false;
 if (vp.audioEl) { try { vp.audioEl.pause(); } catch (e) {} }
 updateAudioSourceUI();
 if (shouldPlay && vp.playing && vp.voice) speak(scene.t);
 }

 function openIntro() { startPlayer(INTRO_COURSE); }

 /* === PLAYER CONTROLS === */
 function startPlayerStep1(course, opts) {
 stopAllAudio(); vp.course = course;
 vp.quizContext = { type: course.isIntro ? 'intro' : 'course', id: course.id, title: course.title, dir: course.dir };
 vp.sceneDur = course.sceneDur || DEFAULT_SCENE_DUR;
 vp.sceneDurs = course.scenes.map(() => vp.sceneDur);
 vp.elapsed = 0; vp.sceneIdx = 0; vp.lastSceneRendered = -1; vp.lastWordIdx = -1;
 vp.playing = true; vp.audioActive = false; vp.audioSrc = '';
 if (typeof closeTermPopup === 'function') closeTermPopup();
 lastAutoPopupKey = ''; lastShownTermKey = ''; shownTermKeysInCourse = new Set();
 toggleVoicePanel(false); applySkinToDOM();
 document.getElementById('vp-dir-pill').textContent = (DIR_META[course.dir] ? DIR_META[course.dir].short : course.dir);
 document.getElementById('vp-segs').innerHTML = course.scenes.map((_, i) => '<div class="vp-seg" onclick="jumpToScene(' + i + ', 0, true)"><div class="vp-seg-fill" id="vp-seg-' + i + '"></div></div>').join('');
 document.getElementById('vp-bm-btn').classList.toggle('hidden', !!course.isIntro);
 updateBmIcon();
 document.getElementById('vp-stage').classList.remove('hidden');
 document.getElementById('vp-controls').classList.remove('hidden');
 document.getElementById('vp-quiz').classList.add('hidden');
 document.getElementById('vp-pause-badge').classList.add('hidden');
 document.getElementById('vp-play-icon').innerHTML = ICONS.pause;
 document.getElementById('vp-duration').textContent = fmtTime(getCourseTotalDur());
 document.getElementById('player-overlay').classList.remove('hidden');
 if (opts && opts.startInQuiz) { finishVideoToQuiz(); return; }
 let startScene = 0, startOffset = 0;
 if (!course.isIntro && course.id != null) {
 const posMap = readStorageJSON('v238_lesson_pos', {});
 const savedSec = Number(posMap[String(course.id)] || 0);
 const totalDur = getCourseTotalDur();
 if (Number.isFinite(savedSec) && savedSec > 2 && savedSec < totalDur - 3) {
 const loc = locateElapsed(savedSec);
 vp.elapsed = savedSec;
 vp.sceneIdx = loc.idx;
 startScene = loc.idx;
 startOffset = loc.offset;
 showToast('Продолжаем с ' + fmtTime(savedSec));
 }
 }
 renderVideoFrame(true); activateSceneAudio(startScene, startOffset, true); startPlayerLoop();
 }
 function closePlayerStep1() {
 stopAllAudio(); clearInterval(vp.timer); vp.timer = null; vp.playing = false; vp.course = null; vp.sceneToken++;
 document.getElementById('player-overlay').classList.add('hidden');
 updateProgressBadges();
 if (state.tab === 'home') renderHome();
 if (state.tab === 'tree') {
 if (state.treeMode === 'graph') { renderSectorStrip(); renderRadialTree(); }
 else renderCourses();
 }
 if (state.tab === 'quizzes') renderQuizzesTab();
 if (state.tab === 'profile') renderProfile();
 }
 function jumpToScene(idx, offsetSec, shouldPlay) {
 if (!vp.course) return;
 const cIdx = Math.max(0, Math.min(vp.course.scenes.length - 1, idx));
 vp.sceneIdx = cIdx; vp.elapsed = getSceneStart(cIdx) + Math.max(0, offsetSec || 0);
 renderVideoFrame(true); activateSceneAudio(cIdx, offsetSec || 0, shouldPlay);
 }
 function startPlayerLoop() {
 clearInterval(vp.timer); vp.lastTick = performance.now();
 vp.timer = setInterval(() => {
 if (!vp.playing || !vp.course) return;
 const now = performance.now(); const dt = Math.min(0.25, (now - vp.lastTick) / 1000); vp.lastTick = now;
 if (vp.audioActive && vp.audioEl && !vp.audioEl.paused) {
 vp.elapsed = getSceneStart(vp.sceneIdx) + (vp.audioEl.currentTime || 0);
 } else {
 vp.elapsed += dt * vp.speed;
 if (vp.elapsed >= getCourseTotalDur()) { finishVideoToQuiz(); return; }
 const loc = locateElapsed(vp.elapsed);
 if (loc.idx !== vp.sceneIdx) { vp.sceneIdx = loc.idx; activateSceneAudio(loc.idx, loc.offset, true); }
 }
 vp.mascotPhase += dt * (vp.voice ? 9.5 : 3.2);
 const amp = vp.audioActive && vp.analyserReady ? Math.min(1, readAudioEnergy() * 4.2) : (vp.voice ? Math.max(0, 0.35 + 0.35 * Math.sin(vp.mascotPhase)) : 0.12 * Math.sin(vp.mascotPhase));
 const wrap = document.getElementById('vp-mascot-wrap');
 if (wrap) { wrap.style.setProperty('--amp', amp.toFixed(3)); wrap.style.setProperty('--tilt', (Math.sin(vp.mascotPhase * 0.42) * (vp.voice ? 2.8 : 1.1)).toFixed(2)); }
 renderVideoFrame(true);
 }, 50);
 }
 function renderVideoFrameStep1(syncScrub) {
 const c = vp.course; if (!c) return;
 const total = getCourseTotalDur(); const loc = locateElapsed(vp.elapsed); const scene = c.scenes[loc.idx];
 const scenePct = loc.dur > 0 ? Math.min(100, (loc.offset / loc.dur) * 100) : 0;
 const totalPct = total > 0 ? (vp.elapsed / total) * 100 : 0;
 for (let i = 0; i < c.scenes.length; i++) {
 const fill = document.getElementById('vp-seg-' + i);
 if (fill) fill.style.width = i < loc.idx ? '100%' : (i === loc.idx ? scenePct.toFixed(1) + '%' : '0%');
 }
 document.getElementById('vp-current').textContent = fmtTime(vp.elapsed);
 const scrub = document.getElementById('vp-scrub');
 if (scrub && syncScrub) scrub.value = total > 0 ? String(Math.round(totalPct * 10)) : '0';
 if (scrub) scrub.style.background = 'linear-gradient(to right, #4AD4C1 ' + totalPct.toFixed(1) + '%, rgba(255,255,255,0.22) ' + totalPct.toFixed(1) + '%)';
 if (vp.lastSceneRendered !== loc.idx) {
 vp.lastSceneRendered = loc.idx; vp.lastWordIdx = -1;
 const moodEl = document.getElementById('vp-scene-mood');
 if (moodEl) {
   const MOOD_LABELS = { spark: 'Зацепка', wow: 'Вау-факт', think: 'Инсайт', cool: 'В деле', aha: 'Пример', warn: 'Ловушка' };
   const mk = scene.mood && MOOD_LABELS[scene.mood] ? scene.mood : '';
   moodEl.textContent = mk ? MOOD_LABELS[mk] : '';
   moodEl.className = 'vp-mood-pill' + (mk ? (' ' + mk) : ' hidden');
 }
 document.getElementById('vp-scene-h').textContent = scene.h;
 const vis = document.getElementById('vp-scene-vis');
 let visHtml = '';
 if (scene.v) visHtml = '<div class="vp-scene-formula">' + esc(scene.v) + '</div>';
 else if (Array.isArray(scene.ui)) visHtml = '<div class="vp-ui-pills">' + scene.ui.map(u => '<span class="vp-ui-pill">' + esc(u) + '</span>').join('') + '</div>';
 if (scene.fact) visHtml += '<button type="button" class="vp-fact-btn" onclick="openCurrentSceneFact(event)">Научный факт</button>';
 if (scene.ref) {
   const refLbl = scene.ref.indexOf(';') >= 0 ? 'Источники: ' : 'Источник: ';
   visHtml += '<div class="vp-scene-ref">' + refLbl + esc(scene.ref) + '</div>';
 }
 vis.innerHTML = visHtml;
 }
 const words = String(scene.t || '').trim().split(/\s+/).filter(Boolean);
 const activeIdx = Math.min(words.length - 1, Math.floor((scenePct / 100) * words.length));
 if (vp.lastWordIdx !== activeIdx) {
 vp.lastWordIdx = activeIdx;
 document.getElementById('vp-caption').innerHTML = words.map((w, i) => '<span class="cw ' + (i <= activeIdx ? 'on' : '') + '">' + esc(w) + '</span>').join(' ');
 }
 }
 function togglePlay() {
 if (!vp.course) return;
 if (vp.panelOpen) toggleVoicePanel(false);
 vp.playing = !vp.playing;
 document.getElementById('vp-play-icon').innerHTML = vp.playing ? ICONS.pause : ICONS.play;
 document.getElementById('vp-pause-badge').classList.toggle('hidden', vp.playing);
 if (vp.playing) {
 vp.lastTick = performance.now();
 if (vp.audioActive && vp.audioEl) vp.audioEl.play().catch(() => {});
 else if (vp.voice) speak(vp.course.scenes[vp.sceneIdx].t);
 } else {
 stopAllAudio();
 document.getElementById('vp-mascot-wrap').style.setProperty('--amp', '0');
 }
 }
 function seekDelta(deltaSec) {
 if (!vp.course) return;
 const target = Math.max(0, Math.min(getCourseTotalDur() - 0.1, vp.elapsed + deltaSec));
 const loc = locateElapsed(target);
 jumpToScene(loc.idx, loc.offset, vp.playing);
 }
 function scrubVideo(val) {
 if (!vp.course) return;
 const target = (Number(val) / 1000) * getCourseTotalDur();
 const loc = locateElapsed(target);
 vp.elapsed = target; vp.sceneIdx = loc.idx; renderVideoFrame(false);
 }
 function scrubVideoCommit(val) {
 if (!vp.course) return;
 const target = (Number(val) / 1000) * getCourseTotalDur();
 const loc = locateElapsed(target);
 vp.elapsed = target; vp.sceneIdx = loc.idx;
 if (!vp.audioActive && vp.playing && vp.voice) speak(vp.course.scenes[loc.idx].t);
 else if (vp.audioActive && vp.audioEl) activateSceneAudio(loc.idx, loc.offset, vp.playing);
 }
 function cycleSpeed() {
 const speeds = [1, 1.5, 2];
 vp.speed = speeds[(speeds.indexOf(vp.speed) + 1) % speeds.length];
 document.getElementById('vp-speed-btn').textContent = vp.speed + 'x';
 if (vp.audioEl) vp.audioEl.playbackRate = vp.speed;
 if (!vp.audioActive && vp.playing && vp.voice && vp.course) speak(vp.course.scenes[vp.sceneIdx].t);
 }
 function toggleVoice() {
 vp.voice = !vp.voice;
 document.getElementById('vp-mute-btn').style.opacity = vp.voice ? '1' : '0.45';
 if (vp.audioEl) vp.audioEl.muted = !vp.voice;
 if (!vp.voice) stopVoice();
 else if (vp.playing && vp.course && !vp.audioActive) speak(vp.course.scenes[vp.sceneIdx].t);
 showToast(vp.voice ? 'Озвучка включена' : 'Без звука');
 }
 function updateBmIcon() {
 const btn = document.getElementById('vp-bm-btn');
 if (!btn || !vp.course || vp.course.isIntro) return;
 const isBm = state.bookmarks.includes(vp.course.id);
 btn.classList.toggle('bookmarked', isBm);
 btn.innerHTML = isBm ? ICONS.bookmarkFill : ICONS.bookmark;
 }
 function toggleCurrentBookmark() { if (vp.course && !vp.course.isIntro) toggleBookmarkById(vp.course.id); }
 function finishVideoToQuiz() {
 if (!vp.course) return;
 const finishedCourse = vp.course;
 if (!finishedCourse.isIntro && finishedCourse.id != null) {
 try {
 const posMap = readStorageJSON('v238_lesson_pos', {});
 if (Object.prototype.hasOwnProperty.call(posMap, String(finishedCourse.id))) {
 delete posMap[String(finishedCourse.id)];
 writeStorage('v238_lesson_pos', JSON.stringify(posMap));
 }
 } catch (_) {}
 }
 stopAllAudio(); clearInterval(vp.timer); vp.timer = null; vp.playing = false;
 launchQuiz(Array.isArray(finishedCourse.quizzes) ? finishedCourse.quizzes : [], vp.quizContext);
 }
 
let showCrossClusterEdges = false;
 const COURSE_BY_ID = new Map();
 const COURSE_BY_NODE = new Map();
 function rebuildCourseIndex() {
 COURSE_BY_ID.clear();
 COURSE_BY_NODE.clear();
 for (const c of (COURSES || [])) {
 if (c && c.id !== undefined) COURSE_BY_ID.set(c.id, c);
 if (c && c.nodeId) COURSE_BY_NODE.set(String(c.nodeId), c);
 }
 }
 function validateCourseGraph() {
 return [];
 }

 function findCourseByKey(key) {
 if (key == null) return null;
 if (key === 'intro') return INTRO_COURSE;
 const num = Number(key);
 return COURSE_BY_ID.get(key) || (!Number.isNaN(num) ? COURSE_BY_ID.get(num) : null) || COURSE_BY_NODE.get(String(key)) || null;
 }
 function openCourse(id) {
 const c = findCourseByKey(id);
 if (c) startPlayer(c);
 else showToast('Урок не найден');
 }
 function openCourseQuizDirect(id) {
 const c = findCourseByKey(id);
 if (!c) return showToast('Квиз не найден');
 startPlayer(c, { startInQuiz: true });
 }
 function startDirQuiz(dir) {
 const qs = [];
 COURSES.filter(c => c.dir === dir).forEach(c => (c.quizzes || []).forEach(q => qs.push(Object.assign({}, q, { _courseId: c.id }))));
 document.getElementById('vp-dir-pill').textContent = 'Квиз • ' + (DIR_META[dir] ? DIR_META[dir].short : dir);
 document.getElementById('vp-bm-btn').classList.add('hidden');
 document.getElementById('vp-segs').innerHTML = '';
 document.getElementById('player-overlay').classList.remove('hidden');
 applySkinToDOM();
 launchQuiz(qs, { type: 'dir', dir: dir, title: DIR_META[dir].short });
 }
 
 function launchQuizStep1(list, ctx) {
 list = list.map(q => {
 const order = q.opts.map((_, i) => i);
 for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = order[i]; order[i] = order[j]; order[j] = t; }
 return { q: q.q, exp: q.exp, opts: order.map(i => q.opts[i]), ans: order.indexOf(q.ans), _courseId: q._courseId != null ? q._courseId : (ctx && ctx.type === 'course' ? ctx.id : null) };
 });
 stopAllAudio(); clearInterval(vp.timer); vp.timer = null; vp.playing = false; vp.course = null;
 vp.quizList = list; vp.quizContext = ctx; vp.quizIdx = 0; vp.quizScore = 0; vp.quizAnswered = false; vp.quizMarks = list.map(() => '');
 document.getElementById('vp-stage').classList.add('hidden');
 document.getElementById('vp-controls').classList.add('hidden');
 document.getElementById('vp-quiz').classList.remove('hidden');
 toggleVoicePanel(false); if (typeof closeTermPopup === 'function') closeTermPopup(); renderQuizStep();
 }
 function renderQuizStepStep1() {
 const host = document.getElementById('vp-quiz');
 const asset = skinAsset(state.skin);
 const list = vp.quizList;
 if (vp.quizIdx >= list.length) {
 let gainedXp = 0; const ctx = vp.quizContext || {};
 if (ctx.type === 'intro' && !state.introDone && vp.quizScore >= 1) { state.introDone = true; gainedXp = 100; }
 else if (ctx.type === 'course' && vp.quizScore === list.length && !state.completed.includes(ctx.id)) { state.completed.push(ctx.id); gainedXp = 150; }
 else if (ctx.type === 'dir') { const prev = state.quizBest['dir:' + ctx.dir] || 0; if (vp.quizScore > prev) state.quizBest['dir:' + ctx.dir] = vp.quizScore; }
 else if (ctx.type === 'boss') { const prev = state.quizBest['boss:' + ctx.dir] || 0; if (vp.quizScore > prev) state.quizBest['boss:' + ctx.dir] = vp.quizScore; }
 else if (ctx.type === 'blitz' && vp.quizScore >= 3) { state.blitzDone += 1; gainedXp = 50; }
 saveState(); updateProgressBadges();
 host.innerHTML =
 '<div style="text-align:center;padding:18px 8px;">' +
 '<img src="' + asset.full + '" alt="Гит" style="width:154px;height:154px;object-fit:contain;filter:drop-shadow(0 12px 24px rgba(0,0,0,0.4));margin-bottom:8px;" />' +
 '<div style="font-size:1.625rem;font-weight:900;margin-bottom:6px;">' + vp.quizScore + ' из ' + list.length + ' верно!</div>' +
 '<div style="font-size:0.875rem;color:rgba(255,255,255,0.72);font-weight:700;margin-bottom:16px;">' +
 (gainedXp > 0 ? 'Зачислено +' + gainedXp + ' XP в твой прогресс' : esc(ctx.title || 'Тренировка завершена')) +
 '</div><div class="quiz-summary-btn-row" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><button class="btn-primary" style="flex:1;min-width:140px;" type="button" onclick="closePlayer()">Готово</button><button class="btn-secondary" type="button" onclick="closePlayer();switchTab(\'tree\')">К дереву →</button></div></div>';
 return;
 }
 const item = list[vp.quizIdx];
 host.innerHTML =
 '<div class="quiz-mascot-bar"><img id="quiz-mascot-img" src="' + asset.full + '" alt="Гит" /><div>' +
 '<div class="quiz-dots">' + list.map((_, i) => '<span class="quiz-dot ' + (i === vp.quizIdx ? 'active' : (vp.quizMarks[i] || '')) + '"></span>').join('') + '</div>' +
 '<div style="font-size:0.75rem;font-weight:800;color:rgba(255,255,255,0.75);" id="quiz-mascot-line">Вопрос ' + (vp.quizIdx + 1) + ' из ' + list.length + ' — погнали!</div>' +
 '</div></div>' +
 '<div class="quiz-q">' + esc(item.q) + '</div>' +
 '<div id="quiz-opts" style="display:flex;flex-direction:column;gap:9px;">' +
 item.opts.map((o, i) => '<button class="quiz-opt" type="button" data-idx="' + i + '" onclick="answerQuiz(' + i + ')">' + esc(o) + '</button>').join('') +
 '</div><div id="quiz-feedback"></div>';
 }
 function answerQuizStep1(idx) {
 if (vp.quizAnswered) return;
 vp.quizAnswered = true;
 const item = vp.quizList[vp.quizIdx];
 const ok = idx === item.ans;
 if (ok) vp.quizScore += 1;
 vp.quizMarks[vp.quizIdx] = ok ? 'ok' : 'bad';
 document.querySelectorAll('.quiz-opt').forEach(btn => {
 const bi = Number(btn.dataset.idx);
 if (bi === item.ans) btn.classList.add('correct');
 else if (bi === idx) btn.classList.add('wrong');
 });
 const img = document.getElementById('quiz-mascot-img');
 if (img) img.classList.add(ok ? 'happy' : 'oops');
 document.getElementById('quiz-mascot-line').textContent = ok ? 'Точно в цель!' : 'Почти! Смотри разбор ниже.';
 document.getElementById('quiz-feedback').innerHTML =
 '<div class="quiz-exp">' + esc(item.exp || '') + '</div>' +
 '<button class="btn-primary" style="margin-top:10px;" type="button" onclick="nextQuizStep()">' +
 (vp.quizIdx + 1 < vp.quizList.length ? 'Следующий вопрос' : 'Посмотреть результат') + '</button>';
 }
 function nextQuizStep() { vp.quizIdx += 1; vp.quizAnswered = false; renderQuizStep(); }

 window.addEventListener('resize', () => {
 if (state.tab === 'home') drawTrackPath();
 if (state.tab === 'tree' && state.treeMode === 'graph') fitRadialView();
 });
 document.addEventListener('keydown', (e) => {
 const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
 if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
 if (e.key === 'Escape') {
 if (!document.getElementById('player-overlay').classList.contains('hidden')) {
 if (vp.panelOpen) toggleVoicePanel(false); else closePlayer();
 } else if (!document.getElementById('track-sheet').classList.contains('hidden')) closeDirSheet();
 }
 if (!document.getElementById('player-overlay').classList.contains('hidden') && !document.getElementById('vp-stage').classList.contains('hidden')) {
 if (e.key === ' ') { e.preventDefault(); togglePlay(); }
 if (e.key === 'ArrowRight') seekDelta(5);
 if (e.key === 'ArrowLeft') seekDelta(-5);
 }
 });



 async function bootstrapMobileApp() {
 // Embedded COURSES from ./src/data.js is the primary offline/APK source of truth
 // Skip 900KB synchronous localStorage serialization on boot; COURSES is bundled
 rebuildCourseIndex();
 syncThemeIcon();
 applySkinToDOM();
 updateProgressBadges();
 renderHome();
 }

 
const GIT_FALLBACK_IMG = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Ccircle cx='60' cy='60' r='56' fill='%23E0F4F0'/%3E%3Cellipse cx='60' cy='66' rx='30' ry='22' fill='%23249B8B'/%3E%3Cellipse cx='74' cy='64' rx='22' ry='11' fill='%23EE8336'/%3E%3Ccircle cx='50' cy='58' r='5' fill='%231C2521'/%3E%3Ccircle cx='51.5' cy='56.5' r='1.8' fill='%23FFFFFF'/%3E%3C/svg%3E";

 function installMobileResilience() {
 // Global error handler so a single JS error shows a recovery banner instead of silent blank blocks
 window.addEventListener('error', function(ev) {
 try {
 var main = document.getElementById('main-scroll');
 if (!main || document.getElementById('git-recovery-banner')) return;
 var banner = document.createElement('div');
 banner.id = 'git-recovery-banner';
 banner.style.cssText = 'margin:12px 0;padding:12px 14px;border-radius:16px;background:#FFF0E4;border:2px solid #EE8336;color:#1C2521;font-size:0.8125rem;font-weight:800;';
 var msg = (ev && ev.message) ? String(ev.message) : 'Ошибка скрипта';
 banner.innerHTML = '<div>Сбой в WebView: ' + esc(msg) + '</div>'
 + '<button type="button" onclick="location.reload()" style="margin-top:8px;padding:8px 12px;border-radius:12px;border:0;background:#249B8B;color:#fff;font-weight:900;cursor:pointer;">Перезагрузить</button>';
 main.prepend(banner);
 } catch (e) {}
 });

 // Image fallback for all mascot/avatar/icon <img> tags
 document.addEventListener('error', function(ev) {
 var t = ev && ev.target;
 if (!t || t.tagName !== 'IMG') return;
 if (t.dataset && t.dataset.gitFallbackApplied === '1') return;
 t.dataset.gitFallbackApplied = '1';
 t.src = GIT_FALLBACK_IMG;
 }, true);

 // Patch applySkinToDOM safely if present
 if (typeof window.applySkinToDOM === 'function') {
 var origApply = window.applySkinToDOM;
 window.applySkinToDOM = function() {
 try { origApply.apply(this, arguments); } catch (e) {}
 ['topbar-avatar-img', 'ring-avatar-img', 'hero-mascot-img', 'quiz-hero-mascot', 'vp-mascot-img'].forEach(function(id) {
 var el = document.getElementById(id);
 if (el && !el.getAttribute('src')) {
 el.src = GIT_FALLBACK_IMG;
 }
 });
 };
 }

 // Safe fallback rendering for track-map and home-fresh if empty after boot
 setTimeout(function() {
 try {
 var tm = document.getElementById('track-map');
 if (tm && !tm.children.length && typeof COURSES !== 'undefined' && Array.isArray(COURSES) && COURSES.length) {
 var sample = window.COURSES.slice(0, 6);
 tm.innerHTML = sample.map(function(c, i) {
 return '<button type="button" class="track-node-row pos-' + (i % 5) + '" onclick="openCourse(' + c.id + ')">'
 + '<span class="node-circle-wrap"><span class="node-circle">' + (i + 1) + '</span></span>'
 + '<span class="node-info"><span class="node-num">' + (c.nodeId || '') + '</span>'
 + '<div class="node-title">' + (c.title || '') + '</div>'
 + '<div class="node-meta">' + (c.dir || '') + '</div></span></button>';
 }).join('');
 }
 var hf = document.getElementById('home-fresh');
 if (hf && !hf.children.length && typeof COURSES !== 'undefined' && Array.isArray(COURSES) && COURSES.length) {
 var fresh = window.COURSES.slice(-6).reverse();
 hf.innerHTML = fresh.map(function(c) {
 return '<div class="fresh-card" onclick="openCourse(' + c.id + ')">'
 + '<div class="fresh-title">' + (c.title || '') + '</div>'
 + '<div class="fresh-meta">' + (c.dir || '') + '</div></div>';
 }).join('');
 }
 } catch (e) {}
 }, 350);
 }

 
function ensureOuterRing() {}

 window.__GIT_BOOTED = true;
 rebuildCourseIndex();
 installMobileResilience();
  // запуск перенесён в конец файла: там уже объявлено всё, что нужно для отрисовки
 
// === UPGRADE PACK: SRS Quizzes, Export/Import JSON, Dynamic Counters, Lesson Resume & A11y ===
 function getSrsMap() {
 const raw = readStorageJSON('v238_srs_map', {});
 return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
 }
 function saveSrsMap(map) {
 writeStorage('v238_srs_map', JSON.stringify(map || {}));
 }
 function recordQuizSrs(courseId, ok) {
 if (!courseId && courseId !== 0) return;
 const key = String(courseId);
 const map = getSrsMap();
 const prev = map[key] || { wrong: 0, right: 0, lastAt: 0 };
 if (ok) prev.right = (prev.right || 0) + 1;
 else prev.wrong = (prev.wrong || 0) + 1;
 prev.lastAt = Date.now();
 map[key] = prev;
 saveSrsMap(map);
 }

 // Override answerQuiz to track SRS stats
 
 function answerQuizStep2(idx) {
 if (vp && !vp.quizAnswered && vp.quizList && vp.quizList[vp.quizIdx]) {
 const item = vp.quizList[vp.quizIdx];
 const cid = item._courseId != null ? item._courseId : (vp.quizContext && vp.quizContext.type === 'course' ? vp.quizContext.id : null);
 recordQuizSrs(cid, idx === item.ans);
 }
 return answerQuizStep1.apply(this, arguments);
 }

 // Upgrade startBlitzQuiz to prioritize missed / stale questions (spaced repetition)
 function startBlitzQuiz() {
 const srs = getSrsMap();
 const pool = [];
 const now = Date.now();
 COURSES.forEach(c => {
 const st = srs[String(c.id)] || { wrong: 0, right: 0, lastAt: 0 };
 const ageDays = st.lastAt ? (now - st.lastAt) / 86400000 : 30;
 const priority = (st.wrong || 0) * 3 + Math.min(ageDays, 14) * 0.25 + Math.random() * 1.5;
 (c.quizzes || []).forEach(q => {
 pool.push(Object.assign({}, q, { _courseId: c.id, _prio: priority }));
 });
 });
 pool.sort((a, b) => b._prio - a._prio);
 const picked = pool.slice(0, 15);
 for (let i = picked.length - 1; i > 0; i--) {
 const j = Math.floor(Math.random() * (i + 1));
 const t = picked[i]; picked[i] = picked[j]; picked[j] = t;
 }
 document.getElementById('vp-dir-pill').textContent = 'Блиц • 5 вопросов';
 document.getElementById('vp-bm-btn').classList.add('hidden');
 document.getElementById('vp-segs').innerHTML = '';
 document.getElementById('player-overlay').classList.remove('hidden');
 if (typeof applySkinToDOM === 'function') applySkinToDOM();
 launchQuiz(picked.slice(0, 5), { type: 'blitz', title: 'Блиц-тренировка (SRS)' });
 }

 // Export & Import JSON backup
 function exportProgressJSON() {
 try {
 const backup = {
 app: 'git-skill-tree',
 schemaVersion: 2,
 version: 'ver.246',
 exportedAt: new Date().toISOString(),
 data: {
 done: state.completed || [],
 bookmarks: state.bookmarks || [],
 friends: state.friends || [],
 messages: state.chat || [],
 skin: state.skin || 'classic',
 goal: state.goalId || '',
 srs: getSrsMap(),
 introDone: !!state.introDone,
 blitzDone: state.blitzDone || 0,
 quizBest: state.quizBest || {},
 lessonPos: readStorageJSON('v238_lesson_pos', {}),
 caughtTerms: getCaughtTerms(),
 bossWins: readStorageJSON('v246_boss_wins', []),
 reviewDay: readStorage('v246_review_day', ''),
 streakDays: readStorage('v231_streak_days', '1'),
 lastVisit: readStorage('v231_last_visit', '')
 }
 };
 const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
 const url = URL.createObjectURL(blob);
 const a = document.createElement('a');
 a.href = url;
 a.download = 'git-progress-' + todayKey() + '.json';
 document.body.appendChild(a);
 a.click();
 a.remove();
 setTimeout(() => URL.revokeObjectURL(url), 1000);
 showToast('Бэкап прогресса сохранён');
 } catch (err) {
 showToast('Не удалось экспортировать JSON');
 }
 }
 function triggerImportProgressJSON() {
 const inp = document.getElementById('import-json-input');
 if (inp) inp.click();
 }
 function importProgressJSON(ev) {
 const input = ev && ev.target;
 const file = input && input.files ? input.files[0] : null;
 if (!file) return;
 if (file.size > 5 * 1024 * 1024) {
 showToast('Файл слишком большой (максимум 5 МБ)');
 input.value = '';
 return;
 }
 const reader = new FileReader();
 reader.onerror = function() {
 showToast('Не удалось прочитать файл');
 input.value = '';
 };
 reader.onload = function() {
 try {
 const parsed = JSON.parse(String(reader.result || '{}'));
 const d = parsed && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
 if (!d || typeof d !== 'object' || Array.isArray(d)) throw new Error('Invalid backup shape');
 const validIds = new Set(COURSES.map(course => course.id));
 const cleanIds = value => Array.from(new Set(value.filter(id => Number.isInteger(id) && validIds.has(id))));
 const isPlainObject = value => value && typeof value === 'object' && !Array.isArray(value);

 const nextState = {};
 const storageUpdates = {};
 const rawDone = Array.isArray(d.completed) ? d.completed : (Array.isArray(d.done) ? d.done : null);
 if (rawDone) nextState.completed = cleanIds(rawDone);
 if (Array.isArray(d.bookmarks)) nextState.bookmarks = cleanIds(d.bookmarks);
 if (Array.isArray(d.friends)) {
 nextState.friends = d.friends
 .filter(item => item && typeof item.name === 'string' && item.name.trim())
 .map(item => Object.assign({ name: item.name.trim().slice(0, 80), done: clampNum(item.done, 0, COURSES.length, 0) },
        /^[0-9A-F]{10}$/.test(item.code) ? { code: item.code, xp: clampNum(item.xp, 0, 1000000, 0) } : {}));
 }
 const rawChat = Array.isArray(d.chat) ? d.chat : (Array.isArray(d.messages) ? d.messages : null);
 if (rawChat) {
 nextState.chat = rawChat
 .filter(item => item && typeof item.text === 'string' && item.text.trim())
 .map(item => ({ text: item.text.trim().slice(0, 4000), time: typeof item.time === 'string' ? item.time.slice(0, 16) : '' }));
 }
 if (isValidSkinId(d.skin)) {
 nextState.skin = d.skin;
 nextState.previewSkin = d.skin;
 }
 const rawGoal = typeof d.goalId === 'string' ? d.goalId : (typeof d.goal === 'string' ? d.goal : '');
 if (rawGoal && NODE_MAP[rawGoal]) nextState.goalId = rawGoal;
 if (typeof d.introDone === 'boolean') nextState.introDone = d.introDone;
 if (d.blitzDone !== undefined) nextState.blitzDone = clampNum(d.blitzDone, 0, 999999, 0);
 if (isPlainObject(d.quizBest)) {
 const cleanBest = {};
 let legacyJunctionSum = 0;
 let hasLegacyJunction = false;
 Object.keys(d.quizBest).forEach(k => {
 const v = d.quizBest[k];
 if (typeof v !== 'number' || !Number.isFinite(v) || v < 0 || v > 500) return;
 if (k === 'dir:Цели на стыке' || k === 'dir:Междисциплинарные темы') {
 legacyJunctionSum += Math.floor(v);
 hasLegacyJunction = true;
 return;
 }
 cleanBest[String(k).slice(0, 80)] = Math.floor(v);
 });
 if (hasLegacyJunction) {
 cleanBest['dir:Стык наук'] = Math.min(500, Math.max(cleanBest['dir:Стык наук'] || 0, legacyJunctionSum));
 }
 nextState.quizBest = cleanBest;
 }
 if (d.audioMode === 'tts' || d.audioMode === 'auto') nextState.audioMode = d.audioMode;
 if (typeof d.voiceName === 'string') nextState.voiceName = d.voiceName.slice(0, 160);
 if (d.ttsPitch !== undefined) nextState.ttsPitch = clampNum(d.ttsPitch, 0.85, 1.20, 1.06);
 if (d.ttsRate !== undefined) nextState.ttsRate = clampNum(d.ttsRate, 0.88, 1.24, 1.06);
 if (isPlainObject(d.srs)) {
 const cleanSrs = {};
 Object.keys(d.srs).forEach(key => {
 const id = Number(key);
 const item = d.srs[key];
 if (!validIds.has(id) || !isPlainObject(item)) return;
 cleanSrs[String(id)] = {
 wrong: clampNum(item.wrong, 0, 1000000, 0),
 right: clampNum(item.right, 0, 1000000, 0),
 lastAt: clampNum(item.lastAt, 0, Date.now(), 0)
 };
 });
 storageUpdates['v238_srs_map'] = JSON.stringify(cleanSrs);
 }
 if (isPlainObject(d.lessonPos)) {
 const cleanPositions = {};
 Object.keys(d.lessonPos).forEach(key => {
 const id = Number(key);
 if (validIds.has(id)) cleanPositions[String(id)] = Math.floor(clampNum(d.lessonPos[key], 0, 864000, 0));
 });
 storageUpdates['v238_lesson_pos'] = JSON.stringify(cleanPositions);
 }
 if (Array.isArray(d.bossWins)) storageUpdates['v246_boss_wins'] = JSON.stringify(Array.from(new Set(d.bossWins.filter(x => typeof x === 'string' && CORE_DIRS.includes(x)))));
 if (typeof d.reviewDay === 'string' && (!d.reviewDay || /^\d{4}-\d{2}-\d{2}$/.test(d.reviewDay))) storageUpdates['v246_review_day'] = d.reviewDay;
 if (d.streakDays !== undefined) {
 nextState.streakDays = Math.floor(clampNum(d.streakDays, 1, 9999, 1));
 storageUpdates['v231_streak_days'] = String(nextState.streakDays);
 }
 if (typeof d.lastVisit === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.lastVisit)) {
 storageUpdates['v231_last_visit'] = d.lastVisit;
 }
 if (Array.isArray(d.caughtTerms)) {
 const cleanCaught = Array.from(new Set(
 d.caughtTerms
 .filter(t => typeof t === 'string' && t.trim())
 .map(t => t.trim().toLowerCase().slice(0, 120))
 ));
 storageUpdates['v245_caught_terms'] = JSON.stringify(cleanCaught);
 }

 Object.assign(state, nextState);
 Object.keys(storageUpdates).forEach(key => writeStorage(key, storageUpdates[key]));
 saveState();
 applySkinToDOM();
 updateProgressBadges();
 renderHome();
 renderCourses();
 renderRadialTree();
 renderGlossary();
 renderProfile();
 populateVoiceSelect();
 updateAudioSourceUI();
 showToast('Прогресс восстановлен из JSON');
 } catch (e) {
 console.warn('[backup] import rejected:', e);
 showToast('Ошибка: файл резервной копии повреждён или несовместим');
 } finally {
 input.value = '';
 }
 };
 reader.readAsText(file);
 }
 // Dynamic UI counters synced with COURSES.length
 function syncDynamicCounters() {
 const total = Array.isArray(COURSES) ? COURSES.length : 0;
 const allBtn = document.getElementById('home-all-courses-btn');
 if (allBtn) allBtn.textContent = 'Все ' + total + ' →';
 const treeSub = document.getElementById('tree-page-sub');
 if (treeSub) treeSub.textContent = total + ' тем: ' + COURSES.filter(c => CORE_DIRS.includes(c.dir)).length + ' базовых, ' + COURSES.filter(c => c.dir === 'Стык наук').length + ' на стыке и ' + COURSES.filter(c => c.dir === 'Мега-цели').length + ' мега-целей';
 const qSub = document.getElementById('quiz-hero-sub');
 if (qSub) qSub.textContent = 'Со всех ' + total + ' курсов • +50 XP за прохождение';
 const stDone = document.getElementById('st-done');
 if (stDone) {
 const doneCount = Array.isArray(state.completed) ? state.completed.length : 0;
 stDone.textContent = doneCount + '/' + total;
 }
 }

 // Keyboard shortcuts for radial tree zoom (player shortcuts handled in primary keydown listener)
 document.addEventListener('keydown', function(e) {
 const overlay = document.getElementById('player-overlay');
 if (overlay && !overlay.classList.contains('hidden')) return;
 const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
 if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
 const treePane = document.getElementById('tab-tree');
 if (treePane && treePane.classList.contains('active')) {
 if (e.key === '+' || e.key === '=') zoomRadial(0.24);
 else if (e.key === '-') zoomRadial(-0.24);
 else if (e.key === '0') fitRadialView();
 }
 });

 // Save/restore lesson resume position in localStorage
 
 function closePlayerStep2() {
 try {
 if (vp && vp.course && vp.course.id && typeof vp.elapsed === 'number' && vp.elapsed > 2) {
 const posMap = readStorageJSON('v238_lesson_pos', {});
 posMap[String(vp.course.id)] = Math.floor(vp.elapsed);
 writeStorage('v238_lesson_pos', JSON.stringify(posMap));
 }
 } catch (_) {}
 return closePlayerStep1.apply(this, arguments);
 }

 // Run dynamic counters sync on load
 syncDynamicCounters();
 
 function updateProgressBadges() {
 updateProgressBadgesStep1.apply(this, arguments);
 syncDynamicCounters();
 }


 // === DAY 2: FTUE Onboarding & "Available Now" Node Highlighting ===
 const FTUE_DONE_KEY = 'git_ftue_done_v1';
 let ftueSelectedGoal = 'bridge_ml';

 function isNodeAvailable(n) {
 if (!n || isNodeDone(n)) return false;
 if (n.type === 'intro') return !state.introDone;
 const reqs = n.requires || [];
 if (!reqs.length) return true;
 return reqs.every(rid => isNodeDone(getNode(rid)));
 }

 function openFtueIfNeeded() {
 try {
 if (readStorage(FTUE_DONE_KEY, '0') === '1') return;
 if (state.introDone || (state.completed && state.completed.length > 0)) {
 writeStorage(FTUE_DONE_KEY, '1');
 return;
 }
 if (window.playWelcome && playWelcome(openFtueIfNeeded)) return;
 renderFtueOverlay();
 const el = document.getElementById('ftue-overlay');
 if (el) el.classList.remove('hidden');
 } catch (e) {}
 }

 function renderFtueOverlay() {
 const mImg = document.getElementById('ftue-mascot-img');
 if (mImg) mImg.src = skinAsset(state.skin).full;
 const grid = document.getElementById('ftue-goals-grid');
 if (!grid) return;
 const picks = QUICK_GOALS.slice(0, 6);
 if (!picks.includes(ftueSelectedGoal)) ftueSelectedGoal = picks[0] || 'bridge_ml';
 grid.innerHTML = picks.map(gid => {
 const gn = getNode(gid);
 if (!gn) return '';
 const steps = collectPathIds(gid).length;
 const active = ftueSelectedGoal === gid;
 return '<button type="button" class="ftue-goal-btn ' + (active ? 'active' : '') + '" onclick="selectFtueGoal(\'' + gid + '\')">' +
 '<span>' + esc(gn.short) + '</span>' +
 '<span class="meta">' + steps + ' шаг.</span>' +
 '</button>';
 }).join('');
 }

 function selectFtueGoal(gid) {
 if (!NODE_MAP[gid]) return;
 ftueSelectedGoal = gid;
 renderFtueOverlay();
 }

 function dismissFtue(skipLaunch) {
 writeStorage(FTUE_DONE_KEY, '1');
 const el = document.getElementById('ftue-overlay');
 if (el) el.classList.add('hidden');
 if (skipLaunch) showToast('Цель можно сменить в любой момент');
 }

 function confirmFtueStart() {
 state.goalId = ftueSelectedGoal || 'bridge_ml';
 saveState();
 dismissFtue(false);
 renderHome();
 const pathIds = collectPathIds(state.goalId);
 const firstUnfinished = pathIds.find(id => !isNodeDone(getNode(id)));
 if (firstUnfinished) {
 const nd = getNode(firstUnfinished);
 if (nd && nd.type === 'intro') openIntro();
 else if (nd && nd.courseId != null) openCourse(nd.courseId);
 }
 }

 // Wrap renderRadialTree to highlight "available now" nodes with pulsing halo
 
 function renderRadialTreeStep2() {
 renderRadialTreeStep1.apply(this, arguments);
 const svg = document.getElementById('radial-tree-svg');
 if (!svg) return;
 const ns = 'http://www.w3.org/2000/svg';
 svg.querySelectorAll('.radial-avail-halo').forEach(el => el.remove());
 const curPathSet = new Set(state.goalId ? collectPathIds(state.goalId) : []);
 SKILL_NODES.forEach(n => {
 if (!isNodeShownOnTree(n, curPathSet)) return;
 if (!isNodeAvailable(n)) return;
 const halo = document.createElementNS(ns, 'circle');
 halo.setAttribute('class', 'radial-avail-halo');
 halo.setAttribute('cx', n.x.toFixed(1));
 halo.setAttribute('cy', n.y.toFixed(1));
 const nr = n.type === 'intro' ? 36 : (n.type === 'mega' ? 27 : (n.type === 'bridge' ? (n.outerRing ? 19 : 24) : 16));
 halo.setAttribute('r', String(nr + 7));
 svg.appendChild(halo);
 });
 }

 // Trigger FTUE on first visit after boot settles
 setTimeout(openFtueIfNeeded, 260);


 // === DAY 3: Tree UX Polish (Hitboxes + Goal Camera Focus), Quiz Combo & Weak-Topics Review ===
 function focusNodeOnRadial(nodeId) {
 const n = getNode(nodeId);
 const vpEl = document.getElementById('radial-viewport');
 if (!n || !vpEl) return;
 const r = vpEl.getBoundingClientRect();
 if (!r.width || !r.height) return;
 radialView.scale = Math.max(0.85, Math.min(1.15, Math.min(r.width, r.height) / 420));
 radialView.tx = r.width / 2 - (n.x + RADIAL_VIEW_PAD) * radialView.scale;
 radialView.ty = r.height / 2 - (n.y + RADIAL_VIEW_PAD) * radialView.scale;
 applyRadialTransform();
 }

 // Wrap setGoalByIdx to auto-focus camera on selected goal when in Tree view
 
 function setGoalByIdx(i) {
 const res = setGoalByIdxStep1.apply(this, arguments);
 const n = SKILL_NODES[i];
 if (n && state.tab === 'tree' && state.treeMode === 'graph') {
 requestAnimationFrame(() => focusNodeOnRadial(n.id));
 }
 return res;
 }

 // Enhance renderRadialTree with larger invisible touch hitboxes for mobile fingers
 
 function renderRadialTree() {
 renderRadialTreeStep2.apply(this, arguments);
 const svg = document.getElementById('radial-tree-svg');
 if (!svg) return;
 const ns = 'http://www.w3.org/2000/svg';
 svg.querySelectorAll('.radial-node').forEach(g => {
 if (g.querySelector('.hit-pad')) return;
 const mainCircle = g.querySelector('circle');
 if (!mainCircle) return;
 const cx = mainCircle.getAttribute('cx');
 const cy = mainCircle.getAttribute('cy');
 const r = Number(mainCircle.getAttribute('r') || 18);
 const pad = document.createElementNS(ns, 'circle');
 pad.setAttribute('class', 'hit-pad');
 pad.setAttribute('cx', cx);
 pad.setAttribute('cy', cy);
 pad.setAttribute('r', String(Math.max(28, r + 10)));
 g.insertBefore(pad, mainCircle);
 });
 }

 // Quiz combo & missed-questions tracker
 let quizCombo = 0;
 let quizBestCombo = 0;
 let quizMissed = [];

 
 function launchQuiz(list, ctx) {
 quizCombo = 0;
 quizBestCombo = 0;
 quizMissed = [];
 return launchQuizStep1.apply(this, arguments);
 }

 
 function answerQuiz(idx) {
 if (vp && !vp.quizAnswered && vp.quizList && vp.quizList[vp.quizIdx]) {
 const item = vp.quizList[vp.quizIdx];
 if (idx === item.ans) {
 quizCombo += 1;
 if (quizCombo > quizBestCombo) quizBestCombo = quizCombo;
 } else {
 quizCombo = 0;
 quizMissed.push(Object.assign({}, item));
 }
 }
 return answerQuizStep2.apply(this, arguments);
 }

 function retryMissedQuiz() {
 if (!quizMissed.length) return;
 const retryList = quizMissed.slice();
 launchQuiz(retryList, { type: 'retry', title: 'Работа над ошибками' });
 }

 
 function renderQuizStepStep2() {
 renderQuizStepStep1.apply(this, arguments);
 const host = document.getElementById('vp-quiz');
 if (!host) return;

 // Active question view: inject combo pill if streak >= 2
 if (vp && vp.quizIdx < vp.quizList.length) {
 const bar = host.querySelector('.quiz-mascot-bar');
 if (bar && quizCombo >= 2 && !bar.querySelector('.quiz-combo-pill')) {
 const pill = document.createElement('span');
 pill.className = 'quiz-combo-pill';
 pill.textContent = '🔥 ' + quizCombo + ' подряд';
 bar.appendChild(pill);
 }
 return;
 }

 // Summary screen: inject stats grid + "Повторить слабые" button above button row
 if (vp && vp.quizIdx >= vp.quizList.length) {
 const anchor = host.querySelector('.quiz-summary-btn-row') || host.querySelector('.btn-primary');
 if (anchor && !host.querySelector('.quiz-summary-stats')) {
 const stats = document.createElement('div');
 stats.className = 'quiz-summary-stats';
 stats.innerHTML =
 '<div class="quiz-stat-box"><div class="val">' + vp.quizScore + '/' + vp.quizList.length + '</div><div class="lbl">Верно</div></div>' +
 '<div class="quiz-stat-box"><div class="val">🔥 ' + quizBestCombo + '</div><div class="lbl">Макс. комбо</div></div>' +
 '<div class="quiz-stat-box"><div class="val">' + quizMissed.length + '</div><div class="lbl">Ошибок</div></div>';
 anchor.parentNode.insertBefore(stats, anchor);

 if (quizMissed.length > 0) {
 const actions = document.createElement('div');
 actions.className = 'quiz-summary-actions';
 actions.style.marginBottom = '10px';
 const retryBtn = document.createElement('button');
 retryBtn.type = 'button';
 retryBtn.className = 'btn-orange';
 retryBtn.textContent = 'Повторить слабые (' + quizMissed.length + ')';
 retryBtn.onclick = retryMissedQuiz;
 actions.appendChild(retryBtn);
 anchor.parentNode.insertBefore(actions, anchor);
 }
 }
 }
 }


 // === DAY 4: Mobile Media Lifecycle, Auto-Pause & Next-Scene Preload ===
 let pausedByBackground = false;
 let preloadAudioEl = null;

 function preloadNextSceneAudio(nextIdx) {
 try {
 if (!vp || !vp.course || !Array.isArray(vp.course.scenes)) return;
 const nextScene = vp.course.scenes[nextIdx];
 if (!nextScene || !nextScene.audio || state.audioMode === 'tts') return;
 if (vp.audioCache && vp.audioCache[nextScene.audio] === false) return;
 if (!preloadAudioEl) {
 preloadAudioEl = new Audio();
 preloadAudioEl.preload = 'metadata';
 }
 if (preloadAudioEl.getAttribute('src') !== nextScene.audio) {
 preloadAudioEl.setAttribute('src', nextScene.audio);
 preloadAudioEl.load();
 }
 } catch (_) {}
 }

 
 function activateSceneAudio(idx) {
 const res = activateSceneAudioStep1.apply(this, arguments);
 if (vp && vp.course && Array.isArray(vp.course.scenes) && idx + 1 < vp.course.scenes.length) {
 preloadNextSceneAudio(idx + 1);
 }
 return res;
 }

 function pausePlayerForBackground() {
 const overlay = document.getElementById('player-overlay');
 if (!overlay || overlay.classList.contains('hidden')) return;
 // Записанная озвучка играет и в фоне; голос браузера там ненадёжен, его ставим на паузу
 if (vp && vp.audioActive && vp.voice && vp.audioEl && !vp.audioEl.paused) return;
 if (vp && vp.course && vp.playing) {
 pausedByBackground = true;
 togglePlay();
 try {
 if (typeof vp.elapsed === 'number' && vp.elapsed > 2) {
 const posMap = readStorageJSON('v238_lesson_pos', {});
 posMap[String(vp.course.id)] = Math.floor(vp.elapsed);
 writeStorage('v238_lesson_pos', JSON.stringify(posMap));
 }
 } catch (_) {}
 }
 }

 function handleAppForeground() {
 if (!pausedByBackground) return;
 pausedByBackground = false;
 const overlay = document.getElementById('player-overlay');
 if (overlay && !overlay.classList.contains('hidden') && vp && vp.course && !vp.playing) {
 showToast('Пауза из-за фона — нажми старт');
 }
 }

 document.addEventListener('visibilitychange', function() {
 if (document.hidden) pausePlayerForBackground();
 else handleAppForeground();
 });
 window.addEventListener('pagehide', pausePlayerForBackground);

 // Optional Capacitor App plugin lifecycle hook if present in native shell
 (function hookCapacitorLifecycle() {
 try {
 const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
 if (capApp && typeof capApp.addListener === 'function') {
 capApp.addListener('appStateChange', function(st) {
 if (st && st.isActive === false) pausePlayerForBackground();
 else handleAppForeground();
 });
 }
 } catch (_) {}
 })();


 // === V5: Token Coverage & Video/Audio Manifest Audit ===
 function getTokenCoverageReport() {
 const courseNodeIds = new Set((COURSES || []).map(c => c.nodeId));
 const missingNodes = (SKILL_NODES || []).filter(n => n.type !== 'intro' && !courseNodeIds.has(n.id));
 const totalScenes = (COURSES || []).reduce((acc, c) => acc + (Array.isArray(c.scenes) ? c.scenes.length : 0), 0);
 const totalQuizzes = (COURSES || []).reduce((acc, c) => acc + (Array.isArray(c.quizzes) ? c.quizzes.length : 0), 0);
 return {
 coursesCount: (COURSES || []).length,
 skillNodesCount: (SKILL_NODES || []).length,
 missingNodesCount: missingNodes.length,
 totalScenes,
 totalQuizzes
 };
 }
 window.getTokenCoverageReport = getTokenCoverageReport;

// === V7: Glossary Tab & Auto-Popup Terms During Video ===
let glossaryQuery = '';
const glossaryOpenKeys = new Set();
function toggleGlossaryItem(btn) {
  const card = btn && btn.closest('.glossary-card');
  if (!card) return;
  const key = card.getAttribute('data-term-key') || '';
  const willOpen = !card.classList.contains('open');
  card.classList.toggle('open', willOpen);
  btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  if (key) {
    if (willOpen) glossaryOpenKeys.add(key);
    else glossaryOpenKeys.delete(key);
  }
}
let termPopupTimer = null;
let lastAutoPopupKey = '';
let lastShownTermKey = '';
let shownTermKeysInCourse = new Set();

function onGlossarySearch(val) {
 glossaryQuery = String(val || '').trim().toLowerCase();
 renderGlossary();
}

var glossaryDir;
let glossaryOnlyCaught = false;
function toggleGlossaryCaught() {
  glossaryOnlyCaught = !glossaryOnlyCaught;
  renderGlossary();
}
function glossaryDirOf(item) {
  const c = COURSE_BY_ID.get(item.courseId);
  return c ? c.dir : 'Прочее';
}
function setGlossaryDir(i) {
  glossaryDir = ['Все', ...new Set((window.GLOSSARY || []).map(glossaryDirOf))][i] || 'Все';
  renderGlossary();
}
function renderGlossaryStep1() {
  const host = document.getElementById('glossary-list');
  const sub = document.getElementById('glossary-sub');
  const list = Array.isArray(window.GLOSSARY) ? window.GLOSSARY : [];
  if (!host) return;
  const validGlKeys = new Set(list.map(g => String(g.term || '').trim().toLowerCase()));
  const caughtSet = new Set((typeof getCaughtTerms === 'function' ? getCaughtTerms() : []).filter(k => validGlKeys.has(k)));
  let chips = document.getElementById('glossary-chips');
  if (!chips) {
    chips = document.createElement('div');
    chips.id = 'glossary-chips';
    host.before(chips);
  }
  const caughtChip = '<button type="button" class="gl-chip caught-filter' + (glossaryOnlyCaught ? ' active' : '') + '" onclick="toggleGlossaryCaught()">✓ Поймано (' + caughtSet.size + ')</button>';
  chips.innerHTML = caughtChip + ['Все', ...new Set(list.map(glossaryDirOf))].map((d, i) =>
    '<button type="button" class="gl-chip' + (d === (glossaryDir || 'Все') ? ' active' : '') + '" onclick="setGlossaryDir(' + i + ')">' + esc((DIR_META[d] && DIR_META[d].short) || d) + '</button>').join('');
  const filtered = list
    .filter(item => !glossaryOnlyCaught || caughtSet.has(String(item.term || '').trim().toLowerCase()))
    .filter(item => !glossaryDir || glossaryDir === 'Все' || glossaryDirOf(item) === glossaryDir)
    .filter(item => (item.term + ' ' + item.cat + ' ' + item.desc + ' ' + (item.courseTitle || '')).toLowerCase().includes(glossaryQuery))
    .sort((x, y) => x.term.localeCompare(y.term, 'ru'));
  if (sub) sub.textContent = 'Терминов: ' + filtered.length + ' из ' + list.length + ', по алфавиту';
  if (!filtered.length) {
    host.innerHTML = '<div class="panel-card empty-box">Термин не найден. Попробуй другой запрос.</div>';
    return;
  }
  let letter = '';
  const autoOpen = Boolean(glossaryQuery && filtered.length <= 3);
  host.innerHTML = filtered.map(item => {
    const first = item.term.charAt(0).toUpperCase();
    const head = first !== letter ? '<div class="gl-letter">' + esc(letter = first) + '</div>' : '';
    const termKey = String(item.term || '').trim().toLowerCase();
    const isOpen = autoOpen || glossaryOpenKeys.has(termKey);
    const displayTerm = item.term.replace(/^[а-яё](?=[а-яё-]*(\s|$))/, c => c.toUpperCase());
    const srcBtn = item.courseId != null
      ? '<button type="button" class="glossary-src" onclick="event.stopPropagation(); openCourse(' + item.courseId + ')">Урок: ' + esc(item.courseTitle || '') + ' →</button>'
      : '';
    return head + '<div class="glossary-card' + (isOpen ? ' open' : '') + '" data-term-key="' + esc(termKey) + '">' +
      '<button type="button" class="glossary-top glossary-toggle" aria-expanded="' + (isOpen ? 'true' : 'false') + '" onclick="toggleGlossaryItem(this)">' +
        '<div class="glossary-term">' + esc(displayTerm) + '</div>' +
        '<span class="glossary-meta">' +
          '<span class="glossary-cat">' + esc(item.cat || 'Термин') + '</span>' +
          '<svg class="glossary-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>' +
        '</span>' +
      '</button>' +
      '<div class="glossary-body">' +
        '<div class="glossary-desc">' + esc(item.desc) + '</div>' +
        srcBtn +
      '</div>' +
    '</div>';
  }).join('');
}

function escapeRegExp(s) {
 return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function termMatchesText(term, hay) {
 const clean = String(term || '').replace(/\s*\([^)]*\)/g, '').trim().toLowerCase();
 if (clean.length < 3) return false;
 const stem = clean.length >= 6 && /[а-яё]/.test(clean) && clean.indexOf(' ') < 0 ? clean.slice(0, -1) : clean;
 const re = new RegExp('(^|[^a-zа-яё0-9])' + escapeRegExp(stem), 'i');
 return re.test(hay);
}

function showTermPopupStep1(item, autoHideMs) {
 const popup = document.getElementById('vp-term-popup');
 if (!popup || !item) return;
 const isFact = !!item.isFact;
 popup.classList.toggle('is-fact', isFact);
 document.getElementById('vp-term-badge').textContent = isFact ? 'Научный факт' : ('Термин • ' + (item.cat || 'Словарь'));
 document.getElementById('vp-term-title').textContent = item.term || '';
 document.getElementById('vp-term-desc').textContent = item.desc || '';
 popup.classList.remove('hidden');
 clearTimeout(termPopupTimer);
 if (autoHideMs && autoHideMs > 0) {
 termPopupTimer = setTimeout(() => closeTermPopup(), autoHideMs);
 }
}

function openCurrentSceneFact(ev) {
 if (ev && ev.stopPropagation) ev.stopPropagation();
 if (!vp.course) return;
 const scene = vp.course.scenes[vp.sceneIdx];
 if (!scene || !scene.fact) return;
 showTermPopup({ isFact: true, term: scene.h, desc: scene.fact }, 6800);
}

function closeTermPopup() {
 clearTimeout(termPopupTimer);
 const popup = document.getElementById('vp-term-popup');
 if (popup) popup.classList.add('hidden');
}

function findSceneTermMatch(scene, course, excludeKeys) {
 const list = Array.isArray(window.GLOSSARY) ? window.GLOSSARY : [];
 if (!list.length || !scene) return null;
 const hay = ((scene.h || '') + ' ' + (scene.v || '') + ' ' + (scene.t || '')).toLowerCase();
 const sceneTextNorm = String(scene.t || '').trim().toLowerCase();
 const skip = excludeKeys || new Set();
 let fallback = null;
 for (let i = 0; i < list.length; i++) {
 const g = list[i];
 const tKey = String(g.term || '').trim().toLowerCase();
 if (!tKey || skip.has(tKey)) continue;
 if (String(g.desc || '').trim().toLowerCase() === sceneTextNorm) continue;
 if (!termMatchesText(g.term, hay)) continue;
 if (course && g.courseId === course.id) return g;
 if (!fallback) fallback = g;
 }
 return fallback;
}


function renderVideoFrame(syncScrub) {
 const prevScene = vp.lastSceneRendered;
 const res = renderVideoFrameStep1.apply(this, arguments);
 if (vp.course && vp.playing && vp.lastSceneRendered !== prevScene) {
 const loc = locateElapsed(vp.elapsed);
 const scene = vp.course.scenes[loc.idx];
 const key = String(vp.course.id) + ':' + String(loc.idx);
 if (key !== lastAutoPopupKey) {
 lastAutoPopupKey = key;
 if (scene && scene.fact && (loc.idx === 1 || loc.idx === 3)) {
 showTermPopup({ isFact: true, term: scene.h, desc: scene.fact }, 5600);
 } else {
 const match = findSceneTermMatch(scene, vp.course, shownTermKeysInCourse);
 const termKey = match ? String(match.term || '').trim().toLowerCase() : '';
 if (match && termKey) {
 lastShownTermKey = termKey;
 shownTermKeysInCourse.add(termKey);
 showTermPopup(match, 4800);
 }
 }
 }
 }
 return res;
 }


function closePlayerStep3() {
 closeTermPopup();
 lastAutoPopupKey = '';
 lastShownTermKey = '';
 shownTermKeysInCourse = new Set();
 return closePlayerStep2.apply(this, arguments);
 }

// === V7.1: Subject Mode & Glossary Enhancements ===
function startSubjectMode(dir) {
 if (!CORE_DIRS.includes(dir)) return;
 state.subjectModeDir = dir;
 state.dir = dir;
 state.onlyBookmarks = false;
 state.query = '';
 const search = document.getElementById('course-search');
 if (search) search.value = '';
 state.treeMode = 'list';
 switchTab('tree');
 setTreeMode('list', true);
 showToast('Режим изучения: ' + ((DIR_META[dir] && DIR_META[dir].short) || dir));
}
function exitSubjectMode() {
 state.subjectModeDir = '';
 state.dir = 'Все';
 renderFilters();
 renderCourses();
}

// === V8: Branch-Locked Skins (9 total) + Retention ("Next Skin" & Caught Terms) ===
const V8_SKINS = [
 { id: 'classic', asset: 'classic', name: 'Классик', desc: 'Базовый вид', unlockDir: null },
 { id: 'explorer', asset: 'explorer', name: 'Экспедитор', desc: 'Стартовый исследователь', unlockDir: null },
 { id: 'math', asset: 'math', name: 'Аналитик', desc: 'Пройди всю Математику', unlockDir: 'Математика и логика' },
 { id: 'physicist', asset: 'engineer', name: 'Тесла-Гит', desc: 'Пройди всю Физику', unlockDir: 'Физика' },
 { id: 'chemist', asset: 'chemist', name: 'Лаборант', desc: 'Пройди всю Химию', unlockDir: 'Химия' },
 { id: 'biologist', asset: 'biologist', name: 'Биолог', desc: 'Пройди всю Биологию', unlockDir: 'Биология и генетика' },
 { id: 'stoic', asset: 'stoic', name: 'Стоик', desc: 'Пройди всю Философию', unlockDir: 'Философия и общество' },
 { id: 'artdir', asset: 'artdir', name: 'Арт-директор', desc: 'Пройди всё Искусство', unlockDir: 'Искусство' },
 { id: 'architect', asset: 'dev', name: 'Архитектор ИИ', desc: 'Пройди весь ИИ и код', unlockDir: 'ИИ и код' }
];

function getV8Skin(id) {
 return V8_SKINS.find(s => s.id === id) || V8_SKINS[0];
}
function getSkinProgress(s) {
 if (!s || !s.unlockDir) return { done: 1, total: 1, left: 0, pct: 100 };
 const list = (COURSES || []).filter(c => c.dir === s.unlockDir);
 const done = list.filter(c => (state.completed || []).includes(c.id)).length;
 const total = list.length || 1;
 const left = Math.max(0, total - done);
 return { done, total, left, pct: Math.round((done / total) * 100) };
}
function isSkinUnlockedStep1(s) {
 if (!s || !s.unlockDir) return true;
 return getSkinProgress(s).left === 0;
}
function getV8SkinAsset(id) {
 const s = getV8Skin(id);
 return SKIN_ASSETS[s.asset] || SKIN_ASSETS[id] || SKIN_ASSETS.classic;
}



// Caught terms persistence
function getCaughtTerms() {
 const raw = readStorageJSON('v245_caught_terms', []);
 return Array.isArray(raw) ? raw : [];
}
function markTermCaught(term) {
 const key = String(term || '').trim().toLowerCase();
 if (!key) return;
 const list = getCaughtTerms();
 if (!list.includes(key)) {
 list.push(key);
 writeStorage('v245_caught_terms', JSON.stringify(list));
 }
}


function showTermPopupStep2(item, autoHideMs) {
 if (item && !item.isFact && item.term) markTermCaught(item.term);
 return showTermPopupStep1.apply(this, arguments);
 }

// Upgrade renderGlossary with "caught in lessons" counter & badge

function renderGlossary() {
 renderGlossaryStep1.apply(this, arguments);
 const totalList = Array.isArray(window.GLOSSARY) ? window.GLOSSARY : [];
 const validGlSet = new Set(totalList.map(g => String(g.term || '').trim().toLowerCase()));
 const caught = new Set(getCaughtTerms().filter(k => validGlSet.has(k)));
 const pill = document.getElementById('glossary-caught-pill');
 const total = totalList.length;
 if (pill) pill.textContent = 'Поймано в уроках: ' + caught.size + ' из ' + total;
 const host = document.getElementById('glossary-list');
 if (host) {
 host.querySelectorAll('.glossary-card').forEach(card => {
 const tEl = card.querySelector('.glossary-term');
 if (!tEl) return;
 const k = tEl.textContent.trim().toLowerCase();
 if (caught.has(k)) {
 card.classList.add('caught');
 if (!card.querySelector('.glossary-caught-tag')) {
 const tag = document.createElement('span');
 tag.className = 'glossary-caught-tag';
 tag.textContent = '✓ Поймано';
 tEl.appendChild(tag);
 }
 }
 });
 }
 }

// Upgrade Wardrobe to display 9 skins with lock progress & jump-to-branch button
function selectV8PreviewSkinIdx(i) {
 const s = V8_SKINS[i];
 if (!s) return;
 state.previewSkin = s.id;
 renderWardrobe();
}
function jumpToSkinBranch(dir) {
 if (dir && typeof startSubjectMode === 'function') startSubjectMode(dir);
 else switchTab('tree');
}

function renderWardrobeStep2() {
 const sel = getV8Skin(state.previewSkin);
 const unlockedCount = V8_SKINS.filter(isSkinUnlocked).length;
 const selUnlocked = isSkinUnlocked(sel);
 const selProg = getSkinProgress(sel);

 document.getElementById('skins-unlocked-count').textContent = 'Разблокировано: ' + unlockedCount + ' из ' + V8_SKINS.length;
 document.getElementById('wp-name').textContent = sel.name;
 document.getElementById('wp-sub').textContent = selUnlocked
 ? (state.skin === sel.id ? 'Надет сейчас' : 'Готов к примерке')
 : ('Квесты ветки «' + sel.unlockDir + '»: ' + selProg.done + '/' + selProg.total);
 document.getElementById('wp-pill').textContent = selUnlocked ? (state.skin === sel.id ? 'Активен' : 'Открыт') : '🔒';
 document.getElementById('wp-stage-inner').innerHTML = selUnlocked
 ? '<img src="' + getV8SkinAsset(sel.id).full + '" alt="' + esc(sel.name) + '" draggable="false" />'
 : '<img class="sil" src="' + getV8SkinAsset(sel.id).full + '" alt="Скин закрыт" />';

 document.getElementById('skins-grid').innerHTML = V8_SKINS.map((s, i) => {
 const isSel = s.id === state.previewSkin;
 const isEq = s.id === state.skin;
 const un = isSkinUnlocked(s);
 const pr = getSkinProgress(s);
 const badgeCls = isEq ? 'active' : (un ? '' : 'locked');
 const badgeTxt = isEq ? 'Выбран' : (un ? 'Открыт' : ('🔒 ' + pr.done + '/' + pr.total));
 return (
 '<button class="skin-card ' + (isSel ? 'selected ' : '') + (un ? '' : 'locked') + '" type="button" onclick="selectV8PreviewSkinIdx(' + i + ')">' +
 '<div class="skin-thumb">' + (un ? '<img src="' + getV8SkinAsset(s.id).avatar + '" alt="' + esc(s.name) + '" draggable="false" />' : '<img class="sil" src="' + getV8SkinAsset(s.id).avatar + '" alt="" />') + '</div>' +
 '<div class="skin-name">' + esc(s.name) + '</div>' +
 '<div class="skin-status-row"><span class="skin-badge ' + badgeCls + '">' + badgeTxt + '</span></div>' +
 '</button>'
 );
 }).join('');

 const applyBtn = document.getElementById('apply-skin-btn');
 if (!selUnlocked) {
 applyBtn.textContent = '🔒 Пройди ветку «' + sel.unlockDir + '» (' + selProg.done + '/' + selProg.total + ')';
 applyBtn.classList.add('equipped');
 } else if (state.skin === sel.id) {
 applyBtn.textContent = 'Скин уже надет';
 applyBtn.classList.add('equipped');
 } else {
 applyBtn.textContent = 'Применить скин «' + sel.name + '»';
 applyBtn.classList.remove('equipped');
 }
}

function applySelectedSkinStep2() {
 const sel = getV8Skin(state.previewSkin);
 if (!isSkinUnlocked(sel)) {
 const pr = getSkinProgress(sel);
 showToast('Закрыто! Осталось ' + pr.left + ' тем в «' + sel.unlockDir + '»');
 return;
 }
 state.skin = sel.id;
 saveState();
 applySkinToDOM();
 renderWardrobe();
 showToast('Надет скин «' + sel.name + '»');
}

// Zeigarnik "До следующего скина" card on Home
function renderNextSkinCard() {
 const card = document.getElementById('home-next-skin-card');
 if (!card) return;
 const locked = V8_SKINS.filter(s => !isSkinUnlocked(s)).map(s => ({ skin: s, prog: getSkinProgress(s) }));
 if (!locked.length) {
 card.classList.add('hidden');
 return;
 }
 locked.sort((a, b) => a.prog.left - b.prog.left);
 const best = locked.find(x => x.skin.unlockDir === nextStepDir()) || locked[0];
 document.getElementById('nsc-title').textContent = 'До скина «' + best.skin.name + '» — ' + best.prog.left + ' тем';
 document.getElementById('nsc-sub').textContent = best.skin.unlockDir + ' • ' + best.prog.done + ' из ' + best.prog.total + ' (' + best.prog.pct + '%)';
 document.getElementById('nsc-bar-fill').style.width = best.prog.pct + '%';
 card.classList.remove('hidden');
}


function renderHomeStep2() {
 renderHomeStep1.apply(this, arguments);
 renderNextSkinCard();
 }

// === V10: Branch Boss Checks, Unlock Impact & SRS Weak-Topics Report ===

function startBranchBossQuiz(dir) {
 const qs = getBranchBossQuestions(dir);
 if (!qs.length) return showToast('Нет вопросов для босс-проверки');
 const topicCount = (COURSES || []).filter(c => c.dir === dir).length;
 document.getElementById('vp-dir-pill').textContent = 'Босс • ' + ((DIR_META[dir] && DIR_META[dir].short) || dir) + ' (' + topicCount + ' тем)';
 document.getElementById('vp-bm-btn').classList.add('hidden');
 document.getElementById('vp-segs').innerHTML = '';
 document.getElementById('player-overlay').classList.remove('hidden');
 if (typeof applySkinToDOM === 'function') applySkinToDOM();
 launchQuiz(qs, { type: 'boss', dir: dir, title: 'Босс-проверка ветки' });
}

function getSrsWeakCourses() {
 const srs = getSrsMap();
 const rows = [];
 (COURSES || []).forEach(c => {
 const st = srs[String(c.id)];
 if (!st) return;
 const wrong = Number(st.wrong || 0);
 if (wrong > 0) {
 rows.push({ id: c.id, title: c.title, dir: c.dir, wrong: wrong, right: Number(st.right || 0) });
 }
 });
 rows.sort((a, b) => b.wrong - a.wrong);
 return rows.slice(0, 5);
}


function openSkillNodeSheet(i) {
 openSkillNodeSheetStep1.apply(this, arguments);
 const n = SKILL_NODES[i];
 const body = document.getElementById('sheet-body');
 if (!n || !body || body.querySelector('.v10-impact-banner')) return;
 const unlocks = getUnlocks(n.id);
 const pathLen = collectPathIds(n.id).length;
 const impact = document.createElement('div');
 impact.className = 'v10-impact-banner';
 impact.style.cssText = 'margin:8px 0 12px;padding:9px 12px;border-radius:14px;background:var(--teal-soft);color:var(--teal-ink);font-size:0.75rem;font-weight:800;';
 impact.textContent = 'Эффект: открывает ' + unlocks.length + ' тем • длина маршрута: ' + pathLen + ' шаг.';
 body.prepend(impact);
 }


function renderProfile() {
 renderProfileStep1.apply(this, arguments);
 const host = document.getElementById('tab-profile');
 if (!host) return;
 let card = document.getElementById('srs-weak-card');
 if (!card) {
 card = document.createElement('div');
 card.id = 'srs-weak-card';
 card.className = 'panel-card';
 host.appendChild(card);
 }
 const weak = getSrsWeakCourses();
 if (!weak.length) {
 card.innerHTML = '<div class="panel-title"><span>Слабые темы (SRS)</span></div><div class="empty-box">Ошибок пока нет — квизы идут чисто.</div>';
 return;
 }
 card.innerHTML = '<div class="panel-title"><span>Слабые темы (SRS)</span><button type="button" class="section-link" onclick="startBlitzQuiz()">Блиц-повтор</button></div>' +
 weak.map(w => '<div class="friend-row" style="cursor:pointer;" onclick="openCourse(' + w.id + ')"><div><div style="font-size:0.84375rem;font-weight:800;">' + esc(w.title) + '</div><div style="font-size:0.6875rem;color:var(--muted);font-weight:700;">' + esc(w.dir) + '</div></div><span class="tiny-badge">' + w.wrong + ' ош.</span></div>').join('');
 }

// Add direct "В словарь" link inside term popup

function showTermPopup(item, autoHideMs) {
 const res = showTermPopupStep2.apply(this, arguments);
 const popup = document.getElementById('vp-term-popup');
 if (popup && item) {
 let btn = popup.querySelector('.vp-term-dict-btn');
 if (!btn) {
 btn = document.createElement('button');
 btn.type = 'button';
 btn.className = 'vp-term-dict-btn';
 btn.style.cssText = 'margin-top:8px;border:0;background:transparent;color:#8CF1E3;font-weight:800;font-size:0.75rem;cursor:pointer;padding:0;';
 btn.textContent = 'Открыть в словаре →';
 popup.appendChild(btn);
 }
 const isFact = !!item.isFact;
 btn.classList.toggle('hidden', isFact || !item.term);
 if (!isFact && item.term) {
 const termToFind = item.term;
 btn.onclick = function() {
 closePlayer();
 switchTab('glossary');
 const inp = document.getElementById('glossary-search');
 if (inp) inp.value = termToFind;
 if (typeof onGlossarySearch === 'function') onGlossarySearch(termToFind);
 };
 }
 }
 return res;
 }

// === V9: Media Manifest Check & Offline Readiness ===
(function initV9MediaManifest() {
  if (typeof fetch !== 'function') return;
  fetch('./media-manifest.json', { cache: 'no-store' })
    .then((r) => (r && r.ok ? r.json() : null))
    .then((manifest) => {
      if (!manifest || !manifest.mediaVersion) return;
      window.__GIT_MEDIA_MANIFEST__ = manifest;
      const prevVer = readStorage('git_media_version', '');
      if (prevVer && prevVer !== manifest.mediaVersion && typeof vp !== 'undefined' && vp.audioCache) {
        vp.audioCache = {};
      }
      writeStorage('git_media_version', String(manifest.mediaVersion));
    })
    .catch(() => {});
})();

// === V12: Pure Branch Focus Mode from Skins Menu ===
state.branchFocusDir = state.branchFocusDir || '';
function startBranchFocus(dir) {
  if (!dir || !LEARN_DIRS.includes(dir)) return;
  state.branchFocusDir = dir;
  state.dir = dir;
  state.onlyBookmarks = false;
  state.query = '';
  const search = document.getElementById('course-search');
  if (search) search.value = '';
  state.treeMode = 'list';
  switchTab('tree');
  setTreeMode('list', true);
  showToast('Фокус на ветке: ' + ((DIR_META[dir] && DIR_META[dir].short) || dir));
}

/* === Дополнения (бывший extras.js) === */
// Повторение дня, боссы направлений, марафон ветки из закрытых скинов, схемы и иконки тем
const REVIEW_KEY = 'v246_review_day';
const BOSS_KEY = 'v246_boss_wins';
const BOSS_PASS = 0.8;

let branchChain = null;
let _openingFromChain = false;
let _advancingChain = false;

function getBossWins() {
  const v = readStorageJSON(BOSS_KEY, []);
  return Array.isArray(v) ? v.filter(d => typeof d === 'string') : [];
}

function getSkinByDir(dir) {
  return (typeof V8_SKINS !== 'undefined' ? V8_SKINS : []).find(s => s.unlockDir === dir) || null;
}

// Упорядочивает все темы ветки строго по зависимостям (от базовых к продвинутым)
function getOrderedBranchCourses(dir) {
  const list = (COURSES || []).filter(c => c.dir === dir);
  const byNode = new Map(list.map(c => [c.nodeId, c]));
  const visited = new Set();
  const ordered = [];
  function visit(c) {
    if (!c || visited.has(c.id)) return;
    visited.add(c.id);
    (c.requires || []).forEach(req => {
      const dep = byNode.get(req);
      if (dep) visit(dep);
    });
    ordered.push(c);
  }
  list.slice().sort((a, b) => (a.tier || 0) - (b.tier || 0)).forEach(visit);
  return ordered;
}

function getOrderedCourseSubset(list) {
  const byNode = new Map(list.map(c => [c.nodeId, c]));
  const visited = new Set();
  const ordered = [];
  function visit(c) {
    if (!c || visited.has(c.id)) return;
    visited.add(c.id);
    (c.requires || []).forEach(req => {
      const dep = byNode.get(req);
      if (dep) visit(dep);
    });
    ordered.push(c);
  }
  list.slice().sort((a, b) => (a.tier || 0) - (b.tier || 0)).forEach(visit);
  return ordered;
}

function getRemainingBranchCourses(dir) {
  return getOrderedBranchCourses(dir).filter(c => !(state.completed || []).includes(c.id));
}

function getActiveChainRemaining() {
  if (!branchChain) return [];
  if (branchChain.type === 'module' && Array.isArray(branchChain.courseIds)) {
    const idSet = new Set(branchChain.courseIds);
    return getOrderedCourseSubset((COURSES || []).filter(c => idSet.has(c.id)))
      .filter(c => !(state.completed || []).includes(c.id));
  }
  return getRemainingBranchCourses(branchChain.dir);
}

function openBranchChainCourse(course, label, totalAll) {
  if (!course) return;
  const doneNow = totalAll - getActiveChainRemaining().length;
  const stepNum = Math.min(totalAll, doneNow + 1);
  _openingFromChain = true;
  try {
    openCourse(course.id);
  } finally {
    _openingFromChain = false;
  }
  const pill = document.getElementById('vp-dir-pill');
  if (pill) {
    pill.textContent = label + ' • ' + stepNum + '/' + totalAll;
  }
}

function startBranchChain(dir, skinId) {
  if (!dir || !CORE_DIRS.includes(dir)) return;
  const allBranch = getOrderedBranchCourses(dir);
  const remaining = allBranch.filter(c => !(state.completed || []).includes(c.id));
  const skin = getSkinByDir(dir);
  if (!remaining.length) {
    if (skin && isSkinUnlocked(skin)) {
      equipUnlockedChainSkin(skin.id);
    } else {
      showToast('Все темы ветки уже пройдены!');
      renderWardrobe();
    }
    return;
  }
  const shortDir = (DIR_META[dir] && DIR_META[dir].short) || dir;
  branchChain = {
    type: 'branch',
    dir: dir,
    label: shortDir,
    skinId: skinId || (skin && skin.id) || '',
    totalAll: allBranch.length
  };
  openBranchChainCourse(remaining[0], branchChain.label, allBranch.length);
  showToast('Марафон ветки: осталось ' + remaining.length + ' тем');
}

function startModuleChain(modId) {
  const mod = (typeof MODULE_MAP !== 'undefined' && MODULE_MAP[modId]) || null;
  if (!mod) return;
  const rawList = mod.nodes.map(nid => {
    const nd = getNode(nid);
    return nd ? COURSES.find(c => c.id === nd.courseId) : null;
  }).filter(Boolean);
  const ordered = getOrderedCourseSubset(rawList);
  const remaining = ordered.filter(c => !(state.completed || []).includes(c.id));
  if (!remaining.length) {
    showToast('Все темы модуля «' + mod.title + '» уже пройдены!');
    return;
  }
  branchChain = {
    type: 'module',
    modId: mod.id,
    dir: mod.dir,
    label: mod.title,
    courseIds: ordered.map(c => c.id),
    totalAll: ordered.length
  };
  openBranchChainCourse(remaining[0], branchChain.label, ordered.length);
  showToast('Модуль «' + mod.title + '»: осталось ' + remaining.length + ' тем');
}

function continueBranchChain(skipCourseId) {
  if (!branchChain) { closePlayer(); return; }
  const remaining = getActiveChainRemaining();
  let nextCourse = remaining[0];
  if (skipCourseId != null && remaining.length > 1 && nextCourse && nextCourse.id === skipCourseId) {
    nextCourse = remaining.find(c => c.id !== skipCourseId) || remaining[0];
  }
  if (!nextCourse) {
    const isMod = branchChain.type === 'module';
    const skin = getSkinByDir(branchChain.dir);
    branchChain = null;
    if (!isMod && skin && isSkinUnlocked(skin)) equipUnlockedChainSkin(skin.id);
    else closePlayer();
    return;
  }
  _advancingChain = true;
  try {
    openBranchChainCourse(nextCourse, branchChain.label, branchChain.totalAll);
  } finally {
    _advancingChain = false;
  }
}

function retryChainCourseQuiz(courseId) {
  _openingFromChain = true;
  try {
    openCourseQuizDirect(courseId);
  } finally {
    _openingFromChain = false;
  }
}

function equipUnlockedChainSkin(skinId) {
  branchChain = null;
  const target = (typeof getV8Skin === 'function') ? getV8Skin(skinId) : null;
  if (target && isSkinUnlocked(target)) {
    state.skin = target.id;
    state.previewSkin = target.id;
    saveState();
    applySkinToDOM();
    closePlayer();
    switchTab('profile');
    showToast('Надет скин «' + target.name + '»!');
    return;
  }
  closePlayer();
  switchTab('profile');
}

// сначала темы с ошибками, затем пройденные
function getReviewQuestions() {
  const srs = getSrsMap();
  const score = c => { const s = srs[String(c.id)]; return s ? (s.wrong || 0) * 2 - (s.right || 0) * 0.5 : 0; };
  const pool = COURSES
    .filter(c => (score(c) > 0 || state.completed.includes(c.id)) && c.quizzes && c.quizzes.length)
    .map(c => ({ c, key: score(c) + Math.random() }))
    .sort((a, b) => b.key - a.key)
    .slice(0, 5);
  const out = [];
  for (let round = 0; out.length < 5 && round < 5; round++) {
    pool.forEach(({ c }) => {
      const q = c.quizzes[(new Date().getDate() + round) % c.quizzes.length];
      if (out.length < 5 && !out.some(x => x.q === q.q)) out.push(Object.assign({ _courseId: c.id }, q));
    });
  }
  return out;
}

function startDailyReview() {
  const qs = getReviewQuestions();
  if (!qs.length) return showToast('Сначала пройди хотя бы один урок');
  branchChain = null;
  document.getElementById('vp-dir-pill').textContent = 'Повторение дня';
  document.getElementById('vp-bm-btn').classList.add('hidden');
  document.getElementById('vp-segs').innerHTML = '';
  document.getElementById('player-overlay').classList.remove('hidden');
  applySkinToDOM();
  launchQuiz(qs, { type: 'review', title: 'Повторение дня' });
}

// по 2 вопроса с КАЖДОЙ темы ветки (все 15–17 тем направления, перемешанный пул)
function getBranchBossQuestions(dir) {
  const pool = COURSES.filter(c => c.dir === dir).flatMap(c =>
    (c.quizzes || []).map(q => ({ q, key: Math.random() })).sort((a, b) => a.key - b.key).slice(0, 2)
      .map(x => Object.assign({ _courseId: c.id, _dir: dir }, x.q)));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  return pool;
}

function renderDailyCards() {
  const anchor = document.getElementById('home-next-skin-card');
  if (!anchor) return;
  let host = document.getElementById('daily-cards');
  if (!host) {
    host = document.createElement('div');
    host.id = 'daily-cards';
    document.querySelector('#tab-home .path-filter-bar').before(host);
  }
  const done = readStorage(REVIEW_KEY, '') === todayKey();
  const ready = getReviewQuestions().length > 0;
  host.innerHTML =
    '<div class="panel-card"><div class="panel-title"><span>Повторение дня</span></div>' +
    '<p class="daily-note">' + (done ? 'Сегодня уже повторил. Возвращайся завтра.' : ready ? 'Вопросы по темам, где были ошибки, и по пройденным.' : 'Откроется после первого урока или квиза.') + '</p>' +
    '<button type="button" class="btn-primary" style="width:100%" onclick="startDailyReview()"' + (ready ? '' : ' disabled') + '>' + (done ? 'Повторить ещё раз' : 'Повторить') + '</button></div>';
  renderBossCard();
}


function renderHome() { renderHomeStep2.apply(this, arguments); renderDailyCards(); if (window.applyBranchTheme) applyBranchTheme(); }


function renderQuizzesTab() {
    renderQuizzesTabStep1.apply(this, arguments);
    renderBossCard();
    scheduleApplyTopicIcons();
  }


function isSkinUnlocked(s) { return isSkinUnlockedStep1(s) || getBossWins().includes(s && s.unlockDir); }

// Гардероб: для закрытого скина даём запуск прохождения ветки подряд + ручной выбор + босс

function renderWardrobe() {
  renderWardrobeStep2.apply(this, arguments);
  const sel = getV8Skin(state.previewSkin);
  const selUnlocked = isSkinUnlocked(sel);
  const selProg = getSkinProgress(sel);
  const applyBtn = document.getElementById('apply-skin-btn');
  if (!applyBtn) return;

  let actions = document.getElementById('skin-quest-actions');
  if (!actions) {
    actions = document.createElement('div');
    actions.id = 'skin-quest-actions';
    actions.className = 'skin-quest-actions hidden';
    applyBtn.after(actions);
  }

  if (!selUnlocked && sel && sel.unlockDir) {
    applyBtn.textContent = 'Пройти ветку подряд (осталось ' + selProg.left + ' тем)';
    applyBtn.classList.remove('equipped');
    applyBtn.style.marginBottom = '10px';
    actions.classList.remove('hidden');
    const dirIdx = CORE_DIRS.indexOf(sel.unlockDir);
    actions.innerHTML =
      '<button type="button" class="btn-secondary skin-quest-sub" onclick="startBranchFocus(CORE_DIRS[' + dirIdx + '])">Выбрать тему</button>' +
      '<button type="button" class="btn-secondary skin-quest-sub" onclick="startBranchBossQuiz(CORE_DIRS[' + dirIdx + '])">Босс (' + selProg.total + ' тем • 80%)</button>';
  } else {
    applyBtn.style.marginBottom = '18px';
    actions.classList.add('hidden');
    actions.innerHTML = '';
  }
}


function applySelectedSkin() {
  const sel = getV8Skin(state.previewSkin);
  if (sel && !isSkinUnlocked(sel) && sel.unlockDir) {
    startBranchChain(sel.unlockDir, sel.id);
    return;
  }
  applySelectedSkinStep2.apply(this, arguments);
}

// Отслеживаем ручной запуск урока / закрытие плеера, чтобы цепочка не залипала

function startPlayer() {
    if (!_openingFromChain) branchChain = null;
    return startPlayerStep1.apply(this, arguments);
  }


function closePlayer() {
    if (!_advancingChain) branchChain = null;
    return closePlayerStep3.apply(this, arguments);
  }


function renderQuizStep() {
  renderQuizStepStep2.apply(this, arguments);
  const ctx = vp.quizContext || {};
  if (vp.quizIdx < vp.quizList.length) return;
  const host = document.getElementById('vp-quiz');
  if (!host) return;

  let note = '';
  if (ctx.type === 'review') writeStorage(REVIEW_KEY, todayKey());

  if (ctx.type === 'boss') {
    const needed = Math.ceil(vp.quizList.length * BOSS_PASS);
    const passed = vp.quizScore >= needed;
    const wins = getBossWins();
    if (passed && !wins.includes(ctx.dir)) writeStorage(BOSS_KEY, JSON.stringify(wins.concat(ctx.dir)));
    const skin = getSkinByDir(ctx.dir);
    note = passed
      ? ('Босс побеждён!' + (skin ? ' Скин «' + skin.name + '» открыт.' : ' Скин направления открыт.'))
      : ('Для победы нужно ' + needed + ' верных. Можно попробовать снова.');
    if (passed && skin) {
      const btnRow = host.querySelector('.quiz-summary-btn-row');
      if (btnRow) {
        btnRow.insertAdjacentHTML(
          'afterbegin',
          '<button class="btn-primary" style="flex:1;min-width:170px;" type="button" onclick="equipUnlockedChainSkin(\'' + skin.id + '\')">Надеть «' + esc(skin.name) + '»</button>'
        );
      }
    }
  }

  if (ctx.type === 'course' && branchChain && branchChain.dir === ctx.dir) {
    const remaining = getActiveChainRemaining();
    const isMod = branchChain.type === 'module';
    const skin = getSkinByDir(branchChain.dir);
    const btnRow = host.querySelector('.quiz-summary-btn-row');
    const chainTitle = branchChain.label || ((DIR_META[branchChain.dir] && DIR_META[branchChain.dir].short) || branchChain.dir);

    if (remaining.length === 0) {
      const skinUnlockedNow = !!(skin && isSkinUnlocked(skin));
      note = isMod
        ? ('Модуль «' + chainTitle + '» полностью пройден!' + (skinUnlockedNow ? ' Ветка закрыта — скин «' + skin.name + '» открыт!' : ''))
        : ('Ветка «' + chainTitle + '» полностью пройдена!' + (skin ? ' Скин «' + skin.name + '» разблокирован.' : ''));
      if (btnRow) {
        btnRow.innerHTML = (skinUnlockedNow && skin
          ? '<button class="btn-primary" style="flex:1;min-width:170px;" type="button" onclick="equipUnlockedChainSkin(\'' + skin.id + '\')">Надеть «' + esc(skin.name) + '»</button>'
          : '<button class="btn-primary" style="flex:1;min-width:160px;" type="button" onclick="closePlayer()">К дереву →</button>') +
          '<button class="btn-secondary" type="button" onclick="closePlayer()">Готово</button>';
      }
    } else if (state.introDone || (state.completed || []).includes(ctx.id)) {
      const nextCourse = remaining[0];
      const doneNow = branchChain.totalAll - remaining.length;
      note = (isMod ? 'Модуль' : 'Марафон') + ' «' + chainTitle + '»: ' + doneNow + ' из ' + branchChain.totalAll + ' пройдено. Дальше — «' + nextCourse.title + '».';
      if (btnRow) {
        btnRow.innerHTML =
          '<button class="btn-primary" style="flex:1;min-width:170px;" type="button" onclick="continueBranchChain()">Следующая: ' + esc(nextCourse.short) + ' →</button>' +
          '<button class="btn-secondary" type="button" onclick="closePlayer()">Пауза</button>';
      }
    } else {
      const nextOther = remaining.find(c => c.id !== ctx.id);
      note = 'Для зачёта темы нужно 5 из 5. Осталось в «' + chainTitle + '»: ' + remaining.length + '.';
      if (btnRow) {
        btnRow.innerHTML =
          '<button class="btn-primary" style="flex:1;min-width:155px;" type="button" onclick="retryChainCourseQuiz(' + ctx.id + ')">Пройти квиз заново</button>' +
          (nextOther ? '<button class="btn-secondary" type="button" onclick="continueBranchChain(' + ctx.id + ')">Дальше: ' + esc(nextOther.short) + ' →</button>' : '') +
          '<button class="btn-secondary" type="button" onclick="closePlayer()">Пауза</button>';
      }
    }
  }

  if (ctx.type === 'blitz' && vp.quizScore < 3) note = 'XP за блиц начисляется от 3 верных ответов.';
  if (note) host.insertAdjacentHTML('afterbegin', '<p class="daily-note chain-banner" style="text-align:center">' + esc(note) + '</p>');
  renderDailyCards();
}


function handleResetProgress() {
  const confirmed = state.resetArmed;
  if (confirmed) {
    branchChain = null;
    writeStorage(BOSS_KEY, '[]');
    writeStorage(REVIEW_KEY, '');
  }
  handleResetProgressStep1.apply(this, arguments);
}

renderHome();

// Иконки отдельных тем (работают и в списке уроков, и во вкладке Квизы, с мягким debounce)
const TOPIC_ICONS = {"212": 11, "904": 12, "910": 13, "906": 14, "909": 15, "911": 16, "914": 17, "711": 18, "10": 19, "26": 20, "917": 21, "603": 22, "602": 23, "503": 24, "903": 26, "803": 27, "804": 28, "918": 28, "806": 29, "604": 30};
function applyTopicIcons() {
  document.querySelectorAll('[onclick*="openCourse("] img.dir-icon-img, [onclick*="openCourseQuizDirect("] img.dir-icon-img').forEach(img => {
    const host = img.closest('[onclick*="openCourse("], [onclick*="openCourseQuizDirect("]');
    if (!host) return;
    const oc = host.getAttribute('onclick') || '';
    const m = oc.match(/openCourse(?:QuizDirect)?\((\d+)/);
    const id = m ? Number(m[1]) : NaN;
    const src = './assets/icons/t' + TOPIC_ICONS[id] + '.webp';
    if (TOPIC_ICONS[id] && img.getAttribute('src') !== src) img.setAttribute('src', src);
  });
}
let _iconRaf = 0;
function scheduleApplyTopicIcons() {
  if (_iconRaf) return;
  _iconRaf = requestAnimationFrame(() => {
    _iconRaf = 0;
    applyTopicIcons();
  });
}
new MutationObserver(scheduleApplyTopicIcons).observe(document.body, { childList: true, subtree: true });

// Схемы к первым сценам пространственных тем
const line = d => '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';
const label = (x, y, t) => '<text x="' + x + '" y="' + y + '" font-size="14" fill="currentColor" text-anchor="middle">' + t + '</text>';
const DIAGRAMS = {
  7: line('M20 100H260M30 110V10') + line('M40 95Q140 90 230 15') + line('M90 93L220 38') + label(215, 75, 'касательная') + label(90, 40, 'f(x)'),
  208: line('M20 60H100M180 60H260M100 30V90L170 60ZM180 30V90') + label(55, 45, 'анод') + label(225, 45, 'катод') + label(140, 112, 'ток →'),
  403: line('M20 30Q80 130 140 60T260 90') + line('M20 90Q80 -10 140 60T260 30') + line('M50 45V75M90 48V74M190 46V76M230 47V73') + label(140, 112, 'A–T   G–C'),
  211: line('M20 60H260M140 10V110') + line('M40 25H140L250 95') + line('M40 25L250 95') + label(195, 50, 'F') + label(140, 118, 'линза'),
  202: line('M20 60Q50 0 80 60T140 60T200 60T260 60') + line('M50 14H170') + label(110, 12, 'длина волны λ'),
  4: line('M140 60V10M140 60L97 85M140 60L183 85') + label(160, 20, 'A') + label(195, 98, 'B') + label(85, 98, 'C') + label(140, 115, '120°')
};
function addDiagram() {
  const host = document.getElementById('vp-scene-vis');
  const art = vp.course && vp.sceneIdx === 0 && DIAGRAMS[vp.course.id];
  if (art && !host.querySelector('.topic-diagram')) host.insertAdjacentHTML('beforeend', '<svg class="topic-diagram" viewBox="0 0 280 122" role="img" aria-label="Схема к теме">' + art + '</svg>');
}
new MutationObserver(addDiagram).observe(document.getElementById('vp-scene-vis'), { childList: true });
applyTopicIcons();

// Боссы направлений — сразу под блоком «Блиц» вверху вкладки «Квизы»
function renderBossCard() {
  const view = document.querySelector('[data-view="quizzes"], #view-quizzes, #tab-quizzes');
  if (!view) return;
  let host = document.getElementById('boss-card');
  if (!host) {
    host = document.createElement('div');
    host.id = 'boss-card';
    const hero = view.querySelector('.hero-wrap');
    if (hero) hero.after(host);
    else view.prepend(host);
  }
  const wins = getBossWins();
  host.innerHTML =
    '<div class="panel-card"><div class="panel-title"><span>Боссы направлений</span><span>' + wins.length + '/' + CORE_DIRS.length + '</span></div>' +
    '<p class="daily-note">Испытание по всем темам ветки (по 2 вопроса с каждой темы). Ответь верно на 80% и получи скин направления.</p><div class="boss-grid">' +
    CORE_DIRS.map((d, i) => {
      const cnt = (COURSES || []).filter(c => c.dir === d).length;
      return '<button type="button" class="boss-btn' + (wins.includes(d) ? ' won' : '') + '" style="--c:' + (DIR_META[d] || {}).nodeBg + '" onclick="startBranchBossQuiz(CORE_DIRS[' + i + '])"><img src="./assets/skins/' + GUIDES[d] + '-full.webp" alt=""><span>' + (wins.includes(d) ? '✓ ' : '') + esc((DIR_META[d] && DIR_META[d].short) || d) + ' <span style="opacity:.68;font-weight:700;">(' + cnt + ')</span></span></button>';
    }).join('') +
    '</div></div>';
}
renderBossCard();

// термин в уроке: сначала метка, по нажатию подробности
document.addEventListener('click', ev => {
  const pop = ev.target.closest('.vp-term-popup');
  if (pop && !ev.target.closest('button')) pop.classList.toggle('open');
});

// Запуск приложения
bootstrapMobileApp();
