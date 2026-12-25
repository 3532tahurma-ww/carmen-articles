# Carmen Articles

Oynanabilir sosyal deneyler ve makaleler. Saf HTML, CSS ve JS; derleme adımı ve sunucu yok. Türkçe ve İngilizce, açık ve koyu tema.

## Yayınlama (GitHub Pages)

1. Bu klasörün **içindekileri** (gizli `.nojekyll` dahil) bir GitHub deposuna yükle.
2. Settings → Pages → Branch: `main`, klasör: `/ (root)`.
3. Her güncellemede `sw.js` içindeki sürümü artır (`v1` → `v2`).

Bilgisayarda denemek için `index.html` dosyasını tarayıcıda aç.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `js/ui.js` | Kayıt, dil, grafik, makale penceresi |
| `js/app.js` | Sayfalar, menü, ayarlar |
| `js/data/articles.js` | Makaleler ve kaynaklar |
| `js/exp/market.js` | Talep Pazarı |
| `js/exp/reverse.js` | Ters Dünya |
| `js/exp/hood.js` | Mahalle |
| `css/style.css` | Görünüm, açık ve koyu renkler |

## Yeni makale

`js/data/articles.js` içine bir giriş ekle. Metinler `[türkçe, ingilizce]` olarak yazılır.

## Yeni deney

1. `js/exp/` altına dosya ekle ve `CA.exps.<ad>` tanımla (`title`, `em`, `desc`, `render`).
2. `index.html` ve `sw.js` listesine dosyayı ekle.
3. `js/app.js` içindeki `ORDER` listesine adını yaz, `css/style.css` içine `.exp.<ad>` rengini ekle.
