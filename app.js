/* Mile High 101. Progress lives in this browser under KEY.
   Updates must never rename KEY, a question id or a species id, or saved progress would be lost. */
const VERSION = '2.3', KEY = 'mile-high-101-save';
const ALL = TOPICS.flatMap(t => t.qs.map((q, i) => ({ ...q, topic: t, i })));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));

const clean = o => { o = o && typeof o === 'object' && !Array.isArray(o) ? o : {}; return { ...o, q: o.q && typeof o.q === 'object' ? o.q : {}, read: o.read && typeof o.read === 'object' ? o.read : {}, n: o.n && typeof o.n === 'object' ? o.n : {}, birdLevel: Math.min(3, Math.max(0, Math.floor(+o.birdLevel) || 0)), streak: +o.streak || 0, lastDay: o.lastDay || '', dailyDay: o.dailyDay || '' }; };
let storageOK = true;
function load() {
  let raw = null;
  try { raw = localStorage.getItem(KEY); return clean(JSON.parse(raw)); }
  catch (e) { try { if (raw) localStorage.setItem(KEY + '-damaged', raw); } catch (_) { storageOK = false; } return clean({}); }
}
let save = load();
function store() { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { storageOK = false; } }

const dayStr = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const rec = id => save.q[id] || {};
const lit = id => !!rec(id).lit;
const litCount = qs => qs.filter(q => lit(q.id)).length;
const missed = () => ALL.filter(q => rec(q.id).missed);
const streak = () => save.lastDay === dayStr() || save.lastDay === dayStr(-1) ? save.streak : 0;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

function pick(pool, n) { // missed first, then new, then whatever was seen longest ago
  const rank = q => { const r = rec(q.id); return r.missed ? 0 : !r.lit ? 1 : 2; };
  return shuffle(pool).sort((a, b) => rank(a) - rank(b) || (rec(a.id).seen || 0) - (rec(b.id).seen || 0)).slice(0, n);
}
function dailyPick() {
  const old = pick(missed(), 3), rest = ALL.filter(q => !old.includes(q));
  return shuffle([...old, ...pick(rest.filter(q => !rec(q.id).missed), 10 - old.length)]);
}
const topicPick = id => shuffle(pick(ALL.filter(q => q.topic.id === id), 6));
/* Every question you know is a step up the trail, from Denver to the top of Mount Elbert. */
const BASE = STOPS[0].ft, TOP = STOPS.at(-1).ft, fracOf = ft => (ft - BASE) / (TOP - BASE);
const height = n => Math.round(BASE + (TOP - BASE) * n / ALL.length), num = n => n.toLocaleString('en-US');
const passed = n => STOPS.filter(s => s.ft <= height(n));
const scene = n => mountainSVG(n / ALL.length, STOPS.map(s => fracOf(s.ft)), `Park poster of a snowy peak with a mining camp and a steam train. Your flag is at ${num(height(n))} feet.`);
function nextStop(n) {
  const s = STOPS.find(s => s.ft > height(n)); if (!s) return 'You reached the top. Keep playing to stay sharp.';
  let k = n; while (height(k) < s.ft) k++;
  return `Next stop: ${s.name}, ${num(s.ft)} feet. ${plural(k - n, 'more right answer')} to go.`;
}

/* Articles open in a new tab, so a quiz in progress stays put. */
const link = (a, text) => `<a href="${esc(a.url)}" target="_blank" rel="noopener" data-read="${a.id}">${text}</a>`;
const articles = list => `<ul class="reading">${list.map(a => `<li>${link(a, esc(a.title))}<span class="from">${esc(a.from)}<span class="opened" data-opened="${a.id}"${save.read[a.id] ? '' : ' hidden'}>✓ Opened</span></span>${esc(a.about)}</li>`).join('')}</ul>`;
function opened(e) {
  const a = e.target.closest('[data-read]'); if (!a || (e.type === 'auxclick' && e.button !== 1)) return;
  save.read[a.dataset.read] = true; store();
  app.querySelectorAll(`[data-opened="${a.dataset.read}"]`).forEach(x => x.hidden = false);
}
app.addEventListener('click', opened); app.addEventListener('auxclick', opened);

