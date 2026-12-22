# Uygulama yayını öncesi politika onayı

Mağazaya yeni bir uygulama sürümü gönderilmeden önce, uygulamanın kullandığı gizlilik sayfaları ve ilgili belgeler GitHub’da bağımsız incelemeden geçer. Bu kontrol mevcut uygulamaların açılışını etkilemez.

## Bir politika paketini onaylama

1. İlgili uygulamanın gerçek sürümünü, mağaza beyanını, verileri ve destek kanallarını kontrol edin. Onaya hazır belgeleri `website/scripts/policy-apps.json` içindeki uygulama kimliğine bağlayın. Taslaklar ve `noindex` işaretli belgeler onaya alınamaz.
2. `node website/scripts/policy-approval.mjs digest <uygulama-kimliği>` komutuyla paketin parmak izini alın.
3. `main` dalına bir pull request açın. `website/scripts/policy-approvals.json` dosyasına uygulama kimliği için PR numarasını ve parmak izini ekleyin. Örnek kayıt biçimi `{"sprout":{"digest":"<64 karakterlik SHA-256>","pullRequest":123}}`.
4. PR’ın **son commit’i** için başka bir yetkili ekip üyesinden GitHub’da **Approve** isteyin ve ardından birleştirin. Belgeler sonradan değişirse yeni parmak izi ve yeni onay gerekir.
5. GitHub Pages yayını tamamlandıktan sonra sürüm kontrolü onaylı içeriği canlı sayfayla karşılaştırır.

Onay listesi boş başladığı için kurulum sırasında hiçbir paket onaylanmış sayılmaz. Politika paketi henüz tanımlanmamışsa kontrol sürümü engeller. Blok Bulmaca ve Last Hope paketleri ile TiltMatch ve OkulNet’in yeni metinleri şu an taslaktır. Uygulama taslakları `node scripts/app-policies.mjs` ile üretilir; onaya sunmadan önce ilgili belgede `draft` değerini kaldırıp sayfaları yeniden üretin.

## GitHub Actions ile bağlama

Uygulama reposundaki mevcut üretim yayın işine, aşağıdaki önkoşulu ve `needs: policy` bağımlılığını ekleyin. İki TiltMatch sürümü için doğru uygulama kimliğini seçin. Bir iş iki sürümü de yayımlıyorsa her sürüm için ayrı kontrol çalıştırın.

```yaml
jobs:
  policy:
    permissions:
      contents: read
    uses: AM0-Devs/am0-devs-site/.github/workflows/policy-release-gate.yml@main
    with:
      app: sprout
  publish:
    needs: policy
    # Mevcut üretim yayın işi ve adımları
```

Manuel mağaza yüklemelerinde de bu kontrolün başarılı sonucunu sürüm kaydına ekleyin. GitHub Actions yalnızca bağlı olduğu GitHub işlerini durdurabilir. Monoreponun `main` dalı için GitHub ayarlarında pull request ve CODEOWNERS onayı zorunlu kılınabilir. Kayıt doğrulamasını yerelde `node website/scripts/policy-approval.mjs validate` komutuyla çalıştırın. AM0-Devs’in mevcut GitHub Free planı, özel uygulama depolarında aynı GitHub ruleset ayarını desteklemiyor.

[GitHub ruleset plan kapsamı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) · [CODEOWNERS ve onay](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)
