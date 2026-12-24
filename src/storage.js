// Единый слой хранения данных и миграций (День 1)
const STORAGE_SCHEMA_VERSION = 2;
const STORAGE_VERSION_KEY = 'git_storage_schema_version';

const LEGACY_KEYS = {
  done: 'v231_done',
  bookmarks: 'v231_bookmarks',
  friends: 'v231_friends',
  messages: 'v231_messages',
  skin: 'v231_skin',
  goal: 'v231_goal',
  theme: 'v231_theme',
  streakDays: 'v231_streak_days',
  lastVisit: 'v231_last_visit',
  srsMap: 'v238_srs_map',
  lessonPos: 'v238_lesson_pos'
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

    localStorage.setItem(STORAGE_VERSION_KEY, String(STORAGE_SCHEMA_VERSION));
  } catch (err) {
    console.warn('[storage] migration failed:', err);
  }
}

migrateStorageIfNeeded();
