/* =====================================================================
   SLUTZ · Soi 6 — le moteur du site (pas besoin d'y toucher)
   Le contenu (textes, photos, horaires) est dans js/content.js
   ===================================================================== */
(() => {
const C = window.SLUTZ, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const safe = f => { try { f(); } catch (e) { console.warn(e); } };
let lang = (() => { try { const s = localStorage.getItem('slz-lang'); if (C.text[s]) return s; } catch (e) {}
  const n = (navigator.language || 'en').slice(0, 2); return C.text[n] ? n : 'en'; })();
const T = k => (C.text[lang] || C.text.en)[k] ?? C.text.en[k] ?? '';
const L = o => (o && typeof o === 'object') ? (o[lang] ?? o.en ?? '') : (o || '');
const fancy = s => esc(s).replace(/\*(.+?)\*/g, '<span class="g">$1</span>');
const tbc = on => on ? ` <span class="tbc">${esc(T('tbc'))}</span>` : '';
const I = C.info || {};

/* ---------- langue ---------- */
function applyLang(){
  document.documentElement.lang = lang;
  $$('[data-t]').forEach(el => el.textContent = T(el.dataset.t));
  $$('[data-h]').forEach(el => el.innerHTML = fancy(T(el.dataset.h)));
  $$('[data-lang]').forEach(b => b.classList.toggle('act', b.dataset.lang === lang));
  $('#barLines').innerHTML = (T('barLines') || []).map(l => `<p>${esc(l)}</p>`).join('');
  $$('.lang-cur').forEach(el => el.textContent = lang.toUpperCase());
  const hrs = `${esc(I.open)} – ${esc(I.close)}`;
  $('#barHours').innerHTML = hrs + tbc(I.hoursTodo);
  $('#hours').innerHTML = hrs + tbc(I.hoursTodo);
  $('#addr').innerHTML = esc(I.address) + tbc(I.todo);
  safe(openStatus); safe(renderNights); safe(renderSocials);
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => {
  lang = b.dataset.lang; try { localStorage.setItem('slz-lang', lang); } catch (e) {} applyLang(); langMenu(false);
}));
/* menu des langues (petit bouton, liste au clic) */
function langMenu(open){ const m = $('.lang-menu'), b = $('.lang-btn'); if (!m) return; m.hidden = !open; b.setAttribute('aria-expanded', open); }
if ($('.lang-btn')){
  $('.lang-btn').addEventListener('click', e => { e.stopPropagation(); langMenu($('.lang-menu').hidden); });
  document.addEventListener('click', e => { if (!e.target.closest('.lang-dd')) langMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') langMenu(false); });
}

/* ---------- ouvert / fermé (heure de Bangkok) ---------- */
const mins = s => { const [h, m] = String(s).split(':').map(Number); return h * 60 + (m || 0); };
function openStatus(){
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bangkok', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const now = +p.find(x => x.type === 'hour').value * 60 + +p.find(x => x.type === 'minute').value;
  const o = mins(I.open), c = mins(I.close);
  const open = c > o ? (now >= o && now < c) : (now >= o || now < c);
  const el = $('#status');
  el.classList.toggle('closed', !open);
  $('span', el).innerHTML = (open ? `${esc(T('openNow'))} · ${esc(T('closesAt'))} ${esc(I.close)}` : `${esc(T('closedNow'))} · ${esc(T('opensAt'))} ${esc(I.open)}`) + tbc(I.hoursTodo);
}
setInterval(() => safe(openStatus), 60000);

/* ---------- son : musique + petits effets ---------- */
const S = C.sound || {}, SND = { on: false };
const music = S.music ? Object.assign(new Audio(S.music), { loop: true, preload: 'none', volume: S.musicVolume ?? .55 }) : null;
let AC = null, NOISE = null;
/* effets sonores club fabriqués dans le navigateur (aucun fichier) : bip néon, whoosh, impact, scratch */
function sfx(kind){
  if (!SND.on || S.sfx === false) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const t = AC.currentTime, vol = S.sfxVolume ?? .8, out = AC.createGain(); out.gain.value = vol; out.connect(AC.destination);
    if (!NOISE){ NOISE = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = NOISE.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const env = (node, a, peak, len) => { const g = AC.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + len); node.connect(g); g.connect(out); return g; };
    const osc = (type, f1, f2, len, peak, a = .005) => { const o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + len); env(o, a, peak, len); o.start(t); o.stop(t + len + .05); return o; };
    const noise = (type, f1, f2, q, len, peak, a = .01) => { const n = AC.createBufferSource(); n.buffer = NOISE; const f = AC.createBiquadFilter(); f.type = type; f.Q.value = q;
      f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + len); n.connect(f); env(f, a, peak, len); n.start(t); n.stop(t + len + .05); };
    if (kind === 'tap'){ osc('square', 1760, 2600, .06, .12); osc('sine', 880, 1320, .09, .25); }                       /* bip néon */
    else if (kind === 'blip'){ osc('square', 2200, 1400, .05, .1); osc('square', 2900, 2900, .05, .06, .02); }
    else if (kind === 'open'){ noise('bandpass', 400, 4500, 1.2, .35, .9, .12); osc('sine', 110, 45, .45, .9); }        /* whoosh + impact */
    else if (kind === 'section'){ noise('bandpass', 3000, 600, 2, .3, .5, .05); }                                     /* swoosh de section */
    else if (kind === 'scratch'){ const n = AC.createBufferSource(); n.buffer = NOISE; const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 6;
      [900, 2600, 700, 2200, 1200].forEach((v, i) => f.frequency.setValueAtTime(v, t + i * .045)); n.connect(f); env(f, .01, .8, .26); n.start(t); n.stop(t + .3); }
    else if (kind === 'on'){ osc('sawtooth', 60, 30, .6, .6); noise('lowpass', 8000, 200, .7, .5, .7); osc('sine', 55, 35, .7, 1); } /* impact grave */
  } catch (e) {}
}
function setSound(on){
  SND.on = on;
  $$('[data-snd]').forEach(b => b.setAttribute('aria-pressed', on));
  if (music){ if (on) music.play().catch(() => {}); else music.pause(); }
  if (on) sfx('on');
}
$$('[data-snd]').forEach(b => b.addEventListener('click', () => setSound(!SND.on)));
document.addEventListener('visibilitychange', () => { if (SND.on && music) (document.hidden ? music.pause() : music.play().catch(() => {})); });
document.addEventListener('click', e => {
  const el = e.target.closest('a,button'); if (!el || el.matches('[data-snd]')) return;
  sfx(el.closest('.promo-in,.gcard,.bub,#phone,.bento figure') ? 'open' : el.closest('[data-lang],.lang-btn') ? 'scratch' : el.closest('.promo-btn,.btn') ? 'open' : 'tap');
}, true);

