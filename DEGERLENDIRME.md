# Minik Kıyamet — Değerlendirme

`_ortak\DEGERLENDIRME.md` sürecine göre yapıldı (18 Ara 2026). Ölçümlerin hepsi bu makinede alındı: i5-10210U, Intel UHD, headless Edge. Sayılar `test/sonuc/` dosyalarında ve aşağıdaki komutlarda.

## 0. Gerçekten çalıştırınca görülen davranış
- **Sayfa:** Konsol hatası 0. Bu, 960x540, 800x450, 640x360, 390x780 ve 1280x720 boyutlarının hepsinde ve üç sekmede ölçüldü. Panellerde çakışma ya da ekran dışına taşma yok.
- **Girdi:** Gerçek fare olaylarıyla (CDP) denendi:
  - Tıklama aracı uyguluyor.
  - Sol sürükleme kaydırıyor, sağ sürükleme döndürüyor, tekerlek yakınlaştırıyor.
  - Sürükleme sonunda istemeden araç uygulanmıyor.
  - Klavyede 5 hortumu seçiyor, Boşluk duraklatıyor.
- **Tekrar oynat:** 8 eylemi aynı tohumla baştan oynattı. Sonuç 146 yıkılan yerine 143 çıktı. Farkın nedeni henüz bulunmadı; çekirdek testinde (tsunamili senaryo dahil) adım bazlı tekrar birebir aynı.
- **Ekran görüntüsü:** PNG `minik-kiyamet-<tohum>.png` olarak üretildi.
- **Ses:** WebAudio çalışıyor (state running, rms 0,07).
- **Performans:**

  | Şehir | Bina | Süre | fps (en kötü) | Yavaş kare | Çizim çağrısı | Bellek |
  |---|---|---|---|---|---|---|
  | Büyük | 5660-5730 | 4 dk bot (166 felaket) | 57 (53) | 3 | 15-19 | 10-12,6 MB, büyüme yok |
  | Orta | 2658 | 2 dk bot | 56-57 (53) | – | 15-18 | 11,6-12,3 MB |

  Uyarlamalı kalite hiç devreye girmedi (ölçek 1).
- **Çekirdek:** Benzetim maliyeti en ağır profilde 0,65 ms/sn. `node test/core.test.mjs`: TÜM TESTLER GEÇTİ.

## 1. Referans alınan oyunlar
1. **IKINCI-GRUP.md'deki referans tarayıcı felaket kutusu:** Sol alt panel ve sekmeli menüsüyle tarzın asıl örneği. Yavaş çalışıyor, hedefi yok.
2. **Şehir kurma oyunlarının felaket modları (SimCity tarzı):** Felaket burada yan özellik. Hasarın sonucu (yangın, onarım) şehir yönetimine bağlı.
3. **Cities: Skylines tarzı doğal afet eklentileri:** Tsunami ve deprem gibi gerçekçi afetler var, ama ağır bir masaüstü oyunu.
4. **Fizik tabanlı yıkım kutuları (Teardown tarzı):** Ayrıntılı yıkım, yüksek donanım ister.
5. **Evren ve gezegen kum havuzları (Universe Sandbox tarzı):** "Dokun ve sonucu izle" döngüsü, deney odaklı.

## 2. Rakiplerle karşılaştırma (10 ölçüt, 10 üzerinden)
| Ölçüt | Biz | Referans tarayıcı | Şehir kurucu felaketi | Fizik yıkım kutusu |
|---|---|---|---|---|
| Açılış hızı ve donanım | 9 | 4 | 5 | 3 |
| Akıcılık (fps) | 9 | 3 | 6 | 6 |
| Araç çeşidi | 7 | 6 | 6 | 7 |
| Görsel etki | 6 | 6 | 7 | 9 |
| Etkiler arası etkileşim | 6 | 3 | 6 | 7 |
| İlk 60 saniye | 8 | 6 | 4 | 6 |
| Uzun süreli oyun | 5 | 2 | 8 | 7 |
| Küçük ekran ve dokunmatik | 8 | 3 | 1 | 1 |
| Tekrar ve paylaşım | 7 | 1 | 3 | 4 |
| Hata dayanıklılığı | 8 | 5 | 7 | 7 |

