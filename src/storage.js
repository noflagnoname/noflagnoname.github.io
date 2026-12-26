// Единый слой хранения данных и миграций (День 1)
const STORAGE_SCHEMA_VERSION = 3;
const STORAGE_VERSION_KEY = 'git_storage_schema_version';

const LEGACY_KEYS = {
 done: 'v231_done',
 bookmarks: 'v231_bm',
 friends: 'v231_friends',
 messages: 'v231_chat',
 skin: 'v231_skin',
 goal: 'v236_goal',
 theme: 'v233_theme',
 streakDays: 'v231_streak_days',
 lastVisit: 'v231_last_visit',
 srsMap: 'v238_srs_map',
 lessonPos: 'v238_lesson_pos',
 quizBest: 'v231_quiz_best'
};

function migrateStorageIfNeeded() {
 try {
 const rawVer = localStorage.getItem(STORAGE_VERSION_KEY);
 const currentVer = parseInt(rawVer || '0', 10) || 0;
 if (currentVer >= STORAGE_SCHEMA_VERSION) return;

 // Миграция 0 -> 1: нормализация массивов и базовых значений
 if (currentVer < 1) {
 const doneRaw = localStorage.getItem(LEGACY_KEYS.done);
 if (doneRaw) {
 try {
 const parsed = JSON.parse(doneRaw);
 if (!Array.isArray(parsed)) localStorage.setItem(LEGACY_KEYS.done, '[]');
 } catch (_) {
 localStorage.setItem(LEGACY_KEYS.done, '[]');
 }
 }
 if (!localStorage.getItem(LEGACY_KEYS.streakDays)) {
 localStorage.setItem(LEGACY_KEYS.streakDays, '1');
 }
 }

 // Миграция 1 -> 2: гарантируем объекты для SRS-карты и позиций уроков
 if (currentVer < 2) {
 [LEGACY_KEYS.srsMap, LEGACY_KEYS.lessonPos].forEach(k => {
 const raw = localStorage.getItem(k);
 if (!raw) {
 localStorage.setItem(k, '{}');
 } else {
 try {
 const p = JSON.parse(raw);
 if (!p || typeof p !== 'object' || Array.isArray(p)) localStorage.setItem(k, '{}');
 } catch (_) {
 localStorage.setItem(k, '{}');
 }
 }
 });
 }

 // Миграция 2 -> 3: объединение «Цели на стыке» и «Междисциплинарные темы» в единый слой «Стык наук»
 if (currentVer < 3) {
 const qbRaw = localStorage.getItem(LEGACY_KEYS.quizBest);
 if (qbRaw) {
 try {
 const qb = JSON.parse(qbRaw);
 if (qb && typeof qb === 'object' && !Array.isArray(qb)) {
 const oldA = typeof qb['dir:Цели на стыке'] === 'number' ? qb['dir:Цели на стыке'] : 0;
 const oldB = typeof qb['dir:Междисциплинарные темы'] === 'number' ? qb['dir:Междисциплинарные темы'] : 0;
 if ('dir:Цели на стыке' in qb || 'dir:Междисциплинарные темы' in qb) {
 const prevMerged = typeof qb['dir:Стык наук'] === 'number' ? qb['dir:Стык наук'] : 0;
 qb['dir:Стык наук'] = Math.max(prevMerged, oldA + oldB);
 delete qb['dir:Цели на стыке'];
 delete qb['dir:Междисциплинарные темы'];
 localStorage.setItem(LEGACY_KEYS.quizBest, JSON.stringify(qb));
 }
 }
 } catch (_) {}
 }
 const oldOuterFlag = localStorage.getItem('v249_tree_show_combos');
 if (oldOuterFlag !== null && localStorage.getItem('v251_tree_show_all_junctions') === null) {
 localStorage.setItem('v251_tree_show_all_junctions', oldOuterFlag);
 }
 }

 localStorage.setItem(STORAGE_VERSION_KEY, String(STORAGE_SCHEMA_VERSION));
 } catch (err) {
 console.warn('[storage] migration failed:', err);
 }
}

migrateStorageIfNeeded();  