/* ---------- intro ---------- */
function intro(){
  const box = $('#intro'), v = $('.in-vid', box);
  $('.in-logo', box).src = C.logo;
  if (document.documentElement.classList.contains('in')){ box.remove(); return; }
  document.body.style.overflow = 'hidden';
  /* l'éventail de photos derrière le logo */
  const pics = [...(C.heroPhotos || []), ...(C.girls || []).map(g => g.thumb || g.src)].slice(0, 5);
  const narrow = innerWidth < 700;
  const xs = narrow ? ['-30vw', '-15vw', '0vw', '15vw', '30vw'] : ['-260px', '-130px', '0px', '130px', '260px'];
  const ys = ['-6px', '-18px', '-26px', '-18px', '-6px'], rs = ['-14deg', '-7deg', '0deg', '7deg', '14deg'];
  $('#inFan').innerHTML = pics.map((s, i) => `<img src="${esc(s)}" alt="" style="--x:${xs[i]};--y:${ys[i]};--r:${rs[i]};z-index:${5 - Math.abs(i - 2)};animation-delay:${.1 + i * .12}s">`).join('');
  let ended = false;
  const showEnd = () => { if (ended) return; ended = true; box.classList.add('end'); };
  const wide = matchMedia('(min-aspect-ratio:1/1)').matches;
  const src = (wide && C.intro.videoWide) || C.intro.video || C.intro.videoWide;
  const noFilm = () => { if (v.isConnected && v.currentTime > 0 && !v.paused) return; if (v.isConnected){ v.pause(); v.style.opacity = 0; } box.classList.remove('play'); showEnd(); };
  if (!src){ v.remove(); setTimeout(showEnd, 1100); }
  else {
    const poster = (wide && C.intro.posterWide) || C.intro.poster; if (poster) v.poster = poster;
    v.muted = true; v.defaultMuted = true;
    v.addEventListener('error', () => { v.remove(); noFilm(); }, { once: true });
    v.addEventListener('playing', () => box.classList.add('play'), { once: true });
    v.addEventListener('ended', showEnd);
    v.src = src;
    const p = v.play(); if (p && p.catch) p.catch(noFilm);
    setTimeout(() => { if (!(v.currentTime > 0)) noFilm(); }, 6000);      /* filet de sécurité */
    /* vidéo bloquée (iPhone, réseau) : si elle n'avance plus, on montre les photos + logo + bouton */
    setTimeout(() => {
      let lastT = -1, still = 0;
      const dog = setInterval(() => {
        if (!box.isConnected || ended) return clearInterval(dog);
        const t = v.isConnected ? v.currentTime : 0;
        still = (t === lastT) ? still + 1 : 0; lastT = t;
        if (still >= 2){ clearInterval(dog); noFilm(); }
      }, 1000);
    }, 4000);
    setTimeout(showEnd, 14000);                                            /* le bouton arrive quoi qu'il arrive */
  }
  $('#skipBtn').addEventListener('click', showEnd);
  $('#enterBtn').addEventListener('click', () => {
    box.classList.add('out'); document.body.style.overflow = '';
    try { sessionStorage.setItem('slz-in', '1'); } catch (e) {}
    if (v.isConnected) v.pause();
    setTimeout(() => box.remove(), 800);
  });
}

