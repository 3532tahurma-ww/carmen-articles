'use strict';
/* Ters Dünya: men are the ones judged by their looks. {a|b} = reversed world | mirror */
(() => {
  const SCENES = [
    { em: '📰', art: 'object', t: ['Sabah haberleri', 'Morning news'],
      x: ['Adın Deniz. Kahveni içerken bir başlık görüyorsun: “{Erkek|Kadın} CEO lacivert kıyafetiyle göz kamaştırdı.” Altında üç fotoğraf var. Şirketin rekor kârı dördüncü paragrafta geçiyor.',
        'Your name is Deniz. Over coffee you see a headline: “{Male|Female} CEO dazzles in navy outfit.” Three photos follow. The company’s record profit comes up in paragraph four.'],
      c: [[['Habere yorum yaz: “Peki şirket?”', 'Comment: “And the company?”'], ['İlk yanıt: “Ne var, iltifat etmişler. Biraz rahatla.”', 'First reply: “It’s a compliment. Relax.”']],
        [['Kaydırıp geç', 'Scroll past'], ['Sıradaki haber: “Kırk yaşında ama hiç göstermeyen 10 {adam|kadın}.”', 'Next story: “10 {men|women} who are forty and don’t look it.”']]] },
    { em: '💼', art: 'cv', t: ['İş görüşmesi', 'The job interview'],
      x: ['İlk soru: “{Baba|Anne} olmayı düşünüyor musun? Malum, {babaların|annelerin} aklı evde kalıyor.” Senden önce çıkan {kadın|erkek} adaya son projesi sorulmuştu.',
        'First question: “Are you planning to become a {father|mother}? You know how it is, {fathers|mothers} have their minds at home.” The {woman|man} interviewed before you was asked about {her|his} last project.'],
      c: [[['“Bu soru işle ilgili değil.”', '“That has nothing to do with the job.”'], ['Formda bir not görüyorsun: “Yetkin ama biraz sert.”', 'You glimpse a note on the form: “Competent, but a bit harsh.”']],
        [['“Hayır, düşünmüyorum.”', '“No, I’m not.”'], ['Gülümsüyorlar: “Şimdi öyle dersin tabii.”', 'They smile: “That’s what you say now.”']]] },
    { em: '🪧', art: 'men', t: ['Durakta reklam', 'The ad at the bus stop'],
      x: ['Dev bir matkap reklamı. Matkabın yanında, elinde hiçbir alet olmayan, gülümseyen kusursuz bir {adam|kadın} duruyor. Slogan: “İkisi de göz alıcı.”',
        'A giant ad for a power drill. Next to the drill stands a flawless smiling {man|woman}, holding no tool at all. The slogan: “Both easy on the eyes.”'],
      c: [[['Camdaki yansımana bak', 'Look at your reflection'], ['Omuzlarını dikleştirdiğini fark ediyorsun. Reklam matkap satıyordu.', 'You notice you have straightened your shoulders. The ad was selling a drill.']],
        [['Yanındakine reklamı sor', 'Ask the person next to you about it'], ['“Reklam işte. {Erkek|Kadın} koymasalar kim bakar?”', '“It’s just an ad. Who’d look without a {man|woman} in it?”']]] },
    { em: '📊', art: 'cv', t: ['Toplantı', 'The meeting'],
      x: ['Bir fikir söylüyorsun, ses yok. On dakika sonra {Ayşe Hanım|Ahmet Bey} aynı fikri söylüyor: “Harika!” Sonra sana dönüyorlar: “Bugün çok şıksın {Deniz Bey|Deniz Hanım}, biraz da gülümse.”',
        'You suggest an idea and nobody reacts. Ten minutes later {Sarah|David} says the same thing: “Brilliant!” Then they turn to you: “You look great today, {Mr|Ms} Deniz. Now give us a smile.”'],
      c: [[['“Bunu az önce ben söyledim.”', '“I said that ten minutes ago.”'], ['Kısa bir sessizlik. Biri fısıldıyor: “{Erkekler|Kadınlar} da her şeyi üstüne alınıyor.”', 'A short silence. Someone whispers: “{Men|Women} take everything so personally.”']],
        [['Sus, not al', 'Stay quiet, take notes'], ['Tutanakta fikir {Ayşe Hanım’ın|Ahmet Bey’in} adıyla yazılı.', 'In the minutes, the idea is under {Sarah’s|David’s} name.']]] },
    { em: '🌙', art: 'object', t: ['Eve dönüş', 'Walking home'],
      x: ['Hava kararmış. Karşı kaldırımdaki bir grup {kadın|erkek} sesleniyor: “Nereye böyle {yakışıklı|güzelim}? Bir gülümse!” Anahtarını avucuna alıyorsun.',
        'It is dark. A group of {women|men} calls from across the street: “Where to, {handsome|beautiful}? Give us a smile!” You close your hand around your keys.'],
      c: [[['Telefonda konuşuyormuş gibi yap', 'Pretend to be on the phone'], ['Eve varıyorsun. Arkadaşına “Vardım” yazıyorsun, o da bekliyormuş.', 'You get home. You text a friend “I’m in.” They had been waiting for it.']],
        [['“Rahatsız etmeyin.”', '“Leave me alone.”'], ['“Aman, iltifat da edilmiyor!” Yolun kalanını daha hızlı yürüyorsun.', '“Wow, can’t even pay a compliment!” You walk the rest of the way faster.']]] },
    { em: '🍲', art: 'men', t: ['Aile yemeği', 'Family dinner'],
      x: ['Teyzen tabağına bakıyor: “Kariyer iyi güzel de {oğlum|kızım}, yaşın geçiyor. Hem kilo da almışsın, {hangi kadın|hangi erkek} beğenir?” {Kız|Erkek} kardeşine ise terfisi soruluyor.',
        'Your aunt eyes your plate: “A career is nice, {son|dear girl}, but you’re not getting younger. And you’ve put on weight. What {woman|man} will want you?” Your {sister|brother} is asked about {her|his} promotion.'],
      c: [[['“Ben de terfi aldım.”', '“I got promoted too.”'], ['“Aferin. Yalnız çok başarılı {erkek|kadın} da {kadınları|erkekleri} korkutur.”', '“Good for you. But a very successful {man|woman} scares {women|men} off.”']],
        [['Tabağını bırak', 'Put your fork down'], ['Teyzen memnun: “Hah, irade işte.”', 'Your aunt is pleased: “See? Willpower.”']]] }
  ];
  const world = (txt, mirror) => T(txt).replace(/\{([^|}]*)\|([^}]*)\}/g, (_, a, b) => mirror ? b : a);

  const OPT = [
    ['less', ['Ters dünya daha tuhaf gelecek', 'The reversed world will feel stranger']],
    ['same', ['İkisi aynı gelecek', 'Both will feel the same']],
    ['more', ['Ters dünya daha normal gelecek', 'The reversed world will feel more normal']]
  ];

  const render = host => {
    let i = 0, guess;
    const rev = [], mir = [];
    const scene = mirror => {
      const s = SCENES[i];
      host.innerHTML = `<div class="prog"><i style="width:${(i * 2 + (mirror ? 1 : 0)) / (SCENES.length * 2) * 100}%"></i></div>
        <div class="scene ${mirror ? 'mirror' : ''}"><span class="tag">${mirror ? '🪞 ' + T(['Ayna', 'Mirror']) : '🙃 ' + T(['Ters dünya', 'Reversed world'])}</span>
          <div class="em">${s.em}</div><h2>${T(s.t)}</h2><p>${world(s.x, mirror)}</p></div><div id="next" aria-live="polite" style="margin-top:12px"></div>`;
      const next = $('#next', host);
      const rate = extra => {
        next.innerHTML = `${extra || ''}<div class="card" style="margin-top:12px"><h2>${mirror ? T(['Aynı sahne, cinsiyetler değişti. Bu sana ne kadar olağan geldi?', 'Same scene, genders swapped. How ordinary did this feel?']) : T(['Bu sahne sana ne kadar olağan geldi?', 'How ordinary did this scene feel?'])}</h2>
          <div class="scale">${[1, 2, 3, 4, 5].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div><div class="ends"><span>${T(['Çok tuhaf', 'Very strange'])}</span><span>${T(['Her gün olur', 'Happens daily'])}</span></div></div>`;
        $$('.scale button', next).forEach(b => b.onclick = () => {
          (mirror ? mir : rev)[i] = +b.dataset.n;
          if (!mirror) return scene(true);
          i++;
          if (i < SCENES.length) scene(false); else result();
          window.scrollTo(0, 0);
        });
      };
      if (mirror) {
        rate();
        next.insertAdjacentHTML('beforeend', '<div id="live" style="margin-top:12px"></div>');
        const a = CA.articles.find(x => x.id === s.art);
        CA.liveCard($('#live', next))(i, s.art, a.key);
      } else {
        next.innerHTML = `<div class="card"><h2>${T(['Ne yaparsın?', 'What do you do?'])}</h2><div class="opts">${s.c.map((c, k) => `<button class="opt" data-k="${k}">${world(c[0], false)}</button>`).join('')}</div></div>`;
        $$('.opt', next).forEach(b => b.onclick = () => rate(`<div class="react">${world(s.c[+b.dataset.k][1], false)}</div>`));
      }
    };
    const result = () => {
      const avg = a => a.reduce((x, y) => x + y, 0) / a.length, R = avg(rev), M = avg(mir), d = M - R;
      const real = d >= .5 ? 'less' : d <= -.5 ? 'more' : 'same', f = n => n.toLocaleString(CA.lang === 'tr' ? 'tr-TR' : 'en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      CA.saveResult('reverse', { guess, right: guess === real, R, M });
      const msg = {
        less: ['Aynı cümleler, kadınlara söylendiğinde sana daha olağan geldi. Aradaki fark sahnelerden değil, alışkanlıktan geliyor olabilir.', 'The same sentences felt more ordinary when aimed at women. The gap may come from habit, not from the scenes.'],
        same: ['İki dünyaya da yakın puan verdin. Bu, sahneleri eşit derecede olağan ya da eşit derecede tuhaf bulduğun anlamına gelir.', 'You scored both worlds about the same. You found the scenes equally ordinary, or equally strange.'],
        more: ['Aynı cümleler, erkeklere söylendiğinde sana daha olağan geldi. Bu daha az beklenen bir sonuç. Hangi sahnelerin bunu yarattığına bak.', 'The same sentences felt more ordinary when aimed at men. That is a less expected result. See which scenes drove it.']
      }[real];
      const bar = (v, c) => `<div class="track left slim" style="margin-top:3px"><i style="left:0;width:${v / 5 * 100}%;background:var(--c-${c});border-radius:0 4px 4px 0"></i></div>`;
      host.innerHTML = `<div class="card"><h2>${T(['Aynandaki fark', 'The gap in your mirror'])}</h2>
          <div class="tiles" style="margin:10px 0"><div class="tile"><span>${T(['Ters dünya', 'Reversed world'])}</span><b>${f(R)} / 5</b></div><div class="tile"><span>${T(['Ayna', 'Mirror'])}</span><b>${f(M)} / 5</b></div></div>
          <p>${T(msg)}</p><p style="margin-top:8px"><b>${guess === real ? '✓ ' + T(['Tahminin tuttu.', 'Your prediction was right.']) : '✕ ' + T(['Tahminin tutmadı.', 'Your prediction was off.'])}</b> ${T(['Demiştin ki:', 'You said:'])} ${T(OPT.find(o => o[0] === guess)[1])}.</p></div>
        <div class="card"><h2>${T(['Sahne sahne', 'Scene by scene'])}</h2><p class="small muted">${T(['Yüksek puan, daha olağan demek.', 'A higher score means more ordinary.'])}</p>
          <div class="legend"><span><i style="--k:var(--c-a)"></i>${T(['Ters dünya (üst çubuk)', 'Reversed world (top bar)'])}</span><span><i style="--k:var(--c-b)"></i>${T(['Ayna (alt çubuk)', 'Mirror (bottom bar)'])}</span></div>
          ${SCENES.map((s, k) => `<div class="hbar"><div class="t"><span>${s.em} ${T(s.t)}</span><b>${rev[k]} → ${mir[k]}</b></div>${bar(rev[k], 'a')}${bar(mir[k], 'b')}</div>`).join('')}</div>
        <div class="card small"><h2>${T(['Bu deney neyi ölçemez?', 'What can this not measure?'])}</h2><p class="muted">${T(['Ayna hep ikinci sırada geldi, yani sahneyi zaten biliyordun. Amacı da tahmin edebilirdin. Sonuç bir teşhis değil, üzerine düşünmek için bir ipucu.', 'The mirror always came second, so you already knew the scene. You could also guess the point. This is a prompt to think, not a diagnosis.'])}</p></div>
        <h2 class="sec-title">${T(['Şimdi oku', 'Read next'])}</h2>${CA.articleRows(CA.articles.filter(a => a.exp === 'reverse'))}
        <div class="btn-row" style="margin-top:14px"><button class="btn primary" id="again">↺ ${T(['Baştan oyna', 'Play again'])}</button></div>`;
      $('#again', host).onclick = () => { render(host); window.scrollTo(0, 0); };
    };
    CA.predict(host, ['Erkeklerin görünüşüyle değerlendirildiği bir dünyada bir gün geçireceksin. Her sahneyi sonra cinsiyetleri değişmiş hâliyle bir daha göreceksin. Sence nasıl gelecek?', 'You will spend a day in a world where men are judged by their looks. After each scene you will see it again with the genders swapped. How will it feel?'], OPT, g => { guess = g; scene(false); });
  };

  CA.exps.reverse = {
    title: ['Ters Dünya', 'The Reversed World'], em: '🪞',
    desc: ['Erkeklerin görünüşüyle yargılandığı bir dünyada bir gün geçir.', 'Spend a day in a world where men are judged by their looks.'],
    render, narrow: true, model: { SCENES, world }
  };
})();
