# AM0 Devs

Site kaynakları [AM0 Devs Site monoreposunda](https://github.com/AM0-Devs/am0-devs-site/tree/main/website) düzenlenir. Bu GitHub deposu mevcut web adresini ve uygulama politikalarını yayımlar.

[AM0 Devs](https://am0-devs-site.web.app/) Türkçe, İngilizce ve Almanca statik sayfalardan oluşur. Türkçe ana sayfa kökte, İngilizce ana sayfa `en/`, Almanca ana sayfa `de/` dizinindedir. Her sayfanın dil menüsü karşılık gelen sayfayı açar.

## GitHub depoları

- [app-policies](https://github.com/AM0-Devs/app-policies) eski github.io adreslerini siteye yönlendirir ve mağazalarda bağlantısı olan politika belgelerini aynı adreste tutar.
- [am0-devs.github.io](https://github.com/AM0-Devs/am0-devs.github.io) ana alan adından siteye yönlendirir ve kök `app-ads.txt` dosyasını sunar.
- [.github](https://github.com/AM0-Devs/.github) organizasyon profilini barındırır. Ekip rolleri güncellendiğinde bu profil ile `scripts/team.mjs` birlikte güncellenir.

## Siteyi güncelleme

Sayfa metinleri ve belge bağlantıları `scripts/site-content.mjs` dosyasındadır.
Değişikliklerden sonra GitHub Pages için HTML dosyalarını yeniden oluşturun.

```sh
node scripts/build-site.mjs
```

Oluşturulan HTML dosyaları kaynak değişiklikleriyle birlikte commit edilir.
Uygulama belgeleri ilgili uygulama klasörlerinden sunulur.

Yayından önce bağlantıları denetleyin. `--external` dış bağlantıları da dener.

```sh
sh scripts/stage-hosting.sh
node scripts/check-links.mjs --external
```

Ekran görüntüsü olmayan oyunların çizimleri `node scripts/build-art.mjs` ile üretilir.

## Firebase Hosting

Canlı adres [am0-devs-site.web.app](https://am0-devs-site.web.app/).

Firebase CLI ile oturum açtıktan sonra yayınlanacak projeyi açıkça belirtin.

```sh
firebase deploy --only hosting --project PROJE_KIMLIGI
```

CLI, yayın öncesinde yalnızca siteye ait dosyaları `.firebase-public/` dizinine kopyalar.
Firebase önizlemesini yerelde açmak için önce dosyaları hazırlayın.

```sh
sh scripts/stage-hosting.sh
firebase emulators:start --only hosting --project demo-am0-devs
```
