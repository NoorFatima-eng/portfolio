const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- build the work list ---------- */
const list = $('#workList');
list.innerHTML = projects.map(p => {
  const has = p.shots.length > 0;
  const tech = p.tech.length ? `<ul class="piece-tech">${p.tech.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '';
  const repo = p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">GitHub repo</a>` : '';
  const count = has ? `<span class="piece-count">${p.shots.length} screens</span>` : `<span class="piece-count">Screens coming soon</span>`;
  const label = p.title.join(' ');
  const fan = has ? `<div class="fan" aria-hidden="true">${p.shots.slice(0, 5).map((s, i) => `<img src="${s.img}" alt="" loading="lazy" style="--i:${i}">`).join('')}</div>` : '';
  return `
  <article class="piece" data-id="${p.id}" data-has-shots="${has}">
    <div class="piece-main">
    <h3 class="piece-title">
      ${has
        ? `<button type="button" class="piece-open" aria-label="Open ${esc(label)} screens">${p.title.map(l => `<span class="tl">${esc(l)}</span> `).join('')}</button>`
        : p.title.map(l => `<span class="tl">${esc(l)}</span> `).join('')}
    </h3>
    ${fan}
    </div>
    <div class="piece-meta">
      <p class="piece-desc">${esc(p.desc)}</p>
      ${tech}
      <div class="piece-links">${count}${repo}</div>
    </div>
  </article>`;
}).join('');

/* ---------- hero: split name into letters ---------- */
let chars = [];
(function splitName() {
  let i = 0;
  $$('.name .line').forEach(line => {
    const text = line.textContent;
    line.textContent = '';
    [...text].forEach(c => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c;
      s.style.setProperty('--i', i++);
      line.appendChild(s);
    });
  });
  chars = $$('.name .ch');
})();

/* ---------- load sequence ---------- */
(function boot() {
  const go = () => requestAnimationFrame(() => {
    document.documentElement.classList.add('ready');
  });
  const fontReady = (document.fonts && document.fonts.load)
    ? Promise.race([document.fonts.load('800 100px Bricolage'), new Promise(r => setTimeout(r, 1500))])
    : Promise.resolve();
  fontReady.then(() => setTimeout(go, 250));
  $('#year').textContent = new Date().getFullYear();
})();

/* ---------- roles roller ---------- */
(function roles() {
  const track = $('#rolesTrack');
  const n = track.children.length;
  if (reduced) return;
  let idx = 0;
  const h = () => track.children[0].getBoundingClientRect().height;
  setInterval(() => {
    idx++;
    track.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)';
    track.style.transform = `translateY(${-idx * h()}px)`;
    if (idx === n - 1) {
      setTimeout(() => {
        track.style.transition = 'none';
        track.style.transform = 'translateY(0)';
        idx = 0;
      }, 750);
    }
  }, 2400);
})();

/* ---------- pointer state shared by hero, follower and peek ---------- */
let mx = -9999, my = -9999;
addEventListener('pointermove', e => {
  mx = e.clientX; my = e.clientY;
}, { passive: true });

/* ---------- hero letters: weight and width swell near the cursor ---------- */
const heroEl = $('#top');
let heroVisible = true;
new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; }, { threshold: 0 }).observe(heroEl);
const letterState = chars.map(() => 0);

function animateLetters(now) {
  if (!heroVisible || reduced) return;
  const t = now / 1000;
  const reach = chars[0].getBoundingClientRect().height * 1.15;
  chars.forEach((c, i) => {
    const r = c.getBoundingClientRect();
    const dx = (r.left + r.width / 2) - mx;
    const dy = (r.top + r.height / 2) - my;
    const d = Math.hypot(dx, dy);
    const prox = Math.pow(clamp(1 - d / reach, 0, 1), 1.4);
    const wave = (Math.sin(t * 1.5 - i * 0.7) + 1) / 2;
    const target = clamp(wave * 0.32 + prox, 0, 1);
    letterState[i] += (target - letterState[i]) * 0.12;
    const s = letterState[i];
    c.style.color = `color-mix(in srgb, var(--rose) ${(clamp((s - 0.4) / 0.6, 0, 1) * 100).toFixed(0)}%, var(--fg))`;
    c.style.fontVariationSettings = `"wght" ${(280 + s * 520).toFixed(0)}, "wdth" ${(80 + s * 20).toFixed(1)}`;
  });
}

