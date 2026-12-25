'use strict';
/* Router and pages */
(() => {
  const view = $('#view'), nav = $('#nav');
  const ORDER = ['market', 'reverse', 'hood'];
  const SOON = [
    ['💘', ['Eşleşme Uygulaması', 'The Dating App'], ['Beğeniler neden az kişide toplanır?', 'Why do likes pile up on a few people?']],
    ['📄', ['Aynı CV, Farklı İsim', 'Same CV, Different Name'], ['İsim değişince puanın değişir mi?', 'Does your score change with the name?']],
    ['📏', ['Çoğunluk Baskısı', 'Majority Pressure'], ['Herkes yanlış derse sen ne dersin?', 'What do you say if everyone is wrong?']],
    ['🪙', ['Ortak Kasa', 'The Common Pot'], ['İşbirliği ne zaman çöker?', 'When does cooperation collapse?']],
    ['📣', ['Yankı Odası', 'The Echo Chamber'], ['Algoritma görüşleri nasıl uzaklaştırır?', 'How does an algorithm drive views apart?']]
  ];
  const TABS = [
    ['home', ['Deneyler', 'Experiments'], 'M9 2h6a1 1 0 0 1 0 2v5.2l5.3 9.2A2.4 2.4 0 0 1 18.200 22H5.800a2.400 2.400 0 0 1-2.100-3.600L9 9.200V4a1 1 0 0 1 0-2z'],
    ['articles', ['Makaleler', 'Articles'], 'M5 3h9l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm2 7v2h8v-2zm0 4v2h8v-2z'],
    ['me', ['Ben', 'Me'], 'M12 3a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9zm0 11c4.500 0 8 2.300 8 5.500 0 .900-.700 1.500-1.500 1.500h-13c-.800 0-1.500-.600-1.500-1.500C4 16.300 7.500 14 12 14z']
  ];

  const drawNav = tab => {
    nav.innerHTML = `<a class="nav-brand" href="#/home">Carmen<small lang="en">Articles</small></a>` + TABS.map(t =>
      `<a class="tab ${t[0] === tab ? 'active' : ''}" href="#/${t[0]}" ${t[0] === tab ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${t[2]}"/></svg><span>${T(t[1])}</span></a>`).join('');
  };
  const back = (href, title) => `<div class="back"><a class="iconbtn" href="${href}" aria-label="${T(['Geri', 'Back'])}">←</a><h1 class="h-title">${title}</h1></div>`;

  const home = () => {
    const res = CA.store.get('results', {});
    view.innerHTML = `<div class="top"><div class="brand">Carmen<small lang="en">Articles</small></div></div>
      <h1 class="h-title" style="margin-bottom:14px">${T(['Tahmin et, dene, sonra nedenini oku', 'Predict, try it, then read why'])}</h1>
      <div class="exps">${ORDER.map(id => { const e = CA.exps[id]; return `<a class="exp ${id}" href="#/exp/${id}"><b>${T(e.title)}</b><p>${T(e.desc)}</p><span class="go">${res[id] ? '✓ ' + T(['Yaptın, tekrar dene', 'Done, try again']) : T(['Deneye başla', 'Start']) + ' →'}</span><span class="art" aria-hidden="true">${e.em}</span></a>`; }).join('')}</div>
      <h2 class="sec-title">${T(['Makaleler', 'Articles'])}</h2>${CA.articleRows(['scarce', 'object', 'schelling'].map(id => CA.articles.find(a => a.id === id)))}
      <h2 class="sec-title">${T(['Sıradaki deneyler', 'Coming next'])}</h2><div class="soon">${SOON.map(s => `<div><b>${s[0]} ${T(s[1])}</b><span class="muted">${T(s[2])}</span></div>`).join('')}</div>`;
  };
  const articles = () => {
    view.innerHTML = `<h1 class="h-title">${T(['Makaleler', 'Articles'])}</h1>` + ORDER.map(id =>
      `<h2 class="sec-title">${CA.exps[id].em} ${T(CA.exps[id].title)}</h2>${CA.articleRows(CA.articles.filter(a => a.exp === id))}`).join('');
  };
  const article = id => {
    const a = CA.articles.find(x => x.id === id);
    if (!a) return location.replace('#/articles');
    view.classList.add('narrow');
    view.innerHTML = `<div class="back"><a class="iconbtn" href="#/articles" aria-label="${T(['Geri', 'Back'])}">←</a></div><article class="card read">${CA.articleHTML(a)}</article>
      <div class="btn-row" style="margin-top:14px"><a class="btn primary" href="#/exp/${a.exp}">${T(['Deneyi aç', 'Open the experiment'])}: ${T(CA.exps[a.exp].title)}</a></div>`;
    CA.markRead(id);
  };
  const exp = id => {
    const e = CA.exps[id];
    if (!e) return location.replace('#/home');
    view.classList.toggle('narrow', !!e.narrow);
    view.innerHTML = back('#/home', T(e.title)) + '<div id="host"></div>';
    e.render($('#host', view));
  };
  const me = () => {
    const res = CA.store.get('results', {}), read = CA.store.get('read', []).length, theme = CA.store.get('theme', 'light');
    const seg = (name, cur, list) => `<div class="seg" data-seg="${name}">${list.map(o => `<button data-v="${o[0]}" class="${o[0] === cur ? 'on' : ''}" aria-pressed="${o[0] === cur}">${T(o[1])}</button>`).join('')}</div>`;
    view.classList.add('narrow');
    view.innerHTML = `<h1 class="h-title" style="margin-bottom:12px">${T(['Ben', 'Me'])}</h1>
      <div class="card tiles"><div class="tile"><span>${T(['Bitirilen deney', 'Experiments done'])}</span><b>${Object.keys(res).length} / ${ORDER.length}</b></div>
        <div class="tile"><span>${T(['Tutan tahmin', 'Correct predictions'])}</span><b>${Object.values(res).filter(r => r.right).length}</b></div>
        <div class="tile"><span>${T(['Okunan makale', 'Articles read'])}</span><b>${read} / ${CA.articles.length}</b></div></div>
      <div class="card"><h2>${T(['Ayarlar', 'Settings'])}</h2>
        <div class="set-row"><span>${T(['Dil', 'Language'])}</span>${seg('lang', CA.lang, [['tr', 'Türkçe'], ['en', 'English']])}</div>
        <div class="set-row"><span>${T(['Tema', 'Theme'])}</span>${seg('theme', theme, [['light', ['Açık', 'Light']], ['dark', ['Koyu', 'Dark']], ['auto', ['Sistem', 'System']]])}</div></div>
      <div class="card"><h2>${T(['Verilerin', 'Your data'])}</h2><p class="muted small" style="margin-bottom:12px">${T(['Sonuçların yalnızca bu cihazda durur, hiçbir yere gönderilmez.', 'Your results stay on this device and are not sent anywhere.'])}</p>
        <button class="btn ghost" id="wipe">${T(['Sonuçları ve ayarları sil', 'Delete results and settings'])}</button></div>`;
    $$('.seg button', view).forEach(b => b.onclick = () => {
      const k = b.parentNode.dataset.seg; CA.store.set(k, b.dataset.v);
      if (k === 'lang') CA.lang = b.dataset.v; else applyTheme();
      route();
    });
    $('#wipe', view).onclick = () => {
      if (confirm(T(['Bütün sonuçların ve ayarların silinsin mi?', 'Delete all your results and settings?']))) { CA.store.clear(); location.reload(); }
    };
  };
  const applyTheme = () => {
    const t = CA.store.get('theme', 'light');
    document.documentElement.setAttribute('data-theme', t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');
  };

  let last = null;
  const route = () => {
    CA.cleanups.splice(0).forEach(f => f());
    const [page, id] = (location.hash.replace(/^#\//, '') || 'home').split('/');
    document.documentElement.lang = CA.lang;
    view.classList.remove('narrow');
    drawNav({ exp: 'home', article: 'articles' }[page] || page);
    ({ home, articles, article, exp, me }[page] || home)(id);
    if (last !== null && last !== location.hash) { window.scrollTo(0, 0); view.focus({ preventScroll: true }); }
    last = location.hash;
  };
  window.addEventListener('hashchange', route);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
  route();
  setTimeout(() => $('#splash').classList.add('hide'), 900);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
