// Put the installer's address here when the first release is out: the last section turns into a download button.
const DOWNLOAD_URL = '';
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
let L = 0; // 0 English, 1 Russian
const lang = () => L ? 'ru' : 'en', t = p => p[L];
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const play = v => v.play().catch(() => {});

// ---- what is on screen: things run only while they can be seen
const seen = new Map();
const io = new IntersectionObserver(es => es.forEach(e => { seen.set(e.target, e.isIntersecting); e.target._vis?.(e.isIntersecting); }), { rootMargin: '80px' });
const watch = (e, fn) => { e._vis = fn; io.observe(e); };
const show = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); show.unobserve(e.target); } }), { threshold: .12 });

// ---- packs: a film of a whole stream in every design, with its scenes as chapters
let pack = 0, chapter = -1, held = false; // chapter: the scene a visitor picked, -1 while the film just plays
const packV = $('#packV'), alertV = $('#alertV'), tv = $('#tv');
const film = (id, at = 0) => `media/tour-${id}-${lang()}.mp4${at ? '#t=' + at : ''}`, still = (id, c) => `media/tour-${id}-${lang()}-${CHAPTERS[c][0]}.jpg`;
function setPack(i, swap = true) {
  pack = (i + PACKS.length) % PACKS.length;
  const [id, color, name, desc] = PACKS[pack], c = Math.max(0, chapter);
  $('#designs').style.setProperty('--pack', color);
  $('#packName').textContent = t(name); $('#packDesc').textContent = t(desc);
  $$('#reel button').forEach((b, n) => b.setAttribute('aria-pressed', n === pack));
  tv.classList.remove('alert', 'swap'); alertV.pause(); calmEvents();
  packV.poster = still(id, c); packV.src = film(id, CHAPTERS[c][1]); chapters(CHAPTERS[c][1]);
  if (swap) { void tv.offsetWidth; tv.classList.add('swap'); }
  if (seen.get(tv) && !calm) play(packV);
}
function chapters(at) {
  [...$('#chap').children].forEach((b, i) => {
    const from = CHAPTERS[i][1], to = CHAPTERS[i + 1]?.[1] ?? FILM, k = clamp((at - from) / (to - from));
    b.style.setProperty('--at', at < from ? 0 : k); b.setAttribute('aria-pressed', at >= from && at < to);
  });
}
function seek(i) {
  held = true; chapter = i; tv.classList.remove('alert'); alertV.pause(); calmEvents();
  packV.currentTime = CHAPTERS[i][1] + .02; chapters(packV.currentTime); if (!calm) play(packV);
}
packV.onended = () => { if (held) { packV.currentTime = 0; play(packV); } else setPack(pack + 1); };
function donate(kind) { // the donation arrives while the game is on
  held = true; packV.pause();
  $$('#events button').forEach((b, i) => b.setAttribute('aria-pressed', EVENTS[i][0] === kind));
  chapters(CHAPTERS[1][1] + .01); alertV.src = `media/${kind}-${PACKS[pack][0]}-${lang()}.mp4`; tv.classList.add('alert'); play(alertV);
}
const calmEvents = () => $$('#events button').forEach(b => b.setAttribute('aria-pressed', false));
alertV.onended = () => { packV.currentTime = CHAPTERS[2][1]; tv.classList.remove('alert'); calmEvents(); if (!calm) play(packV); };
watch(tv, v => { if (!v) { packV.pause(); alertV.pause(); } else if (!calm) play(tv.classList.contains('alert') ? alertV : packV); });

// ---- the hero: the Studio's preview plays the designs one after another, each time another scene of the stream
const hv = $$('#heroScreen video'), wipe = $('.wipe'), HERO = [1, 0, 2, 3]; let hi = 0, hn = 0;
function heroNext(first) {
  const [id, color] = PACKS[hn % PACKS.length], c = HERO[hn % HERO.length], v = hv[hi ^= 1], old = hv[hi ^ 1];
  v.poster = still(id, c); v.src = film(id, CHAPTERS[c][1] + (c ? .5 : 0)); v.load();
  const swap = () => { v.classList.add('on'); old.classList.remove('on'); old.pause(); $('#hero').style.setProperty('--pack', color); if (!calm) play(v); };
  if (first || calm) return swap();
  wipe.classList.remove('go'); void wipe.offsetWidth; wipe.classList.add('go'); setTimeout(swap, 500);
}
watch($('#heroScreen'), v => { const c = hv[hi]; v && !calm ? play(c) : c.pause(); });
setInterval(() => { if (!calm && seen.get($('#heroScreen')) && !document.hidden) { hn++; heroNext(); } }, 4000);