### Üstün olabileceğimiz yerler (kural 2) ve uygulananlar
1. **Hız (zaten var):** Büyük şehirde 5700 bina ve aynı anda 5 felakette Intel UHD'de 57 fps. Referans tarayıcı oyunu yavaş çalışıyordu.
2. **Görevler (eklendi):** 10 isteğe bağlı hedef, kalıcı kayıt, rapor satırı ve sekme sayacı. Tarzdaki oyunlarda hedef yok. Bu, uzun süreli oynamaya yön veriyor ve oyunu şişirmiyor.
3. **Felaketler arası etkileşim (eklendi):**
   - Denize düşen göktaşı kıyıya dev dalga gönderiyor.
   - Sel yangını zaten söndürüyordu; bu artık bir görev.
   - Yangın sokakları aşmıyor, ama blok içinde yayılıyor.
4. **Tekrar oynat (zaten var):** Gerekirse tohumla ve ekran görüntüsüyle paylaşılabilir.

## 3. Oynanış simülasyonu: sekiz ayrı oynanış
`node test/profil-sim.mjs` her profili oyunun kendi çekirdeğiyle oynatır. Profiller kendi hedefleriyle, temposuyla, araç seçimiyle ve güç ve yarıçap ayarlarıyla oynuyor.

"Boşa" ölçütü: etkinin süresi boyunca (en çok 10 sn) hiçbir binayı değiştirmeyen eylemlerin oranı.

| Profil | Boyut | dk | Eylem | Araç | En yüksek yıkım % | %50'ye sn | Boşa % (önce → sonra) | Görev | ms/sn |
|---|---|---|---|---|---|---|---|---|---|
| sıradan | orta | 8 | 35 | 6 | 40,5 | – | 0 → 0 | 4/10 | 0,11 |
| acemi | orta | 6 | 46 | 3 | 54,1 | 324 | 0 → 0 | 4/10 | 0,08 |
| hırslı | orta | 10 | 88 | 4 | 94,7 | 42 | 5 → 5 | 5/10 | 0,57 |
| hikâye | orta | 12 | 32 | 6 | 13,9 | – | 19 → 19 | 4/10 | 0,11 |
| keşifçi | 3 boyut | 12 | 61 | 8 | 52 | 136 | 5 → 3 | 7/10 | 0,15 |
| yoğun | büyük, 3× | 10 | 96 | 6 | 93 | 113 | 0 → 0 | 7/10 | 0,65 |
| telefon | küçük | 4 | 25 | 4 | 46,5 | – | 4 → 4 | 3/10 | 0,02 |
| yayıncı | orta | 10 | 64 | 6 | 93,5 | 203 | 28 → 28 | 5/10 | 0,21 |

Boşa giden eylemlerin çoğu, enkaz alanına uygulanan yangın ve yıldırım. Profiller enkazı "görmeden" tıklıyor. Gerçek oyuncu enkazı görür; yine de artık oyun bunu söylüyor: "Burada yanacak bina kalmadı" ya da "Yakında ayakta bina yok".

## 4. Sekiz oyuncu profili: değerlendirme ve puanlar
| Profil | Puan | Gerekçe |
|---|---|---|
| sıradan | 7 | İlk tıklamada göktaşı 40 bina yıkıyor, etki hemen görülüyor. 8 dk'da 4 görev kendiliğinden geliyor. |
| acemi | 7 | Tanıtım ve ipucu yeterli. Varsayılan araç göktaşı olduğu için ilk deneme hiç boşa gitmiyor. |
| hırslı | 6 | Şehri 42 sn'de yarıya indiriyor. Sonrası "yeni şehir" döngüsü; meydan okuma az. |
| hikâye | 6 | Deprem, yangın, sel, hortum zinciri kurulabiliyor. Aynı noktaya tekrar uygulayınca enkaz yüzünden etkisiz kalıyor. |
| keşifçi | 7 | 8 araç, 3 boyut, uç ayarlar ve tsunami keşfi. En çok görevi (7/10) bu profil tamamlıyor. |
| yoğun | 7 | 5700 bina, 3× hız, en yüksek güç: 57 fps, sınırlı efekt sayısı, NaN yok. |
| telefon | 7 | 390x780'de paneller çakışmıyor. 4 dk oturumda 3 görev tamamlanıyor. Dokunmatik kaydırma ve yakınlaştırma yalnız kodda denendi. |
| yayıncı | 6 | Gece ışıkları, ateş topu, hortum ve dalga görsel olarak güçlü. Zincirleme anlarda aynı alana tekrar vurmak boşa gidiyor. |