/* ---------- vidéo du haut (accueil) ---------- */
function hero(){
  const H = C.hero || {}, v = $('.hero-vid'), img = $('.hero-poster');
  let box = $('#heroMedia');
  const wide = matchMedia('(min-aspect-ratio:1/1)').matches;
  let poster = (wide && H.posterWide) || H.poster || H.posterWide; if (poster) img.src = poster;
  const src = (wide && H.videoWide) || H.video || H.videoWide;
  if (!src){ v.remove(); return; }
  /* ordi sans vidéo 16:9 : la vidéo verticale va dans un cadre néon à droite */
  if (wide && !H.videoWide && H.video && innerWidth > 860){
    const st = $('#heroStack'), fr = document.createElement('div');
    fr.className = 'hframe'; st.classList.add('has-vid'); st.appendChild(fr); fr.appendChild(v);
    poster = H.poster || ''; if (poster) fr.style.backgroundImage = `url("${poster}")`;
    box = fr;
  }
  const fail = () => { box.classList.remove('play'); if (v.isConnected){ v.pause(); v.remove(); } };
  v.muted = true; v.defaultMuted = true; v.setAttribute('muted', ''); v.poster = poster || '';
  v.addEventListener('error', fail, { once: true });
  v.addEventListener('playing', () => box.classList.add('play'));
  v.src = src;
  const go = () => { const p = v.play(); if (p && p.catch) p.catch(fail); };
  go();
  /* vidéo bloquée (iPhone, mode économie, réseau) : si elle n'avance plus, on garde l'image fixe */
  let lastT = -1, still = 0;
  const dog = setInterval(() => {
    if (!v.isConnected) return clearInterval(dog);
    if (v.paused) { still = 0; return; }
    still = (v.currentTime === lastT) ? still + 1 : 0; lastT = v.currentTime;
    if (still >= 3){ clearInterval(dog); fail(); }
  }, 1000);
  setTimeout(() => { if (v.isConnected && !(v.currentTime > 0)) fail(); }, 8000);
  /* pause quand on ne la voit plus (batterie) */
  new IntersectionObserver(es => es.forEach(e => { if (!v.isConnected) return; e.isIntersecting ? go() : v.pause(); })).observe(box);
}

/* ---------- fond (photo du bar plus tard) ---------- */
function background(){
  const b = C.background || {}; if (!b.phone && !b.pc) return;
  const set = () => { const w = matchMedia('(min-aspect-ratio:1/1)').matches; const s = (w ? b.pc : b.phone) || b.pc || b.phone; $('.bg-img').style.backgroundImage = `url("${s}")`; };
  set(); matchMedia('(min-aspect-ratio:1/1)').addEventListener('change', set);
  const ib = $('.in-bg'); if (ib){ const w = matchMedia('(min-aspect-ratio:1/1)').matches; ib.style.backgroundImage = `url("${(w ? b.pc : b.phone) || b.pc || b.phone}")`; }
}