/* ---------- cursor follower + floating screenshot ---------- */
const follow = $('.follow');
const peek = $('.peek');
const peekImg = $('img', peek);
let fx = 0, fy = 0, px = 0, py = 0, seen = false;
let peekTimer = null, activeShots = null;

function followTick() {
  if (!fine) return;
  if (mx > -9000 && !seen) { seen = true; fx = px = mx; fy = py = my; follow.classList.add('on'); }
  fx += (mx - fx) * 0.22; fy += (my - fy) * 0.22;
  follow.style.transform = `translate3d(${fx}px, ${fy}px, 0)`;

  const prevPx = px;
  px += (mx - px) * 0.13; py += (my - py) * 0.13;
  const tilt = clamp((mx - prevPx) * 0.5, -12, 12);
  const w = peek.offsetWidth, h = peek.offsetHeight;
  let x = px + 36;
  if (x + w > innerWidth - 12) x = px - 36 - w;
  const y = clamp(py - h / 2, 12, innerHeight - h - 12);
  peek.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
}

function startPeek(p) {
  activeShots = p.shots; let k = 0;
  p.shots.forEach(s => { const im = new Image(); im.src = s.img; });
  peekImg.src = p.shots[0].img;
  peek.classList.add('on');
  clearInterval(peekTimer);
  if (!reduced) peekTimer = setInterval(() => { k = (k + 1) % activeShots.length; peekImg.src = activeShots[k].img; }, 800);
}
function stopPeek() { peek.classList.remove('on'); clearInterval(peekTimer); }
function hoverStillValid() {
  if (!follow.classList.contains('big')) return;
  const el = document.elementFromPoint(mx, my);
  if (!el || !el.closest('.piece[data-has-shots="true"]')) { follow.classList.remove('big'); stopPeek(); }
}
addEventListener('scroll', hoverStillValid, { passive: true });

if (fine) {
  $$('.piece').forEach(el => {
    const p = projects.find(x => x.id === el.dataset.id);
    el.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse' || !p.shots.length) return;
      follow.classList.add('big'); startPeek(p);
    });
    el.addEventListener('pointerleave', () => { follow.classList.remove('big'); stopPeek(); });
  });
}

/* ---------- hero cards: mouse parallax ---------- */
const cards = $$('.card');
const cardPos = cards.map(() => ({ x: 0, y: 0 }));
function parallax() {
  if (!heroVisible || !fine || reduced || mx < -9000) return;
  cards.forEach((c, i) => {
    const d = parseFloat(c.dataset.depth || 1);
    const tx = (mx - innerWidth / 2) * d * -0.04, ty = (my - innerHeight / 2) * d * -0.04;
    cardPos[i].x += (tx - cardPos[i].x) * 0.08; cardPos[i].y += (ty - cardPos[i].y) * 0.08;
    c.style.setProperty('--px', cardPos[i].x.toFixed(1) + 'px');
    c.style.setProperty('--py', cardPos[i].y.toFixed(1) + 'px');
  });
}

/* ---------- rose band: drifts, and speeds up while you scroll ---------- */
const mq = $('#mq');
const words = ['Flutter', 'Python', 'Flask', 'MongoDB', 'AI integration', 'n8n automation', 'Docker', 'Git'];
mq.innerHTML = [...words, ...words].map(t => `<span>${t}</span><i></i>`).join('');
let mqOff = 0, lastY = scrollY, scrollVel = 0;
function marquee() {
  const dy = Math.abs(scrollY - lastY); lastY = scrollY;
  scrollVel += (dy - scrollVel) * 0.1;
  if (reduced) return;
  const half = mq.scrollWidth / 2;
  mqOff -= 1 + scrollVel * 0.35;
  if (-mqOff >= half) mqOff += half;
  mq.style.transform = `translate3d(${mqOff}px, 0, 0)`;
}

