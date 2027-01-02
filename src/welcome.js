// Приветственный ролик: перед окном выбора цели, только новым пользователям
function playWelcome(next) {
  const KEY = 'git_welcome_seen';
  try { if (localStorage.getItem(KEY)) return false; } catch (e) {}
  if (document.getElementById('welcome-ov')) return true;
  const o = document.createElement('div');
  o.id = 'welcome-ov';
  o.innerHTML = '<video src="./assets/video/welcome.mp4" playsinline preload="auto"></video><button type="button" class="w-play" hidden>▶ Смотреть</button><button type="button" class="w-skip">Пропустить</button>';
  document.body.appendChild(o);
  const v = o.querySelector('video'), play = o.querySelector('.w-play');
  const done = () => { try { localStorage.setItem(KEY, '1'); } catch (e) {} v.pause(); o.remove(); next(); };
  const start = () => v.play().then(() => { play.hidden = true; }).catch(() => { play.hidden = false; });
  o.querySelector('.w-skip').onclick = done;
  play.onclick = start;
  v.onended = done;
  v.onerror = () => { o.remove(); window.playWelcome = null; next(); };
  start();
  return true;
}

// Цвет направления и проводник на Главной
const GUIDES = { 'Математика и логика': 'math', 'Физика': 'engineer', 'Химия': 'chemist', 'Биология и генетика': 'biologist', 'Философия и общество': 'stoic', 'Искусство': 'artdir', 'ИИ и код': 'dev', 'Стык наук': 'explorer', 'Мега-цели': 'explorer' };
function paintBranch(el, dir) {
  const m = DIR_META[dir];
  if (!el || !m) return;
  el.style.setProperty('--teal', m.nodeDark);
  el.style.setProperty('--branch', m.nodeDark);
  el.style.setProperty('--teal-dark', m.nodeDark);
  el.style.setProperty('--teal-soft', m.nodeBg + '26');
}
function applyBranchTheme() {
  tidyHome();
  const goal = state.goalId || 'bridge_ml';
  const n = collectPathIds(goal).map(getNode).find(x => x && x.type !== 'intro' && !isNodeDone(x)) || getNode(goal);
  if (!n) return;
  const dir = n.dir || (COURSES.find(c => c.nodeId === n.id) || {}).dir;
  paintBranch(document.getElementById('tab-home'), dir);
  const img = document.getElementById('hero-mascot-img'), a = SKIN_ASSETS[GUIDES[dir]];
  if (img && a) img.src = a.full;
}
// Тот же цвет внутри урока
document.addEventListener('DOMContentLoaded', () => {
  const pill = document.getElementById('vp-dir-pill');
  if (!pill) return;
  new MutationObserver(() => {
    const dir = Object.keys(DIR_META).find(k => pill.textContent.includes(DIR_META[k].short));
    paintBranch(document.getElementById('player-overlay'), dir);
  }).observe(pill, { childList: true, characterData: true, subtree: true });
});

function nextStepDir() {
  const goal = state.goalId || 'bridge_ml';
  const n = collectPathIds(goal).map(getNode).find(x => x && x.type !== 'intro' && !isNodeDone(x)) || getNode(goal);
  return n && (n.dir || (COURSES.find(c => c.nodeId === n.id) || {}).dir);
}
// «Повторение дня» не показываем, пока повторять нечего
function tidyHome() {
  const el = document.getElementById('daily-cards')?.firstElementChild;
  if (el) el.style.display = getReviewQuestions().length || readStorage(REVIEW_KEY, '') === todayKey() ? '' : 'none';
}
// Дерево открывается на ближайших шагах цели
function fitGoalPath() {
  fitRadialView();
  if (state.treeGrouped) return;
  const r = document.getElementById('radial-viewport').getBoundingClientRect();
  const p = collectPathIds(state.goalId || 'bridge_ml').map(getNode).filter(n => n && !isNodeDone(n)).slice(0, 4);
  if (!r.width || !p.length) return;
  const xs = p.map(n => n.x), ys = p.map(n => n.y);
  const mid = a => (Math.min(...a) + Math.max(...a)) / 2, size = a => Math.max(...a) - Math.min(...a) + 140;
  const fit = Math.min(r.width / size(xs), r.height / size(ys));
  const s = Math.max(0.75, Math.min(1.1, fit));
  radialView.scale = s;
  radialView.tx = r.width / 2 - ((fit >= 0.75 ? mid(xs) : xs[0]) + RADIAL_VIEW_PAD) * s;
  radialView.ty = r.height / 2 - ((fit >= 0.75 ? mid(ys) : ys[0]) + RADIAL_VIEW_PAD) * s;
  applyRadialTransform();
}
