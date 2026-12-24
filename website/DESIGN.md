# Tasarım sistemi

Yön: sakin, düzenli ve profesyonel. Büyük ama dar aralıklı tipografi, ortak hizalar, dik ürün görselleri, ince kenar ve az gölge. Marka kırmızısı (#c4281e) vurgu rengidir.

## Derleme
- `node scripts/build-site.mjs` hem `styles/*.css` dosyalarını sırayla `brand.css`'e birleştirir hem HTML'i üretir. `brand.css` ve HTML elle düzenlenmez.
- Sıra (build-site.mjs: `styles`): tokens, base, layout, components, screens, home, product, visuals, lists, team, verify, contact, about, docs, chat.
- Bitince: `sh scripts/stage-hosting.sh && node scripts/check-links.mjs`.

## Tokenlar (styles/tokens.css, tek kaynak)
- Renk: `--bg --surface --surface-2 --surface-3 --ink --muted --line --line-strong --accent --accent-fill --on-accent --tint --tint-2 --focus --ok --red --device`. Hepsi `light-dark(açık, koyu)`; bileşende sabit renk yazma.
- Tema: iki seçenek. **Beyaz** (`light`), **Karanlık** (`dark`). Seçim yapılmadıysa `<html>`de `data-theme` yoktur ve cihaz ayarı geçerlidir. Menüyü brand/site.js düğmenin yerine kurar (`.theme-menu`), seçim localStorage `am0-theme`. HTML'e tema markup'ı ekleme ve `<head>` betiğini değiştirme: onaylı politika sayfalarının baytları ve CSP karması bozulur. Yeni `@media (prefers-color-scheme)` bloğu açma.
- Ürün rengi: `.theme-<slug>` → `--p --p-bg --p-bg-2 --p-ink --p-on`; aynı sınıf `--accent`'i ürün rengine çevirir. Ürün sayfasında sınıf `<body>`'de. `.is-dark` bir paneli hep koyu çözer; kaydında `dark: true` olan ürünlerin sahnesi, bandı ve açılışı böyledir.
- Rütbe rengi: `.theme-rank-1..4` tokenları duruyor ama ekip kartları artık kullanmıyor.
- Yazı: Archivo (değişken genişlik). `--step--1 … --step-5`; başlıklar `--display-stretch` (116%). Kök boyut 1330 px üstünde büyür (2560'ta ~20 px), rem ölçüleri onunla büyür.
- Boşluk `--space-1…10` (7-10 akışkan), `--gutter`, `--container` (100rem), `--measure`. Köşe `--radius-s/m/l/xl/pill`. Derinlik `--shadow-1/2/3`, `--edge`. Hareket `--ease --ease-out --dur-1/2/3`.
- Yükseklik: `100svh` yerine `calc(N * var(--svh))` (`--svh: max(1svh, .4rem)`; 40rem tabanı zoom'da/basık pencerede yüksekliğe bağlı görsellerin çökmesini önler). Bileşen içi dizilim için ekran değil kapsayıcı sorgusu: `p-visual`, `site-header`, `crew-copy`. Tam sayfa ekran görüntüsü aracı `--svh`'yi gerçek ekran yüksekliğine sabitler; yoksa uzun yakalamada açılışlar bozuk görünür.

## Bileşenler (markup: scripts/ui.mjs, görünüm: styles/components.css)
- `button({href,label,variant,arrow})` → `.btn.btn-primary|secondary`; sayfa bölümünde tek birincil eylem. `.link-arrow`, `backLink()` (`.back-link`).
- `.card` (+ `.card-link`, `.card-grid`), `.panel` (ürün renginde geniş alan), `pageHead()` (`.page-head`). `productIcon(project, root, size, eager)`: ilk ekrandaki ikon `eager`.
- `statusTag()` → `.tag` (`.is-live` yeşil nokta), `.chips/.chip`, `productIcon()` (`.app-icon`, ikonsuz üründe baş harf).
- `phones(slug, lang, 'phones-fan')`: canlı uygulama ekranları (scripts/screens.mjs + styles/screens.css + brand/screens.js). Genişlik `--phone-w`, ekran yüksekliğine göre sınırlı.
- `tiltDemo()` (brand/tilt.js): karşıdan dik görünen yatay 3B telefon; eğim sağa-sola yatırma (rotateZ) olarak çizilir (kenar yüzleri, arka kapak, alt gölge, yansıma; hepsi `--t` ile değişir). Kural uygulamadaki gibi: ~8° / 70 ms / 3,5° nötr, sola = 1. oyuncu. Boşta kısa döngü (düz, sola, düz, sağa), fare/ok tuşu/cihaz eğimi gelince kontrol kullanıcıda, 3 sn sonra döngü döner. Sıra geçişinde titreşim + halka. Altında tek satır ipucu.
- `engineStack()`: AM0 Engine bölümleri, yazılan/sırada; her genişlikte 3B kalır (ölçüler cqi ile).
- `heroVisual()` (product-visuals.mjs): ürün sayfası açılış görseli (tilt demo, telefonlar, Sprout ekranları, Engine yığını, konsept çizim; kendi dosyası olan üründe `hero(ctx)`). Liste ve ana sayfa kendi görselini `phones()`, `phoneSet()`, `tiltDemo()`, `engineStack()` ya da ürünün `stage(ctx)`'i ile kurar.
- `.reveal`: kaydırınca belirir (brand/site.js, IntersectionObserver). Gizleme kökteki `.reveal-on` sınıfına bağlıdır (site.js ekler); site.js yüklenmezse içerik görünür kalır. `data-depth`: imlece göre derinlik (brand/motion.js, `--px/--py`).
- Kabuk `layout()`: üst menü (logo, menü, dil `<details>`, tema düğmesi, 62rem altı mobil menü), alt bölüm. JS sayfaya göre kendiliğinden yüklenir.
- Erişilebilirlik menüsü `a11yMenu()` (brand/a11y.js, styles/layout.css sonu): üst çubukta tema düğmesinin solunda, hem site hem politika kabuğunda. Sağdan açılan modal `<dialog>`, 14 seçenek (sesli okuma, bağlantı vurgu, büyük metin, büyük imleç, okuma kılavuzu/maskesi, sola hizala, disleksi dostu, yüksek kontrast, gri tonlama, düşük/yüksek doygunluk, resimleri gizle, animasyonları durdur) + sıfırla. Her seçim `<html>`e `a11y-<ad>` sınıfı; `localStorage am0-a11y`, `themeScript` ilk boyamada uygular. Renk süzgeçleri kökte `--a11y-c/--a11y-s` ile birleşir; gri/düşük/yüksek doygunluk ve kılavuz/maske birbirini kapatır. İkon adları `ax-<seçenek>`.

## Ana sayfa sırası (pages/home.mjs)
1. Açılış: solda başlık, sağda giriş ve eylemler; altında `.shelf`: dört eş, dik ürün karesi (ResVasyon, Sprout, Last Hope, Katabasis). Aşağıda kendi bölümü olan ürün vitrinde yinelenmez.
2. OkulNet: renkli panel, üç dik telefon. 3. TiltMatch: kenardan kenara koyu bant (`.band`). 4. AM0 Engine: zeminsiz.
5. Tüm projeler: Uygulamalar / Oyunlar kartı; başlığı liste sayfasına, her satırı ürün sayfasına gider. 6. Kapanış: yedi yüz (`.faces`) + tek iletişim bandı.

## Ürün sayfası kalıbı (pages/product.mjs)
1. Açılış `.p-hero`: geri bağlantı, ikon + ad (h1), tek cümle, durum etiketi, eylem (yayındaysa Google Play + test katılımı; değilse "Geliştirme durumu" bağlantısı). İlk ekranı doldurur: `--hero-h` (ekran - menü, en çok 72rem), `--hero-pad` (menüden ve alttan eşit pay); metin ve görsel aynı dikey merkezde (11fr/13fr). Ad `.p-name --name` ile büyük (genişlik, ekran yüksekliği ve metin sütunu `16cqi`'ye göre); ikon onu izler. Görsel `--hero-h - 2 × --hero-pad` içine sığar (`.phones-pair`: genişlik ≈ iç yükseklik / 2,38; çok geniş ekranda 17vw'ye kadar büyür); 1280x720'den 2560x1440'a telefon kesilmez. Türler: `phones` (iki telefon, `.phones-pair`), `tilt` (koyu bant, demo ortada), `scene` (Last Hope çizimi paneli kaplar), `full` (ürünün kendi görseli bütün açılışı kaplar, metin üstünde durur; hep koyu, `.p-hero-scene.p-hero-full`), `own` (kendi görseli olağan iki sütunda sağda), `art`, `engine`, `sprout`.
2. `.p-intro`: büyük cümle (ne işe yarar) + kimin için listesi.
3. Bölümler `.p-sec`, kalıp `layout` alanından: `split` (görsel ürün renginde yumuşak sahnede), `flip` (görsel solda, kutusuz ışık), `band` (kenardan kenara; `dark: true` ürünün bandı hep koyu), `wide` (metin iki sütun, görsel altta), `duo` (wide gibi; altında ürün renginde sahneden yükselen yan yana iki dik telefon, alt yazı üstte), `zoom` (telefon yerine ekrandan büyütülmüş parça: `.zoomed` kart, altı yumuşakça kaybolur), `trio` (üç kısa madde + küçük görsel). Aynı kalıp art arda gelmez; aynı türden görsel (ör. tek telefon) en fazla iki bölüm üst üste. Her bölüm: `.p-kicker`, h2, `.p-text`, isteğe bağlı `.p-facts-row` (doğrulanmış sayılar) ve `.p-hint` ("dene" ipucu).
4. `.p-status`: aşama çizgisi (yüzde yok; şu anki aşamada sürüm), nerede/tahmini çıkış (çeyrek ve `stores` mağazaları; `eta` yoksa "Tarih açıklanmadı"; yayındakinde `iosEta` varsa App Store tahmini), test (yalnız yayındakiler: dolu mailto + açıklama), reklam/satın alma + politikalar, teknoloji.
5. `.p-next`: sıradaki ürüne büyük bağlantı (o ürünün renginde).
- Veri: `projects.mjs` her ürüne `layout` (bölüm sırası, görsel, kalıp) ve `story` (tr/en/de metin) ekler; kaynak `project-stories.mjs` ya da ürünün kendi dosyası. Görsel adları önce ürünün kendi `visuals`'ında, sonra `product-visuals.mjs: visuals`'ta aranır; `screen:<ad>` tek telefon (`.phones-solo`, çok geniş ekranda 19vw'ye kadar büyür), `screens:<a>,<b>` iki telefon (`duo`), `zoom:<ad>` büyütülmüş ekran parçası (`screens.mjs: screenKeys`).
- Canlı görseller: `brand/tilt.js` (eğme demosu, eğim göstergesi, TiltMatch ekranları), `brand/sprout.js` (bitki çizeri derlemede de çalışır; bahçe, büyüme, evreler, solma, istatistik), `brand/product.js` (Blok Bulmaca tahtası, Last Hope, AM0 Engine, Yıldız Avı), `brand/screens.js` (OkulNet/ResVasyon ekranları). Hepsi yalnız görünürken çalışır. Kural: hareket azaltılmışsa ya da JS yoksa görsel SON hâlinde durur (dolu çubuk, açık sahne); başlangıçta gizleyen/boşaltan her kural `.reveal-on` (kaydırmayla belirme) ya da ilgili betiğin eklediği sınıf ve `@media (prefers-reduced-motion: no-preference)` içinde yazılır. Telefon ekranlarının içindeki başlık görünümlü metinler `<p class="scr-h">`dır (sayfanın başlık sırasına girmez). Ad `--len` (en uzun kelime) ile `.p-name` sütuna sığar.
- Yeniden kullanım: `tiltDemo(copy)`, `phoneSet(slug, dil, [ekran adları], sınıf)`, `screenZoom(slug, dil, ekran)`, `engineStack(copy)`.

## Kendi dosyasında duran ürünler (scripts/products/)
Yeni ürün ortak dosyalara yazılmaz; sözleşme `scripts/products/index.mjs` başındadır. Ürün iki listeye eklenir: `index.mjs` ve `visuals.mjs`.
- `<slug>.mjs`: `{ project, layout, story, facts }` (katalog kaydı, bölüm sırası, tr/en/de anlatım, bot özeti). `projects.mjs` ürünü kendi türünün sonuna ekler; liste, ana sayfa rafı ve bot buradan beslenir.
- `<slug>.visuals.mjs`: `{ hero(ctx), stage(ctx), visuals }` (açılış, liste sahnesi, bölüm görselleri).
- `brand/products/<slug>.css` ve `.js`: `brand.css`'e girmez; `ui.mjs: ownAssets` yalnız HTML'inde `data-px="<slug>"` geçen sayfaya sürümlü bağlar. Görselin kök öğesi bu özniteliği taşır. Bütün kurallar ürünün kendi önekiyle yazılır (`ox-`, `kb-`, `bs-`, `ca-`...), ortak sınıf ezilmez; oyunun sabit renkleri yalnız burada durabilir. Görsel ve yazı tipi `brand/products/<slug>/` içinde (yazı tipinin `OFL-*.txt` lisansıyla).
- Elle eklenen ortak yerler: `.theme-<slug>` (tokens.css, ortak `:is()` listesi dahil), Hakkımızda ikon sahnesi (`about.mjs: orbit`), belgesi varsa `site-content.mjs: documents`, sayı ya da ad geçen metinler (ana sayfa, Hakkımızda, liste girişleri).
- Genel kurallar burada da geçer: yalnız görünürken çalışır, JS yokken ve hareket azaltılmışken son hâl görünür, 320 px'te taşmaz, hedefler ≥ 44 px.

## Liste sayfaları (pages/lists.mjs, styles/lists.css)
- Uygulamalar, Oyunlar kendi başlığını kurar (build-site.mjs `ownHead`): `.ls-head` = h1 (tek satır, `min(--step-5, 8vw)`), somut giriş (`description`: neyin yayında, neyin geliştirildiği), ürün dizini `.ls-index` (ikon + ad + "Google Play"/çeyrek/"Tarih açıklanmadı"; sayfa içi atlama).
- Gruplar `.ls-group`: küçük soluk başlık (Google Play'de / Geliştiriliyor; Oyunlar / Kendi motorumuz), ikişer ürünlük asimetrik satırlar `.ls-row` (7/5, `.is-flip` 5/7; sırayla yön değiştirir), tek kalan ürün `.is-single` ile satırı kaplar (sahne solda 8/4). Kart kutusu yok: ürün renginde sahne `.ls-stage` (`--stage-h`) + altında zeminsiz metin `.ls-body` (ad, tek cümle, kısa durum "Yayında · Google Play" / "Geliştiriliyor · Tahmini çıkış 2027 1. çeyrek" / "Geliştiriliyor · Tarih açıklanmadı", Google Play + Proje detayı).
- Sahneler birbirinden farklı: TiltMatch koyu sahnede eğme demosu; OkulNet ve ResVasyon (eğik) telefonu, Sprout iki telefon (canlı bahçe + istatistik) sahnenin altından yükselir (`.phones-peek`, alt kısmı kesik); Last Hope çizimi kaplar; Blok Bulmaca tahtası ortada; AM0 Engine kutusuz, yatay ayrı satır; kendi dosyası olan ürün `stage(ctx)` verir.
- 40-60rem: tek sütun, her ürün yatay (sahne solda). 40rem altı: üst üste. Ana sayfa panellerini kopyalama: liste daha kısa sahneli ve taranabilir.
- 404 (`notFound()`): tek dosya, tam adresli; solda 404 + Türkçe metin + Ana sayfa / Uygulamalar / Oyunlar, altında İngilizce ve Almanca kısa yollar; sağda çizilerek beliren soluk logo (dar ekranda yok).

## Ekip, İletişim, Hakkımızda (kendi başlıklarını kurar; build-site.mjs `ownHead`)
- Ekip (pages/team.mjs, styles/team.css, önek `crew-`): başlık + giriş; lider tam satır yatay kart, öteki altı kişi üç sütunda eş kart (telefonda yatay küçük kart). Kartta kare fotoğraf (`.face`, 460 px webp; yoksa baş harfler), ad, unvan, GitHub/LinkedIn simgeleri. Kişiye proje yazılmaz: projeler "AM0 ekibi tarafından yapılmıştır" diye sunulur, on bir ürün kartların altındaki ortak bölümde (`.crew-work`). Fotoğraflar kişilerin GitHub profil fotoğrafından. `faces()` aynı yüzleri ana sayfada ve Hakkımızda'da dizer. Kartlarda logo filigranı yok.
- İletişim (pages/contact.mjs, styles/contact.css, brand/contact.js, önek `ct-`): solda başlık, e-posta kartı (kopyala), GitHub/LinkedIn; sağda e-posta taslağı görünümlü form. Konu bölmeli radio (`destek|test|diger`); "Test katılımı" seçilince uygulama (yalnız yayındakiler), Google Play e-postası, cihaz alanları CSS `:has` ile açılır. Doğrulama JS'te (hata alan altında, `aria-describedby`, ilk hatalıya odak); Gönder dolu `mailto:` açar, ardından "taslağı yeniden aç / metni kopyala" kutusu çıkar. JS yoksa form `action="mailto:" enctype="text/plain"` ile çalışır. `?konu=test&urun=<slug>` seçimleri hazırlar.
- Doğrulama (brand/verify.js, styles/verify.css, önek `vf-`): "basılı tut" düğmesi; `AM0Verify.mount(kapsayıcı, { onPass })`, `passed()`, `require()`, `am0:verified` olayı, durum sessionStorage `am0-verified`. Düğme 3 sn basılı tutulur (ya da "Basılı tutamıyorum" ile 3 kez basılır); yalnız `isTrusted` olaylar sayılır. Dolum kökteki `--vf` (0..1). İletişimde form ve e-posta adresi kaynakta düz metin değildir: `.ct-gate[data-form]` paketinde durur (contact.mjs: `pack`, contact.js: `unpack`), doğrulanınca yerleştirilir. Metinler `site-content.mjs > contact.verify`. Sayfaya yeni satır içi betik eklenirse `firebase.json` CSP karması güncellenir (stage-hosting.sh denetler).
- Site asistanı (brand/chat.js, styles/chat.css, önek `chat-`; arka uç functions/): sağ altta maskot yüzlü "Soru sor" düğmesi ve üstünde modal olmayan, sabit yükseklikli panel (`role="dialog"`, Esc kapatır; yalnız `.chat-log` kayar, ekranda en çok 40 ileti tutulur), 34rem altında alt sayfa (ekran klavyesine göre `--vvh`/`--kb`). Maskot AM0-Plugins'teki çizimdir; ifadesi `data-mood` ile değişir (idle, think, happy, sad), göz kırpar; boş sohbette karşılama ve öneri soruları çıkar. Öğeleri JS ekler; yalnız Firebase alan adlarında çıkar. Yazmadan önce `AM0Verify.mount(..., { server: true })` ile sunucu doğrulaması. Metinler `site-content.mjs > chat` (greet, status, suggest dahil), sayfaya `<body data-chat>` ile gelir. Yanıt `textContent` ile yazılır.
- Test katılımı düğmeleri: `ui.mjs: testRequest()` → href dolu mailto, `data-form` iletişim formu; brand/site.js JS varken href'i forma çevirir.
- Hakkımızda (pages/about.mjs, styles/about.css, önek `ab-`): açılışta ortada tek AM0 işareti, çevresinde eşit aralıklı ürün simgeleri (`.ab-orbit`); "Ne işler yapıyoruz" bento; "Diller ve araçlar" altı eş kart (logo, araç, ne için, o dille yapılan ürünler: `usedIn`) + yapay zekâ satırı; yedi yüz; iletişim bandı (`.crew-next`). Uydurma tarih/sayı yok.

## Politikalar (pages/docs.mjs, styles/docs.css, scripts/policy-pages.mjs, önek `doc-` / `dl-`)
- Bütün politika sayfaları aynı okuma kabuğunda: `ui.mjs: docBar` (yapışkan; solda logo + "AM0 Devs" → o dilin ana sayfası, yanında `.doc-back` "← Politikalar" → belgeler sayfası, ortada ≥ 56rem belge adı + Taslak, sağda dil/belge menüsü `.doc-menu` ve tema düğmesi; 26rem altında logo yazısı gizlenir, logo ve geri dönüş hep görünür; altta kaydırma ilerleme çizgisi) ve `docFooter` (iki büyük dönüş: Politikalar, Ana sayfa). Site menüsü ve büyük alt bölüm bu sayfalarda yok.
- Üç tür: (1) belgeler/* genel politikalar: `layout()` + `page.reading`; (2) uygulama taslakları: `app-policies.mjs` aynı `docBar/docFooter/docArticle` ile üretir; (3) elle yazılmış eski sayfalar (mağaza kayıtlarındaki tiltmatch/privacy-policy.html vb.): `policy-pages.mjs` yalnız `<!-- am0:head|top|bottom -->` bloklarını, `<body>` ve `<main>` açılış etiketini yeniler; `<main>` içi ve adresler değişmez. Yeni eski sayfa eklenirse `folders` listesine yaz.
- `build-site.mjs` her derlemede `syncPolicyPages()` çağırır (app-policies + eski sayfalar + klasör dizinleri tiltmatch/, okulnet/ ...) ve `style.css`'i `tokens, base, layout, components, docs`'tan üretir. Uygulama klasörleri `../style.css` ve `../brand/site.js`'i SÜRÜMSÜZ bağlar: bu sayfaların baytları onay parmak izine girer (policy-approval.mjs), stil değişince değişmesinler.
- Makale `docArticle`: künye (ikon + ürün), h1, tarih + `.draft-tag`, `.doc-notice` taslak notu, kardeş belgeler `.doc-tabs`, ≥ 3 bölümde içindekiler `.doc-toc` (64rem üstü solda yapışkan, altında kutu), metin `.doc-body` 44rem (~70 karakter). Eski sayfalarda içindekileri brand/site.js başlıklardan kurar; okunan bölüm işaretlenir. RTL bölümler (ar, fa) `dir="rtl"` ile metinde; kabuk mantıksal özellikler kullanır.
- Belgeler listesi: başlık, ürün atlama çipleri `.dl-jump`, "Uygulama belgeleri" ürün kartları `.dl-app` (ürün renginde baş: ikon, ad, durum, ürün sayfası/klasör; altında belge satırları `.dl-doc`: ad, Taslak, dil düğmeleri `.dl-langs`; TiltMatch'te açılır "Önceki belgeler"), sonra "Genel politikalar" kartları. Veri: `site-content.mjs: documents`. Taslak rengi `--warn/--warn-bg`.

## Telefon (39.99rem altı)
- Her stil dosyasının sonunda tek bir "Telefon" bloğu vardır; boşluk tokenları (`--space-7…10`, `--header-h`) tokens.css'te daralır. Masaüstü kuralına dokunmadan orada düzelt.
- Üst çubuk düğmeleri çerçevesiz; ürün açılışında tek büyük telefon (ikincisi gizli), `duo` bölümü yana kayan şerit; `.actions` düğmeleri satırı eşit doldurur (29.99rem altı).
- Basılı tutulan öğede `touch-action: none`: `pan-y` bırakılırsa parmak birkaç piksel kayınca tarayıcı basışı iptal eder.
- 320 px'te Almanca ("Datenschutzerklärung") ve 430 px'te politika çubuğu (tema düğmesi) taşmaya en yakın yerlerdir; ikisini de ölç.

## Dosya haritası
| Sayfa | pages/ | styles/ |
|---|---|---|
| Ana sayfa | home.mjs | home.css |
| Ürün detayı | product.mjs (+ product-visuals.mjs, project-stories.mjs, product-copy.mjs) | product.css, visuals.css |
| Kendi dosyasında duran ürünler | scripts/products/`<slug>`.mjs, `<slug>`.visuals.mjs | brand/products/`<slug>`.css (+ .js) |
| Uygulamalar, Oyunlar | lists.mjs | lists.css |
| Ekip | team.mjs | team.css |
| İletişim | contact.mjs (+ brand/contact.js) | contact.css |
| Hakkımızda | about.mjs | about.css |
| Politikalar, belgeler/* | docs.mjs | docs.css |
| 404 | lists.mjs (`notFound`) | lists.css |
| Uygulama politikaları (tiltmatch/*.html vb.) | scripts/app-policies.mjs, scripts/policy-pages.mjs | docs.css (style.css olarak üretilir) |

Veri: site-content.mjs (tr/en/de metinler), projects.mjs, products/, team.mjs (ekip, rütbe), policies.mjs. Politika metinleri ve policy-approvals.json değiştirilmez.

## Yap
- Yalnız kendi sayfa dosyanda çalış; ortak bir şey gerekirse ui.mjs/components.css'e varyant ekle.
- 320-2560 px ve 1280x720 / 1366x768 yüksekliklerinde bak; yatay taşma yok, dokunma hedefi ≥ 44 px.
- Her metni tr/en/de eşit yaz; iki temada AA kontrast; `prefers-reduced-motion`'a uy; JS yokken içerik okunur.
- Görsel ağırlık ürün ekranlarında ve gerçek varlıklarda (brand/art, canlı HTML ekranlar; ekran görüntüsü dosyası kullanılmaz).
- Dar ekranda yan yana küçük görsellerde (kartlar, mini tahtalar, sekmeler) Almanca uzun kelimeleri hesaba kat: `min-width: 0`, `overflow-wrap: anywhere`, gerekirse 30rem altında 2+1 / 3+2 dizilim. `main` yatayda `overflow-x: clip` ile son güvencedir; taşmayı gizlemek için ona güvenme, ölç.

- Hero'da ürün görseli olmalı (gerçek ekran/varlık). Bir görselde en çok bir AM0 logosu bulunur; ürün görselleri dik durur, üst üste binmez (TiltMatch demosu hariç: eğilme uygulamanın kendisi).
- Ardışık bölümlerde kalıbı değiştir: panel, tam genişlik bant, zeminsiz, tam kaplayan görsel. Aynı yuvarlak kutu art arda gelmez.
- Mobilde ürün sırası: başlık/metin, görsel, eylemler (`.feature-side` dar ekranda `display: contents`). Yayında olmayan üründe tek eylem; yayındakinde Google Play düğmesi + metin bağlantısı.
- `.is-dark` her zaman koyu çözer: koyu temada zeminden ayrışması için zemini o öğenin DIŞINDA `light-dark()` ile ver (örnek `.band` + iç `.band-inner.is-dark`) ya da kenar çizgisi/ışık ekle. `.is-dark` öğesinin kendi üstünde `light-dark()` hep koyu değeri seçer.
- Kartlarda iç boşluk tek değişkenden (`--card-pad`, `--pad`); bölüm başlığı içeriğiyle uyuşur (başlık altına ilgisiz kart koyma).
- Telefon ekranlarında yarısı boş ekran bırakma; doğrulanmış içerikle doldur (OkulNet randevu ekranı saat penceresi açık başlar).
- Uzun e-posta/bağlantı düğmesi `white-space: nowrap` + akışkan yazı boyu; `e‑posta` gibi kelimelerde bölünmez tire (U+2011).
- theme-color meta elle seçilen temayı izler (brand/site.js); yeni tema kodu eklersen bunu bozma.

## Yapma
- Dev düz kırmızı bant, mor-mavi gradyan, cam efekti yığını, emoji, neon, anlamsız rozet/istatistik.
- Çizgiyle ayrılmış tablo gibi listeler, görselsiz metin sütunları, keskin köşeli kutular, her bölümde aynı kart ızgarası.
- Uydurma özellik, sayı, tarih, yorum; "reklamsız", şirket unvanı iddiası. iOS yalnız `stores`/`iosEta` verisi olan üründe ve "tahmini" diye yazılır.