(function loop(now) {
  animateLetters(now);
  parallax();
  marquee();
  followTick();
  requestAnimationFrame(loop);
})(performance.now());

/* ---------- invert the page when contact arrives ---------- */
new IntersectionObserver(es => {
  document.body.classList.toggle('dark', es[0].isIntersecting);
}, { rootMargin: '0px 0px -40% 0px' }).observe($('#contact'));

/* ---------- skills: draggable stickers with a little momentum ---------- */
(function stickers() {
  const board = $('#board');
  const els = $$('.sticker', board);
  const wide = innerWidth >= 800;
  const preset = [[0, 0, -3], [18, 46, 2.5], [-8, 8, -1.5], [26, 64, 3], [0, 22, -2.5], [-16, 54, 1.5]];
  const state = els.map((el, i) => {
    const [x, y, r] = preset[i];
    const s = { el, x: wide ? x : 0, y: wide ? y : 0, rot: r, vx: 0, vy: 0, raf: 0 };
    el.style.setProperty('--x', s.x + 'px');
    el.style.setProperty('--y', s.y + 'px');
    el.style.setProperty('--rot', r + 'deg');
    return s;
  });
  if (!fine || !wide) return;
  board.classList.add('can-drag');
  $('#hint').hidden = false;
  let z = 5;

  state.forEach(s => {
    let drag = false, ox = 0, oy = 0, minX, maxX, minY, maxY, lastT = 0;
    const paint = () => {
      s.el.style.setProperty('--x', s.x + 'px');
      s.el.style.setProperty('--y', s.y + 'px');
    };
    const glide = () => {
      s.x += s.vx; s.y += s.vy;
      s.vx *= 0.93; s.vy *= 0.93;
      if (s.x < minX) { s.x = minX; s.vx *= -0.5; }
      if (s.x > maxX) { s.x = maxX; s.vx *= -0.5; }
      if (s.y < minY) { s.y = minY; s.vy *= -0.5; }
      if (s.y > maxY) { s.y = maxY; s.vy *= -0.5; }
      paint();
      if (Math.abs(s.vx) + Math.abs(s.vy) > 0.15) s.raf = requestAnimationFrame(glide);
    };
    s.el.addEventListener('pointerdown', e => {
      cancelAnimationFrame(s.raf);
      drag = true; s.el.setPointerCapture(e.pointerId);
      s.el.classList.add('grab'); s.el.style.zIndex = ++z;
      ox = e.clientX - s.x; oy = e.clientY - s.y; lastT = performance.now();
      const b = board.getBoundingClientRect(), r = s.el.getBoundingClientRect();
      minX = s.x - (r.left - b.left); maxX = s.x + (b.right - r.right);
      minY = s.y - (r.top - b.top);   maxY = s.y + (b.bottom - r.bottom);
      s.el.style.setProperty('--rot', '0deg');
    });
    s.el.addEventListener('pointermove', e => {
      if (!drag) return;
      const now = performance.now(), dt = Math.max(8, now - lastT); lastT = now;
      const nx = clamp(e.clientX - ox, minX, maxX), ny = clamp(e.clientY - oy, minY, maxY);
      s.vx = (nx - s.x) / dt * 16; s.vy = (ny - s.y) / dt * 16;
      s.x = nx; s.y = ny; paint();
      s.el.style.setProperty('--rot', clamp(s.vx * 0.6, -14, 14) + 'deg');
    });
    const release = () => {
      if (!drag) return;
      drag = false; s.el.classList.remove('grab');
      s.el.style.setProperty('--rot', s.rot + 'deg');
      s.raf = requestAnimationFrame(glide);
    };
    s.el.addEventListener('pointerup', release);
    s.el.addEventListener('pointercancel', release);
  });
})();

