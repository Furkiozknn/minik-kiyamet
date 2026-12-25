# Minik Kıyamet — Durum

Tarayıcıda oynanan oyuncak şehir felaket kutusu. Tek dosya `index.html`, three.js 0.160 (importmap, `three/` klasörü). Görsel ve ses kodla üretiliyor.

## Yapılanlar
- **Aşama 1:** Tohumlu şehir üretimi:
  - yollar, parseller, park, sahil, nehir ve köprüler;
  - 3 boyut: küçük ~900-1200, orta ~2650-2900, büyük ~5500-6100 bina.
  - Kamera: kaydır, döndür, yakınlaştır.
- **Aşama 2:** 7 felaket ve onarım:
  - Felaketler: göktaşı, patlama, deprem, sel, hortum, yangın (bloğa yayılır), yıldırım. Onarım ayrı araç.
  - Güç ve yarıçap kaydırıcıları.
  - Görsel etkiler: şok halkası, kubbe, ateş topu, toz, duman, moloz.
- **Aşama 3:** 4 sekme (Felaketler, Şehir, Görünüm, Görevler):
  - zaman hızı ve duraklatma;
  - sıfırla, yeni tohum, boyut seçimi;
  - şehir raporu ve kare hızı göstergesi.
- **Aşama 4:**
  - yıkılma animasyonu (shader), kamera sarsıntısı;
  - gün/gece ve gece ışıkları, prosedürel WebAudio sesi;
  - arabalar ve sokak lambaları.
- **Aşama 5:** tekrar oynatma, ekran görüntüsü (PNG), şehir boyutu seçenekleri.
- **Değerlendirmeyle eklenenler** (puan 6,6/10):
  - 10 görev, kalıcı kayıt;
  - denize düşen göktaşının dev dalgası;
  - enkaza tıklama bildirimi;
  - duraklatma düzeltmesi;
  - telefon düzeni.
- **Rekabet incelemesiyle eklenenler** (18 Ara akşam):
  - 8 usta görevi: 10 görev bitince açılır, liste aynı yerde usta görevlerine geçer.
  - Ateş hortumu: yanan binaya giren hortum alev alır ve yolunu tutuşturur.
- **URL seçenekleri:** `?seed=` `?boyut=kucuk|orta|buyuk` `?bot=1` `?fps=1` `?saat=` `?intro=0` `?sessiz`

## Ölçümler (i5-10210U, Intel UHD, headless Edge)
- **Büyük şehir, 4 dk `?bot=1`** (5700 bina, 166 felaket): 57 fps (en kötü 53), 15-19 çizim çağrısı, bellek 10-12,6 MB, büyüme yok.
- **Orta şehir:** 56-57 fps.
- **Arayüz:** 960x540, 800x450, 640x360, 390x780 ve 1280x720 boyutlarında, 4 sekmede panel çakışması 0, konsol hatası 0.
- **Testler:**
  - `node test/core.test.mjs`: geçti.
  - `node test/profil-sim.mjs`: 8 profil.
  - `node test/usta-sim.mjs`: görev kovalayan model, usta görevlerini 140 sn'de bitiriyor (ilk 10 görev 82 sn).
  - `node test/gercek-girdi.mjs --driver test/surucu-ilk.js`: yayındaki sürümü gerçek fare olaylarıyla oynatır.

## Bekleyen ve bilinen eksikler
- Tarayıcıda tekrar oynatma küçük fark verdi (146 ↔ 143 bina). Çekirdekte birebir aynı.
- Enkazın ayrıntısı yok.
- Yalnız Türkçe; İngilizce önerildi (büyük iş).
- **Denenmedi:** gerçek telefon ve dokunmatik, Firefox ve Safari, itch.io iframe.

## Test dosyaları
- `test/tarayici.mjs`: CDP ile Edge.
- `test/kilitli.sh`: ortak kilitle çalıştırma.
- `test/adimlar-*.json`: tarayıcı senaryoları.
- `test/out/`: denetlenen görüntüler.
- `yayin-gorsel/`: kapak 630x500, ekran-1..4 1280x720, ikon 512x512, afiş 1280x640 (oyunun kendi çiziminden).

## Yedek
- Değerlendirme öncesi: `_yedek\sehir-sandbox_20261218-075029_degerlendirme-oncesi.zip`
- Değerlendirme sonrası: `_yedek\sehir-sandbox_20261218-081030_degerlendirme-sonrasi.zip`
- Yayın görselleriyle: `_yedek\sehir-sandbox_20261218-111836_yayin-gorsel.zip`
- Son (2b eki, kule görevi düzeltmesi): `_yedek\sehir-sandbox_20261218-112500_harcama-eki.zip`
- Rekabet öncesi: `_yedek\sehir-sandbox_20261218-175237_rekabet-oncesi.zip`

