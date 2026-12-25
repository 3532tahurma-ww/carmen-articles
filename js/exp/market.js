'use strict';
/* Talep Pazarı: who earns when one side is wanted more than the other */
(() => {
  const N = 10000, PRICE = 40, BASE_COST = 60, MONTHS = 60;
  const DEF = { women: 50, dM: 70, dW: 40, spend: 40, stigma: 40, fee: 20, show: 60 };

  const init = () => ({ m: 0, cW: 5, cM: 5, avg: 0, paid: 0 });
  const flow = p => {
    const nW = N * p.women / 100, nM = N - nW, wantM = nM * p.dM / 100, wantW = nW * p.dW / 100, gap = wantM - wantW;
    return { nW, nM, wantM, wantW, side: Math.abs(gap) < 1 ? null : gap > 0 ? 'W' : 'M', unmet: Math.abs(gap) };
  };
  const costOf = p => BASE_COST * (1 + 3 * p.stigma / 100);

  // One month. Entry follows average income against cost; paid demand grows as earners become visible.
  const step = (s, p) => {
    const f = flow(p), cost = costOf(p), out = { m: s.m + 1, avg: 0, paid: 0 };
    ['W', 'M'].forEach(side => {
      const c = s['c' + side], paid = f.side === side ? f.unmet * p.spend / 100 * c / (c + 30) : 0;
      const avg = paid * PRICE * (1 - p.fee / 100) / c;
      out['c' + side] = clamp(c * (1 + clamp(.25 * (avg / cost - 1), -.25, .35)), 1, f['n' + side] / 2);
      if (f.side === side) { out.avg = avg; out.paid = paid; }
    });
    return out;
  };

  // Splits income between ranks by a power law; "show" is how strongly the platform promotes the popular
  const split = (s, p) => {
    const side = flow(p).side, n = side ? Math.round(s['c' + side]) : 0;
    const gross = s.paid * PRICE, fee = gross * p.fee / 100, net = gross - fee, cost = costOf(p);
    if (n < 10) return { side, n, fee, top: 0, rest: 0, share: 0, below: 0, winner: 'none' };
    const w = Array.from({ length: n }, (_, i) => Math.pow(i + 1, -1.4 * p.show / 100)), H = w.reduce((a, b) => a + b, 0);
    const k = Math.round(n / 10), share = w.slice(0, k).reduce((a, b) => a + b, 0) / H;
    const r = { side, n, fee, share, top: net * share - cost * k, rest: net * (1 - share) - cost * (n - k), below: w.filter(x => net * x / H < cost).length / n };
    r.winner = ['fee', 'top', 'rest'].sort((a, b) => r[b] - r[a])[0];
    return r;
  };
  const run = (p, months) => { let s = init(); for (let i = 0; i < (months || MONTHS); i++) s = step(s, p); return split(s, p); };

  const GROUPS = {
    top: ['En popüler %10', 'The most popular 10%'],
    rest: ['Kazanmaya çalışan diğer %90', 'The other 90% trying to earn'],
    fee: ['Platform', 'The platform'],
    none: ['Hiç kimse, pazar oluşmaz', 'Nobody, no market forms']
  };
  const WHO = { W: ['Kadınlar', 'Women'], M: ['Erkekler', 'Men'] };
  const PRESETS = [
    [['Başlangıç', 'Default'], {}],
    [['Erkek fazla', 'More men'], { women: 38, dM: 60, dW: 60 }],
    [['Kadın fazla', 'More women'], { women: 62, dM: 60, dW: 60 }],
    [['Talep dengede', 'Balanced'], { dM: 55, dW: 55 }],
    [['Yüksek komisyon', 'High commission'], { fee: 50 }]
  ];
  const MAIN = [
    { k: 'women', t: ['Nüfusta kadın oranı', 'Share of women'], min: 30, max: 70 },
    { k: 'dM', t: ['Erkeklerin ilgi düzeyi', "Men's interest"], min: 0, max: 100 },
    { k: 'dW', t: ['Kadınların ilgi düzeyi', "Women's interest"], min: 0, max: 100 },
    { k: 'spend', t: ['Karşılıksız kalanlardan para harcayan', 'Unmatched people who pay'], min: 0, max: 100 },
    { k: 'stigma', t: ['Bu işi yapmanın sosyal damgası', 'Social stigma of doing this'], min: 0, max: 100 },
    { k: 'fee', t: ['Platform komisyonu', 'Platform commission'], min: 0, max: 70 },
    { k: 'show', t: ['Popüleri öne çıkarma', 'Promotion of the popular'], min: 0, max: 100 }
  ];

  const render = host => {
    const p = { ...DEF };
    let s, hist, guess, preset = 0;
    const lab = g => {
      guess = g;
      host.innerHTML = `
      <div class="lab"><div class="col">
        <div class="card"><div class="crowds">${['W', 'M'].map(x => `<div class="crowd"><h3 id="h${x}"></h3><div class="dots" id="d${x}" style="--dc:var(--c-${x === 'W' ? 'a' : 'b'})"></div></div>`).join('')}</div>
          <div class="legend"><span><i class="ring"></i>${T(['ilgi aramıyor', 'not looking'])}</span><span><i class="full"></i>${T(['ilgi arıyor', 'looking'])}</span><span><i class="dia" style="--k:var(--c-c)"></i>${T(['ilgiyi paraya çeviriyor', 'earning from it'])}</span></div>
          <p class="small muted" style="margin-top:6px">${T(['Her nokta 100 kişi.', 'Each dot is 100 people.'])}</p>
          <div class="btn-row" style="margin-top:12px"><button class="btn primary" id="play"></button><button class="btn ghost" id="reset">↺ ${T(['Baştan', 'Restart'])}</button></div></div>
        <div id="live" aria-live="polite"></div>
        <div class="card tiles" id="tiles"></div>
        <div class="card"><h2>${T(['Kazanmaya çalışan kişi', 'People trying to earn'])}</h2><div id="ch1"></div></div>
        <div class="card"><h2>${T(['Kişi başı ortalama aylık gelir', 'Average monthly income per person'])}</h2><p class="small muted">${T(['Birim: jeton. Komisyon düşülmüş.', 'In tokens, after commission.'])}</p><div id="ch2"></div></div>
        <div class="card" id="profit"></div>
      </div><div class="col">
        <div class="card"><h2>${T(['Senaryolar', 'Scenarios'])}</h2><div class="presets" id="pre">${PRESETS.map((x, i) => `<button data-i="${i}">${T(x[0])}</button>`).join('')}<button id="flip">⇄ ${T(['Cinsiyetleri değiştir', 'Swap genders'])}</button></div>
          <div id="sl"></div><p class="small muted" style="margin-top:12px">${T(['Ayarları deney sürerken de değiştirebilirsin.', 'You can change these while it runs.'])}</p></div>
        <div class="card" id="verdict"></div>
        <div class="card small"><h2>${T(['Modelin varsayımları', 'What the model assumes'])}</h2><p class="muted">${T([
          '10.000 hayali kişi var ve ilgi yalnızca kadın-erkek arasında kuruluyor. Karşılık bulamayan ilginin bir kısmı para harcıyor. Ortalama gelir masrafı geçtikçe yeni kişiler giriyor. Kurallar iki cinsiyet için aynı, bu yüzden ayarlar ters çevrilince sonuç da ters döner. Bu bir bulgu değil, bizim seçimimiz. Sayılar gerçek bir ülkeyi göstermez.',
          'There are 10,000 imaginary people, and interest only runs between women and men. Some of the unmatched interest turns into spending. New people enter while average income beats the cost. The rules are the same for both genders, so swapping the settings swaps the result. That is our choice, not a finding. The numbers do not describe a real country.'])}</p></div>
      </div></div>`;
      const live = CA.liveCard($('#live', host));
      const c1 = CA.lineChart($('#ch1', host), { label: ['Kazanmaya çalışan kişi sayısı', 'People trying to earn'], fmt: num, unit: ['ay', 'months'], minX: MONTHS });
      const c2 = CA.lineChart($('#ch2', host), { label: ['Ortalama gelir', 'Average income'], fmt: num, unit: ['ay', 'months'], minX: MONTHS });
      const loop = CA.loop(180, () => { if (s.m >= MONTHS) { loop.stop(); finish(); } else { s = step(s, p); push(); } paint(); });

      const push = () => { hist.W.push(s.cW < 2 ? 0 : s.cW); hist.M.push(s.cM < 2 ? 0 : s.cM); hist.avg.push(s.avg); };
      const reset = () => { s = init(); hist = { W: [], M: [], avg: [] }; push(); hist.avg[0] = step(s, p).avg; loop.start(); paint(); };
      const finish = () => CA.saveResult('market', { guess, right: guess === run(DEF).winner });

      const paint = () => {
        const f = flow(p), r = split(s, p), done = s.m >= MONTHS;
        $('#play', host).textContent = loop.on ? '⏸ ' + T(['Duraklat', 'Pause']) : done ? '▶ ' + T(['Yeniden oynat', 'Play again']) : '▶ ' + T(['Devam', 'Continue']);
        ['W', 'M'].forEach(x => {
          const n = Math.round(f['n' + x] / 100), seek = Math.round(f['want' + x === 'wantW' ? 'wantW' : 'wantM'] / 100);
          const c = s['c' + x], earn = c < 10 ? 0 : Math.max(1, Math.round(c / 100)), box = $('#d' + x, host);
          $('#h' + x, host).textContent = `${T(WHO[x])} · ${num(n * 100)}`;
          while (box.children.length < n) box.appendChild(document.createElement('i'));
          while (box.children.length > n) box.lastChild.remove();
          [...box.children].forEach((d, i) => { d.className = i < earn ? 'earn' : i < seek + earn ? 'on' : ''; });
        });
        $('#tiles', host).innerHTML = [
          [['Ay', 'Month'], `${s.m} / ${MONTHS}`],
          [['Karşılıksız ilgi', 'Unmatched interest'], num(f.unmet)],
          [['En popüler %10’un gelir payı', 'Income share of the top 10%'], r.n < 10 ? '–' : pct(r.share * 100)],
          [['Masrafını çıkaramayan', 'Earning less than their costs'], r.n < 10 ? '–' : pct(r.below * 100)]
        ].map(x => `<div class="tile"><span>${T(x[0])}</span><b>${x[1]}</b></div>`).join('');
        c1([{ name: WHO.W, color: 'var(--c-a)', data: hist.W }, { name: WHO.M, color: 'var(--c-b)', data: hist.M }]);
        c2([{ name: ['Ortalama gelir', 'Average income'], color: 'var(--c-c)', data: hist.avg }]);

        const rows = [['top', r.top], ['rest', r.rest], ['fee', r.fee]], mx = Math.max(1, ...rows.map(x => Math.abs(x[1])));
        $('#profit', host).innerHTML = `<h2>${T(['Bu ay kim kârda?', 'Who is in profit this month?'])}</h2><p class="small muted">${T(['Kazananların geliri, bu işe ayırdıkları emek ve damganın bedeli düşülerek hesaplanır.', 'Earners are counted after the cost of their effort and of stigma.'])}</p>` +
          rows.map(([k, v]) => `<div class="hbar"><div class="t"><span>${T(GROUPS[k])}</span><b>${v > 0 ? '+' : v < 0 ? '−' : ''}${num(Math.abs(v))}</b></div><div class="track"><i style="width:${Math.abs(v) / mx * 50}%;${v < 0 ? 'right:50%;border-radius:4px 0 0 4px' : 'left:50%;border-radius:0 4px 4px 0'};background:var(--c-${v < 0 ? 'n' : 'c'})"></i></div></div>`).join('');

        if (!f.side || (r.n < 10 && s.m > 12)) live('none', 'scarce', ['İki tarafın talebi birbirini karşılıyor ya da para harcayan yok. Boşluk olmayınca kazanç da oluşmuyor.', 'Both sides meet each other’s demand, or nobody pays. With no gap there is nothing to earn.']);
        else if (s.m < 8) live('scarce' + f.side, 'scarce', f.side === 'W' ? ['Karşılıksız ilgi kadınların tarafında birikiyor. Pazarlık gücü oraya kayıyor.', 'Unmatched interest is piling up on the women’s side. Bargaining power moves there.'] : ['Karşılıksız ilgi erkeklerin tarafında birikiyor. Pazarlık gücü oraya kayıyor.', 'Unmatched interest is piling up on the men’s side. Bargaining power moves there.']);
        else if (p.fee >= 40) live('fee', 'platform', ['Komisyon yüksek. Platform hiç masraf riski almadan her ödemeden pay alıyor.', 'Commission is high. The platform takes a cut of every payment without carrying the earners’ risk.']);
        else if (s.m < 26) live('entry', 'platform', ['İlk kazananları görenler de giriyor. Kişi sayısı artarken ortalama gelir düşüyor.', 'People see the first earners and join in. The crowd grows while average income falls.']);
        else if (s.m < 46) live('star', 'stars', ['Yeni girenler azaldı. Gelirin büyük kısmı küçük bir grupta toplandı.', 'Fewer people are joining. Most of the income now sits with a small group.']);
        else live('real', 'ratio', ['Beş yıl doluyor. Peki gerçek toplumlarda cinsiyet oranı değişince ne olmuş?', 'Five years are almost up. What happened in real societies when the sex ratio shifted?']);

        const ans = run(DEF).winner, now = done && r.winner;
        $('#verdict', host).innerHTML = `<h2>${T(['Tahminin', 'Your prediction'])}</h2><p>${T(GROUPS[guess])}</p>` + (done
          ? `<p style="margin-top:8px"><b>${guess === ans ? '✓ ' + T(['Tuttu.', 'Correct.']) : '✕ ' + T(['Tutmadı.', 'Not this time.'])}</b> ${T(['Başlangıç senaryosunda en çok kâr eden:', 'Most profit in the default scenario:'])} <b>${T(GROUPS[ans])}</b>.</p><p style="margin-top:8px">${T(['Şu anki ayarlarınla:', 'With your current settings:'])} <b>${T(GROUPS[now])}</b>.</p>`
          : `<p class="muted small" style="margin-top:6px">${T(['60. ayda karşılaştıracağız.', 'We compare at month 60.'])}</p>`);
        $$('#pre button[data-i]', host).forEach(b => b.classList.toggle('on', +b.dataset.i === preset));
      };
      const sync = CA.sliders($('#sl', host), MAIN, p, () => { preset = -1; paint(); });
      $('#play', host).onclick = () => { if (s.m >= MONTHS) return reset(); loop.on ? loop.stop() : loop.start(); paint(); };
      $('#reset', host).onclick = reset;
      $$('#pre button[data-i]', host).forEach(b => b.onclick = () => { preset = +b.dataset.i; Object.assign(p, DEF, PRESETS[preset][1]); sync(); reset(); });
      $('#flip', host).onclick = () => { [p.women, p.dM, p.dW] = [100 - p.women, p.dW, p.dM]; preset = -1; sync(); reset(); };
      reset();
    };
    CA.predict(host, ['Kadın ve erkek sayısı eşit, ama erkeklerin ilgisi daha yüksek. Karşılıksız kalan ilgi paraya dönüşmeye başlıyor. Beş yıl sonra en çok kâr eden kim olur?', 'There are as many women as men, but men show more interest. The unmatched interest starts turning into money. Who makes the most profit after five years?'],
      ['top', 'rest', 'fee', 'none'].map(k => [k, GROUPS[k]]), lab);
  };

  CA.exps.market = {
    title: ['Talep Pazarı', 'The Demand Market'], em: '💸',
    desc: ['Bir taraf daha çok istenirse ilgi paraya dönüşür. Peki kim kazanır?', 'When one side is wanted more, attention turns into money. Who wins?'],
    render, model: { DEF, PRESETS, init, flow, step, split, run }
  };
})();
