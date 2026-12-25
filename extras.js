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
    '<button type="button" class="btn-primary" style="width:100%" onclick="startDailyReview()"' + (ready ? '' : ' disabled') + '>' + (done ? 'Повторить ещё раз' : 'Повторить') + '</button></div>' +
    '<div class="panel-card"><div class="panel-title"><span>Боссы направлений</span><span>' + wins.length + '/' + CORE_DIRS.length + '</span></div>' +
    '<p class="daily-note">Испытание без лекции. Ответь верно на 80% и получи скин направления.</p><div class="boss-grid">' +
    CORE_DIRS.map((d, i) => '<button type="button" class="boss-btn' + (wins.includes(d) ? ' won' : '') + '" onclick="startBranchBossQuiz(CORE_DIRS[' + i + '])">' + (wins.includes(d) ? '✓ ' : '') + esc((DIR_META[d] && DIR_META[d].short) || d) + '</button>').join('') +
    '</div></div>';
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