/* ---------- photos ---------- */
const girls = (C.girls || []).map(g => g.src);
function photos(){
  $('.pill-logo img').src = C.logo; $('.foot-logo').src = C.logo;
  $('#heroStack').insertAdjacentHTML('afterbegin', (C.heroPhotos || []).slice(0, 3).map((s, i) => `<div class="card c${i + 1}"><img src="${esc(s)}" alt="" ${i ? 'loading="lazy"' : ''}></div>`).join(''));
  const bar = C.barPhotos || [];
  if (!bar.length){ $('#barPhotos').remove(); $('#bar .bar-in').classList.add('solo'); }
  else $('#barPhotos').innerHTML = bar.map((s, i) => `<figure data-i="${i}"><img src="${esc(s)}" alt="" loading="lazy"></figure>`).join('');
  $$('#barPhotos figure').forEach(f => f.addEventListener('click', () => lb(bar, +f.dataset.i)));
  $('#girlsGrid').innerHTML = (C.girls || []).map((g, i) => `<button class="gcard reveal" type="button" data-i="${i}" aria-label="Photo ${i + 1}">
    <div class="ph"><img src="${esc(g.thumb || g.src)}" alt="" loading="lazy"></div>
    <span class="num">#${String(i + 1).padStart(2, '0')}</span>
    <span class="hrt" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span>
    ${g.name ? `<span class="nm">${esc(g.name)}</span>` : ''}</button>`).join('');
  $$('#girlsGrid .gcard').forEach(b => b.addEventListener('click', () => lb(girls, +b.dataset.i)));
}

/* visionneuse photos */
const LB = { list: [], i: 0 };
function lb(list, i){ LB.list = list; LB.i = i; $('#lb').hidden = false; document.body.style.overflow = 'hidden'; lbShow(); }
function lbShow(){ const n = LB.list.length; LB.i = (LB.i + n) % n; const it = LB.list[LB.i], v = $('#lb video'), im = $('#lb img');
  if (/\.mp4$/i.test(it)){ im.hidden = true; v.hidden = false; if (v.getAttribute('src') !== it){ v.poster = it.replace(/\.mp4$/i, '.webp'); v.src = it; } v.muted = true; v.play().catch(() => {}); }
  else { v.pause(); v.hidden = true; v.removeAttribute('src'); im.hidden = false; im.src = it; } $('.lb-count').textContent = `${LB.i + 1} / ${n}`; }
function lbClose(){ const v = $('#lb video'); v.pause(); v.removeAttribute('src'); v.load(); $('#lb').hidden = true; document.body.style.overflow = ''; }
$('.lb-x').addEventListener('click', lbClose);
$('#lb').addEventListener('click', e => { if (e.target.id === 'lb') lbClose(); });
$('.lb-nav.prev').addEventListener('click', () => { LB.i--; lbShow(); });
$('.lb-nav.next').addEventListener('click', () => { LB.i++; lbShow(); });
let tx = 0;
$('#lb').addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
$('#lb').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50){ LB.i += d < 0 ? 1 : -1; lbShow(); } });

