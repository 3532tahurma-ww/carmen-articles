'use strict';
/* Mahalle: Schelling's segregation model */
(() => {
  const S = 30, MAX = 120;
  const DEF = { want: 30, share: 50, empty: 12, mix: 0 };

  const make = p => {
    const cells = Array.from({ length: S * S }, () => {
      if (Math.random() < p.empty / 100) return null;
      return { g: Math.random() < p.share / 100 ? 0 : 1, mix: Math.random() };
    });
    return { cells, n: 0 };
  };
  const same = (cells, i, g) => {
    const x = i % S, y = (i - x) / S;
    let a = 0, t = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if ((!dx && !dy) || x + dx < 0 || x + dx >= S || y + dy < 0 || y + dy >= S) continue;
      const c = cells[(y + dy) * S + x + dx];
      if (c) { t++; if (c.g === g) a++; }
    }
    return t ? a / t : null;
  };
  // People with a low "mix" draw also leave places where almost everyone is like them
  const unhappy = (c, r, p) => r !== null && (r < p.want / 100 || (c.mix < p.mix / 100 && r > .8));
  const stats = (w, p) => {
    let sum = 0, k = 0, u = 0, all = 0;
    w.cells.forEach((c, i) => { if (!c) return; all++; const r = same(w.cells, i, c.g); if (r !== null) { sum += r; k++; } if (unhappy(c, r, p)) u++; });
    return { sim: 100 * sum / Math.max(1, k), un: 100 * u / Math.max(1, all) };
  };
  const step = (w, p) => {
    const free = [], move = [];
    w.cells.forEach((c, i) => { if (!c) free.push(i); else if (unhappy(c, same(w.cells, i, c.g), p)) move.push(i); });
    for (let i = move.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [move[i], move[j]] = [move[j], move[i]]; }
    if (free.length) move.forEach(i => { const j = Math.floor(Math.random() * free.length), to = free[j]; w.cells[to] = w.cells[i]; w.cells[i] = null; free[j] = i; });
    w.n++;
    return move.length;
  };

  const OPT = [
    ['low', ['%30 civarı', 'About 30%']],
    ['mid', ['%50 civarı, yani karışık', 'About 50%, so mixed']],
    ['high', ['%65’in üstü, yani ayrışmış', 'Over 65%, so segregated']]
  ];
  const PRESETS = [
    [['Başlangıç', 'Default'], {}],
    [['Çok hoşgörülü', 'Very tolerant'], { want: 15 }],
    [['Yarı yarıya', 'Half and half'], { want: 50 }],
    [['Karışık sevenler', 'Mix seekers'], { mix: 60 }]
  ];
  const DEFS = [
    { k: 'want', t: ['Kendine benzeyen komşu isteği (en az)', 'Similar neighbours wanted (at least)'], min: 0, max: 75, step: 5 },
    { k: 'mix', t: ['Tek tip mahalleden kaçan kişiler', 'People who leave uniform areas'], min: 0, max: 100, step: 5 },
    { k: 'share', t: ['Mor grubun payı', 'Share of the purple group'], min: 20, max: 80, step: 5 },
    { k: 'empty', t: ['Boş ev', 'Empty homes'], min: 5, max: 40 }
  ];

  const render = host => {
    const p = { ...DEF };
    let w, hist, guess, preset = 0, settled, first = null;
    const lab = g => {
      guess = g;
      host.innerHTML = `
      <div class="lab"><div class="col">
        <div class="card"><canvas class="grid-canvas" width="600" height="600" role="img" aria-label="${T(['Mahalle haritası', 'Map of the neighbourhood'])}"></canvas>
          <div class="legend"><span><i style="--k:var(--c-a)"></i>${T(['Mor grup', 'Purple group'])}</span><span><i style="--k:var(--c-b);border-radius:50%"></i>${T(['Turkuaz grup', 'Teal group'])}</span><span>${T(['Soluk olan taşınmak istiyor', 'Faded homes want to move'])}</span></div>
          <div class="btn-row" style="margin-top:12px"><button class="btn primary" id="play"></button><button class="btn ghost" id="reset">↺ ${T(['Yeni mahalle', 'New area'])}</button></div></div>
        <div id="live" aria-live="polite"></div>
        <div class="card tiles" id="tiles"></div>
        <div class="card"><h2>${T(['Zaman içinde', 'Over time'])}</h2><div id="ch"></div></div>
      </div><div class="col">
        <div class="card"><h2>${T(['Senaryolar', 'Scenarios'])}</h2><div class="presets" id="pre">${PRESETS.map((x, i) => `<button data-i="${i}">${T(x[0])}</button>`).join('')}</div><div id="sl"></div></div>
        <div class="card" id="verdict"></div>
        <div class="card small"><h2>${T(['Modelin varsayımları', 'What the model assumes'])}</h2><p class="muted">${T([
          'Herkes yalnızca en yakın 8 komşusuna bakar, mutsuzsa rastgele bir boş eve taşınır. Gelir, kira, ayrımcılık ve devlet politikası yok. Gerçek şehirlerde bunlar çok belirleyicidir.',
          'Everyone looks only at their 8 closest neighbours and moves to a random empty home if unhappy. There is no income, rent, discrimination or public policy. In real cities those matter a lot.'])}</p></div>
      </div></div>`;
      const ctx = $('canvas', host).getContext('2d');
      const live = CA.liveCard($('#live', host));
      const ch = CA.lineChart($('#ch', host), { label: ['Benzerlik ve mutsuzluk', 'Similarity and unhappiness'], fmt: pct, unit: ['tur', 'rounds'], minX: 20, max: 100 });
      const loop = CA.loop(220, () => {
        const moved = step(w, p); push();
        if (!moved || w.n >= MAX) {
          loop.stop(); settled = true;
          if (first === null && preset === 0) { first = hist.sim[hist.sim.length - 1]; CA.saveResult('hood', { guess, right: guess === answer() }); }
        }
        paint();
      });
      const answer = () => first > 65 ? 'high' : first > 40 ? 'mid' : 'low';
      const push = () => { const s = stats(w, p); hist.sim.push(s.sim); hist.un.push(s.un); };
      const reset = () => { w = make(p); hist = { sim: [], un: [] }; settled = false; push(); loop.start(); paint(); };
      const draw = () => {
        const css = getComputedStyle(document.documentElement), col = ['--c-a', '--c-b'].map(k => css.getPropertyValue(k).trim()), z = 600 / S;
        ctx.fillStyle = css.getPropertyValue('--chip').trim(); ctx.fillRect(0, 0, 600, 600);
        w.cells.forEach((c, i) => {
          if (!c) return;
          const x = i % S * z, y = Math.floor(i / S) * z;
          ctx.globalAlpha = unhappy(c, same(w.cells, i, c.g), p) ? .4 : 1;
          ctx.fillStyle = col[c.g]; ctx.beginPath();
          if (c.g) ctx.arc(x + z / 2, y + z / 2, z / 2 - 2, 0, 7); else ctx.rect(x + 2, y + 2, z - 4, z - 4);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      };
      const paint = () => {
        const e = hist.sim.length - 1, sim = hist.sim[e], un = hist.un[e];
        draw();
        $('#play', host).textContent = loop.on ? '⏸ ' + T(['Duraklat', 'Pause']) : '▶ ' + T(['Devam', 'Continue']);
        $('#tiles', host).innerHTML = [[['Tur', 'Round'], w.n], [['İstenen en az benzerlik', 'Similarity wanted'], pct(p.want)], [['Oluşan benzerlik', 'Similarity reached'], pct(sim)], [['Taşınmak isteyen', 'Want to move'], un > 0 && un < 1 ? (CA.lang === 'tr' ? '<%1' : '<1%') : pct(un)]]
          .map(x => `<div class="tile"><span>${T(x[0])}</span><b>${x[1]}</b></div>`).join('');
        ch([{ name: ['Benzer komşu oranı', 'Similar neighbours'], color: 'var(--c-c)', data: hist.sim }, { name: ['Taşınmak isteyen', 'Want to move'], color: 'var(--c-n)', data: hist.un }]);
        if (p.mix >= 20) live('mix', 'mixed', ['Tek tip mahalleden kaçanlar var. Onlar taşındıkça harita yeniden karışıyor.', 'Some people leave uniform areas. As they move, the map mixes again.']);
        else if (!settled && w.n < 6) live('start', 'schelling', ['Kimse ayrı yaşamak istemiyor, yalnızca azınlıkta kalmaktan kaçınıyor. Kümeler yine de oluşuyor.', 'Nobody wants to live apart, they only avoid being heavily outnumbered. Clusters form anyway.']);
        else live('limit', 'limits', ['Haritanın hâli yalnızca kişisel tercihlerden doğdu. Gerçek şehirlerde başka güçler de var.', 'This map came from personal preferences alone. Real cities have other forces too.']);
        $('#verdict', host).innerHTML = `<h2>${T(['Tahminin', 'Your prediction'])}</h2><p>${T(OPT.find(o => o[0] === guess)[1])}</p>` + (first !== null
          ? `<p style="margin-top:8px"><b>${guess === answer() ? '✓ ' + T(['Tuttu.', 'Correct.']) : '✕ ' + T(['Tutmadı.', 'Not this time.'])}</b> ${T(['Herkes en az %30 isterken oluşan benzerlik:', 'With everyone wanting at least 30%, similarity reached:'])} <b>${pct(first)}</b>.</p>`
          : `<p class="muted small" style="margin-top:6px">${T(['Başlangıç senaryosu durulunca karşılaştıracağız.', 'We compare once the default scenario settles.'])}</p>`);
        $$('#pre button', host).forEach(b => b.classList.toggle('on', +b.dataset.i === preset));
      };
      const sync = CA.sliders($('#sl', host), DEFS, p, k => {
        preset = -1;
        if (k === 'share' || k === 'empty') reset(); else { settled = false; loop.start(); paint(); }
      });
      $('#play', host).onclick = () => { loop.on ? loop.stop() : loop.start(); paint(); };
      $('#reset', host).onclick = reset;
      $$('#pre button', host).forEach(b => b.onclick = () => { preset = +b.dataset.i; Object.assign(p, DEF, PRESETS[preset][1]); sync(); reset(); });
      reset();
    };
    CA.predict(host, ['İki grup karışık yaşıyor. Herkes komşularının en az %30’unun kendi grubundan olmasını istiyor, yoksa taşınıyor. Ortalık durulunca bir kişinin komşularının ortalama ne kadarı kendi grubundan olur?', 'Two groups live mixed together. Everyone wants at least 30% of their neighbours to be from their own group, or they move. Once things settle, what share of a person’s neighbours will be like them, on average?'], OPT, lab);
  };

  CA.exps.hood = {
    title: ['Mahalle', 'The Neighbourhood'], em: '🏘️',
    desc: ['Küçük bir tercih koca bir şehri ikiye bölebilir mi?', 'Can a small preference split a whole city in two?'],
    render, model: { DEF, PRESETS, make, step, stats, MAX }
  };
})();