/* ---------- add to home screen ---------- */
/* Android browsers hand over a real install prompt; iPhones (and some Android browsers) need a few taps, so those get steps. */
const INSTALLED = KEY + '-installed', CLOSED = KEY + '-popup-closed';
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isPhone = isApple || /Android/.test(navigator.userAgent);
const inApp = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const flag = (box, key, val) => { try { const b = window[box]; if (val === undefined) return b.getItem(key); val ? b.setItem(key, '1') : b.removeItem(key); } catch (e) { return null; } };
const canInstall = () => !inApp() && !flag('localStorage', INSTALLED) && (isPhone || !!installPrompt);
let installPrompt = null, popup = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; flag('localStorage', INSTALLED, false); if (popup?.open) fillPopup(); });
addEventListener('appinstalled', () => { installPrompt = null; flag('localStorage', INSTALLED, true); popup?.close(); if (!round && app.querySelector('.where')) home(); });

function fillPopup(steps = !installPrompt) {
  const how = isApple
    ? '<li>Tap the Share button, the square with an arrow pointing up.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li>'
    : '<li>Tap the menu, the three dots in the corner.</li><li>Tap <b>Add to Home screen</b> or <b>Install app</b>. If it isn’t there, tap <b>Open in Chrome</b> first.</li><li>Tap <b>Install</b> or <b>Add</b>.</li>';
  popup.innerHTML = `<img src="icon-192.png" alt="" width="76" height="76"><h2 id="pop">Add Mile High 101 to your home screen</h2>
  <p>It opens from its own icon like any other app, and everything but the nature photos works without a signal.</p>
  ${steps ? `<ol>${how}</ol><button class="btn main" data-pop="close">Got it</button>` : '<button class="btn main" data-pop="add">Add to home screen</button><button class="btn" data-pop="close">Not now</button>'}`;
}
function showPopup() {
  if (!popup) {
    popup = document.createElement('dialog'); popup.className = 'popup'; popup.setAttribute('aria-labelledby', 'pop'); document.body.append(popup);
    popup.onclose = () => flag('sessionStorage', CLOSED, true); // stays closed for this visit; a new scan shows it again
    popup.onclick = async e => {
      const what = e.target === popup ? 'close' : e.target.closest('[data-pop]')?.dataset.pop;
      if (what === 'close') { flag('sessionStorage', CLOSED, true); popup.close(); }
      if (what === 'add') {
        const p = installPrompt; installPrompt = null;
        try { await p.prompt(); await p.userChoice; popup.close(); } catch (_) { fillPopup(true); }
      }
    };
  }
  fillPopup(); if (!popup.open) popup.showModal();
}

/* ---------- screens ---------- */
let round = null;
function show(html, actions = {}) {
  app.innerHTML = html;
  app.querySelectorAll('[data-do]').forEach(b => b.onclick = () => actions[b.dataset.do](b.dataset.arg, b));
  scrollTo(0, 0);
}
function open(fn) { if (!history.state?.inner) history.pushState({ inner: true }, ''); fn(); }
function goHome() { if (history.state?.inner) history.back(); else home(); }
history.scrollRestoration = 'manual';
addEventListener('popstate', e => {
  round = null; const s = e.state || {};
  if (s.species && SPECIES[s.species]) species(s.species); else if (NATURE[s.part]) { part(s.part); scrollTo(0, scrolls[s.part] || 0); } else home();
});