## 5. Tespit edilen sorunlar (önem sırasıyla) ve yapılanlar
1. **Patlama anında görünür bulut ya da ateş topu yoktu**, yalnızca halka vardı. Eklenenler:
   - Havuzlanmış ateş topu (5 küre, dumana dönüşüyor)
   - Normal karışımlı şok kubbesi
   - Daha iri ve yüksek parçacıklar
2. **Duraklatınca efektler parçacık üretmeye ve sarsıntıya devam ediyordu.** Duraklatmada üretim, sarsıntı ve araç ya da ağaç hasarı artık duruyor.
3. **Yangın hiç yayılmıyordu (test hatası).** Tek tohumda şanssız bir rastgele diziydi. Yayılma oranı 0,14 → 0,2 yapıldı. Test 6 tohumla ortalama yayılmayı ölçüyor; her tohumda 15 bina yanıyor ve yangın sokağı aşmıyor.
4. **Telefonda Şehir ve Görünüm sekmelerinin düğmeleri yatay kaydırmada gizleniyordu** (1 ve 3 düğme). Düğmeler artık satıra sarılıyor. Rapor paneli üst panelin gerçek yüksekliğine göre yerleşiyor.
5. **Enkaza tıklama sessizce boşa gidiyordu.** Yangın ve yıldırım için bildirim eklendi. Yıldırım arama yarıçapı max(20, r) → max(30, 1,5r) oldu.
6. **Uzun süreli oyun zayıftı.** Görevler ve tsunami eklendi (bkz. 2).
7. **Denize düşüş kahverengi toz bulutu ve gri ateş topu çıkarıyordu.** Artık beyaz su sıçraması çıkıyor; ateş topu ve yanık izi yok.

## 6. Yeniden test: ilk ve son
- Çekirdek testi: önce 1 hata (yangın yayılımı), sonra TÜM TESTLER GEÇTİ. Tsunami, görev ve bozuk kayıt testleri eklendi.
- Bozuk görev kaydı denemesi:
  - `{bozuk` → 0/10, hata yok.
  - `['ilk','gok25',42,null,'yok']` → 2/10.
- Arayüz: 5 boyutta ve 4 sekmede çakışma 0, kesik görev yazısı 0 (kısaltmadan önce 640x360'ta 1, 390x780'de 2 vardı).
- Performans değişmedi: orta şehirde görev ve dalga eklendikten sonra 56-57 fps, bellek 12 MB.

## 7. Genel başarı puanı
**6,6 / 10.** Hızlı, çakışmasız, hatasız ve ilk dakikada etkileyici. Eksiler: görsel ayrıntı fizik tabanlı rakiplerden çok geride, uzun süreli oyun 10 görevle sınırlı.

## 8. Henüz çözülmemiş eksikler
- Aynı alana tekrar vurmak enkaz yüzünden etkisiz kalıyor. Şimdilik yalnız bildirim var; enkaz yangını gibi bir görsel karşılık yok.
- Görevler tamamlandıktan sonra yeni hedef yok.
- Tarayıcıda tekrar oynatma küçük fark verdi (146 ↔ 143); çekirdekte birebir aynı, tarayıcıdaki nedeni bulunmadı.
- Yıkılan binalar düz enkaz kutusu olarak kalıyor; enkaz yığını ve moloz ayrıntısı yok.

## 9. Yapılamayan testler
- Gerçek telefon ve dokunmatik ekran: yalnız mobil öykünme ve boyut denendi. İki parmak yakınlaştırma elle denenmedi.
- Gerçek ses kalitesi: yalnız ses düğümünün çalıştığı ve sinyal düzeyi ölçüldü, dinlenmedi.
- Başka tarayıcılar (Firefox, Safari) ve itch.io iframe içi çalışma.

