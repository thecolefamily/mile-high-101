/* Wildlife, plants and birds: the picture guide and the photo quizzes. The species are in nature.js.
   Progress is save.n = { speciesId: { step, seen, missed } }. A species is mastered when step reaches the part's number of steps. */
const app = document.getElementById('app'), SPECIES = {};
for (const key in NATURE) NATURE[key].list.forEach(s => { s.part = key; SPECIES[s.id] = s; });
/* the kind of question at each step */
const KINDS = { wildlife: ['name', 'photo'], plants: ['name', 'photo'], birds: ['name', 'alike', 'photo', 'type'] };
const photoURL = (p, size = 'medium') => `https://inaturalist-open-data.s3.amazonaws.com/photos/${p.id}/${size}.${p.ext}`;
const credit = p => `<a href="https://www.inaturalist.org/photos/${p.id}" target="_blank" rel="noopener">${esc(p.by || 'an iNaturalist member')}</a>`;
const credits = list => `Photo${list.length > 1 ? 's' : ''} by ${list.map(credit).join(', ')}`;
const one = a => a[Math.floor(Math.random() * a.length)];

const nrec = id => save.n[id] || {};
const stepOf = s => Math.min(nrec(s.id).step || 0, NATURE[s.part].steps);
const mastered = s => stepOf(s) === NATURE[s.part].steps;
const masteredCount = list => list.filter(mastered).length;
const partBar = p => 100 * p.list.reduce((n, s) => n + stepOf(s), 0) / (p.list.length * p.steps);
/* Bird levels open one at a time, and a level that has opened stays open. */
function birdLevel() {
  const b = NATURE.birds; let L = save.birdLevel;
  while (L < b.levels.length - 1 && masteredCount(b.list.filter(s => s.level === L)) >= b.unlock) L++;
  if (L !== save.birdLevel) { save.birdLevel = L; store(); }
  return L;
}
const openList = key => key === 'birds' ? NATURE.birds.list.filter(s => s.level <= birdLevel()) : NATURE[key].list;

const natureBoards = () => `<h2 class="section">Nature around Denver</h2>${Object.keys(NATURE).map(k => { const p = NATURE[k]; return `<button class="board" data-do="part" data-arg="${k}"><span class="row"><span>${p.name}</span><span>${masteredCount(p.list)} of ${p.list.length}</span></span><span class="bar" aria-hidden="true"><i style="width:${partBar(p)}%"></i></span></button>`; }).join('')}`;

/* ---------- picture guide ---------- */
const pips = s => { const n = NATURE[s.part].steps, k = stepOf(s); return `<span class="pips" role="img" aria-label="${k === n ? 'Mastered' : `${k} of ${n} steps`}">${Array.from({ length: n }, (_, i) => `<i${i < k ? ' class="on"' : ''}></i>`).join('')}</span>`; };
const cards = list => `<div class="cards">${list.map(s => `<button class="card" data-do="species" data-arg="${s.id}"><span class="shot"><img src="${photoURL(s.photos[0], 'small')}" alt="" loading="lazy" data-photo></span><span class="name">${s.name}</span>${pips(s)}</button>`).join('')}</div>`;
const scrolls = {};
const go = (state, fn) => { if (history.state?.part && !history.state.species && !history.state.quiz) scrolls[history.state.part] = scrollY; history.pushState({ inner: true, ...state }, ''); fn(); };
const openPart = key => { scrolls[key] = 0; go({ part: key }, () => part(key)); };
const openSpecies = id => go({ part: SPECIES[id].part, species: id }, () => species(id));
const openQuiz = key => go({ part: key, quiz: true }, () => natureStart(key));