function home(note = '') {
  const n = litCount(ALL), s = streak(), m = missed().length, done = save.dailyDay === dayStr();
  show(`<div class="poster">${scene(n)}<h1>Mile High 101</h1></div>
  <p class="where">You’re at ${num(height(n))} feet</p>
  <p class="next">${nextStop(n)}${s ? ` You’re on a ${s}-day streak.` : ''}</p>
  <button class="btn main" data-do="daily">${done ? 'Play another 10' : 'Play today’s 10'}</button>
  ${m ? `<button class="btn" data-do="missed">Practice ${plural(m, 'missed question')}</button>` : ''}
  <button class="btn" data-do="reading">Browse the reading list</button>
  ${natureBoards()}
  ${GROUPS.map(g => `<h2 class="section">${g.name}</h2>${g.ids.map(id => TOPICS.find(t => t.id === id)).map(t => { const k = litCount(t.qs); return `<button class="board" data-do="topic" data-arg="${t.id}"><span class="row"><span>${t.name}</span><span>${k} of ${t.qs.length}</span></span><span class="bar" aria-hidden="true"><i style="width:${100 * k / t.qs.length}%"></i></span></button>`; }).join('')}`).join('')}
  ${n ? `<h2 class="section">Places you’ve passed</h2><ul class="facts">${passed(n).reverse().map(x => `<li><strong>${x.name}, ${num(x.ft)} feet</strong>${x.f}</li>`).join('')}</ul>` : ''}
  ${canInstall() ? '<h2 class="section">Get the app</h2><button class="btn" data-do="install">Add to home screen</button>' : ''}
  <details${note ? ' open' : ''}><summary>Back up your progress</summary><p>Progress is saved in this browser. Save a backup file if you want to move it to another device.</p>
  <button class="btn" data-do="backup">Save a backup</button><button class="btn" data-do="restore">Restore a backup</button>
  <input type="file" id="file" accept=".json,application/json" hidden><p class="note" role="status">${note}</p><p>Version ${VERSION}</p></details>
  ${storageOK ? '' : '<p class="note">This browser is blocking storage, so progress won’t be saved. Private browsing is the usual cause.</p>'}`, {
    daily: () => open(() => start(dailyPick(), 'daily')),
    missed: () => open(() => start(shuffle(pick(missed(), 10)), 'missed')),
    topic: id => open(() => topic(id)), part: openPart, reading: () => open(reading), install: showPopup,
    backup, restore: () => document.getElementById('file').click()
  });
  document.getElementById('file').onchange = e => e.target.files[0] && restore(e.target.files[0]);
}

function reading() {
  show(`<div class="top"><button class="back" data-do="home">Back</button><span>${READING.length} articles</span></div>
  <h1>Reading list</h1><p class="lede">Articles from museums, libraries, parks, universities and newsrooms. Each one opens in a new tab.</p>
  ${GROUPS.flatMap(g => g.ids).map(id => TOPICS.find(t => t.id === id)).map(t => `<h2 class="section">${t.name}</h2>${articles(READING.filter(a => a.topic === t.id))}`).join('')}`, { home: goHome });
}

function topic(id) {
  const t = TOPICS.find(x => x.id === id), n = litCount(t.qs);
  show(`<div class="top"><button class="back" data-do="home">Back</button><span>${n} of ${t.qs.length} learned</span></div>
  <h1>${t.name}</h1><p class="lede">Quiz yourself, or read the facts first.</p>
  <button class="btn main" data-do="go">Start a 6-question quiz</button>
  <h2 class="section">Read more</h2>${articles(READING.filter(a => a.topic === id))}
  <h2 class="section">The facts</h2>
  <ul class="facts">${t.qs.map(q => `<li><strong>${esc(q.q)}</strong><em>${esc(q.a[0])}.</em> ${esc(q.f)}</li>`).join('')}</ul>`,
  { home: goHome, go: () => start(topicPick(id), 'topic', id) });
}

function start(qs, kind, id) { round = { qs, kind, id, at: 0, right: 0, fresh: new Set() }; ask(); }

function ask() {
  const q = round.qs[round.at], opts = shuffle(q.a);
  show(`<div class="quiz"><div class="top"><button class="back" data-do="quit">Quit</button><span>Question ${round.at + 1} of ${round.qs.length}</span></div>
  <h1 class="q" id="q">${esc(q.q)}</h1><div class="answers">${opts.map(o => `<button class="ans" data-do="ans" data-arg="${esc(o)}"><span>${esc(o)}</span></button>`).join('')}</div>
  <div id="after" role="status"></div></div>`, { quit: goHome, ans: answer });
}

function answer(choice, btn) {
  const q = round.qs[round.at], ok = choice === q.a[0], r = { ...rec(q.id) }, isNew = ok && !r.lit;
  if (btn.disabled) return;
  r.seen = Date.now(); r.tries = (r.tries || 0) + 1;
  if (ok) { r.lit = true; r.missed = false; round.right++; if (isNew) round.fresh.add(q.id); } else r.missed = true;
  save.q[q.id] = r; store();
  app.querySelectorAll('.ans').forEach(b => {
    b.disabled = true; const good = b.dataset.arg === q.a[0];
    b.classList.add(good ? 'right' : b === btn ? 'wrong' : 'dim');
    if (good) b.insertAdjacentHTML('beforeend', '<small>✓ Correct</small>'); else if (b === btn) b.insertAdjacentHTML('beforeend', '<small>✗ Your pick</small>');
  });
  const last = round.at === round.qs.length - 1, quiz = app.querySelector('.quiz');
  document.getElementById('after').innerHTML = `<div class="fact">${isNew ? `<b>Up to ${num(height(litCount(ALL)))} feet.</b>` : ''}${esc(q.f)}${READING.filter(a => a.qs.includes(q.id)).slice(0, 2).map(a => `<span class="more">Read more: ${link(a, esc(a.title))} (${esc(a.from)})</span>`).join('')}</div>`;
  quiz.insertAdjacentHTML('beforeend', `<button class="btn main">${last ? 'See your climb' : 'Next question'}</button>`);
  const next = quiz.lastElementChild; next.onclick = () => { if (last) finish(); else { round.at++; ask(); } };
  next.focus({ preventScroll: true });
}