## Sürüm önerisi
**v0.3.0** (görsel yenileme). README için tek satır: "v0.3.0: yeni oyuncak kutusu görünüşü: krem arayüz, sıcak pastel şehir, daha okunur yazılar."

Önceki: v0.2.0 — 10 görev bitince açılan 8 usta görevi; yangına giren hortum ateş hortumuna dönüşüyor.

## Görsel yenileme (19.12.2026)
- "Oyuncak kutusu" yönü. Palet CSS `:root` ve `PAL` içinde tek yerde.
- Kare hızı 56 → 56. Konsol hatası 0. 640x360'ta da kaydırmasız.
- Yedekler: değişiklik öncesi `_yedek\sehir-sandbox_20261219-010716_gorsel-oncesi.zip`; sonrası aşağıdaki satırda.
- Görsel yenileme sonrası: `_yedek\sehir-sandbox_20261219-021638_gorsel-yenileme.zip`

## Yeni felaket: Volkan (19.12.2026)
- Neden: REKABET'te görevler çabuk bitiyor, araç sayısı rakiplerden az; yeni bir oynanış birleşimi istendi (ateş hortumu gibi).
- Kural: şehirden yükselen koni; tepesinde ilk yıkım, ardından 10–14 sn boyunca çevreye lav bombaları düşer, düştüğü yeri yıkar ve tutuşturur; krater çevresi sürekli yanar. Güç ve yarıçap kaydırıcılarına uyar. Tuş 9 (1-8 eski yerinde). "Hepsini kullan" usta görevi artık 8 felaket.
- Görünüm: kaya koni, kızgın krater ağzı, kıvılcım ve duman sütunu; lav bombası için hafif efekt (her bombada büyük patlama efekti çalıştırılmıyor).
- Dar telefon ekranında (390 px) 8 felaket düğmesi tek sıraya sığacak biçimde daraltıldı.
- Test: `node test/core.test.mjs` geçti; orta şehirde 57 lav bombası, 20 yıkım, 11 tutuşma, 15,5 sn; tekrar oynatma aynı; 8. felaket olmadan usta görevi verilmiyor.
- Tarayıcı (başsız Edge): 1280x720'de koni ve lav yağmuru görünüyor, 64 bina yıkıldı, 57 kare/sn, hata 0; 390x844'te düğmeler tek sırada, panel taşmıyor.
- Test edilemeyen: dokunmatik cihazda gerçek kullanım; ses dengesinin kulakla kontrolü.
- Önerilen sürüm **v0.4.0**. README satırı: "v0.4.0: yeni felaket Volkan — yükselen koni çevresine lav yağdırır ve yangın çıkarır (tuş 9)."
- Yedek: `_yedek\sehir-sandbox_20261219-042643_volkan.zip`.

## Kıyamet Siparişleri ve müzik (22.12.2026, v0.5.0)
- Neden: usta görevleri bitince hedef kalmıyordu; bildirimler birbirini örtüyordu.
- Kural: Siparişler sekmesi. Her numara herkeste aynı şehir ve aynı bölgeler. Kırmızı alanda yeterli bina yık, yeşil mahallelerde kaybı sınırda tut; yalnız iki araç ve 3-5 hak var. Yıldız: teslim + kayıpsız + bir hak artırma. Onar aracı olan siparişlerde kayıp geri alınabilir; düşük güçlü sel yangını yıkmadan söndürür. 7 araç takımı döner, zorluk 29. siparişe kadar artar.
- Ulaşılabilirlik: `node test/siparis-sim.mjs` rastgele nişan alan modelle 1-36 siparişleri dener; ilk siparişler %70-100, geç siparişler çoğunlukla %50-90, en zorları %21.
- Bildirimler: görev, ateş hortumu, dev dalga gibi önemliler sıraya girer; araç adı gibi sıradanlar onları örtmez.
- Müzik: CC0 "Sketchbook 2024-02-21_02" (Abstraction). Model paketi kullanılmadı: şehir tek InstancedMesh ve özel gölgelendiriciyle hasar alıyor, hazır bina modelleri bu yapıya ve görünüşe uymuyor.
- Test edilemeyen: gerçek oyuncuyla sipariş zorluğu, müziğin kulakla dengesi.