function part(key) {
  const p = NATURE[key], L = key === 'birds' ? birdLevel() : 0, todo = b => p.unlock - masteredCount(p.list.filter(s => s.level === b));
  show(`<div class="top"><button class="back" data-do="home">Back</button><span>${masteredCount(p.list)} of ${p.list.length} mastered</span></div>
  <h1>${p.name}</h1><p class="lede">${p.blurb}</p>
  <button class="btn main" data-do="quiz">Start a photo quiz</button>
  ${key === 'birds' ? `<h2 class="section">How to master a bird</h2><ol class="steps"><li>Name it from a photo.</li><li>Name it again from a new photo, next to birds that look like it.</li><li>Pick it out of four similar birds.</li><li>Name it with no choices to help you.</li></ol>` : ''}
  ${p.note ? `<p class="lede" style="margin-top:16px">${p.note}</p>` : ''}
  ${key === 'birds' ? p.levels.map((name, i) => `<h2 class="section">Level ${i + 1}: ${name}</h2>${i > L ? `<p class="lede">${i === L + 1 ? `Joins the quiz when you master ${plural(todo(L), 'more bird')} in Level ${i}.` : `Joins the quiz after Level ${i}.`} You can study the photos any time.</p>` : ''}${cards(p.list.filter(s => s.level === i))}`).join('')
    : `<h2 class="section">Picture guide</h2>${cards(p.list)}`}`,
  { home: goHome, quiz: () => openQuiz(key), species: openSpecies });
}

function species(id) {
  const s = SPECIES[id], p = NATURE[s.part], bird = s.part === 'birds';
  show(`<div class="top"><button class="back" data-do="back">Back</button>${pips(s)}</div>
  <h1>${s.name}</h1>
  ${s.photos.map((x, i) => `<figure><span class="shot big"><img src="${photoURL(x)}" alt="${esc(s.name)}, photo ${i + 1}" data-photo></span><figcaption>${credits([x])}</figcaption></figure>`).join('')}
  <h2 class="section">How to tell</h2><p>${s.tell}</p>
  <h2 class="section">Good to know</h2><p>${s.fact}</p>
  <h2 class="section">Read more</h2><ul class="reading">
  ${bird ? `<li><a href="https://www.allaboutbirds.org/guide/${s.name.replace(/’/g, '').replace(/ /g, '_')}/overview" target="_blank" rel="noopener">Hear its calls and read about it</a><span class="from">All About Birds, Cornell Lab of Ornithology</span></li>` : ''}
  <li><a href="https://www.inaturalist.org/taxa/${s.taxon}" target="_blank" rel="noopener">See more photos and where it’s been spotted</a><span class="from">iNaturalist</span></li></ul>
  <h2 class="section">Easy to mix up with</h2>${cards(s.like.map(x => SPECIES[x]))}`,
  { back: () => history.back(), species: openSpecies });
}

