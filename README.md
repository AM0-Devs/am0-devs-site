# AM0 Devs

[AM0 Devs](https://am0-devs.github.io/app-policies/) Türkçe ve İngilizce statik sayfalardan oluşur. Türkçe ana sayfa kökte, İngilizce ana sayfa `en/` dizinindedir. Her sayfanın dil menüsü karşılık gelen sayfayı açar.

## Siteyi güncelleme

Sayfa metinleri ve belge bağlantıları `scripts/site-content.mjs` dosyasındadır.
Değişikliklerden sonra GitHub Pages için HTML dosyalarını yeniden oluşturun.

```sh
node scripts/build-site.mjs
```

Oluşturulan HTML dosyaları kaynak değişiklikleriyle birlikte commit edilir.
Uygulama belgeleri ilgili uygulama klasörlerinden sunulur.

## Firebase Hosting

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
