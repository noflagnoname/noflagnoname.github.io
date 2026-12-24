// Единый слой хранения данных и миграций (День 1)
const STORAGE\_SCHEMA\_VERSION = 2;
const STORAGE\_VERSION\_KEY = 'git\_storage\_schema\_version';

const LEGACY\_KEYS = {
 done: 'v231\_done',
 bookmarks: 'v231\_bookmarks',
 friends: 'v231\_friends',
 messages: 'v231\_messages',
 skin: 'v231\_skin',
 goal: 'v231\_goal',
 theme: 'v231\_theme',
 streakDays: 'v231\_streak\_days',
 lastVisit: 'v231\_last\_visit',
 srsMap: 'v238\_srs\_map',
 lessonPos: 'v238\_lesson\_pos'
};

function migrateStorageIfNeeded() {
 try {
 const rawVer = localStorage.getItem(STORAGE\_VERSION\_KEY);
 const currentVer = parseInt(rawVer || '0', 10) || 0;
 if (currentVer >= STORAGE\_SCHEMA\_VERSION) return;

 // Миграция 0 -> 1: нормализация массивов и базовых значений
 if (currentVer < 1) {
 const doneRaw = localStorage.getItem(LEGACY\_KEYS.done);
 if (doneRaw) {
 try {
 const parsed = JSON.parse(doneRaw);
 if (\!Array.isArray(parsed)) localStorage.setItem(LEGACY\_KEYS.done, '[]');
 } catch (\_) {
 localStorage.setItem(LEGACY\_KEYS.done, '[]');
 }
 }
 if (\!localStorage.getItem(LEGACY\_KEYS.streakDays)) {
 localStorage.setItem(LEGACY\_KEYS.streakDays, '1');
 }
 }

 // Миграция 1 -> 2: гарантируем объекты для SRS-карты и позиций уроков
 if (currentVer < 2) {
 [LEGACY\_KEYS.srsMap, LEGACY\_KEYS.lessonPos].forEach(k => {
 const raw = localStorage.getItem(k);
 if (\!raw) {
 localStorage.setItem(k, '{}');
 } else {
 try {
 const p = JSON.parse(raw);
 if (\!p || typeof p \!== 'object' || Array.isArray(p)) localStorage.setItem(k, '{}');
 } catch (\_) {
 localStorage.setItem(k, '{}');
 }
 }
 });
 }

 localStorage.setItem(STORAGE\_VERSION\_KEY, String(STORAGE\_SCHEMA\_VERSION));
 } catch (err) {
 console.warn('[storage] migration failed:', err);
 }
}

migrateStorageIfNeeded();  