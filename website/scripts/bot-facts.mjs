// Sohbet botunun ürün bilgisi: slug → { source, text }. Site anlatımının (project-stories.mjs, projects.mjs) kısa ve
// "sen" diliyle yazılmış özetidir; her kelime her iletide ücretlenir, model de uzun anlatımı yanlış okuyabiliyor.
// Yayın durumu, sürüm, reklam, fiyat ve belgeler buraya yazılmaz: projects.mjs'ten gelir. Mağaza sayfasından ya da ürün
// kodundan doğrulanmamış bilgi eklenmez.
// `source`: özetin çıkarıldığı anlatımın parmak izi. Anlatım değişince derleme uyarır, functions testi durur; özeti gözden
// geçirip uyarıdaki yeni değeri yaz.
import { products } from './products/index.mjs';

export const facts = {
  ...Object.fromEntries(products.map((product) => [product.project.slug, product.facts])),
  tiltmatch: {
    source: '4a1f36b9fbbc',
    text: `Tavla, satranç ve masa oyunları için oyun saati. Oyun masada gerçek taşlarla oynanır; uygulama süreyi ve puanı tutar, içinde oynanan bir oyun ya da bilgisayar rakibi yoktur.
- Sıra geçirme: Telefonu bir yana yaklaşık 8° eğip 70 milisaniye tutarsan sıra o yandaki oyuncuya geçer. Aynı yöne yeniden geçirmek için önce telefonu düze, 3,5°’nin altına getirirsin. Masada, standda, elde ve kucakta çalışır. Telefonu tamamen dik tutarsan eğim algılanmaz, sıra geçmez. Kendi tarafına dokunmak da sırayı geçirir; dokunmayı ayarlardan kapatırsan sıra yalnız eğince geçer. Eğimi kapatan bir ayar yok.
- Tavla: Hızlı, Normal ve Uzun ayarlar, USBGF turnuva süreleri, maç skoru, katlama küpü, Crawford kuralı ve atılan zarı geleneksel adıyla seslendiren dijital zar. Her hamlede önce gecikme süresi işler.
- Satranç: Fischer artışı, Bronstein, ABD gecikmesi ya da Hibrit seçersin. FIDE’nin 90′ + 30″ gibi çok aşamalı süreleri de kurulur.
- Okey ve domino: 2–4 oyuncu, her birinin süresi ve puanı ayrı; burada eğim çalışmaz, sıra dokununca geçer. Skora dokunup serbest puan yazarsın, kaçıncı elde olduğunuz görünür.
- Oyunculara farklı başlangıç süresi verebilirsin. Uygulama kapanırsa maç duraklatılmış olarak geri gelir; duraklatınca süreleri 30 saniyelik adımlarla düzeltirsin.
- Sesli geri sayım ayarlardan açılır; alarm Kapalı, Normal ya da Güçlü olur. Maç geçmişi ve kazanma oranları telefonda kalır. 11 dil var, Arapça ve Farsça dahil.
- Ücretsiz planda reklamlı satranç saati var. Tek seferlik Premium tavla dahil bütün oyunları açar ve reklamları kaldırır; fiyatını uygulamada görürsün. Turnuva planında organizatör cihaz paketi alır, oyuncular kodla katılır; paketin kaç oyuncuya yettiğini ekip yanıtlar.
- Premium aldığı hâlde reklam gören, iletişim sayfasından Destek konusuyla yazar. Yanlışlıkla alınan Premium’un iadesi önce Google Play’den istenir; bunda [[tiltmatch]] düğmesi göster. Satın alma ve iade belgesi yalnız Turnuva paketleri içindir.
- Hesap gerekmez. Android 7.0 ve üstü.`,
  },
  okulnet: {
    source: 'ee15050b3177',
    text: `Okulun duyuruları, ders programı, yoklaması ve veli randevuları tek uygulamada; herkes rolüne göre ekran görür.
- Hesap: Okulun OkulNet kullanıyorsa sana verilen kodla ya da QR kartla hesabını kendin açar, kullanıcı adını ve şifreni kendin belirlersin. Kod 3 gün geçerlidir; süresi dolarsa ya da şifreni unutursan okul yönetiminden yeni kod istersin. Dışarıdan kayıt yok. Veli, kodunu okuldan, çocuğundan ya da çocuğun öteki velisinden alır ve bütün çocuklarını tek hesaba ekler.
- Duyurular: Öğretmen ya da yönetici yazar; herkese, öğrencilere ya da velilere; tüm okula, bir sınıf düzeyine ya da bir şubeye gönderir. Resim, dosya ve anket eklenir, önemlisi en üste sabitlenir. 30 gün sonra silinir; yalnız yazan kişinin saklamayı seçtikleri kalır.
- Ders programı: Şubeyi ve günü seçersin; saat, öğretmen, derslik ve o an işleyen ders görünür. Yönetici programı PDF olarak yükler ve düzeltir.
- Yoklama: Öğretmen tarihi ve şubeyi seçer, her öğrenciyi geldi ya da gelmedi diye işaretler, isterse hepsini tek dokunuşla geldi yapar. Kaydedince gelmeyen öğrencinin velisine bildirim gider, gelmeyen numaralar deftere geçirmek için listelenir. Yönetici eksik yoklamaları, öğrenci kendi devamsızlığını, veli çocuğununkini görür.
- Veli randevusu: Veli öğretmenin müsait saatlerinden birini ister, öğretmen onaylayınca bildirim gelir.
- Yönetici öğrencileri e-Okul listesinden toplu ekler, kod kartlarını PDF olarak basar.
- Yalnız Türkçe ve İngilizce. İnternet gerekir. Android 7.0 ve üstü.`,
  },
  resvasyon: {
    source: 'eb56d3cf4f9d',
    text: `Restoranda masa, berberde ve güzellik salonunda randevu ayırtma uygulaması. İşletmeler başvurur, onaylanınca listede görünür.
- Restoran: Tarih, saat ve kişi sayısını seçersin; uygulama kişi sayısına uyan en küçük boş masayı 90 dakikalığına atar, masayı sen seçemezsin.
- Berber ve salon: Önce hizmeti, sonra ustayı seçersin; işletmenin çalışma saatlerine, ustanın dolu randevularına ve hizmetin süresine uyan saatler açık kalır.
- Mekânların menüsü ya da hizmetleri, puanı ve yorumları görünür; yorumu yalnız o mekânda randevusu tamamlanmış müşteri yazar. Puana göre sıralama ve favoriler var.
- Yaklaşan rezervasyonu iptal edebilirsin. Randevuya yaklaşık iki saat kala hatırlatma gelir. İşletmede QR kartını gösterirsin.
- Gerçek rezervasyon için hesap ve internet gerekir. Hesapsız deneme modu yalnız örnek işletmelerle çalışır, gerçek yer ayırtmaz.
- Türkçe ve İngilizce.`,
  },
  sprout: {
    source: '2f8aac3ce230',
    text: `Alışkanlık takip uygulaması: her alışkanlığın bir saksı bitkisi. Tamamladıkça büyür, kaçırırsan solar, yeniden tamamlayınca toparlanır.
- Bitkiler: gül, ayçiçeği, elma ağacı, kaktüs. Puan 0’dan 100’e çıkarken bitki beş evreden geçer.
- Puan: Günlük tamamlama 4, haftalık tamamlama 15 puan. Seri sürdükçe büyüme her dönem %10 hızlanır, en fazla iki katına çıkar.
- Kaçırma: Bir gün ya da hafta kaçırırsan seri sıfırlanır ama puan düşmez; üst üste ikincide puan da düşer. Günlük alışkanlığı üst üste üç gün, haftalığı iki hafta kaçırırsan bitki solar. Tatilde alışkanlığı duraklatırsın; seri bozulmaz, hatırlatma da gelmez.
- Geçmiş takviminden eski bir günü sonradan düzeltebilirsin; puan ve seri yeniden hesaplanır.
- İstatistik: son 7 ve 30 gün, haftalık oran, en uzun seri, toplam sulama. Her alışkanlığa ayrı saatte hatırlatma.
- İnternetsiz çalışır. Hesap, sunucu ve bulut eşitlemesi yok; kayıtlar telefonda durur. Telefon değiştirirsen bahçeni yedek dosyasıyla yeni telefona taşırsın. Bahçeni sıfırlarsan bunu geri alabilirsin. Bizde veri olmadığı için veri silme belgesi de yok.
- Türkçe ve İngilizce.`,
  },
  'blok-bulmaca': {
    source: '27264862275e',
    text: `8 × 8 tahtaya blok yerleştirdiğin bulmaca oyunu. Tepside üç parça gelir; dolan satır ve sütunlar temizlenir. Aynı hamlede birkaç çizgi ya da art arda hamlelerde çizgi temizlersen kombo büyür. Sonsuz’da hiçbir parça sığmazsa oyun biter; Zamana Karşı ve iki kişilik maçta tahta yenilenir, puanın kalır.
- Modlar: Sonsuz (rekor; yarım kalan oyununa devam edersin), Macera (24 bölüm; çizgi hedefini tek tepsiyle tamamlarsın), Günlük bulmaca (takvimden, geçmiş günler de açık), Zamana Karşı (hazır süre ya da kendi süren) ve iki kişilik maç. Sonsuz ve Zamana Karşı 9 × 9 ya da 10 × 10 tahtayla da oynanır.
- Macera yıldızları: Bölümü ilk denemede geçersen üç, ikinci ya da üçüncü denemede iki, daha sonra bir yıldız alırsın.
- İki kişilik maç: Biri oda kurup süreyi seçer, öteki oda kodunu yazar. İki telefon aynı Wi-Fi ya da hotspot’ta olmalı; uzaktaki biriyle internet üzerinden maç yok.
- Hesap gerekmez, bütün modlar internetsiz oynanır. Reklam oyun sırasında değil, Sonsuz ve Zamana Karşı’da biten her ikinci oyunun sonunda çıkar; Macera, Günlük bulmaca ve iki kişilik maçta reklam yok. Biten Sonsuz oyununa istersen reklam izleyip bir kez devam edersin.
- Temalar: Gece, Orman, Şafak, Banyo. Kendi fotoğrafını seçersen tahtanın dolu karelerinde görünür, arka plan olmaz. Renk körlüğü desenleri, ses ve titreşim ayarları var. Dil: Türkçe.`,
  },
  'last-hope': {
    source: 'fa42cb07bfb6',
    text: `Salgın sonrası bir dünyada, hayatta kalanları taşıyan zırhlı konvoyu savaş uçağıyla havadan korursun.
- Silahlar: Silah değiştirme düğmesi yok; iki silahın da kendi düğmesi var. Kullanmak istediğinin düğmesine dokununca ateş eder, basılı tutunca sürdürür. Toplam mühimmat sınırı yok. Seri top yaklaşık 20 atışta ısınıp iki saniye kadar kilitlenir, ara verince soğur. Alan atışında üç hak var; bitince sekiz saniyede yeniden dolar. Otomatik taret konvoyu destekler.
- Düşmanlar: yürüyenler, hızlı mutantlar, zincirleme patlayan Şişkin, zırhlı Kabuklu; Prag ve Boston’da iki evreli büyük bir mutant. İlk rota Tokyo’da üç dalga gelir (15, 25 ve 35 yaratık).
- Kartlar: Seviye atlayınca üç karttan birini seçersin (Sıradan, Nadir, Destansı). Görev boyunca iki yenileme hakkın var. Görev bitince kartlar sıfırlanır.
- Yenilince aynı rotayı hemen, aynı ilk kart seçenekleriyle yeniden denersin. Oyunu kapatırsan son dalganın başından devam edersin.
- Kalıcı güçlenme: Kazanınca bir parça alırsın; kaybetsen de en az beş yaratık düşürdüysen yine alırsın. Parçalarla taretin dört kalıcı yükseltmesini alırsın.
- Zorluk: Hikâye, Standart, Kâbus; düşman hızını, dayanıklılığını ve konvoyun aldığı hasarı değiştirir.
- Hikâye: Virüsü keşfeden araştırmacı eşinin izini Tokyo’dan Viyana, Prag ve Rotterdam’a, oradan Boston’a sürersin. Tokyo’daki Kayıp frekans rotasında Mio ve iki yakınını süre bitmeden kurtarırsın.
- İki farklı son var; hangisinin geleceğini Boston’da seçtiğin telsiz kanalı belirler.
- Dil: Konuşmalar ve altyazı yalnız Türkçe, İngilizcesi yok.`,
  },
  'am0-engine': {
    source: '520694009083',
    text: `Gelecek 2D, 2.5D ve 3D oyunlarımız için C++20 ve SDL3 ile sıfırdan yazdığımız oyun motoru; hedef mobil ve PC.
- Yazılanlar: sahne, fizik, ses, varlıklar, arayüz, kayıt, ışıklı 3D çizim, sahne editörü, oyun yardımcıları, 2D animasyon, tilemap, parçacıklar, 2D kamera ve 2D ışık. 3D iskelet animasyonu ve 3D fizik henüz yok. Çevrimiçi çok oyunculu planlanmıyor.
- Oyun mantığı sabit 1/60 saniyelik adımlarla ilerler; aynı girdi aynı sonucu verir. Görüntü her ekrana ölçeklenir.
- Örnek oyunlar motoru sınamak içindir, indirilemez: Yıldız Avı (3 can; yıldız 1 puan getirir, meteor bir can götürür), Kutu Kulesi (vinçten sandık bırakıp kule kurma) ve Küp Koşusu (üç şeritli 3D koşu).`,
  },
};