// ---- the app's own looks: any page of the app in any look
const ALL = [...SKINS, ...FOLLOW], mirror = $('#mirror'), glass = $$('img', mirror); let look = 0, page = 0, lookTop = 0, lookHeld = false;
async function setLook(i, pg = page, now) {
  const turned = pg !== page; look = i; page = pg; const [id, base, accent, name] = ALL[i], next = glass[lookTop ^ 1], old = glass[lookTop];
  $$('.sw button').forEach((b, n) => b.setAttribute('aria-pressed', n === i)); $$('#ptabs button').forEach((b, n) => b.setAttribute('aria-pressed', n === pg));
  next.src = `media/ui-${id}-${PAGES[pg][0]}.webp`; try { await next.decode(); } catch {}
  if (look !== i || page !== pg) return;
  lookTop ^= 1; next.alt = `${t(PAGES[pg][1])}: ${t(name)}`; old.alt = ''; next.style.zIndex = 2; old.style.zIndex = 1;
  $('#looks').style.setProperty('--base', base); $('#looks').style.setProperty('--ac', accent);
  if (!now && !calm) next.animate(turned && lookHeld ? [{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0)' }] : [{ clipPath: 'circle(0% at 50% 100%)' }, { clipPath: 'circle(125% at 50% 100%)' }], { duration: turned && lookHeld ? 650 : 1100, easing: 'cubic-bezier(.6,0,.2,1)' });
}
watch(mirror, () => {});
setInterval(() => { if (!lookHeld && !calm && seen.get(mirror) && !document.hidden) setLook((look + 1) % ALL.length, (page + 1) % PAGES.length); }, 3200);
const swatch = off => ([, base, accent, name], n) => { const b = el('button', t(name)); b.style.setProperty('--a', base); b.style.setProperty('--b', accent); b.setAttribute('aria-pressed', n + off === look); b.onclick = () => { lookHeld = true; setLook(n + off); }; return b; };

// ---- everything the app does, with a search
const plain = x => x.toLowerCase().replace(/ё/g, 'е');
function every() {
  const q = $('#find'), words = () => plain(q.value).split(/\s+/).filter(Boolean).map(w => w.length > 5 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w);
  $('#every').replaceChildren(...EVERY.map(([name, rows]) => {
    const g = el('section', null, 'grp r'), ul = el('ul'), h = el('h3', t(name)); h.append(el('small', rows.length));
    ul.append(...rows.map(r => { const [say] = t(r).split(' ~'), li = el('li', say); li.dataset.q = plain(r.join(' ') + ' ' + name.join(' ')); return li; })); g.append(h, ul); show.observe(g); return g;
  }));
  const buy = el('div', null, 'buy r'), a = el('a', t(TEXT.get), 'btn'); a.href = '#download'; buy.append(el('b', t(TEXT.allFree)), a); show.observe(buy); $('#every').append(buy);
  const all = $$('#every li'), run = () => {
    const w = words(); let n = 0;
    for (const li of all) { const hit = w.every(x => li.dataset.q.includes(x)); li.hidden = !hit; li.classList.toggle('hit', hit && !!w.length); n += hit; }
    $$('#every .grp').forEach(g => { g.hidden = !$('li:not([hidden])', g); if (w.length) g.classList.add('in'); $('small', g).textContent = $$('li:not([hidden])', g).length; });
    $('#every').classList.toggle('few', !!w.length); $('#none').hidden = n > 0; $('#found').textContent = n;
    $$('#tries button').forEach(b => b.setAttribute('aria-pressed', plain(q.value) === plain(b.textContent)));
  };
  $('#tries').replaceChildren(...TRIES.map(x => { const b = el('button', t(x)); b.onclick = () => { q.value = q.value === t(x) ? '' : t(x); run(); }; return b; }));
  q.value = ''; q.oninput = run; run();
}

// ---- pictures that open full size
const zoom = $('#zoom');
zoom.onclick = () => zoom.close();
function shot([id, w, hgt, cap]) {
  const f = el('figure', null, 'r in s-' + id), b = el('button'), im = el('img'); im.src = `media/ui-sound-${id}.webp`; im.width = w; im.height = hgt; im.loading = 'lazy'; im.alt = t(cap);
  b.append(im); b.onclick = () => { const z = $('img', zoom); z.src = im.src; z.alt = im.alt; z.style.maxWidth = w + 'px'; zoom.showModal(); zoom.scrollTop = 0; }; f.append(b, el('figcaption', t(cap))); return f;
}

// ---- games
let game = 0; const gameV = $('#gameV');
function setGame(i) {
  game = i; gameV.src = `media/game-${GAMES[i][0]}.mp4`; gameV.className = GAMES[i][0] === 'plinko' ? 'fit' : '';
  $$('#gtabs button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  if (seen.get(gameV) && !calm) play(gameV);
}
watch(gameV, v => v && !calm ? play(gameV) : gameV.pause());

// ---- sound: the same voice with and without each module
const on = { gate: 0, lev: 0, comp: 0, lim: 0 }, lvl = { ...on }; let modTouched = false, lastMod = null;
function mods() {
  $('#mods').replaceChildren(...MODS.map(([id, name]) => {
    const b = el('button', t(name)); b.setAttribute('aria-pressed', !!on[id]);
    b.onclick = () => { modTouched = true; toggle(id); }; return b;
  }));
  $('#modNote').textContent = t(lastMod && on[lastMod] ? MODS.find(m => m[0] === lastMod)[2] : RAW);
}
function toggle(id, v = !on[id]) { on[id] = +v; lastMod = v ? id : MODS.map(m => m[0]).filter(k => on[k]).pop(); mods(); if (calm) { Object.assign(lvl, on); drawWave(0); } }
let demo = 0;
setInterval(() => { if (modTouched || calm || !seen.get(wave) || document.hidden) return; demo = (demo + 1) % 7; if (demo === 0) MODS.forEach(m => on[m[0]] = 0), lastMod = null, mods(); else if (demo <= 4) toggle(MODS[demo - 1][0], true); }, 1900);
const noise = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
function voice(i) { // the level of bar i, before the modules
  const word = Math.floor(i / 26), at = (i % 26) / 26, len = .55 + noise(word) * .25;
  const env = at < len ? Math.sin(at / len * Math.PI) ** .6 * (.72 + .28 * Math.sin(i * 1.7) * noise(i)) : 0;
  return { env, loud: noise(word + 9) < .22 ? 1.3 : .28 + noise(word + 3) * .6, hiss: .07 + noise(i + .5) * .07 };
}
const wave = $('#wave');
function size(c) { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h]; }
function drawWave(ms) {
  const [g, w, h] = size(wave), step = w < 600 ? 7 : 10, mid = h / 2, max = h * .37, off = ms / 1000 * 11, first = Math.floor(off);
  for (const k in on) lvl[k] += (on[k] - lvl[k]) * (calm ? 1 : .07);
  g.clearRect(0, 0, w, h);
  const line = mix(1, .74, lvl.lim) * max;
  g.strokeStyle = lvl.lim > .5 ? '#ff2a22' : '#4d4d4d'; g.setLineDash([6, 6]); g.beginPath(); for (const s of [-1, 1]) { g.moveTo(0, mid + s * line); g.lineTo(w, mid + s * line); } g.stroke(); g.setLineDash([]);
  for (let n = 0; n * step < w + step; n++) {
    const { env, loud, hiss } = voice(first + n), x = (n - (off - first)) * step;
    let a = env * mix(loud, .66, lvl.lev * .8) + hiss * (1 - lvl.gate * (env < .1 ? .88 : .35));
    if (a > .5) a = .5 + (a - .5) * mix(1, .42, lvl.comp);
    a = Math.min(a, mix(1.35, .74, lvl.lim));
    g.fillStyle = a > 1 ? '#ff2a22' : env < .02 ? '#7a7a7a' : '#fff';
    const y = Math.max(1.5, a * max); g.beginPath(); g.roundRect(x, mid - y, step * .55, y * 2, 3); g.fill();
  }
}
// ---- hero LEDs: level meters like the ones in the mixer
const leds = $('#leds'); let mx = .5, bars = [];
function drawLeds(ms) {
  const [g, w, h] = size(leds), cw = w < 700 ? 20 : 30, n = Math.ceil(w / cw), s = ms / 1000;
  g.clearRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    const near = Math.exp(-(((i / n - mx) * 5) ** 2)), v = .2 + .2 * Math.abs(Math.sin(s * 1.7 + i * .5) * Math.sin(s * .9 + i * .23)) + .16 * noise(i + Math.floor(s * 7)) + near * .26;
    bars[i] = Math.max(v, (bars[i] || 0) - .008);
    const rows = Math.floor(h * .92 / 12), lit = Math.floor(bars[i] * rows);
    for (let r = 0; r < lit; r++) { g.fillStyle = `rgba(225,6,0,${(.05 + .36 * (r / rows)).toFixed(3)})`; g.fillRect(i * cw + 3, h - r * 12 - 8, cw - 6, 7); }
  }
}
// ---- the network test, sketched
const net = $('#net'); let netT = 0;
function drawNet() {
  const [g, w, h] = size(net), T = clamp(netT), l = 46, b = h - 26, top = 30, y = k => mix(b, top, k / 6600), x = v => l + v * (w - l - 8);
  g.clearRect(0, 0, w, h); g.font = '600 13px Man,sans-serif'; g.lineJoin = 'round';
  for (const k of [0, 2000, 4000, 6000]) { g.fillStyle = '#666'; g.fillText(k, 0, y(k) + 4); g.fillStyle = '#e4e4e4'; g.fillRect(l, y(k), w, 1); }
  const N = 38, path = []; for (let i = 0; i <= N * 3; i++) { const c = i % 3; path.push([i / (N * 3), i < 2 ? 6000 : c === 1 ? 1800 + noise(i) * 900 : c === 2 ? 3000 + noise(i) * 700 : 4100 + noise(i) * 700]); }
  const line = (pts, c, lw) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); pts.filter(p => p[0] <= T).forEach((p, i) => i ? g.lineTo(x(p[0]), y(p[1])) : g.moveTo(x(p[0]), y(p[1]))); g.stroke(); };
  line(path, '#8b8b8b', 2); line(Array.from({ length: 101 }, (_, i) => [i / 100, 6000]), '#e10600', 6);
  g.fillStyle = '#c90500'; g.fillText('StreamARTJ', l + 8, y(6000) - 11); g.fillStyle = '#555'; g.fillText(t(['Standard dynamic bitrate', 'Обычный динамический битрейт']), l + 8, y(900));
}
// ---- scrolling: the pile of tools, the window's tilt, the rack
const pile = $('#pile'), cloud = $('#cloud'), win = $('#win'); let ry = 0, rx = 0, tx = 0, ty = 0;
function onScroll() {
  const H = innerHeight, r = pile.getBoundingClientRect(), p = clamp(-r.top / (r.height - H));
  $('#nav').classList.toggle('solid', scrollY > 40);
  if (r.top < H && r.bottom > 0) {
    const go = clamp(p / .62), q = clamp((p - .58) / .2), n = TOOLS.length;
    pile.style.setProperty('--p', go); pile.style.setProperty('--q', q);
    [...cloud.children].forEach((e, i) => {
      const k = clamp(go * 1.5 - (i * 5 % n) * .04), z = k * k * (3 - 2 * k), a = i / n * Math.PI * 2 + z * 2.6, R = 1 - z;
      e.style.transform = `translate(-50%,-50%) translate(${Math.cos(a) * R * Math.min(innerWidth * .34, 560) * (i % 2 ? 1.06 : .8)}px,${Math.sin(a) * R * H * (i % 2 ? .3 : .23)}px) rotate(${(noise(i) - .5) * 26 + z * 90}deg) scale(${1 - z * .9})`;
      e.style.opacity = z > .97 ? 0 : 1;
    });
  }
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
addEventListener('pointermove', e => { mx = e.clientX / innerWidth; tx = (mx - .5) * 9; ty = (e.clientY / innerHeight - .5) * -5; }, { passive: true });

function frame(ms) {
  if (seen.get(leds)) {
    drawLeds(ms); rx += (ty - rx) * .06; ry += (tx - ry) * .06; const s = clamp(scrollY / (innerHeight * .7));
    win.style.setProperty('--rx', mix(12, 0, s) + rx + 'deg'); win.style.setProperty('--ry', ry * (1 - s * .6) + 'deg'); win.style.setProperty('--sc', mix(.95, 1, s));
  }
  if (seen.get(cam)) camDraw(ms);
  if (seen.get(wave)) drawWave(ms);
  if (seen.get(tv) && !packV.paused) chapters(packV.currentTime);
  if (seen.get(net) && netT < 1) { netT += 1 / 260; drawNet(); }
  requestAnimationFrame(frame);
}
[leds, wave, net].forEach(c => watch(c, v => { if (v && calm) { netT = 1; drawLeds(0); drawWave(0); drawNet(); } }));
addEventListener('resize', () => { drawNet(); if (calm) { drawLeds(0); drawWave(0); } });

// ---- voice: phrases typed one after another
let ph = 0; const phrase = $('#phrase'), did = $('#did');
async function talk() {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  for (; ; ph = (ph + 1) % PHRASES.length) {
    while (!seen.get(phrase) || document.hidden) await wait(300);
    const [code, text, what] = PHRASES[ph], chars = [...text];
    phrase.lang = code; phrase.dir = code === 'ar' ? 'rtl' : 'ltr'; did.classList.remove('on');
    if (code === 'ar' || calm) phrase.textContent = text; else for (let i = 1; i <= chars.length; i++) { phrase.textContent = chars.slice(0, i).join(''); await wait(38); }
    await wait(350); did.textContent = t(DID[what]); did.classList.add('on'); await wait(calm ? 6000 : 1900);
  }
}
watch(phrase, () => {});
// ---- chat
const feed = $('#feed'); let ci = 0;
function say(fresh) {
  const [p, c, who, text] = CHAT[ci++ % CHAT.length], m = el('div', null, 'msg' + (fresh ? ' new' : '') + (p === '$' ? ' money' : ''));
  m.style.setProperty('--c', c); m.style.setProperty('--on', p === 'Kick' ? '#000' : '#fff'); m.style.setProperty('--from', ci % 2 ? '-160px' : '160px');
  const s = el('span'); s.append(el('b', who + '  '), t(text)); m.append(el('i', p === '$' ? t(['Donation', 'Донат']) : p), s); feed.append(m); while (feed.children.length > 10) feed.firstChild.remove();
}
watch(feed, () => {}); setInterval(() => { if (seen.get(feed) && !document.hidden && !calm) say(true); }, 1500);

// ---- camera: a rendered scene whose light arrives in separate layers (base, left lamp, right lamp, matte),
// so the lamps can take any colour and the background can go, like in the app
const cam = $('#cam'); let camTouched = false;
const FRAG = `precision highp float;varying vec2 w;uniform sampler2D P,Q,B,I,C,M;uniform float wMid,wCut,split;uniform float swap;uniform vec3 c1,c2,flat3;uniform float k0,wBlur,wFlat,wPic,time;uniform vec2 mv;
vec3 sq(vec3 x){return x*x*4.;}
vec2 tile(vec2 u,vec2 o){u=clamp(u,vec2(.002),vec2(.998));return (u+o)*.5;}
vec3 lit(sampler2D s,vec2 u){return sq(texture2D(s,tile(u,vec2(0,0))).rgb)*k0+sq(texture2D(s,tile(u,vec2(1,0))).rgb)*c1+sq(texture2D(s,tile(u,vec2(0,1))).rgb)*c2;}
vec3 tone(vec3 x){x*=1.06;return pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.),vec3(.4545));}
void main(){
  vec2 v=vec2((w.x-.5)*.9133+.492,w.y);                    // a 16:9 piece of the wider room
  vec2 b=(v-.5)*.965+.5+mv*.010,p=(v-.5)*.985+.5-mv*.006;p.y+=.006;
  vec3 bg=lit(B,b);
  if(wMid>.01)bg=mix(bg,lit(M,b),wMid);if(wBlur>.01)bg=mix(bg,lit(C,b),wBlur);
  vec3 lamp=c1*.35*smoothstep(1.1,0.,v.x)+c2*.35*smoothstep(-.1,1.,v.x);
  bg=mix(bg,flat3*(.55+.6*lamp+.25*(1.-length(v-.5))),wFlat);
  vec2 ch=floor(w*vec2(48.,27.));bg=mix(bg,vec3(.018+.022*mod(ch.x+ch.y,2.)),wCut);
  vec3 im=texture2D(I,(w-.5)*.97+.5+mv*.010).rgb;bg=mix(bg,im*im*(1.05+.4*lamp),wPic);
  // the cat's clips hold only the part of the frame it moves in; swap goes from the calm clip to the joyful one
  vec2 q=vec2((p.x*1200.-298.)/644.,p.y);float in_=step(.003,q.x)*step(q.x,.997),a=smoothstep(.06,.97,mix(texture2D(P,tile(q,vec2(1,1))).g,texture2D(Q,tile(q,vec2(1,1))).g,swap))*in_;
  if(w.x<split)bg=lit(B,b);                                    // left of the line: the camera as it is
  vec3 cat=lit(P,q);if(swap>0.)cat=mix(cat,lit(Q,q),swap);
  vec3 col=mix(bg,cat,a);
  col*=1.-.42*pow(length((v-.5)*vec2(1.05,1.)),2.)*1.6;
  float g=fract(sin(dot(gl_FragCoord.xy+time,vec2(12.9898,78.233)))*43758.5453)-.5;
  gl_FragColor=vec4(tone(col)+g*.014,1.);
}`;
const hue = h => [0, 1 / 3, 2 / 3].map(o => .04 + .96 * clamp(Math.abs(((h + 1 - o) % 1) * 6 - 3) - 1) ** 1.6);
const lin = h => [1, 3, 5].map(i => (parseInt(h.substr(i, 2), 16) / 255) ** 2.2);
const cs = { c1: [0, 0, 0], c2: [0, 0, 0], k0: 1, wMid: 0, wBlur: 0, wFlat: 0, wPic: 0, wCut: 0, split: 0, flat: [.35, .004, .002], x: 0, y: 0 };
// what the controls are set to; the picture follows it
const ui = { bg: 'none', blur: 6, flat: '#b80d08', cmp: false, scene: 0, partyTill: 0, master: { on: true, level: 1 }, key: { on: true, level: .7, color: '#ffe6cd' }, back: { on: true, level: .3, color: '#ff9ed2' } }; let camDraw = () => {}, camPic = () => {}, camJoy = () => {};
(() => {
  const c = $('#camC'), g = c.getContext('webgl', { antialias: false, alpha: false }); if (!g) return;
  const sh = (k, s) => { const x = g.createShader(k); g.shaderSource(x, s); g.compileShader(x); return x; }, pr = g.createProgram();
  g.attachShader(pr, sh(g.VERTEX_SHADER, 'attribute vec2 a;varying vec2 w;void main(){w=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}')); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG)); g.linkProgram(pr);
  if (!g.getProgramParameter(pr, g.LINK_STATUS)) return console.error(g.getProgramInfoLog(pr)); g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(pr, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(pr, 'a'), 2, g.FLOAT, false, 0, 0);
  const u = n => g.getUniformLocation(pr, n), tex = i => { const x = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, 1, 1, 0, g.RGB, g.UNSIGNED_BYTE, new Uint8Array(3)); };
  [0, 1, 2, 3, 4, 5].forEach(tex); g.uniform1i(u('P'), 0); g.uniform1i(u('B'), 1); g.uniform1i(u('I'), 2); g.uniform1i(u('C'), 3); g.uniform1i(u('M'), 4); g.uniform1i(u('Q'), 5);
  const put = (i, s) => { g.activeTexture(g.TEXTURE0 + i); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, s); };
  const pic = (i, src) => { const im = new Image(); im.onload = () => { put(i, im); camDraw(0); }; im.src = src; };
  pic(0, 'media/cam-person.webp'); pic(1, 'media/cam-room.webp'); pic(3, 'media/cam-blur.webp'); pic(4, 'media/cam-blur1.webp'); camPic = src => pic(2, src);
  // two clips that begin and end in the same pose: the calm one loops, the joyful one plays once on a donation
  const clip = src => { const v = el('video'); v.muted = true; v.playsInline = true; v.preload = 'auto'; v.src = src; v.seen = -1; return v; };
  const idle = calm ? null : clip('media/cam-cat.mp4'), joy = calm ? null : clip('media/cam-cat-joy.mp4'); let glad = false, sw = 0;
  const grab = (i, v) => { if (v.readyState > 1 && v.currentTime !== v.seen) { v.seen = v.currentTime; put(i, v); return true; } };
  if (idle) { idle.loop = true; pic(5, 'media/cam-person.webp'); joy.onended = () => { glad = false; idle.currentTime = 0; play(idle); }; }
  watch(cam, on => { if (!idle) return; if (on) play(glad ? joy : idle); else { idle.pause(); joy.pause(); } });
  camJoy = () => { if (joy && !glad) { glad = true; joy.currentTime = 0; joy.seen = -1; play(joy); } const d = $('#camGift'); d.classList.remove('on'); void d.offsetWidth; d.classList.add('on'); };
  camDraw = ms => {
    const k = calm ? 1 : .11, to = (n, x) => cs[n] += (x - cs[n]) * k, party = performance.now() < ui.partyTill, M = ui.master.on ? ui.master.level : 0;
    const lamp = (l, h) => { const v = M * (party ? .85 : l.on ? l.level : 0); return (party ? hue(((ms / 1700 + h) % 1)) : lin(l.color)).map(x => x * v * 1.45); };
    const a = lamp(ui.key, 0), b = lamp(ui.back, .45), on = clamp(Math.max(...a, ...b)), s = ui.blur, bl = ui.bg === 'blur';
    for (let i = 0; i < 3; i++) { cs.c1[i] += (a[i] - cs.c1[i]) * k; cs.c2[i] += (b[i] - cs.c2[i]) * k; }
    if (party || ui.shown) for (const [id, c] of [['key', cs.c1], ['back', cs.c2]]) {        // the desk shows the reaction too, then goes back
      const st = $('#strip-' + id).style, m = Math.max(...c, .01); st.setProperty('--c', party ? `rgb(${c.map(x => Math.round((x / m) ** .45 * 255))})` : ui[id].color); if (party) { st.setProperty('--v', '85%'); st.setProperty('--on', .9); $('#strip-' + id + ' .fd input').value = 85; $('#strip-' + id + ' output').textContent = '85 %'; }
    }
    if (ui.shown && !party) { ui.shown = false; sync(); } else ui.shown = party;
    const f = lin(ui.flat); for (let i = 0; i < 3; i++) cs.flat[i] += (f[i] - cs.flat[i]) * k;
    to('k0', .98 - .36 * on); to('wMid', bl ? clamp((s - 1) / 3) * .9 + .1 : 0); to('wBlur', bl ? clamp((s - 4) / 12) : 0); to('wFlat', +(ui.bg === 'flat')); to('wPic', +(ui.bg === 'pic')); to('wCut', +(ui.bg === 'cut')); to('split', ui.cmp ? .5 : 0);
    cs.x += ((calm ? 0 : tx / 4.5) - cs.x) * .05; cs.y += ((calm ? 0 : ty / 2.5) - cs.y) * .05; $('#camCut').style.setProperty('--x', cs.split * 100 + '%');
    if (idle) { if (!glad || sw < 1) grab(0, idle); const ready = glad && grab(5, joy); if (glad ? ready || sw > 0 : !idle.seeking) sw = clamp(sw + (glad ? .08 : -.08)); }
    g.uniform1f(u('swap'), sw); g.viewport(0, 0, c.width, c.height); g.uniform3fv(u('c1'), cs.c1); g.uniform3fv(u('c2'), cs.c2); g.uniform3fv(u('flat3'), cs.flat); for (const n of ['k0', 'wMid', 'wBlur', 'wFlat', 'wPic', 'wCut', 'split']) g.uniform1f(u(n), cs[n]); g.uniform1f(u('time'), ms % 1000); g.uniform2f(u('mv'), cs.x, cs.y); g.drawArrays(g.TRIANGLES, 0, 3);
  };
})();
let cd = 0;
const camStart = Date.now() - 5047e3; setInterval(() => { if (seen.get(cam)) $('#camTime').textContent = new Date(Date.now() - camStart).toISOString().slice(11, 19); }, 1000);
const icon = (d, solid) => `<svg viewBox="0 0 24 24" aria-hidden="true"${solid ? ' class="f"' : ''}><path d="${d}"/></svg>`;
function redraw() { if (calm) camDraw(0); }
function camPanel() {                                             // builds the controls in the page's language
  const tag = n => `<span class="tag t${n}">${icon(NAV[n][0])}${t(TEXT.tabWord)} «${t(NAV[n][1])}»</span>`.replace(/[«»]/g, q => L ? q : q === '«' ? '“' : '”');
  $$('[data-tab]', cam).forEach(c => { $('.tag', c)?.remove(); c.insertAdjacentHTML('afterbegin', tag(+c.dataset.tab)); });
  $('#twoTabs').innerHTML = tag(4) + tag(5) + `<span>${t(TEXT.twoTabs)}</span>`;
  $('#uiSide').innerHTML = NAV.map(([d, n], i) => `<div${i === 4 || i === 5 ? ' class="on"' : ''}>${icon(d)}<span>${t(n)}</span></div>`).join('');
  $('#camBg').replaceChildren(...BGS.map(([v, n, d]) => { const b = el('button'); b.innerHTML = icon(d, true) + `<span>${t(n)}</span>`; b.dataset.v = v; b.onclick = () => { camTouched = true; setBg(v); }; return b; }));
  $('#camPads').replaceChildren(...LSCENES.map(([n, , kc, , bc], i) => { const b = el('button', t(n)); b.style.setProperty('--a', i === 2 ? '#111' : kc); b.style.setProperty('--b', bc); b.onclick = () => { camTouched = true; setScene(i); }; return b; }), (() => { const b = el('button', null, 'don'); b.append(el('b', t(TEXT.uiDonate)), el('span', t(TEXT.uiDonateS))); b.onclick = () => { camTouched = true; party(); }; return b; })());
  $('#camDesk').replaceChildren(...LAMPUI.map(([id, n, role]) => {
    const s = el('div', null, 'strip'), l = ui[id], r = el('input'), p = el('button'), v = el('output'); s.id = 'strip-' + id;
    r.type = 'range'; r.min = 0; r.max = 100; r.setAttribute('aria-label', t(n)); r.oninput = () => { camTouched = true; l.level = r.value / 100; if (id !== 'master') { l.on = true; ui.scene = -1; } sync(); };
    p.innerHTML = icon(POWER) + `<span>${t(TEXT.uiOn)}</span>`; p.className = 'pw'; p.setAttribute('aria-label', t(n)); p.onclick = () => { camTouched = true; l.on = !l.on; sync(); };
    s.append(el('b', t(n)), el('small', t(role)));
    const cap = el('label', null, 'cap'); if (id === 'master') cap.append(el('i')); else { const c = el('input'); c.type = 'color'; c.setAttribute('aria-label', t(n) + ': ' + t(TEXT.uiColor)); c.oninput = () => { camTouched = true; l.color = c.value; l.on = true; ui.scene = -1; sync(); }; cap.append(c); }
    const f = el('div', null, 'fd'); f.append(r); s.append(cap, f, v, p); return s;
  }));
  camOpt(); sync();
}
function camOpt() {                                               // the settings of the chosen background, as in the app
  const o = $('#camOpt'), row = (...x) => o.replaceChildren(...x);
  if (ui.bg === 'blur') { const l = el('label', t(TEXT.uiBlur)), r = el('input'), v = el('output', ui.blur.toFixed(1)); r.type = 'range'; r.min = 1; r.max = 16; r.step = .1; r.value = ui.blur; r.style.setProperty('--v', (ui.blur - 1) / 15 * 100 + '%'); r.oninput = () => { camTouched = true; ui.blur = +r.value; v.textContent = ui.blur.toFixed(1); r.style.setProperty('--v', (ui.blur - 1) / 15 * 100 + '%'); redraw(); }; l.append(v, r); row(l); }
  else if (ui.bg === 'flat') row(el('span', t(TEXT.uiColor)), ...['#b80d08', '#1d3fd6', '#0f7a4a', '#7a3cf0', '#d9d4cc'].map(c => { const b = el('button', null, 'dot'); b.style.background = c; b.setAttribute('aria-label', c); b.setAttribute('aria-pressed', c === ui.flat); b.onclick = () => { camTouched = true; ui.flat = c; camOpt(); redraw(); }; return b; }));
  else if (ui.bg === 'pic') { const l = el('label', t(TEXT.uiPick), 'btn2'), f = el('input'); f.type = 'file'; f.accept = 'image/*'; f.onchange = () => { if (f.files[0]) { camTouched = true; camPic(URL.createObjectURL(f.files[0])); n.textContent = f.files[0].name; } }; const n = el('span', t(TEXT.uiImage)); l.append(f); row(n, l); }
  else row(el('span', t(ui.bg === 'cut' ? TEXT.uiCutT : TEXT.uiNone)));
}
function sync() {
  for (const b of $('#camBg').children) b.setAttribute('aria-pressed', b.dataset.v === ui.bg);
  [...$('#camPads').children].forEach((b, i) => { if (i < 4) b.setAttribute('aria-pressed', i === ui.scene); });
  for (const [id] of LAMPUI) { const l = ui[id], s = $('#strip-' + id), r = s.querySelector('.fd input'), pc = Math.round(l.level * 100); r.value = pc; s.style.setProperty('--v', pc + '%'); s.style.setProperty('--c', l.color || '#fff'); s.style.setProperty('--on', l.on && (id === 'master' || ui.master.on) ? .25 + l.level * .75 : .08); s.querySelector('output').textContent = l.on ? pc + ' %' : '—'; s.querySelector('.pw').setAttribute('aria-pressed', l.on); if (l.color) s.querySelector('[type=color]').value = l.color; }
  $('#camCmp').setAttribute('aria-pressed', ui.cmp); $('#camCut').classList.toggle('on', ui.cmp); $('#camInfo').textContent = '1920×1080 · 60 fps'; redraw();
}
function setBg(v) { ui.bg = v; camOpt(); sync(); }
function setScene(i) { const [, k, kc, b, bc] = LSCENES[i]; ui.scene = i; ui.partyTill = 0; Object.assign(ui.master, { on: true }); Object.assign(ui.key, { on: k > 0, level: k, color: kc }); Object.assign(ui.back, { on: b > 0, level: b, color: bc }); sync(); }
function party() { ui.partyTill = performance.now() + 4000; camJoy(); redraw(); }
$('#camCmp').onclick = () => { camTouched = true; ui.cmp = !ui.cmp; if (ui.cmp && ui.bg === 'none') ui.bg = 'blur'; camOpt(); sync(); };
const tour = [() => setBg('blur'), () => setScene(3), () => setBg('pic'), () => setScene(1), party, () => {}, () => setBg('flat'), () => setScene(2), () => setBg('none'), () => setScene(0)];
setInterval(() => { if (!camTouched && !calm && seen.get(cam) && !document.hidden) tour[cd++ % tour.length](); }, 2600);

