# Minik Kıyamet — Rekabet incelemesi (18 Aralık 2026)

Süreç: `_ortak\REKABET-INCELEMESI.md`. Ölçümler **[ölçüm]**, yorumlarım **[yargı]** diye ayrıldı.
Rakip sayfaları ve yorumlar WebSearch/WebFetch ile okundu (alt ajan, yalnız okuma). Tarayıcıda oynanan oyunlar başsız
Edge'de CDP üzerinden **gerçek fare ve tuş olaylarıyla** oynandı.

## 1. Referans

- SBYSIM paylaşımı (@equan_p, `threads.com/share/Fha_G7dJ1`): **açılamadı**, giriş duvarı döndürdü.
- "SBYSIM" adıyla oyun sayfası, site, itch ya da Steam kaydı **bulunamadı** (iki arama).
- Bilinen özet: gerçek şehir haritası üstünde 3D felaket sandbox'ı, hedefsiz.
- Karşıladığımız: 3D şehirde dokun-izle felaket döngüsü, çok felaket türü, hedefsiz oyun.
- Karşılamadığımız: gerçek harita. Bizim şehrimiz tohumla üretiliyor; gerçek harita verisi dış servis ister, eklemedim.

## 2. Rakipler

| Rakip | Platform, fiyat | Döngü ve içerik | Hedef / ilerleme | Puan / yorum | Kaynak | Durum |
|---|---|---|---|---|---|---|
| Town Devastator | itch.io HTML5, ücretsiz | Büyüyen şehri yık; belediyenin parası ~20 dk'da biter. Çekirge, yangın, yanardağ, uzaylı | Felaketler kademeli açılır, tüm binaları yık | 6 yorum, çoğu olumlu | beardyluke.itch.io/town-devastator | Açıldı, oyun içine girilemedi |
| SimNado | itch.io HTML5 (oyun yarışması), ücretsiz | 3 faz, her biri 45 sn: şehir kur, hortumla yık, arabayla kaç | Zorunlu hedefler (%20 kapsam, %5 yıkım) | Yorum yok | remco.itch.io/simnado | Açıldı, başlatılamadı |
| City Chaos Sandbox | CrazyGames tarayıcı, ücretsiz | Piksel şehir, 7 felaket (kara delik dahil), 4 şehir, 20+ araç, yavaş çekim, yeniden kur | Hedefsiz | 9,3 / 3955 oy | crazygames.com/game/city-chaos-sandbox | Yalnız sayfası |
| Bring It Down Sandbox | CrazyGames tarayıcı, ücretsiz | Birinci şahıs voksel liman şehri, 9 silah, 9 felaket, 21 dil | 50 görev × 3 yıldız, 41 gizli, toplanabilirler | 9,2 / 987 oy | crazygames.com/game/bring-it-down-sandbox | Yalnız sayfası |
| Skybreaker: Rebuild Protocol | Steam erken erişim, 1,39 $ | Meteor, yıldırım, hortum, kara delik; minik hayatta kalanlar yeniden kurar | Alet yükseltme, başarım, liderlik | %90 olumlu, 21 yorum | store.steampowered.com/app/4434730 | Sayfası ve 10 yorum |
| Instruments of Destruction | Steam, 9,49 $ | Araçla fizikli bina yıkımı, araç editörü | Kampanya, 90+ seviye, 3 yıldız, sandbox | %91 olumlu, 1438 yorum | store.steampowered.com/app/1428100 | Sayfası ve 10 yorum |
| Unnatural Disaster | Steam erken erişim + mobil, 9,99 $ | Doğal afetle gökdelen yıkma (ters şehir kurucu) | Hikâye, arcade, sandbox, günlük görev | %81 olumlu, 16 yorum | store.steampowered.com/app/1414400 | Sayfası ve 20 yorum |
| Crumbling City | Steam erken erişim, 5,79 $ | Dinozor olarak gökdelen yıkma | Görev, element silahları | 6 yorum (5 olumlu) | store.steampowered.com/app/1520290 | Sayfası ve 6 yorum |

Diğer açılan küçük sayfalar: City Destruction 2D, Crazy Tornado City (itch, tek mekanik) ve The Destruction Project
(yalnız Windows). Oturum süresi yalnız SimNado (2-3 dk) ve Town Devastator (~30 dk) sayfasında var.