## 2b eki. Varsayımsal harcama senaryosu (18 Ara 2026)
**Satılacak anlamlı bir şey yok.** Oyunda para birimi, kilit, bekleme ya da kıtlık yok. 8 aracın, 3 şehir boyutunun ve bütün ayarların hepsi ilk saniyeden açık. Akla gelen alımlar şunlar:
- **Görev atlama:** Güç satmıyor, yalnız tek uzun vadeli hedefi siliyor; anlamsız.
- **Görünüm:** Gece teması zaten saat kaydırıcısında var. Şehir renk temaları satılabilirdi, ama oyunda böyle bir içerik yok; uydurulmadı.

Bu yüzden üç düzey aynı oyunu oynar. Fark yalnız varsayımsal "görev atlama"dan gelir:

| | Bedava | Az harcayan (1 görev atlar) | Bol harcayan (hepsini atlar) |
|---|---|---|---|
| Tüm araçlara erişim | 0 sn | 0 sn | 0 sn |
| 10 görevin hepsi (görevi bilerek kovalayan oyuncu) | 82 sn, 15 eylem (ölçüm) | ~60 sn: "yarısını yık" atlanırsa (akıl yürütme) | 0 sn (akıl yürütme) |
| Rastgele oynayan oyuncu, 4-12 dk | 3-7 görev (ölçüm, bölüm 3) | +1 | 10 |
| Geriye kalan | serbest oyun | serbest oyun | serbest oyun, hiç hedef yok |

- Ölçüm: `node test/harcama-sim.mjs` → `test/sonuc/harcama.txt`.
- Bedava oynayan hiçbir duvara çarpmıyor. En uzun süren görev "şehrin yarısını yık": 6 deneme, 24 sn.

**Bulunan tasarım hatası (düzeltildi):** "En yüksek kuleye yıldırım" görevi, o kule başka bir felaketle yıkılınca o şehirde imkânsız kalıyordu. Görev kovalayan oyuncu 193 deneme yapıp takıldı. Görev artık ayakta kalan en yüksek binayı sayıyor. Düzeltmeden sonra 10/10, 82 sn; çekirdek testleri geçti.

**Sonuç:** Görevler çok kısa. Bilerek oynayan oyuncu 1,5 dakikada bitiriyor, yani uzun vadeli hedef zayıf (bölüm 8'deki eksik doğrulandı). Satış düşünülseydi bile oyunun sorunu kıtlık değil, hedef azlığı.

Gerçek insanın gerçek parayla nasıl davranacağı test edilemedi.

## Rekabet incelemesi eki (18 Ara 2026, akşam)

Ayrıntı `REKABET.md`. Bu değerlendirmedeki türsel referanslar ("... tarzı") bu turda gerçek rakip sayfalarıyla değiştirildi.
Okunan kaynaklar: 11 rakip, ~73 yorum. Town Devastator ve SimNado tarayıcıda denendi, ikisinin de oyun içine girilemedi. Kendi oyunun yayındaki
sürümü gerçek fare olaylarıyla 5 dk oynatıldı.

Değişen yerler:
- **Uzun süreli oyun (5 → 6):** 8 usta görevi eklendi. Görev kovalayan model ilk 10'u 82 sn'de, usta görevlerini 140 sn'de
  daha bitiriyor [ölçüm]. Puan yalnız bir artıyor [yargı]: hedefli süre hâlâ kısa.
- **Etkiler arası etkileşim (6 → 7) [yargı]:** ateş hortumu eklendi. Belirlenimci; tekrar oynatma testi geçti.
- **Bölüm 8:** "Görevler tamamlandıktan sonra yeni hedef yok" yerine artık "usta görevlerinden sonra yeni hedef yok".
- Genel puan 6,6 → 6,8 [yargı].

## Görsel yenileme sonrası not (19.12.2026)
- Görünüş "oyuncak kutusu" paletine geçti (REKABET.md §9). Oynanış ve denge değişmedi; profil ölçümleri geçerli.
- Okunurluk: en düşük yazı kontrastı 4.2 (BAŞLA, büyük yazı). Diğer yazılar 4.7–13.3. Kare hızı değişmedi (56).