## Dil, ses, paylaşma (v0.6.0, 22.12.2026)
- `ortak.js` + `ceviri.js`. Kodda Türkçe metin anahtardır; yeni metin ekleyince `ceviri` tablosuna İngilizcesi de eklenir (`#` sayı, `{}` herhangi metin, sıra aynı kalmalı).
- Çevrilmemiş metinler: konsolda `Ortak.eksik`.

## v0.6.2 (22.12.2026)
- Telefonda dokunmatik anlatım ve yerleşim, İngilizce arayüzde kalan Türkçeler, ses düzeyi dengesi.
- Dokunmatikte ayrı metin: çeviri tablosunda `DOKUNMA`. Paylaşma düğmesi tıklanarak denendi.

## v0.7.0 (22.12.2026)
- Sokaklarda insanlar: felakette kaçışırlar, savrulan kalkıp koşar, onarımda sevinirler; raporda kaçışan insan sayısı.
- İnsanlar: `initMen`, `menScare`, `updMen`; şehir büyüklüğüne göre en çok 900 kişi, kimse ölmez. Büyük şehirde üç göktaşı, hortum ve depremle ölçüm (1300 kişi ve daha ayrıntılı modelle): 54-59 yerine 48-51 kare/sn; sonra kişi sayısı ve model hafifletildi.

## v0.7.1 (23.12.2026)
- Görüntü kalitesi değişirken şehir bir an kaybolmaz; dokunmatik anlatım ayrıldı; kaçışan insan sayısı hep görünür. Android geri tuşu oyunu duraklatır, sayfadan çıkarmaz; duraklatınca dil ve ses düğmeleri skoru örtmez, menüde sürüm yazar.

## v0.8.0 (23.12.2026)
- Patlama ve gök gürültüsü hazır ses kaydı. Menüdeki sürüm yazısına dokununca hazır varlıkların kaynakları açılır.

## v0.8.1 (23.12.2026)
- Açılış kartında Boşluk ya da Enter oyunu başlatır; kart açıkken oyun sessizce duraklamaz.

## v0.8.2 (23.12.2026)
- Three.js oyunun kendi klasöründen yüklenir; oyun başka bir siteye bağlı kalmadan açılır.

## Ara sahneler (23.12.2026, yayınlanmadı)
- `sahne.js` (ortak modül; bant, alt yazı, geçme) ve `index.html`deki "ara sahneler" bölümü. Giriş ilk BAŞLA'da bir kez (yeniden: açılış kartı ve Görünüm'deki Hikâye); ilk siparişte ve on görev bitince birer geçiş; ilk teslim edilen ve ilk tutmayan siparişte sonuç kartından önce kapanış. "Bir kez" kaydı `fo_sahne_minik-kiyamet_*`, deneme kancası `window.__sahne`.
- Giriş ve usta kareleri ayrı küçük bir şehirde (tohum 42) çizilir; oyuncunun şehri, benzetimi ve görev sayacı kenara konup aynen geri gelir. Sipariş ve kapanış kareleri oyuncunun kendi şehrindedir. `?bot` kipinde sahne çıkmaz.

## v0.9.0 (23.12.2026)
- Kısa ara sahneler: kutudan çıkan şehir, ilk sipariş, usta görevleri ve siparişin iki sonu. Dokunuş ya da tuş hemen geçer; girişi menüdeki Hikâye düğmesi yeniden oynatır.

## v0.10.0 (23.12.2026)
- Gerçek kayıt sesler: hortumda, selde ve yanardağda kent sireni çalar; binalar taş ve tuğla sesiyle çöker, yangın çıtırdar, su gürler.

## Şehir nesneleri
- `model/sehir.glb` (24 KB): küçük okuyucu `index.html` içinde (`MODEL`, `modelKur`), GLTFLoader yok. Su kuleleri (`ust`, `ustMat`) binanın köşe gölgelendiricisini kullanır: onunla sallanır, çöker, onarılınca kalkar. Her 9 arabadan biri taksi, her 24'ten biri polis (`ozel`). Dosya gelmezse kutu arabalar kalır.
- Çığlık: kaçışan sayısı bir anda artınca `sfx('panik')`, en sık 7 saniyede bir.
- Ölçüm (PC): 205 bin üçgen, 18 çizim, 56-57 kare/sn. Tablet (Galaxy Tab A7): 52, yakından 57, dört patlama ve hortumda en az 30 kare/sn.

## v0.11.0 (23.12.2026)
- Sokaklarda taksiler ve polis arabaları, çatılarda binayla birlikte çöken su kuleleri. Felakette kalabalık çığlık atar.

## v0.11.1 (23.12.2026)
- Tablet ve telefonda daha akıcı: çözünürlük ayarı daha erken devreye girer, araba ve su kulesi modelleri hafifledi.

