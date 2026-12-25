'use strict';
/* Shared helpers: storage, language, DOM, charts, article sheet */
const CA = window.CA = { exps: {}, cleanups: [] };

CA.store = {
  get(k, d) { try { const v = localStorage.getItem('carmen-articles:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('carmen-articles:' + k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } },
  clear() { try { Object.keys(localStorage).filter(k => k.startsWith('carmen-articles:')).forEach(k => localStorage.removeItem(k)); } catch (e) { /* blocked */ } }
};
CA.lang = CA.store.get('lang', /^tr/i.test(navigator.language || '') ? 'tr' : 'en');

// Texts are written as [turkish, english]
const T = p => Array.isArray(p) ? p[CA.lang === 'tr' ? 0 : 1] : p;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const num = n => Math.round(n).toLocaleString(CA.lang === 'tr' ? 'tr-TR' : 'en-US');
const pct = n => CA.lang === 'tr' ? '%' + Math.round(n) : Math.round(n) + '%';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

CA.readTime = a => Math.max(1, Math.round(T(a.body).join(' ').split(/\s+/).length / 180));
CA.markRead = id => { const r = CA.store.get('read', []); if (!r.includes(id)) CA.store.set('read', [...r, id]); };
CA.saveResult = (id, data) => { const r = CA.store.get('results', {}); r[id] = data; CA.store.set('results', r); };

CA.articleHTML = a => `
  <span class="chip">${T(CA.exps[a.exp].title)} · ${CA.readTime(a)} ${T(['dk', 'min'])}</span>
  <h1>${T(a.title)}</h1>
  <div class="key">${T(a.key)}</div>
  ${T(a.body).map(p => `<p>${p}</p>`).join('')}
  <h3>${T(['Kaynaklar', 'Sources'])}</h3>
  <ul>${a.src.map(s => `<li>${s[0]}${s[1] ? ` <a href="https://doi.org/${s[1]}" target="_blank" rel="noopener">doi.org/${s[1]}</a>` : ''}</li>`).join('')}</ul>`;

// Opens over a running simulation, which keeps going underneath
CA.openSheet = id => {
  const a = CA.articles.find(x => x.id === id);
  const last = document.activeElement;
  const w = document.createElement('div');
  w.className = 'sheet-wrap';
  w.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${T(a.title)}">
    <div class="sheet-head"><b>${a.em} ${T(['Makale', 'Article'])}</b><button class="iconbtn" aria-label="${T(['Kapat', 'Close'])}">✕</button></div>
    <div class="read">${CA.articleHTML(a)}</div></div>`;
  const close = () => { w.remove(); document.removeEventListener('keydown', key); if (last && last.isConnected) last.focus(); };
  const key = e => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const f = $$('button, a', w), i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  };
  w.onclick = e => { if (e.target === w || e.target.closest('.iconbtn')) close(); };
  document.addEventListener('keydown', key);
  document.body.appendChild(w);
  CA.cleanups.push(close);
  $('.iconbtn', w).focus();
  CA.markRead(id);
};

CA.articleRows = list => `<div class="arts">${list.map(a => `
  <a class="art-row" href="#/article/${a.id}"><span class="em">${a.em}</span><div><b>${T(a.title)}</b>
  <span>${T(CA.exps[a.exp].title)} · ${CA.readTime(a)} ${T(['dk', 'min'])}${CA.store.get('read', []).includes(a.id) ? ' · ✓ ' + T(['okundu', 'read']) : ''}</span></div></a>`).join('')}</div>`;

// "What you are seeing now" card: changes with the state of the simulation
CA.liveCard = host => {
  let cur = null;
  host.innerHTML = '<button class="card live"></button>';
  const b = host.firstChild;
  return (key, id, text) => {
    if (key === cur) return;
    cur = key;
    const a = CA.articles.find(x => x.id === id);
    b.innerHTML = `<span class="em">${a.em}</span><span><small>${T(['Şu an gördüğün', 'What you are seeing'])}</small><p>${T(text)}</p><u>${T(['Makaleyi oku', 'Read the article'])}: ${T(a.title)}</u></span>`;
    b.onclick = () => CA.openSheet(id);
  };
};

CA.predict = (host, q, options, done) => {
  host.innerHTML = `<div class="card"><span class="chip">${T(['Önce tahmin et', 'Predict first'])}</span>
    <h2 style="margin-top:10px">${T(q)}</h2>
    <div class="opts">${options.map(o => `<button class="opt" data-v="${o[0]}">${T(o[1])}</button>`).join('')}</div></div>`;
  $$('.opt', host).forEach(b => b.onclick = () => done(b.dataset.v));
};

CA.sliders = (host, defs, p, change) => {
  host.innerHTML = defs.map(d => `<div class="ctl"><label for="s-${d.k}"><span>${T(d.t)}</span><output id="o-${d.k}"></output></label>
    <input type="range" id="s-${d.k}" min="${d.min}" max="${d.max}" step="${d.step || 1}"></div>`).join('');
  const sync = () => defs.forEach(d => { $('#s-' + d.k, host).value = p[d.k]; $('#o-' + d.k, host).textContent = pct(p[d.k]); });
  defs.forEach(d => $('#s-' + d.k, host).oninput = e => { p[d.k] = +e.target.value; sync(); change(d.k); });
  sync();
  return sync;
};

/* Line chart with crosshair, tooltip and table view. series: [{name, color, data}] */
CA.lineChart = (host, opt) => {
  host.innerHTML = `<div class="chart"></div><details class="tbl"><summary>${T(['Tablo olarak göster', 'Show as table'])}</summary><div></div></details>`;
  const box = $('.chart', host), det = $('details', host);
  let series = [], hover = null, geo = null;
  const H = 190, L = 44, R = 12, TOP = 12, B = 26;
  const draw = () => {
    const W = Math.max(240, box.clientWidth), n = Math.max(opt.minX || 1, ...series.map(s => s.data.length - 1));
    const raw = opt.max || Math.max(1, ...series.flatMap(s => s.data)) * 1.08;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const max = opt.max || [1, 1.5, 2, 3, 4, 5, 8, 10].map(k => k * mag).find(v => v >= raw);
    const x = i => L + (W - L - R) * i / n, y = v => TOP + (H - TOP - B) * (1 - v / max);
    geo = { W, n, x };
    const ticks = [0, .5, 1].map(f => f * max);
    let s = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${T(opt.label)}">`;
    s += ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)"/><text x="${L - 6}" y="${y(t) + 4}" text-anchor="end">${opt.fmt(t)}</text>`).join('');
    s += `<text x="${L}" y="${H - 5}">0</text><text x="${W - R}" y="${H - 5}" text-anchor="end">${n} ${T(opt.unit)}</text>`;
    series.forEach(q => {
      if (!q.data.length) return;
      s += `<polyline fill="none" stroke="${q.color}" stroke-width="2" stroke-linejoin="round" points="${q.data.map((v, i) => x(i).toFixed(1) + ',' + y(Math.min(v, max)).toFixed(1)).join(' ')}"/>`;
      const e = q.data.length - 1;
      s += `<circle cx="${x(e)}" cy="${y(Math.min(q.data[e], max))}" r="4" fill="${q.color}" stroke="var(--card)" stroke-width="2"/>`;
    });
    let tip = '';
    if (hover !== null) {
      const i = Math.min(hover, Math.max(...series.map(q => q.data.length - 1)));
      s += `<line x1="${x(i)}" x2="${x(i)}" y1="${TOP}" y2="${H - B}" stroke="var(--muted)"/>`;
      tip = `<div class="tip" style="${x(i) > W / 2 ? `right:${W - x(i) + 8}px` : `left:${x(i) + 8}px`}">${i}. ${T(opt.unit)}${series.map(q => `<br>${T(q.name)}: <b>${opt.fmt(q.data[i] || 0)}</b>`).join('')}</div>`;
    }
    box.innerHTML = s + '</svg>' + tip + (series.length > 1 ? `<div class="legend">${series.map(q => `<span><i style="--k:${q.color}"></i>${T(q.name)}</span>`).join('')}</div>` : '');
  };
  const table = () => {
    if (!det.open || !series.length) return;
    $('div', det).innerHTML = `<table><tr><th>${T(opt.unit)}</th>${series.map(q => `<th>${T(q.name)}</th>`).join('')}</tr>${series[0].data.map((_, i) => `<tr><td>${i}</td>${series.map(q => `<td>${opt.fmt(q.data[i])}</td>`).join('')}</tr>`).join('')}</table>`;
  };
  box.onpointermove = e => {
    const r = box.getBoundingClientRect();
    hover = clamp(Math.round((e.clientX - r.left - L) / (geo.W - L - R) * geo.n), 0, geo.n);
    draw();
  };
  box.onpointerleave = () => { hover = null; draw(); };
  det.ontoggle = table;
  window.addEventListener('resize', draw);
  CA.cleanups.push(() => window.removeEventListener('resize', draw));
  return s => { series = s; draw(); table(); };
};

// Play / pause loop that stops when leaving the page
CA.loop = (ms, tick) => {
  let id = null;
  const stop = () => { clearInterval(id); id = null; };
  CA.cleanups.push(stop);
  return { start() { stop(); id = setInterval(tick, ms); }, stop, get on() { return id !== null; } };
};
