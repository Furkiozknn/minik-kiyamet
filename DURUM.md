# Minik Kıyamet — Durum

Tarayıcıda oynanan oyuncak şehir felaket kutusu. Tek dosya `index.html`, three.js 0.160 (importmap, CDN). Görsel ve ses kodla üretiliyor.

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
- **Değerlendirmeyle eklenenler** (ayrıntı `DEGERLENDIRME.md`, puan 6,6/10):
  - 10 görev, kalıcı kayıt;
  - denize düşen göktaşının dev dalgası;
  - enkaza tıklama bildirimi;
  - duraklatma düzeltmesi;
  - telefon düzeni.
- **URL seçenekleri:** `?seed=` `?boyut=kucuk|orta|buyuk` `?bot=1` `?fps=1` `?saat=` `?intro=0` `?sessiz`

## Ölçümler (i5-10210U, Intel UHD, headless Edge)
- **Büyük şehir, 4 dk `?bot=1`** (5700 bina, 166 felaket): 57 fps (en kötü 53), 15-19 çizim çağrısı, bellek 10-12,6 MB, büyüme yok.
- **Orta şehir:** 56-57 fps.
- **Arayüz:** 960x540, 800x450, 640x360, 390x780 ve 1280x720 boyutlarında, 4 sekmede panel çakışması 0, konsol hatası 0.
- **Testler:**
  - `node test/core.test.mjs`: geçti.
  - `node test/profil-sim.mjs`: 8 profil.

## Bekleyen ve bilinen eksikler
- Tarayıcıda tekrar oynatma küçük fark verdi (146 ↔ 143 bina). Çekirdekte birebir aynı.
- Görevler bitince yeni hedef yok. Enkazın ayrıntısı yok.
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