## Market
- Kurallar ve ekran `market.js` (yedi web oyununda aynı dosya, asıl testi `yaris/test/market.test.mjs`). Ürünler ve cüzdan oyunun kendi kodunda, `market` başlığı altında.
- Kademe: üründe `kd` (yoksa standart, `n` nadir, `a` altın, `e` efsane). Efsanenin fiyatı `[{}]`, koşulu `kosul()`.
- Kayıt `minik-kiyamet-market-1`: `moloz` cüzdan, `toplam` seviye için, `harcanan` verilen madalya. Kazanılan madalya eski görev ve yıldız kayıtlarından hesaplanır, yani eski oyuncuda hazır gelir.
- Moloz aynı şehirde yalnız en yüksek yıkıma göre artar (`molozSay`), onarıp yeniden yıkmak saymaz; tekrar oynatmada artmaz.
- Özel felaketler çekirdekte `Sim.ozel`: hamleleri `queue` sırasına koyar, bu yüzden tekrar oynatma aynı kalır. Güçlendirmeler siparişte kapalı; siparişte yalnız ek hak ve sigorta var.
- Temalar `TEMA` ile `PAL` üstüne yazar; `isik` zemini aydınlatır, çünkü Lambert zemin kendi hâlinde koyu kalıyor.

## v0.12.0 (23.12.2026)
- Market açıldı: yıkımdan moloz, görev ve yıldızlardan madalya. Göktaşı yağmuru, üçüz hortum, dev göktaşı ve kıyamet günü; güç ve etki kademeleri, ek hak, mahalle sigortası, kış, şeker ve neon şehir temaları, iki göktaşı rengi. Seviye kilidi ve şehir başına sınır var.

## v0.13.0 (23.12.2026)
- Market ürünleri standart, nadir, altın ve efsane diye ayrıldı; her kademenin kendi rozeti ve çerçevesi var. Kıyamet günü ve Neon şehir artık parayla değil, görevlerle açılır.

## v0.14.0 (23.12.2026)
- Telefon ve tablet için yeni düzen: düğmeler büyük, dik ve yan tutunca ayrı yerleşim, menü ve duraklatmada devam. Zayıf cihazda daha akıcı: uzak ağaç ve insanlar sadeleşti, çözünürlük kendini ayarlar. Müzik dosyası küçüldü, İngilizcede kalan yazılar çevrildi.