**Tarayıcıda oynama denemesi** [ölçüm]: 18 Ara, başsız Edge, gerçek CDP fare ve tuş olayları. İki deneme yapıldı:
önce 100 sn rastgele, sonra 90 sn hedefli sürücüyle.
- **Town Devastator** (Unity WebGL):
  - Menü ve FAQ ekranı açıldı. FAQ ekranında para birimi, kilitli felaketler ve 20 dk süre anlatılıyor.
  - NEW GAME'e yapılan tıklamalar oyunu başlatmadı. Oyunun içi **görülmedi**.
- **SimNado** (Godot web):
  - Şehir ve "Press to Start!" ekranı geldi. Tıklama, Space ve Enter başlatmadı.
  - Ana iş parçacığı tıkanıyordu: 90 sn'de yalnız 11 girdi işlenebildi; konsolda 119 ses arabelleği uyarısı.
  - Oyunun içi **görülmedi**.
- Bu makinede iki rakibin de oyun içine girilemedi. Rakip satırları sayfa ve yorum okumasına dayanıyor.
- Önceki değerlendirmede ölçülen Pırpır rakibi Neon Rooftop Runner 3D de bu makinede 6-15 kare/sn'deydi.
  - Tarayıcı 3D oyunlarının zayıf donanımda zorlandığına ikinci bir örnek [yargı].

## 3. Oyuncu yorumları

Örneklem **küçük: yaklaşık 73 yorum**.
- Steam: yaklaşık 56. Her oyunda yalnız ilk 10'u okunabildi; bazı sayfalar örtüşüyor.
- itch.io: 17.

Reddit ve CrazyGames yorumları açılamadı. Eğilim gösterir, istatistik değildir.

| | Madde | Kaç yorumda (kaba) | Kaynak |
|---|---|---|---|
| Övülen | Yıkımın tatmini, güç hissi | ~14 | steamcommunity.com/app/4434730/reviews; beardyluke.itch.io/town-devastator |
| Övülen | Sandbox serbestliği, basit fikir | ~8 | steamcommunity.com/app/1414400/reviews |
| Övülen | Felaket birleşimleri ve mizah (ateş hortumu, yeniden kuran minik inşaatçılar) | ~5 | steamcommunity.com/app/4434730/reviews; /app/1414400/reviews |
| Şikâyet | Az içerik, az felaket, tekrar | ~6 | steamcommunity.com/app/1414400/reviews; /app/1428100/reviews |
| Şikâyet | Performans ve teknik sorun | ~3 | aynı |
| Şikâyet | Yavaş ilerleme, angarya hedef | 1-2 | steamcommunity.com/app/4434730/reviews |
| İstenen | Daha çok felaket, felaket birleşimi, çoklu kayıt, büyük harita, yollarda araçlar | her biri 1-2 | aynı; beardyluke.itch.io/town-devastator |
| Bırakma | İçerik azlığı, tekrar | 1-3 | aynı |

- Town Devastator yorumlarından biri: "Destruction of the city is VERY satisfying." (itch.io).
- Yorum yazılan oyun süreleri çoğunlukla 0,2-15 saat. 100 saati aşanlar yalnız hedefli ve derin oyunlarda (IoD, UD).
  - Hedefsiz sandbox'ın kısa oturum ürettiğine dair zayıf bir ipucu [yargı].

## 4. Kendi oyunum: yayındaki sürüm, gerçek girdi [ölçüm]

`https://furkiozknn.github.io/minik-kiyamet/`, temiz profil, 1280x720, başsız Edge. Girdi gerçek CDP fare olayları.

Senaryo (`test/surucu-ilk.js`):
- BAŞLA'ya bas, varsayılan araçla şehre iki kez tıkla.
- Altı aracı sırayla dene, Görevler sekmesine bak, kaydır.
- Sonra 4 dk boyunca rastgele araç ve nokta.

**Bu bir insan değil.**

- **İlk 30 sn:**
  - Tanıtım kartı ne yapılacağını tek paragrafta söylüyor, BAŞLA belirgin.
  - İlk tıklamadan sonraki 1,5 sn'de iki görev tamamlandı ("İlk felaketini başlat", "Tek göktaşıyla 25 bina yık").
  - İlk ödül hemen geliyor.
- **İlk 5 dakika:** 75 felaket, 632 bina yıkıldı, hasar %24.
  - Görevler: 1. dk'da 3/10, 2. dk'da 6/10, 2,5. dk'da **7/10**.
  - Kare hızı 57 (en düşük 53), konsol hatası 0.