/* ---------- contact: copy email ---------- */
$('#copyMail').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('noorfatimanaeem22@gmail.com'); b.textContent = 'Copied'; }
  catch { b.textContent = 'Select the address and copy it'; }
  setTimeout(() => { b.textContent = 'Copy email'; }, 1800);
});

/* ---------- screenshot viewer ---------- */
const viewer = $('#viewer'), stage = $('#vStage'), vDesc = $('#vDesc'), vCount = $('#vCount'), vThumbs = $('#vThumbs');
let cur = null, idx = 0, lastFocus = null;

function show(i, dir = 1, instant = false) {
  const shots = cur.shots;
  idx = (i + shots.length) % shots.length;
  const s = shots[idx];

  const img = new Image();
  img.alt = `${cur.title.join(' ')} screen ${idx + 1}`;
  img.src = s.img;
  const old = $$('img', stage);
  if (instant || reduced) {
    old.forEach(o => o.remove());
  } else {
    img.style.clipPath = dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
    img.style.transform = 'scale(1.06)';
  }
  stage.appendChild(img);
  if (!instant && !reduced) {
    void img.offsetWidth;
    img.style.clipPath = 'inset(0)';
    img.style.transform = 'scale(1)';
    setTimeout(() => old.forEach(o => o.remove()), 950);
  }

  vCount.textContent = `${idx + 1} of ${shots.length}`;
  vDesc.classList.add('swap');
  setTimeout(() => { vDesc.textContent = s.desc; vDesc.classList.remove('swap'); vDesc.scrollTop = 0; }, instant ? 0 : 160);

  $$('button', vThumbs).forEach((b, k) => b.classList.toggle('on', k === idx));
  const active = $$('button', vThumbs)[idx];
  if (active) vThumbs.scrollTo({ left: active.offsetLeft - vThumbs.clientWidth / 2 + active.offsetWidth / 2, behavior: instant ? 'auto' : 'smooth' });
}

function openViewer(p, start = 0) {
  cur = p; lastFocus = document.activeElement;
  $('#vTitle').textContent = p.title.join(' ');
  stage.innerHTML = '';
  vThumbs.innerHTML = p.shots.map((s, k) => `<button type="button" aria-label="Screen ${k + 1}"><img src="${s.img}" alt="" loading="lazy"></button>`).join('');
  $$('button', vThumbs).forEach((b, k) => b.addEventListener('click', () => show(k, k >= idx ? 1 : -1)));
  document.documentElement.classList.add('lock');
  document.body.classList.add('viewing');
  follow.classList.remove('big'); stopPeek();
  viewer.classList.add('open');
  show(start, 1, true);
  setTimeout(() => $('#vClose').focus({ preventScroll: true }), 50);
}
function closeViewer() {
  viewer.classList.remove('open');
  document.documentElement.classList.remove('lock');
  document.body.classList.remove('viewing');
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

$('#vClose').addEventListener('click', closeViewer);
$('#vNext').addEventListener('click', () => show(idx + 1, 1));
$('#vPrev').addEventListener('click', () => show(idx - 1, -1));

addEventListener('keydown', e => {
  if (!viewer.classList.contains('open')) return;
  if (e.key === 'Escape') closeViewer();
  else if (e.key === 'ArrowRight') show(idx + 1, 1);
  else if (e.key === 'ArrowLeft') show(idx - 1, -1);
  else if (e.key === 'Tab') {
    const f = $$('button', viewer).filter(b => b.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* swipe on the stage */
(function swipe() {
  let sx = null;
  stage.addEventListener('pointerdown', e => { sx = e.clientX; });
  stage.addEventListener('pointerup', e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
})();

/* open from a project row (anywhere except the repo link) */
$$('.piece').forEach(el => {
  const p = projects.find(x => x.id === el.dataset.id);
  if (!p.shots.length) return;
  el.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    openViewer(p, 0);
  });
});
