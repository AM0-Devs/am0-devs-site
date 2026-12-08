# AM0 Devs katkı ve yayın kuralları

Siteyi ve organizasyon profilini [AM0 Devs Site monoreposunda](https://github.com/AM0-Devs/am0-devs-site) düzenleyin.

## Testleri yerelde çalıştırma

Değişikliği göndermeden önce ilgili deponun README dosyasındaki analiz ve test komutlarını kendi bilgisayarınızda çalıştırın. Flutter depolarında, proje talimatları ek adım gerektirmiyorsa `flutter analyze` ve `flutter test` kullanın. Politika deposunun kayıtlarını `node scripts/policy-approval.mjs validate` ile kontrol edin. Pull request açıklamasına çalıştırdığınız komutları ve sonuçlarını yazın.

## Uygulama yayınlarında politika onayı

Bir uygulamayı mağazada yayımlamadan, mevcut sürümünü güncellemeden veya kullanıcıya gösterilen politika belgesini değiştirmeden önce ilgili belgeleri [app-policies deposunda](https://github.com/AM0-Devs/app-policies) incelemeye açın.

- Uygulama kimliğiyle eşleşen belge bağlantılarını ve metinlerin gerçek sürüm ile mağaza beyanına uyduğunu kontrol edin.
- Belge paketinin onayını [politika onay sürecine](https://github.com/AM0-Devs/app-policies/blob/main/scripts/POLICY-APPROVAL.md) kaydedin. PR’ın son commit’i için yazardan bağımsız bir yetkili ekip üyesinin GitHub onayını alın.
- Üretim yayınından önce [merkezi GitHub Actions politika kontrolünün](https://github.com/AM0-Devs/app-policies/blob/main/.github/workflows/policy-release-gate.yml) başarılı sonucunu doğrulayın. Mağazaya elle yükleme yapıyorsanız ilgili başarılı kontrolü sürüm kaydına ekleyin.

Onay kaydı olmayan, taslak belgeye işaret eden veya onaydan sonra değişmiş politika paketini yeni üretim sürümünde kullanmayın.