- **Takıldığı yer:**
  - Görevler hızla bitiyor. Görev kovalayan model 10 görevi 82 sn'de bitiriyor (`test/sonuc/harcama.txt`); sonrasında hedef yok.
  - Yıkılan alan düz gri parsellere dönüşüyor; aynı yere tekrar vurmak etkisiz (önceki değerlendirmede de vardı).
- **"Bir daha" anları:** hortumun şehirde dolaşması, denize düşen göktaşının dalgası, bloğa yayılan yangın [yargı].

### Yan yana

| An | Rakipte | Bizde |
|---|---|---|
| İlk dakika | City Chaos ve Bring It Down kontrol listesiyle açılıyor; SimNado zorunlu fazlarla | Tanıtım kartı ve BAŞLA, ilk tıklamada görev |
| Uzun hedef | Bring It Down 50 görev × 3 yıldız; Town Devastator felaket açma; Skybreaker yükseltme | 10 görev (bu turda +8 usta görevi) |
| Felaket birleşimi | Unnatural Disaster'da ateş hortumu övülüyor | Sel yangını söndürüyor, denize göktaşı dalga yapıyor (bu turda +ateş hortumu) |
| Kare hızı, Intel UHD | SimNado bu makinede başlatılamadı (ana iş parçacığı tıkalı); Town Devastator ölçülemedi | 57 kare/sn, büyük şehirde 5700 bina |

### Yayın sayfası (itch.io)

- Kapak ve 4 ekran görüntüsü, video yok.
- Rakip tarayıcı sayfaları (Bring It Down, City Chaos) ilk satırda içerik sayısı veriyor: 9 felaket, 50 görev, 21 dil.
  - Bizim sayfada da sayılar var, ama Türkçe.

## 5. Fark tablosu

### Eklenmeli
| Madde | Kanıt | Etki | İş | Risk |
|---|---|---|---|---|
| İkinci kademe görevler (10 görev bitince açılan usta görevleri) | Kendi oynayış: 2,5 dk'da 7/10. Kovalayan model 82 sn'de 10/10. Yorum: az içerik/tekrar (~6). Bring It Down: 50 görev × 3 yıldız | Hedefin sürmesi | Orta | Ulaşılamayan hedef: çekirdek testiyle ölçülmeli |
| Ateş hortumu: yanan binaya giren hortum alev alır ve yolunu tutuşturur | Yorum: birleşimler övülüyor (~5), birleşim isteniyor (Town Devastator). Önceki değerlendirmede "etkiler arası etkileşim" güçlü yanımız | Keşif anı, "bir daha" | Orta | Belirlenimci tekrar oynatma bozulabilir: test edilmeli |
| Enkaz yığını ve tekrar vurulunca karşılık | Kendi oynayış: düz gri parseller. Önceki değerlendirme bölüm 8 | Görsel tatmin | Büyük | Çizim yükü |
| İngilizce dil | itch.io kitlesi; Bring It Down 21 dil | Erişim | Büyük | Metin taşmaları |

### Çıkarılmalı ya da sadeleştirilmeli
| Madde | Kanıt | İş |
|---|---|---|
| Yok. Arayüz 4 sekmede çakışmasız, ilk 30 sn'de anlaşılıyor; çalışan şeyi kısmadım | Kendi oynayış ve önceki boyut testleri | — |

### Düzeltilmeli
| Madde | Kanıt | İş |
|---|---|---|
| Görevler bitince sessizlik | Kendi oynayış ve kovalayan model | Usta görevleriyle birlikte çözüldü (açılış bildirimi) |

### Üstün olabileceğimiz alan
- **Zayıf donanımda akıcılık:** 5700 binalık şehirde 57 kare/sn **[ölçüm]**. Rakip yorumlarında performans şikâyeti var (~3).
- **Kurulumsuz ve reklamsız.**
- Güçlendiren madde: ateş hortumu. Felaket birleşimi tarayıcı rakiplerinde yok ya da sayfalarında yazmıyor.

### İlk 5 (önem sırası)
1. Usta görevleri (orta) — **uygulandı**
2. Ateş hortumu (orta) — **uygulandı**
3. Sayfaya İngilizce kısa açıklama ve "60 fps, kurulumsuz" vurgusu (küçük, sayfa işi) — önerildi, ana oturumun
4. Enkaz yığını ve tekrar vuruşa karşılık (büyük) — önerildi
5. İngilizce dil (büyük) — önerildi