## Android paketi (23.12.2026)
- Paket adı `io.github.furkiozknn.minikkiyamet`, v0.16.0, sürüm kodu 1. Kaynak bu deponun dışında, `D:\Claude Code\android` klasöründe; oyun dosyaları buradan kopyalanır. Kancalar: `Ortak.geri()`, `Ortak.oyunda`, `window.GIZLILIK`, `__durum()`, `__ses()`.
- v0.16.0 paketi (24.12.2026): 0.15.1 üstüne yalnız market resimleri. Paketin içi depodaki dosyalarla aynı; yalnız kaynaklar listesine paketteki iki kütüphanenin lisans satırı eklenir. İzin yok, imza anahtarı aynı; APK 2,6 MB, AAB 3,1 MB. Bilgisayarda 0.15.1 paketinden güncelleme denendi: alınan ürünler duruyor, bütün resimler geliyor. Tablette 0.15.1 üstüne kuruldu: açılıyor, kayıt duruyor, market resimleri geliyor; bu paketle tur oynanmadı.
- Google Play'e yüklenecekler tek klasörde: `D:\Claude Code\android\minik-kiyamet\yukleme` (AAB, ikon, kapak, ekran görüntüleri, mağaza metni, form cevapları, gizlilik metni). `python -X utf8 yukleme.py minik-kiyamet` klasörü yeniden kurar ve Google'ın koşullarına göre denetler. Hedef yaş 13 ve üstü; gizlilik metni de öyle der, aynı metin oyunun içinde var, biri değişirse öteki de değişmeli. Gizlilik sayfası yayında (24.12.2026): `furkiozknn.github.io/minik-kiyamet/gizlilik.html`; aynı metin Android paketinin içinde de var, biri değişirse öteki de değişmeli.
- Tablet (Galaxy Tab A7, Android 12) denemesi v0.14.0 ile 37/37, v0.15.1 ile 38/38; imzalı paket aynı tablette kuruldu, hatasız açıldı. 20 dakika boyunca 3,5 saniyede bir felaketle ortanca 58 kare (en düşük %5'i 39), 29,5 derece, bellek 125 MB, dışarı giden istek yok.
- Hız: binaların değişmeyen ışık hesabı köşe gölgelendiricisinde; `updMen` açıları önden hesaplanır. Çözünürlük 55 karenin altında düşer, 59 karede geri çıkar, düştükten sonra 60 saniye tavanını aşmaz.
- Boyut (v0.15.1): APK 2,2 MB, AAB 2,7 MB, kurulu 2,2 MB. Web paketi 2,1 MB'den 1,4 MB'ye indi.
- Elde denenemeyen: gelen arama, dar ve çentikli gerçek telefon, kulaklık çıkınca ses.

## v0.14.1 (23.12.2026)
- Oyun uzun süre arkada bekleyip dönünce yollar ve işaretler silinmez; en büyük yazı boyunda market başlığındaki sayı kapatma düğmesinin altında kalmaz.

## v0.15.0 (23.12.2026)
- Aynı şehri sıfırlamak yeniden moloz vermez, siparişte kullanılan Ek hak stoktan düşer. Göktaşı yağmuru ve üçüz hortum belirgin güçlendi, ilk ürün 30 moloza indi. Markette ürün alınca düğme yerinden oynamaz.

## v0.15.1 (23.12.2026)
- Yan tutulan telefonda bilgi yazıları ve Duraklatıldı yazısı soldaki panelin üstüne binmez.

## v0.16.0 (24.12.2026)
- Marketteki her ürünün artık resmi var. Özel felaketlerin, felaket atölyesinin, şehir temalarının ve göktaşı renklerinin ne yaptığı okumadan anlaşılır; kilit, kademe ve stok resmin üstünde görünür.
- GitHub ve itch.io'da yayında (24.12.2026), Google Play'e yüklenmedi. Resimler `market/`; üreten: `D:\Claude Code\yayin\araclar\market-gorsel.mjs`. Ürün, fiyat ve kural aynı.

## v0.16.1 (25.12.2026)
- Satın alınan özel felaketin düğmesi, araya sahne girince yeniden dolu görünüp boşa düşmez. Kapattığın ses yeniden açınca kapalı kalır. Dar ekranda görev yazıları tam okunur; İngilizcede kalan metinler çevrildi.

## v0.16.2 (25.12.2026)
- Serbest oyunda deprem artık gerçekten yıkıyor, önceden şehrin çoğu yerinde hiçbir bina düşmüyordu. Görev bitince sıradaki görevin adı yazar. Şehir iyice yıkılınca nasıl geri getirileceği bir kez söylenir. Yan tutulan telefonda felaketlerin adı da görünür. Siparişlerin zorluğu aynı.

## Sonraki güncelleme (liste, 24.12.2026)

23.12.2026 karakter testi ve telefon boyu denemesinden kalanlar. Hiçbiri oyunu bozmuyor; işe başlarken önce hâlâ geçerli mi bak.

- Telefon, dik: felaket adları yaklaşık 9 piksel, kaydırıcılar 34-38 piksel yüksek. Alınan özel felaketin düğmesinde ad yok, yalnız simge ve "1 / 1".
- Telefon, yan (640x360): paneller ekranın çoğunu kaplıyor; tek yanı çentikli olanda Market düğmesinin ucu ve ikinci özel felaket düğmesi Şehir Raporu'nun altında yarım kalıyor (dokununca çalışıyor).
- Volkan ve hortumun ilk dokunuştaki gücü düşük; siparişlerde tam güç bedelsiz.
- Ürün alınca "yeni şehirde dene" düğmesi; göktaşı yağmurundan bir kullanım bedava.
- Usta görevleri bitince final şehri ya da kupa; Market sekmesi öteki sekmelerle aynı renkte olsun.

## İlk dakika düzeltmeleri (25.12.2026, taslak PR, yayınlanmadı)
- Deprem: varsayılan güçte şehrin çoğu yerinde hiç bina yıkmıyordu (14 deneme yerinin 6'sında 0, dördünde 1-12). Serbest oyunda binaların yapı zayıflığı farklı (`zayif`, `sim.depremEk = 3`): aynı yerlerde 8-134, ortanca 58. Siparişlerde `depremEk` 0, denge aynı (`siparis-sim` çıktısı birebir aynı). Tekrar oynatma şehrin kendi değerini kullanır.
- Görev bitince sıradaki görevin adı da yazar. Şehrin %12'si yıkılınca bir kez Onar'ın yeri söylenir (Şehir › Onar); açılış yazısı da yerini söylüyor.
- Yan tutulan telefonda (en az 740 piksel) felaket düğmelerinde ad görünür.
- 844x390 ve 390x844'te dokunma benzetimiyle, Türkçe ve İngilizce denendi; gerçek telefonda denenmedi.
