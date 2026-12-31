/* Draws the park-poster scene. frac = how far up the trail you are, 0 to 1. */
const TRAIL = [[205,408],[118,388],[292,360],[128,330],[282,300],[150,270],[264,243],[172,214],[246,188],[184,162],[226,138],[206,101]];
const TRAIL_LEN = (() => { let t = 0; const L = [0]; for (let i = 1; i < TRAIL.length; i++) L.push(t += Math.hypot(TRAIL[i][0] - TRAIL[i-1][0], TRAIL[i][1] - TRAIL[i-1][1])); return L; })();
function trailPoint(frac) {
  const d = Math.max(0, Math.min(1, frac)) * TRAIL_LEN.at(-1); let i = 1; while (i < TRAIL.length - 1 && TRAIL_LEN[i] < d) i++;
  const k = (d - TRAIL_LEN[i-1]) / (TRAIL_LEN[i] - TRAIL_LEN[i-1]), a = TRAIL[i-1], b = TRAIL[i];
  return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, i };
}
const trailPath = frac => { const p = trailPoint(frac); return 'M' + [...TRAIL.slice(0, p.i), [p.x, p.y]].map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L'); };

const SCENE = (() => {
  const P = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const rnd = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(41);
  // a forest: jagged rows of spruce, solid down to y1
  const forest = (x0, x1, top, y1, c, h, w) => { let d = `M${x0} ${y1}`; for (let x = x0; x < x1; x += w) { const t = top(x + w / 2), H = h * (.7 + rnd() * .6); d += `L${x} ${t}L${x + w * .28} ${t - H * .45}L${x + w * .2} ${t - H * .45}L${x + w / 2} ${t - H}L${x + w * .8} ${t - H * .45}L${x + w * .72} ${t - H * .45}`; } return P(d + `L${x1} ${top(x1)}L${x1} ${y1}Z`, c); };
  let s = P('M0 0H400V500H0Z', '#2C6A78') + P('M0 62Q120 40 230 66T400 52V500H0Z', '#4C8B90') + P('M0 116Q100 96 210 122T400 104V500H0Z', '#8DB5A2') + P('M0 168Q130 148 240 172T400 156V500H0Z', '#E9CF8C') + P('M0 216Q110 200 220 222T400 206V500H0Z', '#EDAE58');
  s += '<circle cx="322" cy="92" r="30" fill="#F6DD9B"/>';
  // far ranges
  s += P('M0 262L34 226L58 244L96 196L128 232L160 214L250 240L286 206L318 236L350 190L378 220L400 204V400H0Z', '#7FA3A8');
  s += P('M0 300L28 268L62 288L92 252L130 290L270 288L312 250L340 276L372 240L400 266V420H0Z', '#54808A');
  // the big peak: shaded west face, sunlit east face
  s += P('M206 98L172 134L150 146L128 186L100 206L72 258L38 292L-10 350V430H410V346L372 300L344 282L318 232L296 214L272 170L250 156L232 122Z', '#30525F');
  s += P('M206 98L232 122L250 156L272 170L296 214L318 232L344 282L372 300L410 346V430H236L252 372L226 330L246 286L216 246L232 200L206 160L214 128Z', '#5B7F88');
  // snow
  s += P('M206 98L172 134L150 146L136 171L152 164L160 182L172 158L182 190L192 156L206 176L206 160L214 128Z', '#B9D0D3');
  s += P('M206 98L232 122L250 156L272 170L282 188L268 184L264 206L250 178L242 210L228 170L222 192L206 160L214 128Z', '#F5F2E6');
  s += P('M128 186L100 206L84 236L104 222L108 244L122 212L128 232L138 200Z', '#B9D0D3') + P('M296 214L318 232L336 266L318 254L314 278L302 246L292 262L284 228Z', '#F5F2E6');
  // timber, then red rocks and aspens in the foothills
  s += forest(-6, 406, x => 322 + 26 * Math.cos((x - 200) / 62) + (x < 200 ? 6 : 0), 440, '#1F4A44', 17, 11);
  [[6,46,62],[30,52,78],[58,44,66],[84,34,48]].forEach(([x,w,h],i) => { s += P(`M${x} 424L${x + w * .75} ${424 - h}L${x + w} ${424 - h + 12}L${x + w + 8} 424Z`, ['#A6462A','#BE5B33','#A6462A','#C96A3D'][i]); });
  s += forest(-6, 406, x => 398 + 9 * Math.sin(x / 46), 470, '#163832', 20, 13);
  for (let i = 0; i < 17; i++) { const x = 296 + i * 6.6, y = 402 + 7 * Math.sin(i * 1.7) - (i > 8 ? 6 : 0); s += `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="${11 + i % 3 * 2}" fill="${i % 2 ? '#E2A32B' : '#F0BE4B'}"/>`; }
  // prairie
  s += P('M0 430Q90 414 200 428T400 420V500H0Z', '#C8953C') + P('M0 462Q120 446 230 460T400 452V500H0Z', '#A8742B');
  // mine headframe and cabin
  const D = '#2B1D14';
  s += `<g stroke="${D}" stroke-width="4" stroke-linecap="square" fill="none"><path d="M44 452L55 372M78 452L67 372M48 424H75M51 400H71M47 446L73 402M75 446L49 402M67 378L102 452"/><circle cx="61" cy="368" r="8" stroke-width="3.5"/></g>`;
  s += P('M102 454V424L126 408L150 424V454Z', '#5A3A22') + P('M96 427L126 404L156 427L152 431L126 411L100 431Z', D) + P('M120 454V434H132V454Z', '#F0BE4B') + P('M138 414V402H145V419Z', D);
  // narrow-gauge train
  s += `<path d="M186 463H400" stroke="${D}" stroke-width="3"/><path d="M190 467H400" stroke="${D}" stroke-width="3" stroke-dasharray="3 6"/>`;
  s += P('M206 428C194 418 208 408 220 412C222 398 246 396 250 406C268 394 292 402 288 414C312 408 330 420 318 428C300 436 276 424 262 427C244 432 222 434 206 428Z', '#F3EEDD');
  s += P('M212 456V442H242V432H262V456ZM216 442V432L212 428H224L221 432V442ZM204 459L212 448V459Z', D) + P('M247 436H257V443H247Z', '#F0BE4B') + P('M266 456V442H284V456Z', D);
  [[290,'#8E3322'],[332,'#8E3322'],[374,'#8E3322']].forEach(([x,c]) => { s += P(`M${x} 456V434H${x + 38}V456Z`, c) + P(`M${x - 2} 435V431H${x + 40}V435Z`, D); for (let k = 0; k < 4; k++) s += P(`M${x + 4 + k * 8.5} 438H${x + 9 + k * 8.5}V445H${x + 4 + k * 8.5}Z`, '#F0BE4B'); });
  [218,228,238,254,271,280,297,321,339,363,381].forEach((x, i) => { s += `<circle cx="${x}" cy="459" r="${i < 3 ? 4.6 : 3.6}" fill="${D}"/>`; });
  return s;
})();

function mountainSVG(frac, stops, label) {
  const p = trailPoint(frac), dots = stops.slice(1, -1).map(f => { const q = trailPoint(f); return `<circle cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="4" fill="${f <= frac ? '#F6C247' : '#F5F2E6'}" stroke="#14302C" stroke-width="1.8"/>`; }).join('');
  return `<svg class="scene" viewBox="0 0 400 500" role="img" aria-label="${label}">${SCENE}<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="${trailPath(1)}" stroke="#14302C" stroke-opacity=".45" stroke-width="4.6" stroke-dasharray="1 5.5"/><path d="${trailPath(1)}" stroke="#F5F2E6" stroke-width="2.4" stroke-dasharray="1 5.5"/><path class="done-line" d="${trailPath(frac)}" stroke="#14302C" stroke-width="6.5"/><path class="done-line" d="${trailPath(frac)}" stroke="#F6C247" stroke-width="3.4"/></g>${dots}<g class="flag" transform="translate(${p.x} ${p.y})"><path d="M0 0V-27" stroke="#14302C" stroke-width="4" stroke-linecap="round"/><path d="M1 -28L22 -21L1 -13Z" fill="#C8372D" stroke="#14302C" stroke-width="2" stroke-linejoin="round"/><circle r="5" fill="#F5F2E6" stroke="#14302C" stroke-width="2.4"/></g></svg>`;
}
function moveFlag(root, frac) {
  const p = trailPoint(frac), d = trailPath(frac);
  root.querySelector('.flag').setAttribute('transform', `translate(${p.x} ${p.y})`); root.querySelectorAll('.done-line').forEach(e => e.setAttribute('d', d));
}
