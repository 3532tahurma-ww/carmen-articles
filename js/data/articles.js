'use strict';
/* Makaleler. Metinler [türkçe, ingilizce]. src: [künye, DOI]. Yeni makale: buraya ekle, exp = deneyin adı */
CA.articles = [
  { id: 'scarce', exp: 'market', em: '⚖️',
    title: ['Az bulunan taraf neden güçlenir?', 'Why does the scarcer side gain power?'],
    key: ['Bir taraf daha çok aranıyorsa, seçme ve şart koyma gücü ona geçer. Bu güç cinsiyetten değil, dengesizlikten doğar.', 'When one side is sought more, it gains the power to choose and set terms. That power comes from the imbalance, not from gender.'],
    body: [[
      'Ekonomist Gary Becker 1973’te evliliği bir pazar gibi ele aldı. Ona göre eş arayanların sayısı değişince, evlilikten kimin ne kadar pay alacağı da değişir. Az bulunan tarafın seçeneği çoktur, bu yüzden daha iyi şartlar isteyebilir.',
      'Marcia Guttentag ve Paul Secord 1983’te bu fikri tarihe taşıdı. Kadınların az olduğu toplumlarda evliliğe daha çok değer verildiğini, kadınların çok olduğu yerlerde ise erkeklerin bağlanmaya daha az istekli olduğunu öne sürdüler. Bir uyarıları da vardı: Az bulunmak her zaman özgürlük getirmez. Siyasi ve ekonomik güç karşı taraftaysa, değerli görülen kişi korunan ve denetlenen birine dönüşebilir.',
      'Deneyde “kıtlık” yalnızca nüfusla ilgili değil. Sayılar eşitken bile bir tarafın ilgisi daha yüksekse aynı boşluk oluşur. Kaydırıcılarla ikisini ayrı ayrı deneyebilirsin.'
    ], [
      'In 1973 the economist Gary Becker treated marriage as a market. In his account, a change in the number of people looking for a partner changes how the gains of marriage are shared. The scarcer side has more options, so it can ask for better terms.',
      'In 1983 Marcia Guttentag and Paul Secord took the idea into history. They argued that societies short of women placed more value on marriage, while men were less willing to commit where women were plentiful. They added a warning: being scarce does not always bring freedom. If the other side holds political and economic power, a valued person can become a guarded and controlled one.',
      'In the experiment, scarcity is not only about population. Even with equal numbers, the same gap appears if one side is more interested. Try the two sliders separately.'
    ]],
    src: [['Becker, G. S. (1973). A Theory of Marriage: Part I. Journal of Political Economy.', '10.1086/260084'], ['Guttentag, M. & Secord, P. F. (1983). Too Many Women? The Sex Ratio Question. Sage.']] },

  { id: 'platform', exp: 'market', em: '🏦',
    title: ['İlgi paraya dönüşünce aracı ne kazanır?', 'What does the middleman earn when attention becomes money?'],
    key: ['Kalabalık arttıkça kişi başı gelir düşer, ama platformun payı düşmez. O, kimin kazandığına bakmadan her ödemeden kesinti yapar.', 'As the crowd grows, income per person falls, but the platform’s cut does not. It takes its share of every payment, whoever earns it.'],
    body: [[
      'Karşılık bulamayan ilgi varsa, bunu paraya çevirmek isteyenler çıkar: ücretli mesaj, abonelik, hediye. İlk girenler iyi kazanır. Bunu görenler de girer ve aynı para daha çok kişiye bölünür. Deneydeki ikinci grafiğin düşmesinin nedeni budur.',
      'Ortada bir de platform var. Jean-Charles Rochet ve Jean Tirole’ün 2003’te incelediği “iki taraflı pazar” tam olarak bu işi yapar: İki farklı grubu buluşturur. Bu pazarlarda toplam fiyat kadar, fiyatın hangi tarafa yüklendiği de önemlidir. Bir tarafı ucuza ya da bedavaya içeri alıp parayı diğer taraftan kazanmak yaygın bir yöntemdir.',
      'Deneyde komisyonu %50’ye çıkar. Kazanmaya çalışanların sayısı azalır, ama platform çok daha büyük bir pay alır. Komisyon arttıkça bir noktadan sonra pazarın kendisi de küçülür. Gerçek platformlar bu dengeyi arar.'
    ], [
      'Where interest goes unmatched, some people will try to turn it into money: paid messages, subscriptions, gifts. The first to enter earn well. Others notice and join, and the same money is divided among more people. That is why the second chart in the experiment falls.',
      'Then there is the platform. The “two-sided markets” that Jean-Charles Rochet and Jean Tirole studied in 2003 do exactly this job: they bring two different groups together. In such markets, which side carries the price matters as much as the total price. Letting one side in cheaply or for free and earning from the other is a common approach.',
      'Raise commission to 50% in the experiment. Fewer people try to earn, yet the platform takes a much larger share. Past some point, higher commission shrinks the market itself. Real platforms look for that balance.'
    ]],
    src: [['Rochet, J.-C. & Tirole, J. (2003). Platform Competition in Two-Sided Markets. Journal of the European Economic Association.', '10.1162/154247603322493212']] },

  { id: 'stars', exp: 'market', em: '🌟',
    title: ['Neden birkaç kişi neredeyse her şeyi alır?', 'Why do a few people take almost everything?'],
    key: ['Vitrindeki zenginler çoğunluğu temsil etmez. Ortalama gelir, birkaç yıldız yüzünden olduğundan yüksek görünür.', 'The rich people on display do not represent the majority. A few stars make the average look better than it is.'],
    body: [[
      'Sherwin Rosen 1981’de “süperstar ekonomisi”ni anlattı. Bir kişi aynı anda milyonlara ulaşabiliyorsa, biraz daha çok beğenilen biri çok daha fazla kazanır. Küçük farklar dev gelir farklarına dönüşür.',
      'Üstelik kazananı yalnızca yetenek belirlemez. Matthew Salganik, Peter Dodds ve Duncan Watts 2006’da yapay bir müzik pazarı kurdu ve 14 binden fazla katılımcıyı bağımsız gruplara ayırdı. İnsanlar başkalarının ne indirdiğini görünce popüler şarkılar daha da popüler oldu, ama hangi şarkının öne çıkacağını kestirmek zorlaştı. En iyiler nadiren dibe düştü, en kötüler nadiren zirveye çıktı, aradaki her şey mümkündü.',
      'Deneyde “popüleri öne çıkarma” ayarını sıfırla. Gelir eşitlenir. Sonra yükselt ve “masrafını çıkaramayan” kutusuna bak. Yeni gelenler ortalamaya bakıp giriyor, oysa çoğu ortalamanın çok altında kalıyor.'
    ], [
      'In 1981 Sherwin Rosen described “the economics of superstars”. If one person can reach millions at once, someone who is liked slightly more earns far more. Small differences turn into huge gaps in income.',
      'Talent is not the only thing that picks the winner. In 2006 Matthew Salganik, Peter Dodds and Duncan Watts built an artificial music market and split more than 14,000 participants into independent groups. When people could see what others downloaded, popular songs became even more popular, yet it became harder to predict which songs would rise. The best rarely did poorly, the worst rarely did well, and anything in between was possible.',
      'Set “promotion of the popular” to zero in the experiment. Income evens out. Then raise it and watch the “earning less than their costs” box. Newcomers join because of the average, but most end up far below it.'
    ]],
    src: [['Rosen, S. (1981). The Economics of Superstars. American Economic Review, 71(5), 845–858.'], ['Salganik, M. J., Dodds, P. S. & Watts, D. J. (2006). Experimental Study of Inequality and Unpredictability in an Artificial Cultural Market. Science.', '10.1126/science.1121066']] },

  { id: 'ratio', exp: 'market', em: '🌍',
    title: ['Cinsiyet oranı değişince gerçekte ne oldu?', 'What really happened when the sex ratio changed?'],
    key: ['Gerçek veriler oranın davranışı etkilediğini gösteriyor. Ama etki çoğu zaman bireyden değil, aileden ve kurumlardan geçiyor.', 'Real data show that the ratio affects behaviour. But the effect often runs through families and institutions, not individuals alone.'],
    body: [[
      'Joshua Angrist 2002’de ABD’ye göç etmiş toplulukların çocuklarını inceledi. Göç dalgaları bazı topluluklarda erkek sayısını kadınlardan çok daha fazla artırmıştı. Bu topluluklarda ikinci kuşak kadınların evlenme oranı daha yüksek, işgücüne katılımı daha düşüktü.',
      'Shang-Jin Wei ve Xiaobo Zhang 2011’de Çin’e baktı. Erkeklerin fazla olduğu bölgelerde, oğlu olan aileler daha çok para biriktiriyordu. Yazarlara göre aileler oğullarının evlilik şansını artırmak için tasarrufta yarışıyordu. Yani rekabet, ilgiyi satan tarafta değil, arayan tarafta da masraf yaratıyor.',
      'Bu çalışmalar deneydeki pazarın aynısını ölçmez. İkisi de belirli toplumların belirli dönemlerini anlatır. Ortak dersleri şu: Oran önemlidir, ama sonucu hukuk, gelir ve aile yapısı şekillendirir.'
    ], [
      'In 2002 Joshua Angrist studied the children of immigrant communities in the United States. Migration had left some communities with many more men than women. In those communities, second-generation women were more likely to marry and less likely to be in the labour force.',
      'In 2011 Shang-Jin Wei and Xiaobo Zhang looked at China. In areas with a surplus of men, families with a son saved more. The authors argue that families were competing through savings to improve their sons’ chances of marrying. So competition is costly for the side that seeks attention too, not only for the side that sells it.',
      'These studies do not measure the market in the experiment. Each describes particular societies at particular times. Their shared lesson is that the ratio matters, while law, income and family structure shape the outcome.'
    ]],
    src: [['Angrist, J. (2002). How Do Sex Ratios Affect Marriage and Labor Markets? Evidence from America’s Second Generation. Quarterly Journal of Economics.', '10.1162/003355302760193940'], ['Wei, S.-J. & Zhang, X. (2011). The Competitive Saving Motive: Evidence from Rising Sex Ratios and Savings Rates in China. Journal of Political Economy.', '10.1086/660887']] },

  { id: 'object', exp: 'reverse', em: '👁️',
    title: ['Cisimleştirme nedir?', 'What is objectification?'],
    key: ['Cisimleştirme, bir insanı düşünceleri ve yaptıklarıyla değil, bedeni ve görünüşüyle ele almaktır.', 'Objectification means treating a person as a body and an appearance rather than as someone who thinks and acts.'],
    body: [[
      'Barbara Fredrickson ve Tomi-Ann Roberts 1997’de cisimleştirme kuramını yayımladı. Temel fikir şu: Sürekli dışarıdan bakılan ve değerlendirilen biri, zamanla kendine de dışarıdan bakmaya başlar. “Nasıl hissediyorum?” sorusunun yerini “Nasıl görünüyorum?” alır.',
      'Yazarlara göre bu kendini izleme hâli utanç ve kaygıyı artırabilir, dikkati böler. Kuram kadınların deneyimi üzerine kuruldu, çünkü bu bakış en çok onlara yöneliyordu. Oynadığın dünyada yön değişiyor, mekanizma aynı kalıyor.',
      'Durakta omuzlarını dikleştirdiğin anı düşün. Kimse sana bir şey söylemedi. Kuramın anlattığı şey tam olarak bu: Bakış bir süre sonra içeriden gelir.'
    ], [
      'Barbara Fredrickson and Tomi-Ann Roberts published objectification theory in 1997. The core idea is that someone who is constantly looked at and evaluated starts to look at themselves from the outside. “How do I look?” takes the place of “How do I feel?”',
      'The authors argue that this self-monitoring can increase shame and anxiety and divide attention. The theory was built on women’s experience, because that gaze was aimed mostly at them. In the world you are playing, the direction changes and the mechanism stays the same.',
      'Think of the moment at the bus stop when you might straighten your shoulders. Nobody said anything to you. That is what the theory describes: after a while, the gaze comes from inside.'
    ]],
    src: [['Fredrickson, B. L. & Roberts, T.-A. (1997). Objectification Theory. Psychology of Women Quarterly.', '10.1111/j.1471-6402.1997.tb00108.x']] },

  { id: 'cv', exp: 'reverse', em: '📄',
    title: ['Aynı CV, farklı isim', 'Same CV, different name'],
    key: ['Araştırmacılar tek bir ayrıntıyı değiştirip gerisini aynı bıraktı. Değerlendirme yine de değişti.', 'Researchers changed one detail and left the rest identical. The evaluation changed anyway.'],
    body: [[
      'Corinne Moss-Racusin ve arkadaşları 2012’de 127 fen bilimleri öğretim üyesine bir öğrenci başvurusu verdi. Başvurular birebir aynıydı, yalnızca isim bir kadına ya da erkeğe aitti. Erkek isimli başvuru daha yetkin bulundu ve daha yüksek maaş önerisi aldı. Değerlendirenin kadın ya da erkek olması sonucu değiştirmedi.',
      'Shelley Correll, Stephen Benard ve In Paik 2007’de ebeveynliği denedi. Anne olduğu belirtilen adaylar daha az yetkin görüldü ve daha düşük maaş önerildi. Babalar aynı cezayı görmedi. İş görüşmesi sahnesi bu bulgudan esinlendi.',
      'Tablo tek yönlü değil. Heather Davison ve Michael Burke’ün 2000’deki derlemesinde, “erkek işi” sayılan işlerde erkekler, “kadın işi” sayılan işlerde kadınlar kayırılıyordu. Yani önyargı, kişinin role ne kadar “uygun” görüldüğüyle de ilgili.'
    ], [
      'In 2012 Corinne Moss-Racusin and colleagues gave 127 science faculty members a student’s application. The applications were identical except for the name, which was a woman’s or a man’s. The one with a man’s name was rated more competent and offered a higher salary. It made no difference whether the evaluator was a woman or a man.',
      'In 2007 Shelley Correll, Stephen Benard and In Paik tested parenthood. Applicants described as mothers were seen as less competent and offered lower salaries. Fathers did not face the same penalty. The interview scene draws on this finding.',
      'The picture is not one-way. In a 2000 review by Heather Davison and Michael Burke, men were favoured for jobs seen as male and women for jobs seen as female. So bias also depends on how well a person seems to “fit” the role.'
    ]],
    src: [['Moss-Racusin, C. A. et al. (2012). Science faculty’s subtle gender biases favor male students. PNAS.', '10.1073/pnas.1211286109'], ['Correll, S. J., Benard, S. & Paik, I. (2007). Getting a Job: Is There a Motherhood Penalty? American Journal of Sociology.', '10.1086/511799'], ['Davison, H. K. & Burke, M. J. (2000). Sex Discrimination in Simulated Employment Contexts. Journal of Vocational Behavior.', '10.1006/jvbe.1999.1711']] },

  { id: 'men', exp: 'reverse', em: '🏋️',
    title: ['Bu baskı erkeklerde de var mı?', 'Do men feel this pressure too?'],
    key: ['Var. İdeal beden görüntüleri erkeklerin de kendi bedenlerinden memnuniyetini düşürebiliyor. Ters Dünya tümüyle hayal ürünü değil.', 'Yes. Images of ideal bodies can lower men’s satisfaction with their own bodies too. The Reversed World is not entirely invented.'],
    body: [[
      'Shelly Grabe, Monique Ward ve Janet Hyde 2008’de kadınlar üzerine onlarca çalışmayı bir araya getirdi. Medyadaki ince beden ideali, kadınların beden memnuniyetsizliğiyle ilişkiliydi.',
      'Aynı yıl Christopher Barlett, Christopher Vowels ve Donald Saucier benzer bir derlemeyi erkekler için yaptı. Kaslı beden ideali baskısı arttıkça, erkekler bedenleri hakkında daha olumsuz hissediyordu.',
      'Bu iki bulgu “herkes aynı şeyi yaşıyor” demek değil. Sıklık, sokaktaki güvenlik ve iş hayatındaki bedel farklı olabilir. Ama mekanizmanın tek bir cinsiyete özgü olmadığını gösteriyor. Durum değişirse, kimin etkilendiği de değişebilir.'
    ], [
      'In 2008 Shelly Grabe, Monique Ward and Janet Hyde combined dozens of studies on women. The thin ideal in the media was linked to women’s dissatisfaction with their bodies.',
      'That same year Christopher Barlett, Christopher Vowels and Donald Saucier did a similar review for men. The more pressure there was from the muscular ideal, the worse men felt about their bodies.',
      'These two findings do not mean that everyone goes through the same thing. How often it happens, safety on the street and the cost at work can all differ. They do show that the mechanism does not belong to one gender. If circumstances change, who is affected can change as well.'
    ]],
    src: [['Grabe, S., Ward, L. M. & Hyde, J. S. (2008). The role of the media in body image concerns among women. Psychological Bulletin.', '10.1037/0033-2909.134.3.460'], ['Barlett, C. P., Vowels, C. L. & Saucier, D. A. (2008). Meta-Analyses of the Effects of Media Images on Men’s Body-image Concerns. Journal of Social and Clinical Psychology.', '10.1521/jscp.2008.27.3.279']] },

  { id: 'schelling', exp: 'hood', em: '♟️',
    title: ['Küçük tercih, büyük ayrışma', 'Small preference, large divide'],
    key: ['Bir toplumun hâline bakıp insanların ne istediğini anlayamazsın. Ayrışmış bir şehir, ayrışma isteyen insanlar gerektirmez.', 'You cannot read what people want from the state of a society. A divided city does not require people who want division.'],
    body: [[
      'Thomas Schelling 1971’de basit bir soru sordu: Herkes yalnızca çok azınlıkta kalmaktan kaçınsa ne olur? Modelinde kişiler bir ızgarada yaşıyor, komşuları yeterince benzemiyorsa taşınıyordu.',
      'Sonuç şaşırtıcıydı. Ilımlı tercihler bile neredeyse tümüyle ayrışmış mahalleler doğurabiliyordu. Çünkü taşınan her kişi, hem ayrıldığı hem gittiği yerin dengesini değiştirir. Bu değişim başkalarını da taşınmaya iter.',
      'Deneyde “en az %15” ve “en az %50” isteğini karşılaştır. İlkinde harita karışık kalır, ikincisinde neredeyse ikiye bölünür. Üstelik iki durumda da kimse “hepsi bana benzesin” dememiştir. Schelling’in dersi şu: Bireylerin niyeti ile toplumun sonucu aynı şey değildir.'
    ], [
      'In 1971 Thomas Schelling asked a simple question: what happens if everyone only avoids being heavily outnumbered? In his model, people lived on a grid and moved if too few neighbours were like them.',
      'The result was surprising. Even moderate preferences could produce neighbourhoods that were almost completely separate. Each person who moves changes the balance of both the place they leave and the place they enter. That change pushes others to move as well.',
      'Compare “at least 15%” with “at least 50%” in the experiment. The first map stays mixed, the second almost splits in two. Yet in neither case did anyone ask for all their neighbours to be alike. Schelling’s lesson is that what individuals intend and what society ends up with are not the same thing.'
    ]],
    src: [['Schelling, T. C. (1971). Dynamic models of segregation. Journal of Mathematical Sociology.', '10.1080/0022250X.1971.9989794']] },

  { id: 'limits', exp: 'hood', em: '🏛️',
    title: ['Modelin göstermediği: para ve politika', 'What the model leaves out: money and policy'],
    key: ['Model ayrışmanın tercihlerle oluşabileceğini gösterir. Gerçek şehirlerin yalnızca böyle ayrıştığını göstermez.', 'The model shows that preferences can create segregation. It does not show that real cities were segregated this way alone.'],
    body: [[
      'Bu deneyde herkes istediği boş eve taşınabiliyor. Gerçekte kira, gelir, ev sahibinin tutumu, krediye erişim ve imar kararları kimin nerede yaşayacağını belirler. Birçok ülkede ayrışmanın arkasında açık yasaklar ve resmî politikalar da vardı.',
      'W. A. V. Clark ve Mark Fossett 2008’de Schelling modelini gerçek tercih verileriyle birlikte ele aldı. Onlara göre tercihler tek açıklama değil, ama ayrışmanın sürmesine katkı veriyor ve hesaba katılmalı.',
      'Bu yüzden modeli “kimse suçlu değil” demek için kullanmak yanlış olur. Model bir ihtimali gösterir. Belirli bir şehirde hangi nedenin ağır bastığını anlamak için o şehrin tarihine ve verisine bakmak gerekir.'
    ], [
      'In this experiment anyone can move into any empty home. In reality, rent, income, landlords, access to credit and zoning decide who lives where. In many countries, explicit bans and official policies also stood behind segregation.',
      'In 2008 W. A. V. Clark and Mark Fossett examined the Schelling model alongside data on real preferences. In their view preferences are not the only explanation, but they help segregation persist and should be taken into account.',
      'So it would be wrong to use the model to say that nobody is to blame. It shows a possibility. To learn which cause weighs most in a given city, you have to look at that city’s history and data.'
    ]],
    src: [['Clark, W. A. V. & Fossett, M. (2008). Understanding the social context of the Schelling segregation model. PNAS.', '10.1073/pnas.0708155105']] },

  { id: 'mixed', exp: 'hood', em: '🤝',
    title: ['Karışık bir mahalle nasıl korunur?', 'How does a neighbourhood stay mixed?'],
    key: ['Hoşgörü ayrışmayı yavaşlatır. Karışıklığı aktif olarak isteyen insanlar ise onu geri çevirebilir.', 'Tolerance slows segregation. People who actively want a mix can reverse it.'],
    body: [[
      'Schelling’in modelinde kimse ayrışmış bir mahalleden rahatsız olmaz. Herkes yalnızca azınlıkta kalmaktan kaçınır. Bu yüzden bir kez ayrışan harita kendiliğinden karışmaz.',
      'Deneydeki “tek tip mahalleden kaçan kişiler” ayarı buna ikinci bir istek ekler. Bazı kişiler, komşularının %80’inden fazlası kendine benziyorsa da taşınır. Kaydırıcıyı artırınca benzerlik düşer, ama mahalle hiç durulmaz. Çeşitlilik bir sonuçtan çok, sürekli bir harekettir.',
      'Tercihlerin biçimi de önemli. Elizabeth Bruch ve Robert Mare 2006’da, insanların katı bir eşikle değil küçük değişimlere yavaş yavaş tepki verdiğini varsayınca ayrışmanın daha az olabildiğini gösterdi. Bu sonuç araştırmacılar arasında tartışıldı. Küçük bir varsayım, koca bir haritayı değiştirebiliyor.'
    ], [
      'In Schelling’s model nobody minds a segregated neighbourhood. Everyone only avoids being outnumbered. So once the map has divided, it does not mix again by itself.',
      'The “people who leave uniform areas” setting adds a second wish. Some people also move when more than 80% of their neighbours are like them. Raise the slider and similarity falls, but the area never settles. Diversity is less an end state than a constant movement.',
      'The shape of preferences matters too. In 2006 Elizabeth Bruch and Robert Mare showed that segregation can be lower if people respond gradually to small changes instead of using a strict threshold. Researchers have debated that result. One small assumption can change a whole map.'
    ]],
    src: [['Bruch, E. E. & Mare, R. D. (2006). Neighborhood Choice and Neighborhood Change. American Journal of Sociology.', '10.1086/507856']] }
];
