# AM0 Devs Site · Proje belleği

AM0 Claude oturumu bu özeti otomatik okur. Kalıcı bilgi değişince aynı işte güncelle (en çok 40 satır).

## Ne
AM0 Devs web sitesi, uygulama politikaları ve GitHub organizasyon profilinin monoreposu. Monorepo yayını `gh-pages` dalından sunulur.

## Klasörler ve yayın hedefleri
- `website/` → Firebase Hosting (am0devs.com; eski adres am0-devs-site.web.app da açılır): site (TR/EN/DE), uygulama belgeleri, politikalar, Firebase Hosting.
- `pages-entry/` → am0-devs.github.io: ana adres yönlendirmesi ve kök `app-ads.txt`.
- `github-org/` → .github: organizasyon profili ve katkı kuralları.
- `obsidian/` yalnız bu depodadır; hiçbir hedefe yayımlanmaz.

## Komutlar
- `cd website && node scripts/build-site.mjs`
- `node scripts/policy-approval.mjs validate`
- `sh scripts/stage-hosting.sh` → `python3 -m http.server 8765 --directory .firebase-public`
- Monorepo yayını: `sh scripts/publish-pages.sh`
- Hedef yayını: `sh scripts/publish.sh github-org` (fark), `--push` (gönder).
- Firebase (asıl canlı): `cd website && npx -y firebase-tools deploy --only hosting --project am0-devs-site` (giriş bu bilgisayarda kayıtlı; .firebaserc yok, --project şart).

## Tuzaklar ve kurallar
- Değişikliğe her zaman burada başla; hedef depolara doğrudan commit yayını kilitler. Kilitlenirse `git subtree pull --prefix=<klasör> <depo> main` sonra yeniden yayımla.
- Üretilen HTML'i kaynakla birlikte commit et.
- `app-ads.txt` iki kopyada eşleşmeli; hem `website` hem `pages-entry` yayımlanır.
- Politika değişiklikleri PR ile ve `website/scripts/POLICY-APPROVAL.md` akışıyla.
- Proje kataloğu ve vaka metinleri `website/scripts/projects.mjs`, ekip `team.mjs`, şirket politikaları `policies.mjs` (TR/EN; gizlilik ve çerez DE de var, öteki DE sayfaları EN'e bağlanır), kurum künyesi `site-content.mjs > company` (boş alan gösterilmez).
- Şirket politikaları `draft: true` iken noindex + "Taslak" rozetiyle çıkar; ekip onayından sonra false yap.
- Asıl canlı adres https://am0devs.com/ (Firebase); canonical burayı gösterir. GitHub Pages kopyaları ayrı yayımlanır, biri güncellenince diğeri kendiliğinden güncellenmez.
- Site teması iki seçenek: Beyaz, Karanlık; seçim yoksa cihaz ayarı geçerli (`data-theme` yok); menüyü `brand/site.js` kurar ki onaylı politika sayfalarının baytları değişmesin.
- AM0 özel bir ekip: sitede staj/başvuru yok. Yapımdaki hangi ürünün siteye gireceğine Ahmet karar verir (2026-12-23); iç araçlar yer almaz, gizli depolara bağlantı verilmez. Banyo Bulmaca sitede ve botta anılmaz. Çıkmamış üründe `ads`/`purchases: 'planned'` = "olacak".
- Yeni ürün kendi dosyasında durur: sözleşme `website/scripts/products/index.mjs`; stil, betik ve görselleri `brand/products/<slug>` ve yalnız o ürünün görseli olan sayfada yüklenir. `eta` ('2027-1' = 1. çeyrek; Ahmet belirler) yoksa "tarih açıklanmadı" çıkar.
- Genel iletişim adresi `site-content.mjs > email` (info@am0devs.com); politika metinleri ayrı `policyEmail` (eski Gmail) kullanır, yalnız politika PR'ıyla değişir.
- TiltMatch tek uygulama: belgesi `website/tiltmatch/`. Eski premium/tournament politika dosyaları mağaza bağlantıları için durur, siteden bağlanmaz.
- Yayından önce `node scripts/check-links.mjs --external`; oyun çizimleri `scripts/build-art.mjs`.
- Satır sonları LF (`.gitattributes`). `app-policies` deposunda `.gitattributes` yok: Windows’ta `git clone -c core.autocrlf=false` ile al, yoksa CRLF politika onay özetlerini bozar. Eski site sayfaları orada yalnız yönlendirmedir, `publish.sh` bu depoya yayımlamaz; PR ile elle değişir.
- Kişi ayrıntı sayfaları yok (2026-12-18): ekip kartında yalnız GitHub/LinkedIn; fotoğrafı ya da hesabı olmayan üye baş harf ve e-postayla çıkar.
- Görsel kontrol: Chromium yok; `firefox --headless --screenshot <dosya> --window-size=G,Y <url>` (tek tek çalıştır).
- Sohbet botu (2026-12-18): `website/functions/` (Functions 2. nesil, europe-west1, `/api/**` rewrite; Claude Haiku 5.5), istemci `brand/chat.js` + `brand/verify.js`. Sınırlar ve fiyat `functions/src/config.js`; bilgi metni `functions/knowledge.txt` derlemede üretilir (`scripts/build-bot-knowledge.mjs`). Ürün özetleri `scripts/bot-facts.mjs` (yeni ürünlerde `facts`); anlatım değişince derleme uyarır, özet gözden geçirilip `source` yenilenir. Düşünme açık (effort low): 128 soruluk kör sınavda 3,60 → 4,08. Test: `cd website/functions && npm test`. Sırlar: `ANTHROPIC_API_KEY`, `AM0_BOT_HMAC`. Bot yalnız Firebase alan adlarında görünür; localhost da sayılır (yerel deneme: sessionStorage `am0-session` ileri tarih + fetch taklidi). Botun adı Zero (2026-12-20; site-content.mjs chat ve prompt.js). Oturum çerezle birlikte istek gövdesinde de taşınır (çerez yollamayan telefonlar 401 döngüsüne giriyordu, 2026-12-24); 401 günlükte `unauthorized` + çerez/gövde var mı diye yazılır. `firebase functions:log` eski kayıtlarda takılabilir, tarih süzgeci gerekir. Arayüzde AM0 maskotu var (ifade `data-mood`), panel sabit yükseklikte.
