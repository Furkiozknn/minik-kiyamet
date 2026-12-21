# Minik Kıyamet

**Oyna / Play:** https://furkiozknn.github.io/minik-kiyamet/ · [itch.io](https://furkiozknn.itch.io/minik-kiyamet)

Tarayıcıda oynanan oyuncak şehir felaket kutusu. Tohumdan bir şehir üret, üstüne göktaşı, deprem, sel, hortum,
yangın ya da yıldırım gönder, sonra onar. Tek `index.html` dosyası; three.js ile yapıldı, bütün görseller ve
sesler kodla üretilir.

A toy-city disaster sandbox for the browser: generate a city from a seed, drop meteors, quakes, floods,
tornadoes, fires and lightning on it, then repair it. One `index.html`, made with three.js.

![Minik Kıyamet](yayin-gorsel/ekran-1.png)

## Özellikler

- Tohumlu şehir üretimi: yollar, parseller, park, sahil, nehir, köprüler; üç şehir boyutu
- Yedi felaket ve onarım aracı; güç ve yarıçap ayarı
- On görev, kalıcı kayıt
- Gün ve gece, arabalar, sokak lambaları, kodla üretilen ses
- Zaman hızı, duraklatma, tekrar oynatma, ekran görüntüsü alma
- Telefon ekranına uyan düzen (gerçek telefonda denenmedi)

## Çalıştırma

`index.html` bir web sunucusundan açılmalı (three.js CDN'den yüklenir):

```
python -m http.server 8000
```

Sonra `http://localhost:8000/`.

Testler:

```
node test/core.test.mjs
```

URL seçenekleri: `?seed=` `?boyut=kucuk|orta|buyuk` `?saat=` `?intro=0` `?sessiz`

## Bilinen eksikler

Prototip. İlk 10 görev kısa sürede biter; ardından 8 usta görevi açılır, onlar da bitince yalnız serbest oyun kalır. Gerçek telefon, Firefox ve Safari
denenmedi. Ayrıntı: [DURUM.md](DURUM.md), [DEGERLENDIRME.md](DEGERLENDIRME.md).

## Sürüm

- `v0.4.0`: yeni felaket Volkan (tuş 9): yükselen koni çevresine lav yağdırır ve yangın çıkarır. "Hepsini kullan" usta görevi artık 8 felaket istiyor.
- `v0.3.0`: yeni "oyuncak kutusu" görünüşü: krem arayüz, sıcak pastel şehir, daha okunur yazılar.
- `v0.2.0`: 10 görev bitince açılan 8 usta görevi; yangına giren hortum ateş hortumuna dönüşüp yolunu tutuşturur.
- `v0.1.0`: ilk oynanabilir prototip.

## Lisans

MIT. Bkz. [LICENSE](LICENSE).
