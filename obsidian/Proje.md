# AM0 Devs Site · Proje belleği

AM0 Claude oturumu bu özeti otomatik okur. Kalıcı bilgi değişince aynı işte güncelle (en çok 40 satır).

## Ne
AM0 Devs web sitesi, uygulama politikaları ve GitHub organizasyon profilinin monoreposu. Monorepo yayını `gh-pages` dalından sunulur.

## Klasörler ve yayın hedefleri
- `website/` → app-policies: site (TR/EN/DE), uygulama belgeleri, politikalar, Firebase Hosting.
- `pages-entry/` → am0-devs.github.io: ana adres yönlendirmesi ve kök `app-ads.txt`.
- `github-org/` → .github: organizasyon profili ve katkı kuralları.
- `obsidian/` yalnız bu depodadır; hiçbir hedefe yayımlanmaz.

## Komutlar
- `cd website && node scripts/build-site.mjs`
- `node scripts/policy-approval.mjs validate`
- `sh scripts/stage-hosting.sh` → `python3 -m http.server 8765 --directory .firebase-public`
- Monorepo yayını: `sh scripts/publish-pages.sh`
- Hedef yayını: `sh scripts/publish.sh website` (fark), `--push` (gönder).

## Tuzaklar ve kurallar
- Değişikliğe her zaman burada başla; hedef depolara doğrudan commit yayını kilitler. Kilitlenirse `git subtree pull --prefix=<klasör> <depo> main` sonra yeniden yayımla.
- Üretilen HTML'i kaynakla birlikte commit et.
- `app-ads.txt` iki kopyada eşleşmeli; hem `website` hem `pages-entry` yayımlanır.
- Politika değişiklikleri PR ile ve `website/scripts/POLICY-APPROVAL.md` akışıyla.
- Proje kataloğu `website/scripts/projects.mjs`, ekip `team.mjs`.
- Satır sonları LF (`.gitattributes`).