/* ---------- stories ---------- */
const ST = C.stories || [];
const stPic = s => s.image || s.poster || '';
function stories(){
  $('#bubbles').innerHTML = ST.map((s, i) => `<button class="bub" type="button" data-i="${i}"><span class="ring"><img src="${esc(stPic(s))}" alt="" loading="lazy"></span>${esc(L(s.label) || '')}</button>`).join('');
  $$('#bubbles .bub').forEach(b => b.addEventListener('click', () => sv(+b.dataset.i)));
  const ph = $('.ph-img');
  if (ST[0]){ ph.poster = stPic(ST[0]); if (ST[0].video){ ph.src = ST[0].video; ph.muted = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? ph.play().catch(() => {}) : ph.pause()), { threshold: .3 }).observe(ph); } }
  $('.ph-av').src = C.logo; $('.sv-av').src = C.logo;
  $('.ph-name').textContent = I.handle || ''; $('.sv-name').textContent = I.handle || '';
  $('#phone').addEventListener('click', () => sv(0));
  $('.sv-bars').innerHTML = ST.map(() => '<i><b></b></i>').join('');
}
const SV = { i: 0, t0: 0, raf: 0, dur: 5000 };
function sv(i){ $('#sv').hidden = false; document.body.style.overflow = 'hidden'; svGo(i); }
function svGo(i){
  if (i < 0) i = 0;
  if (i >= ST.length) return svClose();
  SV.i = i; const s = ST[i], img = $('.sv-img'), vid = $('.sv-vid');
  $$('.sv-bars b').forEach((b, k) => b.style.width = k < i ? '100%' : '0%');
  cancelAnimationFrame(SV.raf); vid.pause();
  if (s.video){
    img.hidden = true; vid.hidden = false; vid.poster = s.poster || ''; vid.src = s.video; vid.currentTime = 0;
    vid.play().catch(() => {}); SV.dur = 0;
  } else { vid.hidden = true; vid.removeAttribute('src'); img.hidden = false; img.src = s.image; SV.dur = 5000; }
  SV.t0 = performance.now(); SV.last = -1; SV.still = 0; SV.tick = performance.now();
  const step = now => {
    const bar = $$('.sv-bars b')[SV.i];
    let p;
    if (SV.dur) p = (now - SV.t0) / SV.dur;
    else {
      p = vid.duration ? vid.currentTime / vid.duration : 0;
      /* vidéo bloquée (iPhone) : 3 s sans bouger = story suivante */
      if (now - SV.tick > 1000){ SV.tick = now; SV.still = vid.currentTime === SV.last ? SV.still + 1 : 0; SV.last = vid.currentTime; if (SV.still >= 3) return svGo(SV.i + 1); }
    }
    if (bar) bar.style.width = Math.min(100, p * 100) + '%';
    if (p >= 1 || (vid.ended && !SV.dur)) return svGo(SV.i + 1);
    SV.raf = requestAnimationFrame(step);
  };
  SV.raf = requestAnimationFrame(step);
}
function svClose(){ cancelAnimationFrame(SV.raf); $('.sv-vid').pause(); $('#sv').hidden = true; document.body.style.overflow = ''; }
$('.sv-x').addEventListener('click', svClose);
$('.sv-zone.prev').addEventListener('click', () => svGo(SV.i - 1));
$('.sv-zone.next').addEventListener('click', () => svGo(SV.i + 1));
$('.sv-vid').addEventListener('error', () => { if (!$('#sv').hidden) svGo(SV.i + 1); });

document.addEventListener('keydown', e => {
  if (!$('#lb').hidden){ if (e.key === 'Escape') lbClose(); if (e.key === 'ArrowRight'){ LB.i++; lbShow(); } if (e.key === 'ArrowLeft'){ LB.i--; lbShow(); } }
  if (!$('#sv').hidden){ if (e.key === 'Escape') svClose(); if (e.key === 'ArrowRight') svGo(SV.i + 1); if (e.key === 'ArrowLeft') svGo(SV.i - 1); }
});

/* ---------- soirées ---------- */
function renderNights(){
  const N = C.nights || [], vids = N.map(n => n.video);
  $('#nightsList').innerHTML = N.map((n, i) => `<article class="flyer promo ${esc(n.color || '')} reveal on"><button class="promo-in" type="button" data-i="${i}" aria-label="${esc(L(n.title))}">
    <span class="promo-media"><video muted loop playsinline preload="metadata" poster="${esc(n.poster || '')}" src="${esc(n.video || '')}"></video></span>
    <span class="promo-cap">${n.day ? `<span class="day">${esc(L(n.day))}</span>` : ''}<b class="promo-t">${esc(L(n.title))}</b>${n.price ? `<span class="time">${esc(n.price)}</span>` : ''}<span class="promo-p">${esc(L(n.text))}</span></span>
  </button></article>`).join('');
  $$('#nightsList .promo-in').forEach(b => b.addEventListener('click', () => lb(vids, +b.dataset.i)));
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    const v = e.target; if (e.isIntersecting){ v.muted = true; const p = v.play(); if (p) p.catch(() => {}); } else v.pause();
  }), { threshold: .25 }) : null;
  $$('#nightsList video').forEach(v => { v.muted = true; v.setAttribute('muted', ''); if (io) io.observe(v); });
}

