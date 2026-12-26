// Повторение дня и боссы направлений
const REVIEW_KEY = 'v246_review_day';
const BOSS_KEY = 'v246_boss_wins';
const BOSS_PASS = 0.8;

function getBossWins() {
  const v = readStorageJSON(BOSS_KEY, []);
  return Array.isArray(v) ? v.filter(d => typeof d === 'string') : [];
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
  document.getElementById('vp-dir-pill').textContent = 'Повторение дня';
  document.getElementById('vp-bm-btn').classList.add('hidden');
  document.getElementById('vp-segs').innerHTML = '';
  document.getElementById('player-overlay').classList.remove('hidden');
  applySkinToDOM();
  launchQuiz(qs, { type: 'review', title: 'Повторение дня' });
}

// по 2 вопроса с каждой темы ветки
getBranchBossQuestions = function (dir) {
  return COURSES.filter(c => c.dir === dir).flatMap(c =>
    (c.quizzes || []).map(q => ({ q, key: Math.random() })).sort((a, b) => a.key - b.key).slice(0, 2)
      .map(x => Object.assign({ _courseId: c.id }, x.q)));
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
  const wins = getBossWins();
  host.innerHTML =
    '<div class="panel-card"><div class="panel-title"><span>Повторение дня</span></div>' +
    '<p class="daily-note">' + (done ? 'Сегодня уже повторил. Возвращайся завтра.' : ready ? 'Вопросы по темам, где были ошибки, и по пройденным.' : 'Откроется после первого урока или квиза.') + '</p>' +
    '<button type="button" class="btn-primary" style="width:100%" onclick="startDailyReview()"' + (ready ? '' : ' disabled') + '>' + (done ? 'Повторить ещё раз' : 'Повторить') + '</button></div>';
  renderBossCard();

}

const baseRenderHome = renderHome;
renderHome = function () { baseRenderHome.apply(this, arguments); renderDailyCards(); };

const baseIsSkinUnlocked = isSkinUnlocked;
isSkinUnlocked = function (s) { return baseIsSkinUnlocked(s) || getBossWins().includes(s && s.unlockDir); };

const baseRenderQuizStep = renderQuizStep;
renderQuizStep = function () {
  baseRenderQuizStep.apply(this, arguments);
  const ctx = vp.quizContext || {};
  if (vp.quizIdx < vp.quizList.length) return;
  let note = '';
  if (ctx.type === 'review') writeStorage(REVIEW_KEY, todayKey());
  if (ctx.type === 'boss') {
    const passed = vp.quizScore >= Math.ceil(vp.quizList.length * BOSS_PASS);
    const wins = getBossWins();
    if (passed && !wins.includes(ctx.dir)) writeStorage(BOSS_KEY, JSON.stringify(wins.concat(ctx.dir)));
    note = passed ? 'Босс побеждён, скин направления открыт.' : 'Для победы нужно ' + Math.ceil(vp.quizList.length * BOSS_PASS) + ' верных. Можно попробовать снова.';
  }
  if (ctx.type === 'blitz' && vp.quizScore < 3) note = 'XP за блиц начисляется от 3 верных ответов.';
  if (note) document.getElementById('vp-quiz').insertAdjacentHTML('afterbegin', '<p class="daily-note" style="text-align:center">' + note + '</p>');
  renderDailyCards();
};

const baseReset = handleResetProgress;
handleResetProgress = function () {
  const confirmed = state.resetArmed;
  if (confirmed) { writeStorage(BOSS_KEY, '[]'); writeStorage(REVIEW_KEY, ''); }
  baseReset.apply(this, arguments);
};

renderHome();

// Иконки отдельных тем
const TOPIC_ICONS = {"212": 11, "904": 12, "910": 13, "906": 14, "909": 15, "911": 16, "914": 17, "711": 18, "10": 19, "26": 20, "917": 21, "603": 22, "602": 23, "503": 24, "903": 26, "803": 27, "804": 28, "918": 28, "806": 29, "604": 30};
if (DIR_META['Цели на стыке']) DIR_META['Цели на стыке'].icon = DIR_META['Цели на стыке'].icon.replace('bridge.webp', 't25.webp');
function applyTopicIcons() {
  document.querySelectorAll('[onclick*="openCourse("] img.dir-icon-img').forEach(img => {
    const host = img.closest('[onclick*="openCourse("]');
    const id = Number((host.getAttribute('onclick').match(/openCourse\((\d+)/) || [])[1]);
    const src = './assets/icons/t' + TOPIC_ICONS[id] + '.webp';
    if (TOPIC_ICONS[id] && img.getAttribute('src') !== src) img.setAttribute('src', src);
  });
}
new MutationObserver(applyTopicIcons).observe(document.body, { childList: true, subtree: true });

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

function renderBossCard() {
  const view = document.querySelector('[data-view="quizzes"], #view-quizzes, #tab-quizzes');
  if (!view) return;
  let host = document.getElementById('boss-card');
  if (!host) { host = document.createElement('div'); host.id = 'boss-card'; view.appendChild(host); }
  const wins = getBossWins();
  host.innerHTML =
    '<div class="panel-card"><div class="panel-title"><span>Боссы направлений</span><span>' + wins.length + '/' + CORE_DIRS.length + '</span></div>' +
    '<p class="daily-note">Испытание без лекции. Ответь верно на 80% и получи скин направления.</p><div class="boss-grid">' +
    CORE_DIRS.map((d, i) => '<button type="button" class="boss-btn' + (wins.includes(d) ? ' won' : '') + '" onclick="startBranchBossQuiz(CORE_DIRS[' + i + '])">' + (wins.includes(d) ? '✓ ' : '') + esc((DIR_META[d] && DIR_META[d].short) || d) + '</button>').join('') +
    '</div></div>';
}
renderBossCard();
// термин в уроке: сначала метка, по нажатию подробности
document.addEventListener('click', ev => {
  const pop = ev.target.closest('.vp-term-popup');
  if (pop && !ev.target.closest('button')) pop.classList.toggle('open');
});
