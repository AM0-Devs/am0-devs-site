# AM0 Devs Site

## Monorepodan bağımsız yayın

[Monorepo yayını](https://am0-devs.github.io/am0-devs-site/) doğrudan bu deponun `gh-pages` dalından sunulur. Kaynak değişikliklerini commit ettikten sonra yayını yerelden oluşturun.

```sh
sh scripts/publish-pages.sh
```

Mağaza bağlantıları geçiş aşamasındayken eski adresler ayrı yayınlarla açık kalır. Yeni politika incelemeleri için [monorepo onay akışını](website/scripts/POLICY-APPROVAL.md) kullanın.

[AM0 Devs web sitesinin](https://am0-devs.github.io/) kaynakları bu monorepodadır. Üç kaynak deponun Git geçmişi korunarak içeri alındı.

| Klasör | İçerik | Yayın hedefi |
| --- | --- | --- |
| `website/` | Site, Türkçe/İngilizce/Almanca sayfalar, uygulama belgeleri, politika ön kontrolü ve Firebase Hosting yapılandırması | [app-policies](https://github.com/AM0-Devs/app-policies) |
| `pages-entry/` | Ana adresin siteye yönlendirmesi ve kök `app-ads.txt` | [am0-devs.github.io](https://github.com/AM0-Devs/am0-devs.github.io) |
| `github-org/` | GitHub organizasyon profili ve katkı kuralları | [.github](https://github.com/AM0-Devs/.github) |

Kaynak değişikliklerine burada başlayın. Yayın hedefleri mevcut politika adreslerini, GitHub organizasyon profilini ve uygulamaların çağırdığı politika kontrolünü sunar.

## Yerel kontrol

```sh
cd website
node scripts/build-site.mjs
node scripts/policy-approval.mjs validate
sh scripts/stage-hosting.sh
python3 -m http.server 8765 --directory .firebase-public
```

## Yayın

Oluşturulan HTML dosyalarını kaynak değişiklikleriyle birlikte commit edin. Monorepo kökünden önce yayın farkını kontrol edin, sonra değişiklik olan hedefi gönderin. Hedef olarak `website`, `pages-entry` veya `github-org` seçilebilir.

```sh
sh scripts/publish.sh website
sh scripts/publish.sh website --push
```

`app-ads.txt` değişirse iki kopyayı eşleştirin ve hem `website` hem `pages-entry` hedefini yayımlayın. Eski depolarda yeni bir commit varsa yayın komutu ilerlemez. Bu değişikliği ilgili klasöre `git subtree pull` ile alın ve normal yayın komutunu yeniden çalıştırın.

```sh
git subtree pull --prefix=website https://github.com/AM0-Devs/app-policies.git main
```

## Politika incelemesi

Politika belgeleri ve onay iş akışları için [mevcut inceleme kuralları](https://github.com/AM0-Devs/app-policies/blob/main/scripts/POLICY-APPROVAL.md) geçerlidir. Değişiklikleri `website/` içinde hazırlayın. Ardından bu klasörden çıkarılan dalı `app-policies` deposuna gönderip orada pull request açın.

```sh
git subtree split --prefix=website -b codex/policy-review
git push https://github.com/AM0-Devs/app-policies.git codex/policy-review
```

Onaylı PR birleştirildiğinde `git subtree pull` ile yayın deposundaki son commit’i monorepoya alın. Dallara doğrudan gönderilen site değişiklikleri için yayın komutu bir GitHub Actions testi başlatmaz. Testleri yerelde çalıştırın. Firebase Hosting için [site yapılandırmasına](website/README.md#firebase-hosting) bakın.