/* ---------- accès ---------- */
const ICON = {
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v6h4v-6h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1"/></svg>',
  yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l5-2.8z"/></svg>'
};
function renderSocials(){
  $('#socials').innerHTML = (I.socials || []).map(s => {
    const ok = s.url && s.url !== '#';
    return `<a class="soc ${esc(s.icon || '')}" href="${ok ? esc(s.url) : '#'}"${ok ? ' target="_blank" rel="noopener"' : ' data-nolink'}>${ICON[s.icon] || ''}<span>${esc(s.name)}</span></a>`;
  }).join('');
  $$('#socials [data-nolink]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
}
function map(){
  $('#mapLink').href = I.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(I.mapQuery || 'Soi 6 Pattaya')}`;
  /* carte néon dessinée : rien d'externe, donc jamais de message d'erreur */
  $('#mapFrame').innerHTML = `<svg viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice" aria-label="Map: Slutz on Soi 6, Pattaya" role="img">
  <defs>
    <linearGradient id="mSea" x1="0" x2="1"><stop offset="0" stop-color="#0b3a6e"/><stop offset="1" stop-color="#14154a"/></linearGradient>
    <linearGradient id="mSoi" x1="0" x2="1"><stop offset="0" stop-color="#ff2fb8"/><stop offset="1" stop-color="#19f2ff"/></linearGradient>
    <filter id="mGlow" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <pattern id="mGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(185,140,255,.08)" stroke-width="1"/></pattern>
  </defs>
  <rect width="400" height="420" fill="#120722"/>
  <rect width="400" height="420" fill="url(#mGrid)"/>
  <path d="M0 0H52C44 80 58 160 46 240C38 320 54 380 48 420H0Z" fill="url(#mSea)" opacity=".9"/>
  <text x="18" y="330" transform="rotate(-90 18 330)" fill="#5fb6ff" opacity=".7" font-size="12" font-weight="800" letter-spacing="3">PATTAYA BAY</text>
  <g fill="none" stroke-linecap="round">
    <path d="M78 0V420" stroke="rgba(25,242,255,.55)" stroke-width="7"/>
    <path d="M330 0V420" stroke="rgba(25,242,255,.55)" stroke-width="9"/>
    <path d="M78 70H330M78 300H330M78 380H330" stroke="rgba(255,255,255,.16)" stroke-width="4"/>
    <path d="M150 300V420M250 70V0" stroke="rgba(255,255,255,.1)" stroke-width="3"/>
    <path d="M78 190H330" stroke="url(#mSoi)" stroke-width="9" filter="url(#mGlow)"/>
  </g>
  <g font-weight="800" font-size="11" letter-spacing="1.5">
    <text x="90" y="16" fill="#19f2ff" transform="rotate(90 90 16)">BEACH RD</text>
    <text x="344" y="16" fill="#19f2ff" transform="rotate(90 344 16)">SECOND RD</text>
    <text x="250" y="62" fill="rgba(255,255,255,.45)">SOI 5</text>
    <text x="250" y="292" fill="rgba(255,255,255,.45)">SOI 7</text>
    <text x="250" y="372" fill="rgba(255,255,255,.35)">SOI 8</text>
    <text x="96" y="212" fill="#ff6ae6" font-size="13">SOI 6 · ซอย 6</text>
  </g>
  <g class="m-pin" transform="translate(205 190)">
    <circle r="16" fill="rgba(25,242,255,.25)"><animate attributeName="r" values="10;26;10" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0;.8" dur="2s" repeatCount="indefinite"/></circle>
    <circle r="8" fill="#19f2ff" filter="url(#mGlow)"/>
    <rect x="-40" y="-50" width="80" height="28" rx="14" fill="#ff2fb8" filter="url(#mGlow)"/>
    <text y="-31" text-anchor="middle" fill="#fff" font-size="13" font-weight="900" letter-spacing="2">SLUTZ</text>
  </g>
</svg>`;
}

/* ---------- menu actif + apparitions ---------- */
function observe(){
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('.reveal').forEach(el => io.observe(el));
  const links = $$('.pill a[href^="#"]:not(.pill-logo), .tabbar a');
  let cur = '', lastS = 0;
  const so = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + e.target.id));
    if (cur && cur !== e.target.id && performance.now() - lastS > 900){ lastS = performance.now(); sfx('section'); } cur = e.target.id; }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => so.observe(s));
}

$('#year').textContent = new Date().getFullYear();
safe(intro); safe(hero); safe(background); safe(photos); safe(stories); safe(map); safe(applyLang); safe(observe);
})();
