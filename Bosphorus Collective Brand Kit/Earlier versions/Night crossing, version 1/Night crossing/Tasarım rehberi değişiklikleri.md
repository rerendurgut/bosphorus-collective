# Tasarım rehberinde değişecek yerler

"Bosphorus Collective tasarım rehberi.md" dosyasına işlenecek değişiklikler. Bölüm numaraları o dosyadaki numaralardır. Burada yazmayan her şey aynı kalır. Özgün dosyaya dokunulmadı.

Tarih: 29 Aralık 2026, sürüm 1

## 1. Tasarım fikri

Son cümleyi şununla değiştirin:

> Fotoğraf ne kadar renkli olursa olsun çevresinde yalnızca lacivert, beyaz ve gri mavi bulunur. Altın rengi fotoğrafın yanında kullanılmaz.

## 2. Renk paleti

Yeni bir satır ekleyin:

| Renk | Kod | RGB | Kullanım |
| --- | --- | --- | --- |
| Altın | `#DCC079` | 220, 192, 121 | Koyu zeminde logodaki köprü ve her tasarımda tek bir öğe |

Okunurluk: altın yazı `#000E29` üstünde 10,8, `#131C2D` üstünde 9,6, `#344564` üstünde 5,4. Beyaz üstünde 1,7 olduğu için kullanılmaz. Altın zeminde yazı `#131C2D` olur (9,6).

CSS değişkenlerine ekleyin: `--altin: #DCC079;`

## 3. Logo

"Logoda başka renk kullanılmaz" kuralının yerine:

- `#000E29` ve `#131C2D` zeminde köprü altın, isim beyaz olur. Ana sürüm budur.
- Beyaz, `#F3F6FA` ve `#DCE4EE` zeminde köprü `#344564`, isim `#131C2D` olur.
- `#344564` zeminde ve perdeli fotoğrafta logo tamamen beyaz olur.
- Altın zeminde, kaşede ve siyah beyaz baskıda logo tamamen `#131C2D` olur.
- Logo 180 px ya da 48 mm'den dar olunca tek renk kullanılır. Bu yüzden menüdeki yatay logo beyaz kalır.
- Baskıda en küçük genişlik 30 mm'dir.

Çizim, harfler, oranlar ve boşluk kuralı değişmez.

## 4. Yazı tipi

Hanken Grotesk yerine **Archivo** kullanılır. Başlıklar Archivo Expanded SemiBold, geri kalan her şey Archivo Regular ve Medium olur.

| Kullanım | Masaüstü | Mobil | Kalınlık | Satır aralığı | Harf aralığı |
| --- | --- | --- | --- | --- | --- |
| Ana sayfa açılışı | 72 px | 36 px | Expanded 600 | 1,05 | -0,01em |
| Sayfa açılışı | 56 px | 36 px | Expanded 600 | 1,05 | -0,01em |
| Bölüm başlığı | 36 px | 26 px | Expanded 600 | 1,1 | -0,01em |
| Kart başlığı | 24 px | 20 px | Expanded 600 | 1,25 | 0 |
| Metin | 18 px | 17 px | 400 | 1,55 | 0 |
| Etiket, tarih, küçük bilgi | 14 px | 14 px | 500 | 1,45 | 0 |
| Rakamlar (Our Network) | 36 px | 26 px | Expanded 600 | 1,1 | -0,01em |

Başlıklar tamamı büyük harfle yazılmaz. Tek istisna delege masasındaki ülke isimlikleridir.

## 6. Tasarım konseptleri

- 6.4 Solan başlık: renk geçişi aynı kalır, kalınlık 600 ve boy yukarıdaki tablodan alınır.
- 6.6 Kesik çizgili halkalar: başlık 20 px, Expanded 600 olur.
- 6.7 Işıklı rakam sütunları: rakam 36 px, Expanded 600 olur. Geniş harfler daha büyük boyda sütuna sığmaz.
- 6.8 Düğmeler: koyu bir sayfada başka altın öğe yoksa tek bir düğme altın olabilir. Yazısı `#131C2D` olur.

Hazır kod `brand.css` dosyasındadır.

## 8. Kaçınılacaklar

"Parlak mavi, mor, turuncu gibi palet dışı vurgu renkleri" maddesi kalır. Altın artık palettedir. Altın beyaz zeminde kullanılmaz.