/* ---------- photo quiz ---------- */
function naturePick(key, n = 8) { // missed first, then started, then new; one mastered bird comes back each time as a check
  const list = openList(key), old = shuffle(list.filter(mastered)).sort((a, b) => (nrec(a.id).seen || 0) - (nrec(b.id).seen || 0));
  const rank = s => nrec(s.id).missed ? 0 : mastered(s) ? 3 : stepOf(s) ? 1 : 2;
  const out = shuffle(list).sort((a, b) => rank(a) - rank(b) || (nrec(a.id).seen || 0) - (nrec(b.id).seen || 0)).slice(0, n);
  if (key === 'birds' && old.length && !out.some(mastered)) out[out.length - 1] = old[0];
  return shuffle(out);
}
function natureStart(key) {
  round = { nature: key, qs: naturePick(key).map(question), at: 0, right: 0, won: [], up: [], level: key === 'birds' ? birdLevel() : 0 };
  natureAsk();
}
function question(s) {
  const kinds = KINDS[s.part], kind = kinds[stepOf(s)] || (s.part === 'birds' ? 'type' : one(kinds)), same = NATURE[s.part].list.filter(x => x !== s);
  // a bird's first question avoids its lookalikes; every other question uses them
  const easy = same.filter(x => x.level === s.level && !s.like.includes(x.id)), alike = s.like.map(x => SPECIES[x]);
  const others = shuffle(kind === 'name' && s.part === 'birds' ? easy : alike).slice(0, 3);
  const photo = kind === 'name' ? s.photos[0] : kind === 'alike' ? s.photos[1] : one(s.photos);
  return { s, kind, photo, opts: shuffle([s, ...others]).map(x => ({ s: x, photo: x === s ? photo : one(x.photos) })) };
}
const photosIn = q => q.kind === 'photo' ? q.opts.map(o => o.photo) : [q.photo];
function natureAsk() {
  const q = round.qs[round.at], p = NATURE[round.nature], word = p.one;
  const big = `<span class="shot big"><img src="${photoURL(q.photo)}" alt="The ${word} to name" data-photo></span>`;
  const body = q.kind === 'photo' ? `<h1 class="q">Which one is the ${q.s.name}?</h1><div class="pick">${q.opts.map((o, i) => `<button class="ans pic" data-do="ans" data-arg="${o.s.id}" aria-label="Photo ${i + 1}"><span class="shot"><img src="${photoURL(o.photo)}" alt="" data-photo></span></button>`).join('')}</div>`
    : q.kind === 'type' ? `${big}<h1 class="q">Name this ${word}</h1><form class="type" autocomplete="off"><label for="say">Full name, spelling can be close</label><input id="say" type="text" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="btn main">Check</button><button type="button" class="btn" data-do="dunno">I don’t know</button></form>`
    : `${big}<h1 class="q">What ${word} is this?</h1><div class="answers">${q.opts.map(o => `<button class="ans" data-do="ans" data-arg="${o.s.id}"><span>${o.s.name}</span></button>`).join('')}</div>`;
  show(`<div class="quiz photo"><div class="top"><button class="back" data-do="quit">Quit</button><span>Question ${round.at + 1} of ${round.qs.length}</span></div>${body}<div id="after" role="status"></div></div>`,
    { quit: () => history.back(), ans: id => natureAnswer(SPECIES[id]), dunno: () => natureAnswer(null, '') });
  const form = app.querySelector('.type');
  if (form) form.onsubmit = e => { e.preventDefault(); const said = form.elements.say.value.trim(); if (said) natureAnswer(readName(said, q.s), said); else form.elements.say.focus(); };
  const next = round.qs[round.at + 1]; if (next) photosIn(next).forEach(x => { new Image().src = photoURL(x); });
}

/* Typed names: capitals, spaces, hyphens and small slips don't matter, but another bird's name does. */
const plain = t => t.toLowerCase().trim().replace(/^(the|an|a)\s+/, '').normalize('NFD').replace(/grey/g, 'gray').replace(/[^a-z]/g, '');
function slips(a, b) { let row = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; } return row[b.length]; }
function readName(said, want) { // the bird they named, or null
  const t = plain(said); let best = null, low = 99;
  for (const s of NATURE[want.part].list) for (const name of [s.name, ...s.also]) {
    const n = plain(name), d = slips(t, n);
    if (d <= (n.length > 8 ? 2 : 1) && (d < low || (d === low && s === want))) { best = s; low = d; }
  }
  return best;
}