## 6. Uygulananlar ve sonuç

Yedek: `_yedek\sehir-sandbox_20261218-175237_rekabet-oncesi.zip`.

**1. Usta görevleri** (`USTA`, 8 hedef)
- 10 görev bitince Görevler sekmesi usta listesine geçer; satır sayısı aynı kalır. Bildirim: "10 görev tamam! Usta görevleri açıldı".
- Hedefler:
  - tek göktaşıyla 200 bina
  - tek depremle 60 bina
  - tek hortumla 60 bina
  - aynı anda 100 bina yansın
  - hortumu yangına sok (ateş hortumu)
  - 7 felaketin hepsini kullan (aynı şehirde)
  - büyük şehrin yarısını yık
  - yarı yıkık şehri tam onar
- Usta görevleri 10 görev bitmeden sayılmaz.

**2. Ateş hortumu**
- Hortum yanan bir binanın üstünden geçince alev alır: huni turuncuya döner, kıvılcım saçar, "ATEŞ HORTUMU!" bildirimi çıkar.
- Sonra yolundaki binaları tutuşturur.
- Belirlenimci (tohumlu rastgelelik), tekrar oynatmada aynı sonuç.

Ölçümler [ölçüm]:
- **Çekirdek testleri:** tümü geçti, yeni bölüm dahil.
- **Ulaşılabilirlik:** her usta hedefi 6 şehirde (küçük ve orta, 3'er tohum) en yoğun noktaya en yüksek güçle denendi.
  - Göktaşı 200: 6/6, hortum 60: 6/6, yangın 100: 6/6, deprem 60: 4/6.
  - Ateş hortumu oluştu ve sonrasında 32 binayı tutuşturdu.
  - Büyük şehrin yarısı ve tam onarım görevleri verildi.
  - Ateş hortumlu oynanış tekrar oynatılınca aynı sonucu verdi.
- **Görev kovalayan model** (`test/usta-sim.mjs`, `test/sonuc/usta.txt`):
  - İlk 10 görev 82 sn'de bitiyordu; usta görevleri **140 sn daha** sürdü (8/8). En çok deneme: büyük şehrin yarısı 9, tam onarım 19.
  - Bu model her şeyi bilen bir oyuncu; insan için süre daha uzun olur [yargı].
- **8 profil** (`test/sonuc/profil-rekabet-once.txt`, `-sonra.txt`):
  - Hiçbir profil 10 görevi bitirmiyor, bu yüzden usta görevleri profillerde görünmüyor.
  - Görev sayıları aynı, yalnız sıradan profil 4 → 3. Ateş hortumu aynı tohumda rastgele sırasını değiştirdiği için dallanma farkı.

### Tarayıcıda doğrulama [ölçüm]

Yerel sunucu, başsız Edge, tam görünür alan öykünmesi.
- **Usta listesi** (kayıtta 10 görev ve 2 usta görevi): 960x540, 390x780 ve 1280x720'de sekme "Usta 2/8".
  - 9 satır (başlık ve 8 görev). Görev paneli rapor, ayar ve ipucu panelleriyle çakışmıyor.
  - Konsol hatası 0. Telefonda kesilen üç görev adı kısaltıldı.
- **Ateş hortumu, 1280x720:** yangının içine hortum.
  - Huni turuncuya döndü, kıvılcım saçtı, 30 bina yanıyordu (ekran görüntüsü `test/out/rk/v-ates-hortumu.jpg`).
  - "ATEŞ HORTUMU!" bildirimini aynı anda gelen görev bildirimi örttü: iki bildirim çakışınca sonuncusu görünüyor.
  - Konsol hatası 0.

## 7. Önerilip yapılmayanlar
- Enkaz yığını ve tekrar vuruşa görsel karşılık (büyük).
- İngilizce dil (büyük).
- Gerçek harita (dış veri servisi gerekir; kural gereği yapılmadı).
- itch.io sayfasına İngilizce kısa açıklama (sayfa işi, ana oturumun).

## 8. Test edilemeyenler
- Gerçek insan oyuncu: oynayış betikli bir model.
- Rakiplerin uzun oturumu: yalnız 100'er saniye, görmeden tıklanarak oynandı.
- Reddit, CrazyGames yorumları ve SBYSIM'in kendisi açılamadı.
- Telefon ve gerçek dokunmatik.

## 9. Görsel yenileme (6b, 19 Aralık 2026)

- **Yön:** "Oyuncak kutusu". Krem kâğıt arayüz, mercan vurgu, sıcak pastel binalar, mor-gri yollar, krem ufuk sisi ve hafif kenar gölgesi (vinyet).
- **Dersler (fikir düzeyi):**
  - Minyatür/oyuncak şehir oyunlarında sıcak, doygunluğu düşük renkler "maket" hissi veriyor.
  - Eski görünüş (lacivert yarı saydam paneller, gri-mavi binalar) sıradan bir şehir kurma oyununa benziyordu.
  - Diğer 11 oyunun çoğu koyu arayüzlü (ekran-1 görüntüleri yan yana konup bakıldı). Açık krem arayüz Minik Kıyamet'i ayırıyor.
- **Palet** (tek yer: CSS `:root` ve `PAL`, zemin `PAL.ground`):
  - Arayüz: mürekkep `#272744`, ikincil `#55557a`, kâğıt `#fbf5ef`, düğme `#f2e6da`.
  - Vurgular: mercan `#e2574c` (yazıda `#b13a2e`), lavanta `#6e5f8a`, tamam `#2f7d4f`.
  - Binalar: evler kum/şeftali `#f6e3c6 #f2d3ab`, çatılar mercan/erik `#d0674f #8b6d9c`, apartmanlar gül-bej `#e7c8b4 #c69fa5`, kuleler lavanta-mavi `#9aa9c9 #a497bd`.
  - Zemin: çimen `#a7c97f`, yol `#5f5a73`, kaldırım `#e9e1d5`.
- **Kontrast [ölçüm, WCAG formülü]:**

  | Renk çifti | Eski | Yeni |
  |---|---|---|
  | Metin / panel | 16.2 | 13.3 |
  | Vurgulu sayı / panel | 12.5 | 5.5 |
  | Başlık / panel | 11.5 | 5.3 |

  Yeni paletin diğer çiftleri: ikincil yazı 6.5, tamamlanan görev 4.7, seçili düğme 4.9, BAŞLA 4.2 (20 px kalın, büyük yazı sınırı 3). Sağ alttaki ipucu eskiden 3B sahnenin üstünde gölgeli beyaz yazıydı. Şimdi krem zemin üstünde 13.3.
- **Tutarlılık:**
  - Bütün panellerde aynı köşe (12 px), aynı alt gölge (3 px mürekkep) ve tek vurgu rengi.
  - Seçili sekme koyu zemin üstünde krem yazı. Seçili araç mercan çerçeveli.
  - Bildirim ve afiş krem/mercan. BAŞLA'ya basınca düğme aşağı iniyor.
- **Önce/sonra** (aynı tohum 7, aynı sahne): `ekran/v6b-once-*.jpg` ve `ekran/v6b-sonra-*.jpg` (karışık felaket, gece, 640x360 tanıtım, 960x540 arayüz).
- **Ölçüm:**
  - Kare hızı önce 56, sonra 56 (başsız Edge, 1280x720, 2920 bina, aynı adımlar).
  - Konsol hatası 0.
  - Tanıtım kartı 1280x720, 960x540 ve 640x360'ta kaydırmasız sığıyor (önce ve sonra ölçüldü; kart 38–322 px, 360 px yükseklikte).
  - Paneller çakışmıyor.
- **İki kişi kipi:** yok. Oyun tek kişilik serbest bir yıkım kutusu.
- **Yayın görselleri yeniden üretildi:** kapak, ikon, afiş ve 4 ekran görüntüsü, yeni görünüşle.
- **Test edilemeyen:** Intel UHD'de gerçek tarayıcı penceresi, renk körlüğü (bilgi yalnız renkle verilmiyor; görev ✓/○ işaretli, ama simülasyonla bakılmadı).

## 10. Volkan (içerik, 19 Aralık 2026)
Görev bitince hedefin sürmesi usta görevleriyle çözülmüştü; kalan en değerli içerik eksiği yeni bir felaket ve birleşimdi. Volkan eklendi: yangınla birleşir, yıkım ve tutuşturma süreye yayılır (ayrıntı DURUM.md).