// ---- language: fills in every text
function setLang(l, first) {
  L = l === 'ru' ? 1 : 0; document.documentElement.lang = lang();
  $$('[data-t]').forEach(e => e.textContent = t(TEXT[e.dataset.t]));
  $$('[data-alt]').forEach(e => e.alt = t(TEXT[e.dataset.alt])); $$('[data-label]').forEach(e => e.setAttribute('aria-label', t(TEXT[e.dataset.label])));
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang()));
  cloud.replaceChildren(...TOOLS.map(x => el('span', t(x))));
  $('#reel').replaceChildren(...PACKS.map(([id, , name], i) => { const b = el('button'), im = el('img'); im.src = still(id, [0, 2, 3, 4][i % 4]); im.loading = 'lazy'; im.alt = t(name); im.loading = 'lazy'; b.append(im); b.onclick = () => { held = true; setPack(i); }; return b; }));
  $('#events').replaceChildren(...EVENTS.map(([k, name]) => { const b = el('button', t(name)); b.setAttribute('aria-pressed', false); b.onclick = () => donate(k); return b; }));
  $('#skins').replaceChildren(...SKINS.map(swatch(0))); $('#follow').replaceChildren(...FOLLOW.map(swatch(SKINS.length)));
  $('#shots').replaceChildren(...SHOTS.map(shot));
  for (const id of ['soundList', 'spec', 'plats']) $('#' + id).replaceChildren(...LISTS[id].map(x => el('li', t(x))));
  for (const id of ['camList', 'looksList']) $('#' + id).replaceChildren(...LISTS[id].map(x => { const li = el('li'); li.append(el('b', x[L]), el('span', x[2 + L])); return li; }));
  $('#gtabs').replaceChildren(...GAMES.map(([, name, d], i) => { const b = el('button'); b.append(el('b', t(name)), el('span', t(d))); b.setAttribute('aria-pressed', i === game); b.onclick = () => setGame(i); return b; }));
  $('#gchips').replaceChildren(...MORE.map(x => el('span', t(x))));
  const old = $$('#steps li').map(e => e.classList.contains('in'));
  $('#steps').replaceChildren(...STEPS.map(([a, b], i) => { const li = el('li'); if (old[i]) li.className = 'in'; li.style.transitionDelay = i * .12 + 's'; li.append(el('b', t(a)), el('span', t(b))); show.observe(li); return li; }));
  $('#bars').replaceChildren(...METRICS.map((m, k) => { const d = el('div'); d.append(el('h3', t(m))); const max = RUNS[0][2 + k]; RUNS.forEach(r => { const b = el('div', null, 'bar ' + r[0]), tr = el('div'), u = el('u', r[2 + k]); u.style.setProperty('--v', r[2 + k] / max * 100 + '%'); tr.append(u); b.append(el('span', t(r[1])), tr); d.append(b); }); return d; }));
  const d = DOWNLOAD_URL ? el('a', t(TEXT.dl)) : el('span', t(TEXT.dlSoon)); if (DOWNLOAD_URL) d.href = DOWNLOAD_URL; $('#dl').replaceChildren(d);
  $('#trust').replaceChildren(...TRUST.map(x => el('li', t(x))));
  $('#chap').replaceChildren(...CHAPTERS.map(([, , n], i) => { const b = el('button', t(n)); b.onclick = () => seek(i); return b; }));
  $('#ptabs').replaceChildren(...PAGES.map(([, n], i) => { const b = el('button', t(n)); b.setAttribute('aria-pressed', i === page); b.onclick = () => { lookHeld = true; setLook(look, i); }; return b; }));
  $('#qa').replaceChildren(...QA.map(([q, a], i) => { const d = el('details'), s = el('summary', t(q)); d.name = 'qa'; d.open = !i; d.append(s, el('p', t(a))); return d; }));
  const been = $$('#four li').map(e => e.classList.contains('in'));
  $('#four').replaceChildren(...FOUR.map(([a, b], i) => { const li = el('li', null, 'r' + (been[i] ? ' in' : '')); li.style.transitionDelay = i * .13 + 's'; li.append(el('i', i + 1), el('b', t(a)), el('span', t(b))); show.observe(li); return li; }));
  $$('[data-ph]').forEach(e => { e.placeholder = t(TEXT[e.dataset.ph]); e.setAttribute('aria-label', e.placeholder); }); every();
  camPanel(); mods();
  if (first) camPic('media/cam-forest.webp');
  feed.replaceChildren(); ci = 0; for (let i = 0; i < 9; i++) say(false);
  setPack(pack, false); heroNext(true); drawNet(); onScroll();
  if (!first) try { localStorage.setItem('lang', lang()); } catch {}
}
$$('.lang button').forEach(b => b.onclick = () => { setLang(b.dataset.lang); document.title = t(TEXT.seoT); history.replaceState(null, '', (L ? 'ru.html' : './') + location.hash); });

const GOALS = 'rocket battery hud neon heart pixel liquid rpg flap aurora potion segments gauge sketch glass stages jar mosaic led flask donor ring line thermometer classic'.split(' ');
const strip = a => [...a, ...a, ...a, ...a].map(g => { const i = el('img'); i.src = `media/goals/${g}.webp`; i.alt = ''; return i; });
$('#belt1').append(...strip(GOALS.slice(0, 13))); $('#belt2').append(...strip(GOALS.slice(13)));

let saved; try { saved = localStorage.getItem('lang'); } catch {}
// ru.html is always Russian; the main address follows the visitor's choice or browser
setLang(document.documentElement.dataset.page === 'ru' ? 'ru' : saved || (navigator.language || '').slice(0, 2), true); document.title = t(TEXT.seoT);
setGame(0); setLook(0, 0, true);
$$('.r,.bars,.get').forEach(e => show.observe(e));
talk(); requestAnimationFrame(calm ? () => {} : frame);
}
