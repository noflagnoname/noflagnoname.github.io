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
  el.style.setProperty('--teal-dark', m.nodeDark);
  el.style.setProperty('--teal-soft', m.nodeBg + '26');
}
function applyBranchTheme() {
  const goal = state.goalId || 'bridge_ml';
  const n = collectPathIds(goal).map(getNode).find(x => x && !isNodeDone(x)) || getNode(goal);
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