function countDay() {
  const today = dayStr();
  if (save.lastDay !== today) { save.streak = save.lastDay === dayStr(-1) ? save.streak + 1 : 1; save.lastDay = today; }
  store();
}
function finish() {
  const { qs, right, fresh, kind, id } = round;
  if (kind === 'daily') save.dailyDay = dayStr();
  countDay();
  const n = litCount(ALL), was = n - fresh.size, m = missed().length, reached = passed(n).slice(passed(was).length);
  show(`<h1>${n === ALL.length && fresh.size ? 'You made it to the top!' : `${right} out of ${qs.length}`}</h1>
  <p class="lede">${fresh.size ? `You climbed ${num(height(n) - height(was))} feet and you’re now at ${num(height(n))}.` : `You’re holding steady at ${num(height(n))} feet.`} ${plural(streak(), 'day')} in a row.</p>
  ${reached.map(x => `<div class="stop"><b>You reached ${x.name.replace(/^The/, 'the')}, ${num(x.ft)} feet</b>${x.f}</div>`).join('')}
  <div class="poster" style="padding-bottom:9px">${scene(was)}</div>
  <button class="btn main" data-do="again">${kind === 'topic' ? 'Quiz this topic again' : 'Play another 10'}</button>
  ${m ? `<button class="btn" data-do="missed">Practice ${plural(m, 'missed question')}</button>` : ''}
  <button class="btn" data-do="home">Back to home</button>`, {
    again: () => kind === 'topic' ? start(topicPick(id), 'topic', id) : start(dailyPick(), 'daily'),
    missed: () => start(shuffle(pick(missed(), 10)), 'missed'), home: goHome });
  climb(was / ALL.length, n / ALL.length);
}
function climb(a, b) {
  const svg = app.querySelector('.scene');
  if (a === b || matchMedia('(prefers-reduced-motion: reduce)').matches) return moveFlag(svg, b);
  const t0 = performance.now() + 400;
  requestAnimationFrame(function step(t) { const k = Math.max(0, Math.min(1, (t - t0) / 1400)); moveFlag(svg, a + (b - a) * (1 - (1 - k) ** 3)); if (k < 1 && svg.isConnected) requestAnimationFrame(step); });
}

/* ---------- backup ---------- */
function backup() {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'mile-high-101', save }, null, 1)], { type: 'application/json' }));
  a.download = `mile-high-101-backup-${dayStr()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
async function restore(file) { // merges, so restoring never removes progress
  try {
    const d = JSON.parse(await file.text()); if (d.app !== 'mile-high-101') throw 0;
    const b = clean(d.save);
    for (const id in b.q) { const x = rec(id), y = b.q[id] || {}, newer = (y.seen || 0) > (x.seen || 0) ? y : x; save.q[id] = { ...x, ...y, ...newer, lit: !!(x.lit || y.lit) }; }
    for (const id in b.n) { const x = nrec(id), y = b.n[id] || {}; save.n[id] = { ...((y.seen || 0) > (x.seen || 0) ? y : x), step: Math.max(x.step || 0, y.step || 0) }; }
    save.birdLevel = Math.max(save.birdLevel, b.birdLevel);
    for (const id in b.read) if (b.read[id]) save.read[id] = true;
    if (b.lastDay > save.lastDay) { save.lastDay = b.lastDay; save.streak = b.streak; } else if (b.lastDay === save.lastDay) save.streak = Math.max(save.streak, b.streak);
    if (b.dailyDay > save.dailyDay) save.dailyDay = b.dailyDay;
    store(); home('Backup restored.');
  } catch (e) { home('That file isn’t a Mile High 101 backup. Choose the .json file you saved from this app.'); }
}

if (history.state?.inner) history.replaceState(null, '');
home();
if (isPhone && canInstall() && !flag('sessionStorage', CLOSED)) showPopup();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
