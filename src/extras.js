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
getBranchBossQuestions = function (dir) {
  const pool = COURSES.filter(c => c.dir === dir).flatMap(c =>
    (c.quizzes || []).map(q => ({ q, key: Math.random() })).sort((a, b) => a.key - b.key).slice(0, 2)
      .map(x => Object.assign({ _courseId: c.id, _dir: dir }, x.q)));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  return pool;
};

function renderDailyCards() {
  const anchor = document.getElementById('home-next-skin-card');
  if (!anchor) return;
  let host = document.getElementById('daily-cards');
  if (!host) {
    host = document.createElement('div');
    host.id = 'daily-cards';
    anchor.before(host);
  }
  const done = readStorage(REVIEW_KEY, '') === todayKey();
  const ready = getReviewQuestions().length > 0;
  host.innerHTML =
    '<div class="panel-card"><div class="panel-title"><span>Повторение дня</span></div>' +
    '<p class="daily-note">' + (done ? 'Сегодня уже повторил. Возвращайся завтра.' : ready ? 'Вопросы по темам, где были ошибки, и по пройденным.' : 'Откроется после первого урока или квиза.') + '</p>' +
    '<button type="button" class="btn-primary" style="width:100%" onclick="startDailyReview()"' + (ready ? '' : ' disabled') + '>' + (done ? 'Повторить ещё раз' : 'Повторить') + '</button></div>';
  renderBossCard();
}

const baseRenderHome = renderHome;
renderHome = function () { baseRenderHome.apply(this, arguments); renderDailyCards(); };

const baseRenderQuizzesTab = typeof renderQuizzesTab === 'function' ? renderQuizzesTab : null;
if (baseRenderQuizzesTab) {
  renderQuizzesTab = function () {
    baseRenderQuizzesTab.apply(this, arguments);
    renderBossCard();
    scheduleApplyTopicIcons();
  };
}

const baseIsSkinUnlocked = isSkinUnlocked;
isSkinUnlocked = function (s) { return baseIsSkinUnlocked(s) || getBossWins().includes(s && s.unlockDir); };

// Гардероб: для закрытого скина даём запуск прохождения ветки подряд + ручной выбор + босс
const baseRenderWardrobe = renderWardrobe;
renderWardrobe = function () {
  baseRenderWardrobe.apply(this, arguments);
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
};

const baseApplySelectedSkin = applySelectedSkin;
applySelectedSkin = function () {
  const sel = getV8Skin(state.previewSkin);
  if (sel && !isSkinUnlocked(sel) && sel.unlockDir) {
    startBranchChain(sel.unlockDir, sel.id);
    return;
  }
  baseApplySelectedSkin.apply(this, arguments);
};

// Отслеживаем ручной запуск урока / закрытие плеера, чтобы цепочка не залипала
const baseStartPlayerExtras = typeof startPlayer === 'function' ? startPlayer : null;
if (baseStartPlayerExtras) {
  startPlayer = function () {
    if (!_openingFromChain) branchChain = null;
    return baseStartPlayerExtras.apply(this, arguments);
  };
}

const baseClosePlayerExtras = typeof closePlayer === 'function' ? closePlayer : null;
if (baseClosePlayerExtras) {
  closePlayer = function () {
    if (!_advancingChain) branchChain = null;
    return baseClosePlayerExtras.apply(this, arguments);
  };
}

const baseRenderQuizStep = renderQuizStep;
renderQuizStep = function () {
  baseRenderQuizStep.apply(this, arguments);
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
    } else if ((state.completed || []).includes(ctx.id)) {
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
};

const baseReset = handleResetProgress;
handleResetProgress = function () {
  const confirmed = state.resetArmed;
  if (confirmed) {
    branchChain = null;
    writeStorage(BOSS_KEY, '[]');
    writeStorage(REVIEW_KEY, '');
  }
  baseReset.apply(this, arguments);
};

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
  7: line('M20 100H260M30 110V10') + line('M40 95Q140 90 230 15') + line('M90 100L220 45') + label(215, 75, 'касательная') + label(90, 40, 'f(x)'),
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
      return '<button type="button" class="boss-btn' + (wins.includes(d) ? ' won' : '') + '" onclick="startBranchBossQuiz(CORE_DIRS[' + i + '])">' + (wins.includes(d) ? '✓ ' : '') + esc((DIR_META[d] && DIR_META[d].short) || d) + ' <span style="opacity:.68;font-weight:700;">(' + cnt + ')</span></button>';
    }).join('') +
    '</div></div>';
}
renderBossCard();

// термин в уроке: сначала метка, по нажатию подробности
document.addEventListener('click', ev => {
  const pop = ev.target.closest('.vp-term-popup');
  if (pop && !ev.target.closest('button')) pop.classList.toggle('open');
});
