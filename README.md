# AM0 Devs

Ekip, projeler ve uygulama belgeleri aynı statik sitede yer alır.
GitHub Pages sürümü [AM0 Devs](https://am0-devs.github.io/app-policies/) adresindedir.
Uygulama belgeleri, ilgili uygulama klasörlerinde aynı adreslerden sunulur.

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
