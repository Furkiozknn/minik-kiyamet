# Minik Kıyamet

*English:* free browser game, [play it here](https://furkiozknn.github.io/minik-kiyamet/). The menu has a Türkçe/English button.

**Oyna / Play:** https://furkiozknn.github.io/minik-kiyamet/ · [itch.io](https://furkiozknn.itch.io/minik-kiyamet)

Tarayıcıda oynanan oyuncak şehir felaket kutusu. Tohumdan bir şehir üret, üstüne göktaşı, deprem, sel, hortum,
yangın ya da yıldırım gönder, sonra onar. Tek `index.html` dosyası; three.js ile yapıldı, görsellerin çoğu kodla
üretilir, ses efektlerinin bir bölümü hazır kayıttır.

A toy-city disaster sandbox for the browser: generate a city from a seed, drop meteors, quakes, floods,
tornadoes, fires and lightning on it, then repair it. One `index.html`, made with three.js.

![Minik Kıyamet](yayin-gorsel/ekran-1.png)

## Özellikler

- Tohumlu şehir üretimi: yollar, parseller, park, sahil, nehir, köprüler; üç şehir boyutu
- Yedi felaket ve onarım aracı; güç ve yarıçap ayarı
- Kıyamet Siparişleri: sonu olmayan bölümler. Sayılı hakla kırmızı alanı yık, yeşil mahalleyi koru, 3 yıldız topla
- On görev ve sekiz usta görevi, kalıcı kayıt
- Müzik: Abstraction (Tallbeard Studios), CC0; bkz. [muzik/KAYNAK.txt](muzik/KAYNAK.txt)
- Gün ve gece, arabalar, sokak lambaları, kodla üretilen ses
- Zaman hızı, duraklatma, tekrar oynatma, ekran görüntüsü alma
- Telefon ve tablete uyan düzen, dik ve yan (Android tablette denendi)

## Market

Yıkılan her 10 bina 1 moloz (aynı şehri sıfırlayınca yalnız önceki en iyi yıkımı geçen kısım sayılır), görevler ve sipariş yıldızları madalya verir. Bunlarla özel felaketler (göktaşı yağmuru,
üçüz hortum, dev göktaşı, kıyamet günü), kalıcı güçlendirmeler, sipariş desteği, üç şehir teması ve göktaşı renkleri
alınır. Ürünlerin seviye kilidi vardır; özel felaketler şehir başına sayılıdır. Gerçek parayla satış yoktur.
Ürünler standart, nadir, altın ve efsane diye ayrılır; efsane parayla alınmaz, yalnız oyundaki bir başarıyla açılır.

## Çalıştırma

`index.html` bir web sunucusundan açılmalı (three.js `three/` klasöründen yüklenir):

```
python -m http.server 8000
```

Sonra `http://localhost:8000/`.

Testler:

```
node test/core.test.mjs
node test/siparis-sim.mjs 1 24 20   # siparişler ulaşılabilir mi
```

URL seçenekleri: `?seed=` `?boyut=kucuk|orta|buyuk` `?saat=` `?intro=0` `?sessiz`

## Bilinen eksikler

Prototip. Siparişlerin zorluğu 29. siparişten sonra artmaz; aynı 7 araç takımı döner. Android tablette denendi; dar
telefon, Firefox ve Safari denenmedi. Ayrıntı: [DURUM.md](DURUM.md).

## Sürüm

- `v0.16.2`: serbest oyunda deprem artık gerçekten yıkıyor, önceden şehrin çoğu yerinde hiçbir bina düşmüyordu. Görev bitince sıradaki görevin adı yazar. Şehir iyice yıkılınca nasıl geri getirileceği bir kez söylenir. Yan tutulan telefonda felaketlerin adı da görünür. Siparişlerin zorluğu aynı.
- `v0.16.1`: satın alınan özel felaketin düğmesi, araya sahne girince yeniden dolu görünüp boşa düşmez. Kapattığın ses yeniden açınca kapalı kalır. Dar ekranda görev yazıları tam okunur; İngilizcede kalan metinler çevrildi.
- `v0.16.0`: marketteki her ürünün artık resmi var. Özel felaketlerin, felaket atölyesinin, şehir temalarının ve göktaşı renklerinin ne yaptığı okumadan anlaşılır; kilit, kademe ve stok resmin üstünde görünür.
- `v0.15.1`: yan tutulan telefonda bilgi yazıları ve Duraklatıldı yazısı soldaki panelin üstüne binmez.
- `v0.15.0`: aynı şehri sıfırlamak yeniden moloz vermez, siparişte kullanılan Ek hak stoktan düşer. Göktaşı yağmuru ve üçüz hortum belirgin güçlendi, ilk ürün 30 moloza indi. Markette ürün alınca düğme yerinden oynamaz.
- `v0.14.1`: oyun uzun süre arkada bekleyip dönünce yollar ve işaretler silinmez; en büyük yazı boyunda market başlığındaki sayı kapatma düğmesinin altında kalmaz.
- `v0.14.0`: telefon ve tablet için yeni düzen: düğmeler büyük, dik ve yan tutunca ayrı yerleşim, menü ve duraklatmada devam. Zayıf cihazda daha akıcı: uzak ağaç ve insanlar sadeleşti, çözünürlük kendini ayarlar. Müzik dosyası küçüldü, İngilizcede kalan yazılar çevrildi.
- `v0.13.0`: market ürünleri standart, nadir, altın ve efsane diye ayrıldı; her kademenin kendi rozeti ve çerçevesi var. Kıyamet günü ve Neon şehir artık parayla değil, görevlerle açılır.
- `v0.12.0`: market açıldı: yıkımdan moloz, görev ve yıldızlardan madalya. Göktaşı yağmuru, üçüz hortum, dev göktaşı ve kıyamet günü; güç ve etki kademeleri, ek hak, mahalle sigortası, kış, şeker ve neon şehir temaları, iki göktaşı rengi. Seviye kilidi ve şehir başına sınır var.
- `v0.11.1`: tablet ve telefonda daha akıcı: çözünürlük ayarı daha erken devreye girer, araba ve su kulesi modelleri hafifledi.
- `v0.11.0`: sokaklarda taksiler ve polis arabaları, çatılarda binayla birlikte çöken su kuleleri. Felakette kalabalık çığlık atar.
- `v0.10.0`: gerçek kayıt sesler: hortumda, selde ve yanardağda kent sireni çalar; binalar taş ve tuğla sesiyle çöker, yangın çıtırdar, su gürler.
- `v0.9.0`: kısa ara sahneler: kutudan çıkan şehir, ilk sipariş, usta görevleri ve siparişin iki sonu. Dokunuş ya da tuş hemen geçer; girişi menüdeki Hikâye düğmesi yeniden oynatır.
- `v0.8.2`: three.js oyunun kendi klasöründen yüklenir; oyun başka bir siteye bağlı kalmadan açılır.
- `v0.8.1`: açılış kartında Boşluk ya da Enter oyunu başlatır; kart açıkken oyun sessizce duraklamaz.
- `v0.8.0`: patlama ve gök gürültüsü hazır ses kaydı. Menüdeki sürüm yazısına dokununca hazır varlıkların kaynakları açılır.
- `v0.7.1`: görüntü kalitesi değişirken şehir bir an kaybolmaz; dokunmatik anlatım ayrıldı; kaçışan insan sayısı hep görünür. Android geri tuşu oyunu duraklatır, sayfadan çıkarmaz; duraklatınca dil ve ses düğmeleri skoru örtmez, menüde sürüm yazar.
- `v0.7.0`: sokaklarda insanlar: felakette kaçışırlar, savrulan kalkıp koşar, onarımda sevinirler; raporda kaçışan insan sayısı.
- `v0.6.2`: telefonda dokunmatik anlatım ve yerleşim, İngilizce arayüzde kalan Türkçeler, ses düzeyi dengesi.
- `v0.6.1`: itch.io tam ekran düğmesi sağ alttaki ses ve paylaş düğmelerini örtmüyor.
- `v0.6.0`: İngilizce arayüz (menüdeki düğme), genel ses seviyesi ve oyun sonunda skor paylaşma.
- `v0.5.0`: Kıyamet Siparişleri (sonsuz bölüm, yıldızlar), müzik; önemli bildirimler artık birbirini örtmez, sıraya girer.
- `v0.4.0`: yeni felaket Volkan (tuş 9): yükselen koni çevresine lav yağdırır ve yangın çıkarır. "Hepsini kullan" usta görevi artık 8 felaket istiyor.
- `v0.3.0`: yeni "oyuncak kutusu" görünüşü: krem arayüz, sıcak pastel şehir, daha okunur yazılar.
- `v0.2.0`: 10 görev bitince açılan 8 usta görevi; yangına giren hortum ateş hortumuna dönüşüp yolunu tutuşturur.
- `v0.1.0`: ilk oynanabilir prototip.

## Lisans

MIT. Bkz. [LICENSE](LICENSE).

three.js 0.160.0 (`three/`): three.js yazarları, MIT. Bkz. `three/LICENSE`.

Siren: Work With Sounds / Konrad Gutkowski, [WWS Siren](https://commons.wikimedia.org/wiki/File:WWS_Siren.ogg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), kısaltılarak kullanıldı. Alev ve su: NOX SOUND, [Essentials Series](https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound); yıkıntı: ci, [400 Sounds Pack](https://ci.itch.io/400-sounds-pack) ve loganzsound, CC0. Kalabalık çığlığı: Dillon Becker, [Super Dialogue Audio Pack](https://dillonbecker.itch.io/sdap), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), üst üste bindirilip değiştirildi.

Patlama ve gök gürültüsü: NIIIEMAND, [Explosion SFX](https://niiiemand.itch.io/niiiemands-explosion-sfx) ve CluckFox, [Rain and Thunder](https://cluckfox.itch.io/rain-and-thunder), CC0. Ayrıntı: `ses/KAYNAK.txt`.

Taksi, polis arabası ve su kuleleri: KayKit (Kay Lousberg), [City Builder Bits](https://kaylousberg.itch.io/city-builder-bits), CC0. Ayrıntı: `model/KAYNAK.txt`.