function natureAnswer(chosen, said) {
  const q = round.qs[round.at], s = q.s, p = NATURE[s.part], ok = chosen === s, r = { ...nrec(s.id) }, was = stepOf(s);
  if (q.done) return; q.done = true;
  r.seen = Date.now(); r.missed = !ok;
  r.step = ok ? Math.min(was + 1, p.steps) : s.part === 'birds' ? Math.max(was - 1, 0) : was;
  save.n[s.id] = r; store();
  if (ok) { round.right++; if (r.step === p.steps && was < p.steps) round.won.push(s); else if (was < p.steps) round.up.push(s); }
  app.querySelectorAll('.ans').forEach(b => {
    b.disabled = true; const x = SPECIES[b.dataset.arg], good = x === s, mark = good ? '✓ Correct' : x === chosen ? '✗ Your pick' : '';
    b.classList.add(good ? 'right' : x === chosen ? 'wrong' : 'dim');
    if (q.kind !== 'photo' && !mark) return b.remove(); // clears room for how to tell
    if (q.kind === 'photo') b.insertAdjacentHTML('beforeend', `<span class="cap">${x.name}${mark ? `<small>${mark}</small>` : ''}</span>`);
    else if (mark) b.insertAdjacentHTML('beforeend', `<small>${mark}</small>`);
  });
  const form = app.querySelector('.type');
  if (form) form.outerHTML = `<div class="answers">${ok ? '' : `<div class="ans wrong"><span>${said ? esc(said) : 'No answer'}</span><small>✗ Your answer</small></div>`}<div class="ans right"><span>${s.name}</span><small>✓ ${ok ? 'Correct' : 'Answer'}</small></div></div>`;
  const status = ok ? (was === p.steps ? 'Still got it.' : r.step === p.steps ? 'Mastered!' : `Step ${r.step} of ${p.steps} done.`) : s.part === 'birds' && was ? `Back to ${plural(r.step, 'step')} done out of ${p.steps}.` : 'You’ll see this one again soon.';
  const last = round.at === round.qs.length - 1, quiz = app.querySelector('.quiz');
  document.getElementById('after').innerHTML = `<div class="fact"><b${ok ? '' : ' class="miss"'}>${status}</b><p><strong>How to tell:</strong> ${s.tell}</p>${!ok && chosen ? `<p><strong>${chosen.name}:</strong> ${chosen.tell}</p>` : ''}<p>${s.fact}</p><p class="credit">${credits(photosIn(q))}</p></div>`;
  quiz.insertAdjacentHTML('beforeend', `<button class="btn main">${last ? 'See how you did' : 'Next question'}</button>`);
  const next = quiz.lastElementChild; next.onclick = () => { if (last) natureFinish(); else { round.at++; natureAsk(); } };
  next.focus({ preventScroll: true });
  document.getElementById('after').scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function natureFinish() {
  const { nature: key, qs, right, won, up: moved, level } = round, p = NATURE[key], k = masteredCount(p.list), up = key === 'birds' && birdLevel() > level;
  countDay();
  const missed = qs.filter(q => nrec(q.s.id).missed).map(q => q.s);
  show(`<h1>${right} out of ${qs.length}</h1><p class="lede">You’ve mastered ${k} of ${p.list.length} ${p.one}s so far. ${plural(streak(), 'day')} in a row.</p>
  ${up ? `<div class="stop"><b>Level ${birdLevel() + 1} is open: ${p.levels[birdLevel()]}</b>Twelve more birds have joined your quizzes.</div>` : ''}
  <div class="ends"><button class="btn main" data-do="again">Quiz me again</button>
  <button class="btn" data-do="back">Back to ${p.name.toLowerCase()}</button><button class="btn" data-do="home">Back to home</button></div>
  ${won.length ? `<h2 class="section">Newly mastered</h2>${cards(won)}` : ''}
  ${moved.length ? `<h2 class="section">Up a step</h2>${cards(moved)}` : ''}
  ${missed.length ? `<h2 class="section">Look at these again</h2>${cards(missed)}` : ''}`,
  { again: () => natureStart(key), back: () => history.back(), home: () => history.go(-2), species: openSpecies });
}

/* Photos come from iNaturalist, so they need a signal. */
app.addEventListener('error', e => {
  const img = e.target; if (!img.matches?.('[data-photo]')) return;
  const quiz = img.closest('.quiz'), q = round?.nature && round.qs[round.at];
  if (!quiz || !q || q.done) { const box = img.closest('.shot'); img.remove(); if (box) box.textContent = 'Photo needs a signal'; return; }
  if (quiz.querySelector('.offline')) return;
  quiz.innerHTML = `<div class="top"><button class="back">Quit</button><span>Question ${round.at + 1} of ${round.qs.length}</span></div><div class="offline"><h1 class="q">The photo didn’t load</h1><p class="lede">Photos need a signal. Check your connection, then try again. Your progress is saved.</p><button class="btn main">Try again</button><button class="btn">Skip this one</button></div>`;
  const [quit, again, skip] = quiz.querySelectorAll('button');
  quit.onclick = () => history.back(); again.onclick = natureAsk;
  skip.onclick = () => { round.qs.splice(round.at, 1); if (!round.qs.length) history.back(); else if (round.at < round.qs.length) natureAsk(); else natureFinish(); };
}, true);
