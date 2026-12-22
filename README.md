# AM0 Devs Site

## Monorepodan bağımsız yayın

[Monorepo yayını](https://am0-devs.github.io/am0-devs-site/) doğrudan bu deponun `gh-pages` dalından sunulur. Kaynak değişikliklerini commit ettikten sonra yayını yerelden oluşturun.

```sh
sh scripts/publish-pages.sh
```

Mağaza bağlantıları geçiş aşamasındayken eski adresler ayrı yayınlarla açık kalır. Yeni politika incelemeleri için [monorepo onay akışını](website/scripts/POLICY-APPROVAL.md) kullanın.

[AM0 Devs web sitesinin](https://am0-devs-site.web.app/) kaynakları bu monorepodadır. Üç kaynak deponun Git geçmişi korunarak içeri alındı.

| Klasör | İçerik | Yayın hedefi |
| --- | --- | --- |
| `website/` | Site, Türkçe/İngilizce/Almanca sayfalar, uygulama belgeleri, politika ön kontrolü ve Firebase Hosting yapılandırması | Firebase Hosting: [am0-devs-site.web.app](https://am0-devs-site.web.app/) |
| `pages-entry/` | Ana adresin siteye yönlendirmesi ve kök `app-ads.txt` | [am0-devs.github.io](https://github.com/AM0-Devs/am0-devs.github.io) |
| `github-org/` | GitHub organizasyon profili ve katkı kuralları | [.github](https://github.com/AM0-Devs/.github) |

Kaynak değişikliklerine burada başlayın. Eski yayın hedefleri geçiş boyunca mevcut politika adreslerini, GitHub organizasyon profilini ve eski sürüm kontrolü bağlantılarını açık tutar.

## Yerel kontrol

```sh
cd website
node scripts/build-site.mjs
node scripts/policy-approval.mjs validate
sh scripts/stage-hosting.sh
python3 -m http.server 8765 --directory .firebase-public
```

## Geçiş sırasında eski adreslerin yayını

Oluşturulan HTML dosyalarını kaynak değişiklikleriyle birlikte commit edin. Monorepo kökünden önce yayın farkını kontrol edin, sonra değişiklik olan hedefi gönderin. Hedef olarak `pages-entry` veya `github-org` seçilebilir. [app-policies](https://github.com/AM0-Devs/app-policies) artık siteyi yayımlamaz: eski site sayfalarını yeni adrese yönlendirir, mağazalarda bağlantısı olan politika belgelerini aynı adreste tutar.

```sh
sh scripts/publish.sh github-org
sh scripts/publish.sh github-org --push
```

`app-ads.txt` değişirse iki kopyayı eşleştirin, siteyi ve `pages-entry` hedefini yayımlayın. Eski depolarda yeni bir commit varsa yayın komutu ilerlemez. Bu değişikliği ilgili klasöre `git subtree pull` ile alın ve normal yayın komutunu yeniden çalıştırın.

```sh
git subtree pull --prefix=github-org https://github.com/AM0-Devs/.github.git main
```

## Politika incelemesi

Politika değişikliklerini `website/` altında hazırlayıp bu depoda pull request açın. Paket kaydı, bağımsız inceleme ve canlı yayın doğrulaması için [politika onay kurallarını](website/scripts/POLICY-APPROVAL.md) izleyin. Site testlerini yerelde çalıştırın. Firebase Hosting için [site yapılandırmasına](website/README.md#firebase-hosting) bakın.
