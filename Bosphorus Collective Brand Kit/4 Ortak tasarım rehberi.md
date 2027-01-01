# Bosphorus Collective ortak tasarım rehberi

Sürüm 2, 29 Aralık 2026. Bu dosya tasarım ekibinin rehberi ile Night crossing kurallarını birleştirir. Renk paletini, logo kurallarını, yazı tiplerini, sitenin tasarım konseptlerini ve baskı ile sosyal medya ölçülerini içerir. Sayfaların sırası, kutuları ve metinleri ayrı dosyadadır: `Bosphorus Collective site sayfa düzeni.md`. Bölüm numaraları (1.1, 4.6 gibi) o dosyadaki numaralardır.

**(Öneri)** işareti taşıyan değerler henüz onaylanmamıştır ve değiştirilebilir. Altın rengin ve altın köprülü logonun kuralları 29 Aralık 2026'da onaylanmıştır.

### Neyi nereden aldık

| Konu | Tasarım ekibinin rehberinden | Night crossing'den |
| --- | --- | --- |
| Renk | Lacivert, beyaz ve gri maviler | Altın, yalnızca özel günler için |
| Logo | Koyu zeminde beyaz, açık zeminde lacivert | Özel günler için köprüsü altın sürüm |
| Yazı tipi | Metinde Hanken Grotesk | Başlıklarda Archivo Expanded |
| Boylar | Masaüstünde 18 px metin, en küçük 14 px | Başlık boyları, 50 px rakamlar, mobilde 17 px metin |
| Site | Sayfa düzeni, fotoğraf kuralları, ışık, kartlar, düğmeler | Zemin olarak Boğaz şekli |
| Baskı ve sosyal medya | Yok | Instagram, A4, yaka kartı, isimlik, sahne ekranı |

## İçindekiler

1. Tasarım fikri
2. Renk paleti
3. Logo
4. Yazı tipi
5. Fotoğraf kullanımı
6. Tasarım konseptleri
7. Konseptlerin sayfalara dağılımı
8. Kaçınılacaklar
9. Mobil ve erişilebilirlik
10. Baskı, sosyal medya ve sahne
11. Yedek tema: Erguvan
12. Logo vektör kodları

---

## 1. Tasarım fikri

Site gece laciverti bir zemine, beyaz yazıya ve alttan gelen soğuk mavi bir ışığa dayanır. Arayüz sakin ve neredeyse renksiz kalır, çünkü sayfadaki rengi etkinlik fotoğrafları getirir. Fotoğraf ne kadar renkli olursa olsun çevresinde yalnızca lacivert, beyaz ve gri mavi bulunur.

Altın günlük tasarımların rengi değildir. Yalnızca özel günlerde görünür, bu yüzden göründüğünde bir anlamı olur.

Koyu ve açık bölümler sırayla gelir. Koyu bölümler açılışları, rakamları ve çağrıları taşır. Açık bölümler uzun metinleri ve etkinlik listelerini taşır.

---

## 2. Renk paleti

### Ana renkler

| Renk | Kod | RGB | Kullanım |
| --- | --- | --- | --- |
| Gece laciverti | `#000E29` | 0, 14, 41 | Koyu bölümlerin zemini, alt bilgi, fotoğraf üstü perde |
| Lacivert | `#131C2D` | 19, 28, 45 | Logo zemini, koyu kartlar, açık zeminde başlık ve metin |
| Çelik mavisi | `#344564` | 52, 69, 100 | Işığın dış halkası, çizgiler, açık zeminde ikincil metin ve bağlantı |
| Beyaz | `#FFFFFF` | 255, 255, 255 | Koyu zeminde başlık ve metin, açık bölümlerin zemini |

### Soğuk mavi tonlar

| Renk | Kod | RGB | Kullanım |
| --- | --- | --- | --- |
| Soğuk mavi | `#8FA3BF` | 143, 163, 191 | Işığın orta tonu, ikonlar, ince çizgiler |
| Açık soğuk mavi | `#B9C7DA` | 185, 199, 218 | Koyu zeminde ikincil metin, solan başlığın ucu |
| Buz mavisi | `#DCE4EE` | 220, 228, 238 | Açık zeminde etiketler ve ayırıcı çizgiler, düğmenin üzerine gelince |
| Soğuk beyaz | `#F3F6FA` | 243, 246, 250 | Açık bölümlerin ikinci zemini |

### Özel gün rengi: altın

| Renk | Kod | RGB | Kullanım |
| --- | --- | --- | --- |
| Altın | `#DCC079` | 220, 192, 121 | Yalnızca özel günlerde, yalnızca `#000E29` ve `#131C2D` zeminde |

- **Özel gün nedir:** etkinliğin açılış ekranı, ana afişi, ödül ve gala davetiyesi. Listeyi tasarım ekibi değiştirebilir.
- **Altın kullanılmayan yerler:** site, mektup, yaka kartı, isimlik, katılım belgesi ve günlük paylaşımlar.
- Bir tasarımda tek bir altın öğe bulunur: tarih, kısa bir başlık ya da Boğaz şekli. Logodaki altın köprü bu sayıya girmez.
- Beyaz ve açık zeminde altın kullanılmaz, çünkü beyaz üstünde kontrastı yalnızca 1,7'dir.
- Altın, etkinlik fotoğrafının yanına konmaz.

### Ağırlık

Bir sayfanın yaklaşık yarısı lacivert, üçte biri beyaz ve soğuk beyazdır. Gri mavi tonlar kalan küçük payı alır ve yalnızca ışıkta, etiketlerde ve çizgilerde görünür.

### Okunurluk

Tablodaki sayılar kontrast oranıdır. Normal boydaki metin için en az 4,5, büyük başlık ve ikon için en az 3 gerekir. Çizgi (–) işareti o eşleşmenin kullanılmadığını gösterir.

| Metin rengi | `#000E29` üstünde | `#131C2D` üstünde | `#344564` üstünde | `#FFFFFF` üstünde | `#F3F6FA` üstünde |
| --- | --- | --- | --- | --- | --- |
| `#FFFFFF` | 19,2 | 17,0 | 9,6 | – | – |
| `#B9C7DA` | 11,2 | 9,9 | 5,6 | – | – |
| `#8FA3BF` | 7,5 | 6,6 | yalnızca büyük (3,7) | – | – |
| `#DCC079` (özel gün) | 10,8 | 9,6 | – | – | – |
| `#344564` | – | – | – | 9,6 | 8,9 |
| `#131C2D` | – | – | – | 17,0 | 15,7 |

### CSS değişkenleri

```css
:root {
  --gece: #000E29;
  --lacivert: #131C2D;
  --celik: #344564;
  --beyaz: #FFFFFF;
  --soguk-mavi: #8FA3BF;
  --acik-mavi: #B9C7DA;
  --buz: #DCE4EE;
  --soguk-beyaz: #F3F6FA;
  --altin: #DCC079; /* yalnizca ozel gunler, sitede kullanilmaz */

  --cizgi-koyu: rgba(220, 228, 238, .18);
  --cizgi-acik: #DCE4EE;
  --kose-kart: 20px;
  --kose-foto: 12px;

  --yazi-baslik: "Archivo", Arial, sans-serif;
  --yazi-metin: "Hanken Grotesk", Arial, sans-serif;
}
```

---

## 3. Logo

Logo iki parçadan oluşur: köprü çizimi ve altındaki iki satırlık isim. Vektör kodları bu dosyanın sonundadır (12. bölüm). Aynı çizimler `Bosphorus Collective logo svg.zip` içinde ve `Night crossing/Logos` klasöründe hazır dosya olarak da vardır.

Eldeki logo dosyaları PNG olduğu için vektörler bu PNG'lerden çizilmiştir. Köprüdeki küçük kırıklar yumuşak eğriye çevrilmiş, oranlar değiştirilmemiştir. Logonun ilk çizildiği AI, EPS ya da SVG dosyası bulunursa o dosya esas alınmalıdır.

### Sürümler

| Sürüm | Dosya | Nerede | En küçük boy |
| --- | --- | --- | --- |
| Ana logo | `logo-beyaz.svg`, `logo-lacivert.svg` | Alt bilgi, kapak, sosyal medya | 110 px genişlik |
| Yatay logo | `logo-yatay-beyaz.svg`, `logo-yatay-lacivert.svg` | Menü çubuğu | 36 px yükseklik |
| Yalnız köprü | `ikon-beyaz.svg`, `ikon-lacivert.svg` | Büyük dekoratif kullanım, yükleme ekranı | 64 px genişlik |
| Özel gün logosu | `Main logo, gold bridge, special occasions.svg` | Açılış ekranı, ana afiş, ödül, gala davetiyesi | 180 px ya da 48 mm genişlik |

Yatay logo aynı iki parçanın yan yana dizilmiş hâlidir. Ana logo menü çubuğuna sığacak kadar küçülünce isim zor okunduğu için eklenmiştir.

Tarayıcı sekmesindeki 16 ve 32 px'lik simge için köprünün çizgileri fazla incedir ve kaybolur. Bu boy için köprünün daha az ve daha kalın çizgili bir sürümünün ayrıca çizilmesi gerekir.

### Kurallar

- **Her gün:** koyu zeminde logo tamamen beyaz, açık zeminde tamamen `#131C2D` olur.
- **Özel günlerde:** köprü altın (`#DCC079`), isim beyaz olabilir. Bu sürüm yalnızca `#000E29` ya da `#131C2D` zeminde kullanılır.
- Bu üç sürüm dışında renk kullanılmaz. İsim hiçbir zaman altın olmaz. Yedek temanın logo renkleri 11. bölümdedir.
- Baskıda ana logo en az 30 mm genişliktedir.
- Çevresinde en az isimdeki B harfinin yüksekliği kadar boşluk kalır. Bu, ana logonun yüksekliğinin yaklaşık yüzde 14'üdür.
- Gölge, parlama, dış çizgi ve renk geçişi eklenmez. PNG'deki gri gölge vektörlere alınmamıştır.
- Logo fotoğrafın üzerine doğrudan konmaz. Altında 5. bölümdeki lacivert perde bulunur.
- Oranı bozulmaz, döndürülmez, çizgileri kalınlaştırılmaz.

---

## 4. Yazı tipi

İki yazı tipi vardır. İkisi de ücretsizdir, Google Fonts'ta bulunur ve ğ, ı, İ, ş harflerini içerir.

- **Archivo Expanded SemiBold:** başlıklar ve rakamlar.
- **Hanken Grotesk Regular ve Medium:** metin, düğme, etiket ve geri kalan her şey.

Logodaki serifli harfler yalnızca logoya aittir. Başlıklarda benzer bir yazı tipi kullanılmaz.

| Kullanım | Yazı tipi | Masaüstü | Mobil | Kalınlık | Satır aralığı | Harf aralığı |
| --- | --- | --- | --- | --- | --- | --- |
| Ana sayfa açılışı | Archivo Expanded | 72 px | 36 px | 600 | 1,05 | -0,01em |
| Sayfa başlığı | Archivo Expanded | 56 px | 36 px | 600 | 1,05 | -0,01em |
| Bölüm başlığı | Archivo Expanded | 36 px | 26 px | 600 | 1,1 | -0,01em |
| Kart başlığı | Archivo Expanded | 24 px | 20 px | 600 | 1,25 | 0 |
| Rakamlar (Our Network) | Archivo Expanded | 50 px | 26 px | 600 | 1,1 | -0,01em |
| Metin | Hanken Grotesk | 18 px | 17 px | 400 | 1,6 | 0 |
| Düğme | Hanken Grotesk | 18 px | 17 px | 500 | 1,4 | 0 |
| Etiket, tarih, küçük bilgi | Hanken Grotesk | 14 px | 14 px | 500 | 1,4 | 0 |

Uzun metinlerde satır genişliği 65 karakteri geçmez. Başlıklar tamamı büyük harfle yazılmaz. Tek istisna ülke isimlikleridir. Yazı tipi elle genişletilmez, Archivo'nun kendi geniş sürümü kullanılır.

Archivo Expanded bulunmayan programlarda, örneğin Google Dokümanlar'da, başlık Archivo SemiBold ile yazılır. E-postada Arial kullanılır.

Font dosyaları Google sunucusundan çağrılmaz, sitenin kendi klasörüne konur. Böylece ziyaretçi bilgisi Google'a gitmez. İki dosya yeterlidir: `Archivo-VariableFont_wdth,wght.ttf` (adı `archivo.ttf` yapılır) ve `HankenGrotesk-VariableFont_wght.ttf` (adı `hanken-grotesk.ttf` yapılır).

```css
@font-face {
  font-family: "Archivo"; src: url("/fonts/archivo.ttf") format("truetype");
  font-weight: 100 900; font-stretch: 62% 125%; font-display: swap;
}
@font-face {
  font-family: "Hanken Grotesk"; src: url("/fonts/hanken-grotesk.ttf") format("truetype");
  font-weight: 100 900; font-display: swap;
}

body { margin: 0; font-family: var(--yazi-metin); font-size: 18px; line-height: 1.6; color: var(--lacivert); }
h1, h2, h3, .baslik { font-family: var(--yazi-baslik); font-stretch: 125%; font-weight: 600; letter-spacing: -.01em; }
h1 { font-size: clamp(36px, 3.9vw, 56px); line-height: 1.05; }
h2 { font-size: clamp(26px, 2.5vw, 36px); line-height: 1.1; }
h3 { font-size: clamp(20px, 1.7vw, 24px); line-height: 1.25; letter-spacing: 0; }
small, .kucuk { font-size: 14px; font-weight: 500; line-height: 1.4; }
@media (max-width: 760px) { body { font-size: 17px; } }
```

---

## 5. Fotoğraf kullanımı

Etkinlik fotoğraflarında sahne ışıkları, kırmızı koltuklar, renkli kıyafetler ve bayraklar bir arada bulunur. Aşağıdaki kurallar her fotoğrafın siteye uymasını sağlar.

1. **Fotoğraf kendi renginde kalır.** Siyah beyaz, mavi filtre ya da renk katmanı uygulanmaz.
2. **Çevresi nötr kalır.** Fotoğrafın yanındaki kart, etiket ve düğme yalnızca lacivert, beyaz ve gri mavi kullanır. Altın kullanılmaz. Fotoğraftan renk alınmaz.
3. **Yazı fotoğrafın yanında ya da altında durur.** Fotoğrafın üzerine yazı yalnızca açılışlarda gelir ve altında lacivert perde bulunur.
4. **Perde en açık fotoğrafa göre ayarlanır.** Yazının arkasında `#000E29` en az yüzde 65 opaklıkta olur. Bu değer bembeyaz bir fotoğrafta bile beyaz yazıyı okutur. Yazıdan uzaklaştıkça perde yüzde 15'e kadar açılır. `#B9C7DA` renkli küçük yazı için arkadaki perde en az yüzde 75 olmalıdır.
5. **Yan yana fotoğraflar aynı düzendedir.** Hepsi 3:2 oranında kırpılır, köşeleri 12 px, araları 12 px olur. Böylece farklı renkteki kareler tek bir grup gibi görünür.
6. **Koyu zeminde ince bir çizgi eklenir.** Karanlık salon fotoğrafları lacivert zeminde kaybolmasın diye 1 px'lik açık çizgi kullanılır.
7. **Işık fotoğrafın üstüne gelmez.** Mavi ışık yalnızca zeminde bulunur.

```css
.foto {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: var(--kose-foto);
  display: block;
}
.koyu .foto { outline: 1px solid var(--cizgi-koyu); outline-offset: -1px; }

/* Uc fotograf: bir buyuk, iki kucuk */
.foto-uclu { display: grid; grid-template-columns: 2fr 1fr; gap: 12px; }
.foto-uclu .foto { height: 100%; }
.foto-uclu .foto:first-child { grid-row: span 2; }

/* Yazili acilis: perde yazinin oldugu solda ve altta koyu, sagda acik */
.acilis { position: relative; isolation: isolate; overflow: hidden; background: var(--gece); color: var(--beyaz); }
.acilis > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; }
.acilis::before {
  content: ""; position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(90deg, rgba(0,14,41,.82) 0%, rgba(0,14,41,.78) 58%, rgba(0,14,41,.15) 100%);
}
@media (max-width: 760px) {
  .acilis::before { background: rgba(0,14,41,.78); }
}
```

---

## 6. Tasarım konseptleri

Gönderilen iki referanstan alınan fikirler BC'nin paletine ve içeriğine uyarlanmıştır. Referanslardaki parlak mavi yerine soğuk gri mavi kullanılır.

### 6.1 Alttan gelen ışık

**Nerede:** Vision and Mission ile Our Network (1.3, 1.4), bütün çağrı bantları.

**Nasıl:** Lacivert zeminin alt kenarından yumuşak bir soğuk mavi ışık yükselir. Boğaz'ın gece suya vuran ışığını hatırlatır. Işığın en parlak yeri alt kenardır ve yazılar onun üstündeki koyu alanda durur. Bir ekranda tek bir ışık bulunur.

```css
.koyu { background: var(--gece); color: var(--beyaz); }
.isik {
  background:
    radial-gradient(60% 34% at 50% 104%, rgba(185,199,218,.60) 0%, rgba(143,163,191,.34) 42%, rgba(143,163,191,0) 100%),
    radial-gradient(110% 78% at 50% 108%, rgba(52,69,100,.95) 0%, rgba(52,69,100,0) 100%),
    var(--gece);
}
```

**Boğaz şekli:** Aynı ışık, Boğaz'ın gerçek kıvrımını izleyen bir şeridin içinde de kullanılabilir. Şerit yukarıda `#344564`, altta `#8FA3BF` olur. Bir tasarımda bir kez, büyük ve kenardan taşacak biçimde kullanılır. Üzerine yazı ya da logo gelmez ve ikinci bir logo gibi kullanılmaz. Özel günlerde şerit altın olabilir. Bir ekranda ya alttan gelen ışık ya da Boğaz şekli bulunur. Hazır dosyalar `Night crossing/Strait background` klasöründedir.

### 6.2 Cam kart

**Nerede:** Vision ve Mission (1.3), seviye kartları (4.3), Upcoming Events (5.2).

**Nasıl:** Kart yarı saydamdır, zemindeki ışık arkasından hafifçe geçer. Kenarında ince ve açık bir çizgi, köşesinde 20 px yuvarlama vardır. Vision ve Mission kartlarının üst köşesine beyaz bir daire içinde ince çizgili bir ikon konabilir.

```css
.cam {
  padding: 32px;
  border: 1px solid var(--cizgi-koyu);
  border-radius: var(--kose-kart);
  background: linear-gradient(160deg, rgba(52,69,100,.55), rgba(19,28,45,.72));
  -webkit-backdrop-filter: blur(18px);
  backdrop-filter: blur(18px);
}
.cam p { color: var(--acik-mavi); }
.ikon-daire {
  width: 44px; height: 44px; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--beyaz); color: var(--lacivert);
  box-shadow: 0 0 0 6px rgba(220,228,238,.12);
}
```

### 6.3 Etiket

**Nerede:** Etkinlik türleri (Model UN, Academic Summit, Training Program, Corporate Event) ve Events sayfasındaki filtreler (5.1).

**Nasıl:** Uçları tam yuvarlak, düz bir etikettir. Yanında nokta ya da ikon bulunmaz. Dört etkinlik türü aynı renktedir, çünkü renkli fotoğrafın yanında renkli etiket karışıklık yaratır. Seçili filtre beyaz zemine ve lacivert yazıya döner.

```css
.etiket {
  display: inline-flex; align-items: center;
  min-height: 36px; padding: 7px 16px;
  border: 1px solid transparent; border-radius: 999px;
  font-family: inherit; font-weight: 500; font-size: 14px; line-height: 1.4;
  background: var(--buz); color: var(--lacivert);
}
.koyu .etiket { background: rgba(52,69,100,.55); border-color: var(--cizgi-koyu); color: var(--beyaz); }
button.etiket { min-height: 44px; cursor: pointer; }
.koyu .etiket[aria-pressed="true"] { background: var(--beyaz); color: var(--lacivert); }
```

### 6.4 Solan başlık

**Nerede:** Ana sayfa açılışı (1.1) ve sayfa başlıkları. Açık zeminde kullanılmaz.

**Nasıl:** Büyük başlık soldan sağa beyazdan soğuk maviye geçer. En açık ucu bile `#B9C7DA` olduğundan yazı her yerinde okunur.

```css
.baslik { font-size: clamp(36px, 3.9vw, 56px); line-height: 1.05; }
.baslik.ana-sayfa { font-size: clamp(36px, 5vw, 72px); }
.baslik.solan {
  width: fit-content; padding-bottom: .12em;
  background: linear-gradient(95deg, #FFFFFF 35%, #B9C7DA 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
```

### 6.5 Fotoğrafın arkasındaki büyük kelime

**Nerede:** Yalnızca Who We Are açılışı (2.1).

**Nasıl:** "COLLECTIVE" kelimesi zemine çok büyük ve silik yazılır, toplu fotoğraf önünde durur ve harflerin yalnızca alt kısmını kapatır, böylece kelime okunur kalır. Kelime dekordur, asıl başlık yine "Who We Are" olarak ayrıca yazılır.

```css
.dev-kelime { position: relative; isolation: isolate; container-type: inline-size; }
.dev-kelime::before {
  content: attr(data-kelime);
  position: absolute; left: 50%; top: 0; z-index: -1;
  transform: translateX(-50%); white-space: nowrap;
  font-family: var(--yazi-baslik); font-weight: 600; font-size: 15cqw; line-height: .8; letter-spacing: -.03em;
  background: linear-gradient(180deg, rgba(143,163,191,.60), rgba(143,163,191,.12));
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.dev-kelime .foto { width: 64%; margin: 0 auto; position: relative; top: 9.5cqw; margin-bottom: 9.5cqw; }
```

### 6.6 Kesik çizgili halkalar

**Nerede:** How we work (4.6).

**Nasıl:** Brief, Concept, Planning ve Experience adımlarının her biri kesik çizgili bir halkanın içinde durur. Halkalar birbirine geçer ve sürecin kesintisiz ilerlediğini gösterir. Son halkanın çizgisi düzdür, çünkü orada plan gerçeğe dönüşür. Dar ekranda halkalar kalkar, adımlar kesik bir çizgi boyunca alt alta dizilir.

```css
.adimlar { display: grid; grid-template-columns: repeat(4, 1fr); padding: 0; margin: 0; list-style: none; }
.adimlar li {
  aspect-ratio: 1; margin-inline: -10px;
  padding: 0 17%;
  display: flex; flex-direction: column; justify-content: center; text-align: center;
  border: 1.5px dashed rgba(185,199,218,.6); border-radius: 50%;
}
.adimlar li:last-child { border-style: solid; border-color: var(--acik-mavi); }
.adimlar h3 { margin: 0 0 10px; font-size: 20px; }
.adimlar p { margin: 0; font-size: 15px; line-height: 1.5; color: var(--acik-mavi); }
@media (max-width: 1100px) {
  .adimlar { grid-template-columns: 1fr; border-left: 1.5px dashed rgba(185,199,218,.6); }
  .adimlar li, .adimlar li:last-child { aspect-ratio: auto; margin: 0; padding: 0 0 28px 24px; text-align: left; border: 0; border-radius: 0; }
}
```

### 6.7 Işıklı rakam sütunları

**Nerede:** Our Network (1.4).

**Nasıl:** Dört rakam, altı soğuk mavi ışıkla dolan dört sütunda durur. Sütunların hepsi aynı boydadır. Katılımcı, kurum, şehir ve ülke farklı şeyler saydığı için farklı boylar yanlış bir karşılaştırma yaratır. Rakam ve açıklaması üstteki koyu alandadır.

```css
.rakamlar { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.rakamlar > div {
  min-height: 300px; padding: 28px;
  border: 1px solid var(--cizgi-koyu); border-radius: var(--kose-kart);
  background: linear-gradient(180deg, rgba(19,28,45,.95) 0%, rgba(19,28,45,.95) 45%, #344564 72%, #8FA3BF 100%) border-box;
}
.rakamlar strong {
  display: block; font-family: var(--yazi-baslik); font-stretch: 125%; font-weight: 600;
  font-size: clamp(26px, 3.5vw, 50px); line-height: 1.1; letter-spacing: -.01em; font-variant-numeric: tabular-nums;
}
.rakamlar span { display: block; margin-top: 12px; color: var(--acik-mavi); }
@media (max-width: 900px) {
  .rakamlar { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .rakamlar > div { min-height: 200px; padding: 20px; }
}
```

### 6.8 Düğmeler

**Nerede:** Contact us, See Model UN Events, Notify Me ve benzeri bütün düğmeler.

**Nasıl:** Koyu zeminde beyaz, açık zeminde lacivert dolu düğme kullanılır. Altın düğme yoktur. Işık ve geçiş eklenmez.

```css
.dugme {
  display: inline-flex; align-items: center; min-height: 48px; padding: 0 26px; white-space: nowrap;
  border: 0; border-radius: 999px; font: inherit; font-weight: 500; line-height: 1.4; text-decoration: none;
  background: var(--lacivert); color: var(--beyaz);
  transition: background-color .2s;
}
.dugme:hover { background: var(--celik); }
.koyu .dugme { background: var(--beyaz); color: var(--lacivert); }
.koyu .dugme:hover { background: var(--buz); }
:focus-visible { outline: 3px solid var(--celik); outline-offset: 3px; }
.koyu :focus-visible { outline-color: var(--buz); }
```

---

## 7. Konseptlerin sayfalara dağılımı

| Bölüm | Zemin | Konsept |
| --- | --- | --- |
| Menü çubuğu | `#000E29`, kaydırınca yüzde 85 opak ve bulanık | Yatay beyaz logo, beyaz düğme |
| 1.1 Açılış | Boğaz görseli ve lacivert perde | Solan başlık |
| 1.2 About Us | Beyaz | Sade metin ve doğal renkli fotoğraf |
| 1.3 Vision and Mission | `#000E29` | Cam kart |
| 1.4 Our Network | 1.3'ün devamı, altta ışık | Işıklı rakam sütunları |
| 1.5 Previous Events | `#F3F6FA` | Üçlü fotoğraf, etiket |
| 1.6 Gallery | `#131C2D` | Aynı oranda altı fotoğraf |
| 1.7, 4.7, 5.4 Çağrı bandı | `#000E29`, altta ışık | Alttan gelen ışık, beyaz düğme |
| 2.1 Who We Are açılışı | `#000E29` | Fotoğrafın arkasındaki büyük kelime |
| 3.2 Kemik ekip | Beyaz | Aynı oranda portreler |
| 4.1, 4.2 Model UN | Beyaz | Sade metin, ince çizgili iki kutu |
| 4.3 Seviye kartları | `#131C2D` | Cam kart, yalnızca seviye ve okul düzeyi |
| 4.4 Academic Summits, Training Programs | `#F3F6FA` | Fotoğrafı üstte iki beyaz kutu |
| 4.5 Corporate Events | Beyaz | Solda doğal renkli fotoğraf, sağda metin |
| 4.6 How we work | `#000E29` | Kesik çizgili halkalar |
| 5.1 Events açılışı | `#000E29` | Solan başlık, etiket |
| 5.2 Upcoming Events | 5.1'in devamı | Cam kart |
| 5.3 Previous Events | Beyaz | Üçlü fotoğraf, etiket, satır arasında ince çizgi |
| Etkinlik sayfası | Üstte `#000E29`, fotoğraflarda beyaz | Solan başlık, üçlü fotoğraf |
| Alt bilgi | `#000E29` | Beyaz ana logo |

İki koyu bölüm arka arkaya geldiğinde ışık yalnızca ikincisinin altında kullanılır.

---

## 8. Kaçınılacaklar

- Referans sayfaların düzenini, telefon görselini ya da metinlerini aynen kullanmak
- Parlak mavi, mor, turuncu gibi palet dışı vurgu renkleri
- Etiketlerin, menülerin ya da başlıkların yanında küçük yuvarlak nokta
- Altını günlük tasarımda, sitede, açık zeminde ya da fotoğrafın yanında kullanmak
- Fotoğraflara mavi ya da siyah beyaz filtre
- Her bölümde ışık, her kutuda cam etkisi
- Saf siyah zemin (`#000000`)
- Yüzde halkası gibi gerçek bir veriye dayanmayan göstergeler

---

## 9. Mobil ve erişilebilirlik

- Kartlar ve rakamlar dar ekranda alt alta ya da ikişerli dizilir. Üçlü fotoğraf düzeni korunur.
- Yazılı açılışlarda perde mobilde bütün fotoğrafı eşit kaplar, çünkü yazı ekranın tamamına yayılır.
- Bulanıklık desteklenmeyen tarayıcılarda cam kart kendi koyu zemini sayesinde okunur kalır.
- Menü çubuğunda dar ekranda yatay logo ve menü simgesi kalır, Contact Us düğmesi açılan menünün içine girer.
- Düğme ve filtrelerin dokunma alanı en az 44 px'tir.
- Işık sabittir. Hareket eklenirse, cihazında hareketi azaltan kullanıcılar için kapatılır.
- Fotoğrafların hepsine kısa bir alternatif metin yazılır.

---

## 10. Baskı, sosyal medya ve sahne

Her satırda beş yazı boyu vardır. Bir tasarımda en fazla üçü kullanılır.

| Yer | Büyük başlık | Başlık | Alt başlık | Metin | En küçük | Logo genişliği |
| --- | --- | --- | --- | --- | --- | --- |
| Instagram, 1080 px genişlik | 92 px | 60 px | 40 px | 34 px | 28 px | 320 px |
| A4 sayfa | 28 pt | 18 pt | 13 pt | 11 pt | 9 pt | 50 mm |
| Yaka kartı, A6 | 26 pt | 18 pt | 13 pt | 11 pt | 9 pt | 50 mm |
| Sahne ekranı, 1920 px genişlik | 120 px | 76 px | 48 px | 36 px | 28 px | 420 px |

- **Ülke isimliği (297 × 105 mm):** ülke adı 110 pt ve büyük harfle yazılır. İ ve ı harfleri elle kontrol edilir.
- **Katılım belgesi:** beyaz zemin, lacivert logo ve solda `#000E29` şerit. Altın kullanılmaz.
- **Yaka kartı:** görev adı altta, `#000E29` şeritte beyaz yazılır.
- **Sahne ekranı:** açılış ekranı özel gün sayılır, altın kullanılabilir. Öbür slaytlar günlük renklerdedir.

### Baskı renkleri

Bu sayılar yazılımla hesaplanmış başlangıç değerleridir **(Öneri)**. Matbaadan prova alınmadan kullanılmaz. Onaylanan değerler buraya yazılır.

| Renk | CMYK başlangıç değeri |
| --- | --- |
| `#000E29` | 90 / 75 / 35 / 65 |
| `#131C2D` | 85 / 75 / 40 / 60 |
| `#344564` | 85 / 70 / 25 / 20 |
| `#8FA3BF` | 40 / 25 / 5 / 0 |
| `#B9C7DA` | 25 / 15 / 5 / 0 |
| `#DCE4EE` | 15 / 5 / 5 / 0 |
| `#F3F6FA` | 5 / 2 / 1 / 0 |
| `#DCC079` | 10 / 20 / 60 / 0 |

### Canva

Canva değişken (variable) font kabul etmez. Archivo ve Hanken Grotesk indirilince `static` klasöründeki şu dosyalar yüklenir: `Archivo_Expanded-SemiBold.ttf`, `HankenGrotesk-Regular.ttf`, `HankenGrotesk-Medium.ttf`.

---

## 11. Yedek tema: Erguvan

Pembe tema, ileride daha yumuşak ve feminen bir görünüm isteyen bir proje için saklanır. Bir etkinliğin ya da kampanyanın tamamında kullanılır ve Night crossing ile aynı tasarımda karıştırılmaz.

| Renk | Kod | Kullanım |
| --- | --- | --- |
| Koyu | `#360B2A` | Koyu zemin, açık zeminde başlık |
| Ana | `#A81F63` | Geniş alanlar, düğme, açık zeminde köprü |
| Destek | `#3F6B57` | Yalnızca açık zeminde küçük şekiller |
| Vurgu | `#F59BC1` | Koyu zeminde başlık ve köprü |
| Yumuşak | `#F7DCE7` | Kutular ve etiketler |
| Kâğıt | `#FCF7FA` | Sayfa zemini |

Başlıklar Barlow Condensed SemiBold, metin Barlow olur. Logo koyu zeminde pembe köprü ve beyaz isimle, ana renkte tamamen beyaz, açık zeminde ana renkte köprü ve koyu isimle kullanılır. Boylar ve örnekler `3 Brand rules.pdf` dosyasının son iki sayfasındadır.

---

## 12. Logo vektör kodları

Kodlar `currentColor` kullanır, yani logo bulunduğu yerin yazı rengini alır. Kod `.svg` uzantılı bir dosyaya kaydedilip Figma ya da Illustrator'da açılabilir.

### Yalnız köprü

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1597.6 628.4" fill="currentColor" fill-rule="evenodd" role="img" aria-label="Bosphorus Collective">
  <path d="M358 628.4C362.9 613.9 379.6 587.7 387.3 571.5C405.1 534.4 428.3 478.2 439 438.7C418.3 439.8 390.6 445.3 369.9 449.4C360 474.4 351.4 499.8 340.1 524.2C330.1 545.7 317.9 566 306 586.5C298.4 599.7 290.7 614.4 280.8 625.8C285.9 611.9 295.3 598.3 302.1 584.8C319.9 549 348.1 488.9 358.1 451.4C299.5 460.2 240.5 470.4 182.9 484.5C169.5 487.8 156.1 490.8 142.8 494.4C126.5 498.9 103.4 508.4 87.6 509.6C99.8 502.9 113.4 498 126.3 492.6C204.5 459.2 285.9 433.7 369.1 416C382.7 383.4 405.2 264.4 402.3 230.3C377.4 251.3 353.4 273.5 327.4 293.4C258 346.5 178.3 389.9 94.6 414.9C73.4 421.3 50.8 428.8 28.9 431.5C45.3 423.2 65.3 419.3 82.8 413C110 403.3 137.1 391.8 163.2 379.5C257.8 335.1 326.4 286.2 403.2 215.9C407.3 184.7 404.5 118.7 399 87.5C383.3 102 368.3 117.3 352 131.2C274.2 197.9 183.9 255.1 85.7 286C61.9 293.5 23.8 306.4 0 308.5C17.7 299.6 39.5 296.1 58.4 289C102 272.6 145.2 253.9 186.4 232.2C269 188.8 344.5 131.4 408.1 63.2C427.2 42.7 444.8 21 463.3 0C466 0.9 468.3 1.2 471.1 1.5C478.9 13.9 519.8 41.6 533.8 51.5C585.5 88.1 639.3 120.7 694.3 152C754.5 186.2 816.1 217.9 880 244.6C986.1 288.8 1122.6 328.1 1236.4 343.1C1313.9 353.3 1392.2 362.1 1470.4 364.1C1493.1 364.7 1516.1 364.7 1538.8 364.1C1557.3 363.7 1579.8 359.9 1597.5 362.6C1552.6 371.8 1482.3 373.8 1435.3 375.5C1219.8 383.1 988 322 794.7 228.9C764.6 214.4 734.3 199.8 705.6 182.9C652.8 151.7 601.8 116.9 554.2 78.1C538.8 65.5 523.2 53 508.2 39.8C496.6 29.5 485.4 17.8 472.9 8.9C478 37.6 482.6 66.3 485.6 95.4C487 108.5 486.9 121.8 488.6 134.8C547.7 179.2 631.7 224.1 698.3 257.4C867.1 341.8 1017.8 394.5 1205.8 419.1C1279 428.6 1359.9 435.1 1433.6 436C1455.3 436.3 1477.3 436 1499 435C1515.2 434.3 1531.9 432.3 1548 433.4C1525.7 439.7 1473.7 442.9 1448.5 444.8C1375 450.6 1308.3 451.6 1234.8 443.8C1043.3 423.6 839.6 362.4 672.2 266.4C623.6 238.5 572.8 202.7 528.1 168.7C514.8 158.6 502.2 147.6 488.9 137.5C488.2 147.5 489.3 157.8 489.4 167.9C489.7 189.4 489.3 211.1 487.7 232.6C484.6 274.6 479.3 316.6 470.9 357.8C467.9 372.6 463.7 387.3 460.8 401.9C491.9 399.7 523 394.7 554.3 392.8C665.7 386 776.9 388.8 887.9 400.9C919.3 404.3 951.2 407.7 982.3 413.7C1028.7 422.6 1074.4 434.4 1119.5 448.4C1153 458.8 1240.6 486.8 1268.1 501.8C1248.6 500.1 1222.5 491 1202.6 486.4C1165.8 477.9 1128.9 470.3 1091.7 464.1C1047.6 456.6 1003.3 450.4 959 444C922.9 438.8 886.7 433.2 850.3 429.9C778.7 423.4 707 421.6 635.2 423C586.5 424 495.6 427.5 450 437.4C429.4 498.1 414.8 534.4 382.3 590.3C374.8 603.1 367.4 617.1 358 628.4ZM478.2 132.8C475.8 96.9 472.9 50.2 463.4 15.8C453.9 25.6 445.4 37 436.3 47.4C427.3 57.6 417.5 67.1 408.7 77.3C409.2 97.8 412.4 118.4 413.4 138.9C414.3 158.6 413.2 186.4 415 204C436.4 183.2 461.5 157.5 478.2 132.8ZM448.7 403.5C464.5 362.6 476.1 267.9 478.3 222.6C479.3 203 482.3 168 477.9 150C457.5 174 435.9 196.6 413.7 218.8C410.8 263.5 405 307.2 396.7 351.2C392.9 371.5 383.5 393.9 381.9 413.8C404.1 410.4 426.7 407.7 448.7 403.5Z"/>
</svg>
```

### Ana logo

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1597.6 927.7" fill="currentColor" fill-rule="evenodd" role="img" aria-label="Bosphorus Collective">
  <path id="ikon" d="M358 628.4C362.9 613.9 379.6 587.7 387.3 571.5C405.1 534.4 428.3 478.2 439 438.7C418.3 439.8 390.6 445.3 369.9 449.4C360 474.4 351.4 499.8 340.1 524.2C330.1 545.7 317.9 566 306 586.5C298.4 599.7 290.7 614.4 280.8 625.8C285.9 611.9 295.3 598.3 302.1 584.8C319.9 549 348.1 488.9 358.1 451.4C299.5 460.2 240.5 470.4 182.9 484.5C169.5 487.8 156.1 490.8 142.8 494.4C126.5 498.9 103.4 508.4 87.6 509.6C99.8 502.9 113.4 498 126.3 492.6C204.5 459.2 285.9 433.7 369.1 416C382.7 383.4 405.2 264.4 402.3 230.3C377.4 251.3 353.4 273.5 327.4 293.4C258 346.5 178.3 389.9 94.6 414.9C73.4 421.3 50.8 428.8 28.9 431.5C45.3 423.2 65.3 419.3 82.8 413C110 403.3 137.1 391.8 163.2 379.5C257.8 335.1 326.4 286.2 403.2 215.9C407.3 184.7 404.5 118.7 399 87.5C383.3 102 368.3 117.3 352 131.2C274.2 197.9 183.9 255.1 85.7 286C61.9 293.5 23.8 306.4 0 308.5C17.7 299.6 39.5 296.1 58.4 289C102 272.6 145.2 253.9 186.4 232.2C269 188.8 344.5 131.4 408.1 63.2C427.2 42.7 444.8 21 463.3 0C466 0.9 468.3 1.2 471.1 1.5C478.9 13.9 519.8 41.6 533.8 51.5C585.5 88.1 639.3 120.7 694.3 152C754.5 186.2 816.1 217.9 880 244.6C986.1 288.8 1122.6 328.1 1236.4 343.1C1313.9 353.3 1392.2 362.1 1470.4 364.1C1493.1 364.7 1516.1 364.7 1538.8 364.1C1557.3 363.7 1579.8 359.9 1597.5 362.6C1552.6 371.8 1482.3 373.8 1435.3 375.5C1219.8 383.1 988 322 794.7 228.9C764.6 214.4 734.3 199.8 705.6 182.9C652.8 151.7 601.8 116.9 554.2 78.1C538.8 65.5 523.2 53 508.2 39.8C496.6 29.5 485.4 17.8 472.9 8.9C478 37.6 482.6 66.3 485.6 95.4C487 108.5 486.9 121.8 488.6 134.8C547.7 179.2 631.7 224.1 698.3 257.4C867.1 341.8 1017.8 394.5 1205.8 419.1C1279 428.6 1359.9 435.1 1433.6 436C1455.3 436.3 1477.3 436 1499 435C1515.2 434.3 1531.9 432.3 1548 433.4C1525.7 439.7 1473.7 442.9 1448.5 444.8C1375 450.6 1308.3 451.6 1234.8 443.8C1043.3 423.6 839.6 362.4 672.2 266.4C623.6 238.5 572.8 202.7 528.1 168.7C514.8 158.6 502.2 147.6 488.9 137.5C488.2 147.5 489.3 157.8 489.4 167.9C489.7 189.4 489.3 211.1 487.7 232.6C484.6 274.6 479.3 316.6 470.9 357.8C467.9 372.6 463.7 387.3 460.8 401.9C491.9 399.7 523 394.7 554.3 392.8C665.7 386 776.9 388.8 887.9 400.9C919.3 404.3 951.2 407.7 982.3 413.7C1028.7 422.6 1074.4 434.4 1119.5 448.4C1153 458.8 1240.6 486.8 1268.1 501.8C1248.6 500.1 1222.5 491 1202.6 486.4C1165.8 477.9 1128.9 470.3 1091.7 464.1C1047.6 456.6 1003.3 450.4 959 444C922.9 438.8 886.7 433.2 850.3 429.9C778.7 423.4 707 421.6 635.2 423C586.5 424 495.6 427.5 450 437.4C429.4 498.1 414.8 534.4 382.3 590.3C374.8 603.1 367.4 617.1 358 628.4ZM478.2 132.8C475.8 96.9 472.9 50.2 463.4 15.8C453.9 25.6 445.4 37 436.3 47.4C427.3 57.6 417.5 67.1 408.7 77.3C409.2 97.8 412.4 118.4 413.4 138.9C414.3 158.6 413.2 186.4 415 204C436.4 183.2 461.5 157.5 478.2 132.8ZM448.7 403.5C464.5 362.6 476.1 267.9 478.3 222.6C479.3 203 482.3 168 477.9 150C457.5 174 435.9 196.6 413.7 218.8C410.8 263.5 405 307.2 396.7 351.2C392.9 371.5 383.5 393.9 381.9 413.8C404.1 410.4 426.7 407.7 448.7 403.5Z"/>
  <path id="yazi" transform="translate(27.9 643.4)" d="M171 69.2C171 22.1 209.7 -2.5 253.6 0.4C293.1 3.1 323.9 26.1 323.9 68.1C323.9 78.7 322.1 89.4 317.5 99C304.2 127.1 272.6 138.3 243.2 136.9C203.3 135.1 170.9 112 171 69.2ZM416.8 137L406.6 136.7C397.1 136.4 383.8 133.7 375 130.4C372 129.3 361 123.3 359.2 123.2C357.1 123 356.5 124.3 354.2 123.8C354.2 123.6 353.9 123.6 353.8 123.4C353.7 122.8 356 118.8 356.4 118L366.1 98.1C367 96.3 367.7 94.5 369 93L371.5 94.3C371.5 96.7 371.4 99 372.6 101.2C376.2 107.5 385.1 110.2 391.5 112C408.3 116.7 440.2 118 455.3 108.4C464.9 102.3 466.5 89.6 455.4 84C448.6 80.6 440 80.2 432.6 80L403.2 78.9C391.5 78.5 376.1 76 366.9 68.4C356.3 59.7 354.1 42.7 359 30.3C360.5 26.3 363.2 22.4 366 19.2C370.9 13.7 377.6 9.9 384.3 7C386.8 5.9 389.6 5.3 392.2 4.5C410.7 -1 431.5 -1.2 450.3 3C459.4 5 467.7 8.6 476.3 12C477.8 12.6 479.7 13.8 481.3 13.8C482.8 13.8 483.9 13.3 485.2 12.9L487.1 14.3L484.6 19.1L475.7 36.6L473.3 40.7C472.2 40.4 471.7 40.2 470.8 39.5C470.7 38.4 470.8 37.1 470.3 36.1C468.1 32.1 457.3 28 453.2 26.6C436.5 21.1 409.5 19 393.3 27C385.9 30.7 377.6 42.2 386.2 49.2C390.9 53.1 400.4 53.7 406.3 53.9L440.5 54.8C452.8 55.1 468.1 57.8 478 65.3C493.6 77 494.8 102.5 482.3 116.8C466.9 134.4 438.8 137.6 416.8 137ZM869.8 69.4C869.6 21.8 908.9 -2.5 952.9 0.5C991.9 3.1 1022.7 26.6 1022.8 68C1022.8 78.6 1020.9 89.2 1016.5 98.8C1011.4 109.6 1002.5 119.5 992.3 125.6C977.3 134.5 959.5 137.8 942.2 136.9C902.2 135 870 112.3 869.8 69.4ZM1474.8 136.9L1464.6 136.6C1455.2 136.4 1439.9 133.2 1431.3 129.5C1426.6 127.5 1422 125 1417.2 123C1414.9 123.9 1414.6 124.8 1412.5 123.3L1415.3 117.4L1425 97.5C1425.5 96.4 1426.1 94 1427 93.2C1427.2 93.1 1427.5 93.2 1427.6 93.1C1428.5 93.5 1429.1 93.8 1430 94.4C1429.2 106.7 1444.7 110.9 1454.2 113C1469.7 116.4 1495.9 117.2 1510.4 110.4C1513.6 108.8 1517.2 106.6 1519.3 103.6C1523.1 98.2 1522.4 90.4 1517.4 86.2C1510.7 80.6 1498.7 80.3 1490.4 80L1461 78.8C1449.5 78.4 1434.5 75.8 1425.4 68.3C1414.8 59.3 1412.8 42.7 1417.7 30.2C1419.9 24.3 1424.2 19 1429 15C1448.3 -0.9 1485 -2.4 1508.5 2.9C1515.8 4.6 1523.2 7 1530.1 9.9C1534.3 11.6 1538.9 15.1 1543.4 12.9L1545.4 13.9C1545.1 15.5 1544.2 17.1 1543.4 18.7L1534.4 36.2C1533.6 37.8 1532.7 39.4 1531.7 40.6C1530.8 40.3 1530.1 40.1 1529.1 39.4C1529.2 38.9 1529.4 37.6 1529.3 37.1C1527.6 31.9 1513.2 26.9 1508.3 25.5C1492.5 21 1466.8 19.4 1451.8 27.1C1443.7 31.3 1437 42.1 1444.3 48.9C1448.3 52.6 1457.8 53.7 1463.1 53.8L1499.7 54.8C1510.8 55.1 1527.2 58 1536.1 64.9C1552.2 77.2 1553.4 102.4 1540.5 117.3C1525.7 134.5 1496 137.6 1474.8 136.9ZM90.2 135.5L5.5 135.5L0.8 135.4C0.3 134.4 0.2 134.3 0.1 133.2C6.5 131.2 5.2 129.2 5.2 122.5L5.2 13.9C5.2 9.2 6.2 5.4 0.8 4.5C0.2 3.4 0.3 4 0.1 2.5C2.4 1.5 5 1.9 7.6 1.9L89.8 1.9C100.4 1.9 112.6 3.7 121.2 10.2C133.7 19.7 137.2 41 128.6 54.1C125.3 59.2 120.4 62.1 115.5 65.3C117.2 67 119.3 67.8 121.4 69.1C127.3 72.6 132.6 77.9 135.5 84.2C137.9 89.7 138.3 96 137.8 101.9C135.8 127.8 112.8 135.5 90.2 135.5ZM530.2 124L530.2 12.9C530.2 7.9 530.9 5.6 525.5 4.4C525.2 3.5 525.1 3.2 525.2 2.2L532.3 1.9L612.1 1.9C623.2 1.9 635.6 3.9 644.4 11.1C660.3 24.2 660.9 56.5 644.6 69.4C636.1 76.1 623.9 77.8 613.3 77.8L556.3 77.8L556.3 125C556.3 130.8 555.9 131.4 561.4 133.3C561.3 134.3 561.1 134.5 560.7 135.3L556 135.5L531.3 135.5L525.9 135.4C525.3 134.6 525.3 134.6 525 133.5C530.4 130.7 530.2 132.3 530.2 124ZM827.2 135.5L802.5 135.5L797.8 135.2C797.7 134.3 797.7 133.9 797.8 133C803.8 131.8 802.9 129 802.9 123.7L802.9 77L720.5 77L720.5 124.8C720.5 129.9 720.1 131.8 725.5 133.1L725.3 135.3L719.4 135.5L694.8 135.5L689.4 135.4L688.8 133.3C689.6 133 691.5 132.9 692.2 132.4C695.2 130.3 694.4 125.7 694.4 122.4L694.4 13.7C694.4 10.9 695 6.5 692.1 4.9C691.5 4.5 689.9 4.6 689.2 4.5L688.9 2.2L696 1.9L720.6 1.9L725.4 2L725.5 4.3C719.2 5.9 720.5 7.7 720.5 13.7L720.5 53.9L802.9 53.9L802.9 11.8C802.9 6.5 803.2 5.5 797.8 4.4L797.8 2.1L804.3 1.9L828.9 1.9C831.2 1.9 832 1.6 834 2.5C833.9 3.7 833.7 3.7 833.3 4.6C827.7 5.4 828.9 10.8 828.9 15.2L828.9 123.9C828.9 131.9 828.7 130.7 834 133.5C833.8 134.5 833.7 134.7 833.2 135.5L827.2 135.5ZM1196.4 135.5L1166.9 135.5L1162.1 135.5C1161.3 134.7 1161.4 134.9 1160.9 133.8C1161.1 133.6 1160.9 133.3 1161 133.2C1161.3 132.7 1162.9 132 1163.4 131.6C1163 128.9 1161.6 127 1160 124.8L1127.7 78.6L1089.7 78.6L1089.7 124.6C1089.7 129.6 1089.4 131.8 1094.6 133.1C1094.7 134 1094.7 134.4 1094.4 135.3L1088.5 135.5L1063.9 135.5L1059.1 135.5L1058.7 133.2C1064.8 131.4 1063.7 129.4 1063.7 123.6L1063.7 12.5C1063.7 6.9 1064.5 5.9 1058.8 4.3L1059 2L1064.9 1.9L1147.2 1.9C1159.2 1.9 1172.7 4.6 1182.3 12.1C1198.5 24.8 1200.2 50.9 1186.8 66.2C1182 71.7 1175 75.5 1168 77.5C1165.6 78.3 1162.9 78.5 1160.5 79.3C1161.3 81.6 1162.7 83.4 1164.1 85.4L1193.5 126.9C1196.2 130.7 1197.6 131.7 1201.7 133.3L1201.2 135.5L1196.4 135.5ZM1302.6 137L1292.4 136.7C1288.1 136.6 1284.1 135.6 1279.9 135C1256.1 131.3 1238.6 117.9 1238.6 92L1238.6 12.2C1238.6 7.3 1238.8 5.6 1233.8 4.3L1233.8 2.1L1239.1 1.9L1263.8 1.9C1265.8 1.9 1267.8 1.8 1269.7 2.2L1269.4 4.4C1263.6 5.6 1264.6 9 1264.6 14L1264.6 86.7C1264.6 92.8 1265.5 100 1269.2 105C1277.6 116.3 1299.9 116.2 1312.6 115.4C1321.5 114.9 1332.2 114.3 1339.5 108.5C1346.4 102.9 1347.6 93.3 1347.6 85L1347.6 12.3C1347.6 7.7 1347.8 5.4 1342.8 4.4C1342.5 3.5 1342.4 3.2 1342.4 2.2C1344.5 1.7 1346.7 1.9 1348.9 1.9L1373.6 1.9L1378.3 2L1378.5 4.2C1373 5.9 1373.6 7.1 1373.6 12.6L1373.6 90.1C1373.6 131.6 1336 138 1302.6 137ZM197 68.2C195.8 128.4 291 132.1 297.6 75.2C305.5 7.4 198.4 2.7 197 68.2ZM895.9 68.2C894.8 128.5 989.5 132.1 996.5 75.2C1004.8 7.6 897 2.6 895.9 68.2ZM90.7 23.6L31.3 23.6L31.3 54.8L90 54.8C101.6 54.8 108.1 49.2 107.7 37.3C107.6 33.8 106.9 30 104.2 27.4C100.8 24.1 95.2 23.6 90.7 23.6ZM613.2 23.6L556.3 23.6L556.3 56.1L611.2 56.1C616.1 56.1 622.3 56.1 626.2 52.9C632 48.1 632 31.9 626.3 26.9C623 24 617.5 23.6 613.2 23.6ZM1145.3 23.6L1090.4 23.6L1090.4 56.9L1145.7 56.9C1151.4 56.9 1158.2 56.2 1163 52.8C1172.3 46.2 1171.9 33.2 1162.2 27.3C1157.3 24.3 1150.9 23.6 1145.3 23.6ZM86.4 76.4L31.3 76.4L31.3 113.8L86.9 113.8C99.2 113.8 111.3 110.8 111.8 96.3C112 91.7 111.7 87 108.7 83.3C103.6 77.2 93.7 76.4 86.4 76.4ZM215.7 187L208.6 200.1L205.8 204.6C204.6 204.2 203.9 203.9 202.8 203.2C202.9 202.7 203.3 201.9 203.2 201.4C203.1 193.9 179.9 187.6 173.9 186.7C147.1 182.7 116.8 195.4 116.7 226.2C116.7 259.3 148.1 269.2 175.7 264C183.4 262.6 202 256.7 205.6 249.2C206.3 247.8 206.4 246.1 206.5 244.7C207.5 244 207.9 243.8 209.1 243.6L212.3 248L220.8 260.3L223.5 264.2C220.2 266.4 219.4 264.9 216.3 266.3C213.7 267.4 211.5 270.2 209.2 271.7C200.6 277.4 190.7 280.2 180.7 281.8C156.2 285.9 127.1 283 109 264.3C92 246.7 89.7 217.7 102.9 197.3C109 188 118.4 180.6 128.2 175.8C139.7 170.3 153.3 167.8 166 167.9C169.6 168 173.2 168.5 176.8 168.7C185.7 169.1 197.4 172.7 205.6 176.1C208.1 177.1 210.6 179.1 213.2 179.6C216.1 180.2 215.5 178.7 218.7 180.6C218.2 182.8 216.8 184.9 215.7 187ZM248.8 226.3C248.7 217.2 251.1 207.8 255.6 200C285.6 148.3 386.2 161.2 386.7 225.2C387.1 290.2 284.7 303.6 255.6 251.5C251.3 243.9 248.8 235.1 248.8 226.3ZM788.3 281.7L694.1 281.7C692.2 281.7 690.5 281.7 688.8 281.3L689.3 279.1L691.5 278.2C692 275.4 692.1 272.7 692.1 269.8L692.1 180.4L691.5 173.3L689.3 172.4L688.9 170.2C690.6 169.8 692.3 169.8 694.1 169.8L785.9 169.8C787.6 169.8 789.7 170 791.3 169.5C793.8 168.7 793.2 167.3 796 168.2L796.1 174.7L796.1 184.9C796.1 186.2 796.7 189.2 796.1 190.3C796 190.5 795.2 190.9 795.1 191C790.3 189.2 794.2 187.8 785.6 187.8L714.6 187.8L714.6 216L759.5 216C768.3 216 766.2 214 768.3 213.5C770 213.1 767.9 213.8 769.4 213.8C770.1 215.4 770 217 770 218.9L770 231.5C770 232.6 770.5 235.3 769.8 236.3C769.7 236.4 769.4 236.4 769.3 236.6C768.5 236.4 769 236.9 768.1 236.6C765.4 235.7 767.9 233.9 759.4 233.9L714.6 233.9L714.6 263.7L786.4 263.7C788.7 263.7 792.1 264.1 794.1 262.6C794.5 262.3 794.7 261.4 795.1 261.2C795.7 260.9 796.3 261.2 796.9 261.2C797.7 263.4 797.5 265.8 797.5 268.2L797.5 278.4C797.5 280.2 797.5 282 797.2 283.7C793.5 284 795.6 281.7 788.3 281.7ZM946.9 187.1L939.8 200.2L937 204.7L934.4 203.4C934.5 202.4 934.7 201.2 934.3 200.1C934 199.3 933 198.5 932.3 197.8C925.3 190.8 912.2 187.4 902.6 186.4C876.6 183.7 848.3 196.2 848 225.8C847.7 259 879.3 269.5 907.2 264C915 262.4 934 256.6 937.3 248.5C937.8 247.3 937.7 245.8 938 244.5L940.1 243.5L944.4 249.1L951.5 259.4L954.5 264.4C951.7 266.3 950.6 265 947.9 266.1C945.8 267 944 269.2 942.2 270.5C937.4 274 931.8 276.8 926.2 278.6C917.9 281.4 909.1 282.5 900.3 283C897.4 283.2 894.4 283.7 891.4 283.6C870.1 283 847.4 275.9 834.9 257.5C831.2 252.2 828.7 246.4 827.3 240.1C817.7 195.1 856.7 166.6 898.3 168C912.4 168.4 919 170 932.1 174.5C933.8 175.1 935.6 175.5 937.2 176.1C939.5 177.1 941.8 178.9 944.2 179.4C946.9 180 946.7 179 949.9 180.2C949.7 182.7 948.2 184.9 946.9 187.1ZM1042.2 281.7L1024.8 281.7C1022.7 281.7 1020.8 281.8 1019 281.1C1019.1 280.1 1019.3 279.9 1019.7 279.1L1021.8 278.1C1022.8 275.6 1022.7 273.2 1022.7 270.5L1022.7 187.8L988.1 187.8C981 187.8 982.9 189.6 979.2 189.9C978.5 187.9 978.7 185.7 978.7 183.5L978.7 173.3L978.9 168C981.8 167.6 981 168.8 983.5 169.6C985.4 170.2 988.1 169.8 990.1 169.8L1079.5 169.8C1086.8 169.8 1084.6 168.4 1087.2 167.7C1088.6 167.3 1087.1 168 1088.4 167.8C1088.5 168 1088.8 168 1088.9 168.2C1089.4 168.8 1089 173.1 1089 174.1L1089 184.3C1089 185.5 1089.5 187.9 1089 189.1C1088.5 190.3 1088.9 188.7 1088.2 189.9C1085.8 189.2 1086.1 188.5 1085.2 188.2C1082.8 187.5 1080 187.8 1077.5 187.8L1045 187.8L1045 270.3C1045 273.2 1045.1 275.6 1046.2 278.4L1048.4 279.1L1048.6 281.4C1046.6 281.8 1044.4 281.7 1042.2 281.7ZM1436 281.7L1344.2 281.7L1338.9 281.5L1338.9 279.2L1341 278.3C1341.8 276 1341.8 273.7 1341.8 271.2L1341.8 179.4L1341.1 173.4L1339.1 172.5L1338.7 170.2C1340.3 169.8 1342.1 169.8 1343.9 169.8L1435.8 169.8C1443.6 169.8 1441.5 167.9 1445.3 167.8C1445.9 169.9 1445.8 172.4 1445.8 174.8L1445.8 185C1445.8 187.1 1445.8 189 1445.3 190.9C1441.2 190.5 1444.3 187.8 1435.2 187.8L1364.3 187.8L1364.3 216L1409.4 216C1417.9 216 1415.7 213.7 1419.4 213.8C1419.7 215.5 1419.7 217.2 1419.7 219.1L1419.7 231.7L1419.5 236.4C1416.2 236.5 1416.8 233.9 1409 233.9L1364.3 233.9L1364.3 263.7L1436.5 263.7C1445 263.7 1442.8 261.9 1445.2 261.1C1446.1 260.8 1445.6 261.3 1446.4 261.2C1447.3 263.2 1447.1 265.3 1447.1 267.6L1447.1 277.8C1447.1 279.1 1447.7 282.1 1447.1 283.2C1446.9 283.7 1446.5 283.4 1446.2 283.8C1444.3 283.3 1444 282.4 1443.2 282.2C1441 281.5 1438.3 281.7 1436 281.7ZM514.3 281.7L424.8 281.7C422.9 281.7 421.3 281.8 419.6 281.2L420.2 279L422.5 278.4C423.8 276.1 423.6 274 423.6 271.5L423.6 179.6C423.6 177.2 423.7 175.3 422.6 173.2L419.9 172.3L419.9 170L426.4 169.8L443.8 169.8C445.9 169.8 447.8 169.7 449.7 170.2C449.7 171.1 449.7 171.4 449.5 172.4L447.2 172.9C445.8 175.4 445.9 177.7 445.9 180.4L445.9 263.7L513.7 263.7C517.8 263.7 520.3 264.1 522.1 260L524.4 260.2L524.5 266.1L524.5 278.7C524.5 280.6 524.6 282.3 524.2 284C520.5 284.2 522.8 281.7 514.3 281.7ZM648.2 281.7L558.7 281.7L554 281.5L553.9 279.3C558.7 277.9 557.7 275.8 557.7 271.4L557.7 179.5C557.7 175.2 558.5 173.6 553.9 172.2L554 170L560.5 169.8L577.9 169.8C580 169.8 581.9 169.7 583.8 170.2C583.8 171.1 583.8 171.4 583.6 172.3L581.3 173C579.9 175.3 580 177.7 580 180.4L580 263.7L647.9 263.7C652.1 263.7 654.3 264 656.3 260C657.3 259.9 657.7 260.1 658.5 260.2L658.6 266.2L658.6 278.9C658.6 280.7 658.6 282.4 658.2 284.2C654.3 284 656.9 281.7 648.2 281.7ZM1147.2 281.7L1127.3 281.7C1125.3 281.7 1123.4 281.8 1121.5 281.2L1122.1 279C1127.9 278.4 1126.6 274.9 1126.6 269.4L1126.6 179.9C1126.6 177.2 1126.6 175.3 1125.2 173L1122.2 172.5C1121.8 171.7 1121.6 171.4 1121.5 170.4C1123.6 169.5 1125.9 169.8 1128.4 169.8L1148.2 169.8C1150 169.8 1151.7 169.8 1153.5 170.2C1153.4 171.2 1153.3 171.5 1152.9 172.4L1150.1 173C1148.5 175.8 1148.8 178.7 1148.8 181.8L1148.8 271.3C1148.8 273.9 1148.8 275.9 1150 278.3L1153.3 279.4C1153.4 280.4 1153.3 280.7 1153.2 281.6L1147.2 281.7ZM1257.4 281.7L1237.6 281.7L1232.8 281.5L1232.6 279.3L1234.5 278C1234.5 275.7 1233.5 274 1232.5 271.9L1190.6 180.1C1189 176.5 1188.1 173.4 1184 172.3L1183.9 170.1L1190.4 169.8L1210.2 169.8C1212.1 169.8 1213.7 169.7 1215.3 170.4C1215 172.3 1214.7 172.4 1212.9 173.1C1212.5 175.8 1214 177.9 1215.1 180.3L1248.3 254.1L1280.4 180.3C1281.4 178.1 1282.5 175.9 1282.5 173.6L1280 172.2C1279.9 171.2 1280 170.8 1280.1 169.9L1284.9 169.8L1302.3 169.8C1304.5 169.8 1306.1 169.6 1308 170.4C1307.9 171 1308.1 171.7 1307.8 172.2C1307.3 172.8 1306.7 172.5 1306.1 172.9C1303.3 174.6 1302 178.5 1300.7 181.3L1261.4 271.7C1260.4 274.1 1259.4 275.8 1260.1 278.4L1262.3 279.3L1262.2 281.6L1257.4 281.7ZM270.1 225.4C270.2 276.6 359.3 279.6 364.9 230.2C365.1 228.6 365.5 227 365.5 225.4C364.9 172.4 269.9 173.3 270.1 225.4Z"/>
</svg>
```

### Yatay logo

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3624.2 628.4" fill="currentColor" fill-rule="evenodd" role="img" aria-label="Bosphorus Collective">
  <path id="ikon" d="M358 628.4C362.9 613.9 379.6 587.7 387.3 571.5C405.1 534.4 428.3 478.2 439 438.7C418.3 439.8 390.6 445.3 369.9 449.4C360 474.4 351.4 499.8 340.1 524.2C330.1 545.7 317.9 566 306 586.5C298.4 599.7 290.7 614.4 280.8 625.8C285.9 611.9 295.3 598.3 302.1 584.8C319.9 549 348.1 488.9 358.1 451.4C299.5 460.2 240.5 470.4 182.9 484.5C169.5 487.8 156.1 490.8 142.8 494.4C126.5 498.9 103.4 508.4 87.6 509.6C99.8 502.9 113.4 498 126.3 492.6C204.5 459.2 285.9 433.7 369.1 416C382.7 383.4 405.2 264.4 402.3 230.3C377.4 251.3 353.4 273.5 327.4 293.4C258 346.5 178.3 389.9 94.6 414.9C73.4 421.3 50.8 428.8 28.9 431.5C45.3 423.2 65.3 419.3 82.8 413C110 403.3 137.1 391.8 163.2 379.5C257.8 335.1 326.4 286.2 403.2 215.9C407.3 184.7 404.5 118.7 399 87.5C383.3 102 368.3 117.3 352 131.2C274.2 197.9 183.9 255.1 85.7 286C61.9 293.5 23.8 306.4 0 308.5C17.7 299.6 39.5 296.1 58.4 289C102 272.6 145.2 253.9 186.4 232.2C269 188.8 344.5 131.4 408.1 63.2C427.2 42.7 444.8 21 463.3 0C466 0.9 468.3 1.2 471.1 1.5C478.9 13.9 519.8 41.6 533.8 51.5C585.5 88.1 639.3 120.7 694.3 152C754.5 186.2 816.1 217.9 880 244.6C986.1 288.8 1122.6 328.1 1236.4 343.1C1313.9 353.3 1392.2 362.1 1470.4 364.1C1493.1 364.7 1516.1 364.7 1538.8 364.1C1557.3 363.7 1579.8 359.9 1597.5 362.6C1552.6 371.8 1482.3 373.8 1435.3 375.5C1219.8 383.1 988 322 794.7 228.9C764.6 214.4 734.3 199.8 705.6 182.9C652.8 151.7 601.8 116.9 554.2 78.1C538.8 65.5 523.2 53 508.2 39.8C496.6 29.5 485.4 17.8 472.9 8.9C478 37.6 482.6 66.3 485.6 95.4C487 108.5 486.9 121.8 488.6 134.8C547.7 179.2 631.7 224.1 698.3 257.4C867.1 341.8 1017.8 394.5 1205.8 419.1C1279 428.6 1359.9 435.1 1433.6 436C1455.3 436.3 1477.3 436 1499 435C1515.2 434.3 1531.9 432.3 1548 433.4C1525.7 439.7 1473.7 442.9 1448.5 444.8C1375 450.6 1308.3 451.6 1234.8 443.8C1043.3 423.6 839.6 362.4 672.2 266.4C623.6 238.5 572.8 202.7 528.1 168.7C514.8 158.6 502.2 147.6 488.9 137.5C488.2 147.5 489.3 157.8 489.4 167.9C489.7 189.4 489.3 211.1 487.7 232.6C484.6 274.6 479.3 316.6 470.9 357.8C467.9 372.6 463.7 387.3 460.8 401.9C491.9 399.7 523 394.7 554.3 392.8C665.7 386 776.9 388.8 887.9 400.9C919.3 404.3 951.2 407.7 982.3 413.7C1028.7 422.6 1074.4 434.4 1119.5 448.4C1153 458.8 1240.6 486.8 1268.1 501.8C1248.6 500.1 1222.5 491 1202.6 486.4C1165.8 477.9 1128.9 470.3 1091.7 464.1C1047.6 456.6 1003.3 450.4 959 444C922.9 438.8 886.7 433.2 850.3 429.9C778.7 423.4 707 421.6 635.2 423C586.5 424 495.6 427.5 450 437.4C429.4 498.1 414.8 534.4 382.3 590.3C374.8 603.1 367.4 617.1 358 628.4ZM478.2 132.8C475.8 96.9 472.9 50.2 463.4 15.8C453.9 25.6 445.4 37 436.3 47.4C427.3 57.6 417.5 67.1 408.7 77.3C409.2 97.8 412.4 118.4 413.4 138.9C414.3 158.6 413.2 186.4 415 204C436.4 183.2 461.5 157.5 478.2 132.8ZM448.7 403.5C464.5 362.6 476.1 267.9 478.3 222.6C479.3 203 482.3 168 477.9 150C457.5 174 435.9 196.6 413.7 218.8C410.8 263.5 405 307.2 396.7 351.2C392.9 371.5 383.5 393.9 381.9 413.8C404.1 410.4 426.7 407.7 448.7 403.5Z"/>
  <path id="yazi" transform="translate(1687.6 176.6) scale(1.25)" d="M171 69.2C171 22.1 209.7 -2.5 253.6 0.4C293.1 3.1 323.9 26.1 323.9 68.1C323.9 78.7 322.1 89.4 317.5 99C304.2 127.1 272.6 138.3 243.2 136.9C203.3 135.1 170.9 112 171 69.2ZM416.8 137L406.6 136.7C397.1 136.4 383.8 133.7 375 130.4C372 129.3 361 123.3 359.2 123.2C357.1 123 356.5 124.3 354.2 123.8C354.2 123.6 353.9 123.6 353.8 123.4C353.7 122.8 356 118.8 356.4 118L366.1 98.1C367 96.3 367.7 94.5 369 93L371.5 94.3C371.5 96.7 371.4 99 372.6 101.2C376.2 107.5 385.1 110.2 391.5 112C408.3 116.7 440.2 118 455.3 108.4C464.9 102.3 466.5 89.6 455.4 84C448.6 80.6 440 80.2 432.6 80L403.2 78.9C391.5 78.5 376.1 76 366.9 68.4C356.3 59.7 354.1 42.7 359 30.3C360.5 26.3 363.2 22.4 366 19.2C370.9 13.7 377.6 9.9 384.3 7C386.8 5.9 389.6 5.3 392.2 4.5C410.7 -1 431.5 -1.2 450.3 3C459.4 5 467.7 8.6 476.3 12C477.8 12.6 479.7 13.8 481.3 13.8C482.8 13.8 483.9 13.3 485.2 12.9L487.1 14.3L484.6 19.1L475.7 36.6L473.3 40.7C472.2 40.4 471.7 40.2 470.8 39.5C470.7 38.4 470.8 37.1 470.3 36.1C468.1 32.1 457.3 28 453.2 26.6C436.5 21.1 409.5 19 393.3 27C385.9 30.7 377.6 42.2 386.2 49.2C390.9 53.1 400.4 53.7 406.3 53.9L440.5 54.8C452.8 55.1 468.1 57.8 478 65.3C493.6 77 494.8 102.5 482.3 116.8C466.9 134.4 438.8 137.6 416.8 137ZM869.8 69.4C869.6 21.8 908.9 -2.5 952.9 0.5C991.9 3.1 1022.7 26.6 1022.8 68C1022.8 78.6 1020.9 89.2 1016.5 98.8C1011.4 109.6 1002.5 119.5 992.3 125.6C977.3 134.5 959.5 137.8 942.2 136.9C902.2 135 870 112.3 869.8 69.4ZM1474.8 136.9L1464.6 136.6C1455.2 136.4 1439.9 133.2 1431.3 129.5C1426.6 127.5 1422 125 1417.2 123C1414.9 123.9 1414.6 124.8 1412.5 123.3L1415.3 117.4L1425 97.5C1425.5 96.4 1426.1 94 1427 93.2C1427.2 93.1 1427.5 93.2 1427.6 93.1C1428.5 93.5 1429.1 93.8 1430 94.4C1429.2 106.7 1444.7 110.9 1454.2 113C1469.7 116.4 1495.9 117.2 1510.4 110.4C1513.6 108.8 1517.2 106.6 1519.3 103.6C1523.1 98.2 1522.4 90.4 1517.4 86.2C1510.7 80.6 1498.7 80.3 1490.4 80L1461 78.8C1449.5 78.4 1434.5 75.8 1425.4 68.3C1414.8 59.3 1412.8 42.7 1417.7 30.2C1419.9 24.3 1424.2 19 1429 15C1448.3 -0.9 1485 -2.4 1508.5 2.9C1515.8 4.6 1523.2 7 1530.1 9.9C1534.3 11.6 1538.9 15.1 1543.4 12.9L1545.4 13.9C1545.1 15.5 1544.2 17.1 1543.4 18.7L1534.4 36.2C1533.6 37.8 1532.7 39.4 1531.7 40.6C1530.8 40.3 1530.1 40.1 1529.1 39.4C1529.2 38.9 1529.4 37.6 1529.3 37.1C1527.6 31.9 1513.2 26.9 1508.3 25.5C1492.5 21 1466.8 19.4 1451.8 27.1C1443.7 31.3 1437 42.1 1444.3 48.9C1448.3 52.6 1457.8 53.7 1463.1 53.8L1499.7 54.8C1510.8 55.1 1527.2 58 1536.1 64.9C1552.2 77.2 1553.4 102.4 1540.5 117.3C1525.7 134.5 1496 137.6 1474.8 136.9ZM90.2 135.5L5.5 135.5L0.8 135.4C0.3 134.4 0.2 134.3 0.1 133.2C6.5 131.2 5.2 129.2 5.2 122.5L5.2 13.9C5.2 9.2 6.2 5.4 0.8 4.5C0.2 3.4 0.3 4 0.1 2.5C2.4 1.5 5 1.9 7.6 1.9L89.8 1.9C100.4 1.9 112.6 3.7 121.2 10.2C133.7 19.7 137.2 41 128.6 54.1C125.3 59.2 120.4 62.1 115.5 65.3C117.2 67 119.3 67.8 121.4 69.1C127.3 72.6 132.6 77.9 135.5 84.2C137.9 89.7 138.3 96 137.8 101.9C135.8 127.8 112.8 135.5 90.2 135.5ZM530.2 124L530.2 12.9C530.2 7.9 530.9 5.6 525.5 4.4C525.2 3.5 525.1 3.2 525.2 2.2L532.3 1.9L612.1 1.9C623.2 1.9 635.6 3.9 644.4 11.1C660.3 24.2 660.9 56.5 644.6 69.4C636.1 76.1 623.9 77.8 613.3 77.8L556.3 77.8L556.3 125C556.3 130.8 555.9 131.4 561.4 133.3C561.3 134.3 561.1 134.5 560.7 135.3L556 135.5L531.3 135.5L525.9 135.4C525.3 134.6 525.3 134.6 525 133.5C530.4 130.7 530.2 132.3 530.2 124ZM827.2 135.5L802.5 135.5L797.8 135.2C797.7 134.3 797.7 133.9 797.8 133C803.8 131.8 802.9 129 802.9 123.7L802.9 77L720.5 77L720.5 124.8C720.5 129.9 720.1 131.8 725.5 133.1L725.3 135.3L719.4 135.5L694.8 135.5L689.4 135.4L688.8 133.3C689.6 133 691.5 132.9 692.2 132.4C695.2 130.3 694.4 125.7 694.4 122.4L694.4 13.7C694.4 10.9 695 6.5 692.1 4.9C691.5 4.5 689.9 4.6 689.2 4.5L688.9 2.2L696 1.9L720.6 1.9L725.4 2L725.5 4.3C719.2 5.9 720.5 7.7 720.5 13.7L720.5 53.9L802.9 53.9L802.9 11.8C802.9 6.5 803.2 5.5 797.8 4.4L797.8 2.1L804.3 1.9L828.9 1.9C831.2 1.9 832 1.6 834 2.5C833.9 3.7 833.7 3.7 833.3 4.6C827.7 5.4 828.9 10.8 828.9 15.2L828.9 123.9C828.9 131.9 828.7 130.7 834 133.5C833.8 134.5 833.7 134.7 833.2 135.5L827.2 135.5ZM1196.4 135.5L1166.9 135.5L1162.1 135.5C1161.3 134.7 1161.4 134.9 1160.9 133.8C1161.1 133.6 1160.9 133.3 1161 133.2C1161.3 132.7 1162.9 132 1163.4 131.6C1163 128.9 1161.6 127 1160 124.8L1127.7 78.6L1089.7 78.6L1089.7 124.6C1089.7 129.6 1089.4 131.8 1094.6 133.1C1094.7 134 1094.7 134.4 1094.4 135.3L1088.5 135.5L1063.9 135.5L1059.1 135.5L1058.7 133.2C1064.8 131.4 1063.7 129.4 1063.7 123.6L1063.7 12.5C1063.7 6.9 1064.5 5.9 1058.8 4.3L1059 2L1064.9 1.9L1147.2 1.9C1159.2 1.9 1172.7 4.6 1182.3 12.1C1198.5 24.8 1200.2 50.9 1186.8 66.2C1182 71.7 1175 75.5 1168 77.5C1165.6 78.3 1162.9 78.5 1160.5 79.3C1161.3 81.6 1162.7 83.4 1164.1 85.4L1193.5 126.9C1196.2 130.7 1197.6 131.7 1201.7 133.3L1201.2 135.5L1196.4 135.5ZM1302.6 137L1292.4 136.7C1288.1 136.6 1284.1 135.6 1279.9 135C1256.1 131.3 1238.6 117.9 1238.6 92L1238.6 12.2C1238.6 7.3 1238.8 5.6 1233.8 4.3L1233.8 2.1L1239.1 1.9L1263.8 1.9C1265.8 1.9 1267.8 1.8 1269.7 2.2L1269.4 4.4C1263.6 5.6 1264.6 9 1264.6 14L1264.6 86.7C1264.6 92.8 1265.5 100 1269.2 105C1277.6 116.3 1299.9 116.2 1312.6 115.4C1321.5 114.9 1332.2 114.3 1339.5 108.5C1346.4 102.9 1347.6 93.3 1347.6 85L1347.6 12.3C1347.6 7.7 1347.8 5.4 1342.8 4.4C1342.5 3.5 1342.4 3.2 1342.4 2.2C1344.5 1.7 1346.7 1.9 1348.9 1.9L1373.6 1.9L1378.3 2L1378.5 4.2C1373 5.9 1373.6 7.1 1373.6 12.6L1373.6 90.1C1373.6 131.6 1336 138 1302.6 137ZM197 68.2C195.8 128.4 291 132.1 297.6 75.2C305.5 7.4 198.4 2.7 197 68.2ZM895.9 68.2C894.8 128.5 989.5 132.1 996.5 75.2C1004.8 7.6 897 2.6 895.9 68.2ZM90.7 23.6L31.3 23.6L31.3 54.8L90 54.8C101.6 54.8 108.1 49.2 107.7 37.3C107.6 33.8 106.9 30 104.2 27.4C100.8 24.1 95.2 23.6 90.7 23.6ZM613.2 23.6L556.3 23.6L556.3 56.1L611.2 56.1C616.1 56.1 622.3 56.1 626.2 52.9C632 48.1 632 31.9 626.3 26.9C623 24 617.5 23.6 613.2 23.6ZM1145.3 23.6L1090.4 23.6L1090.4 56.9L1145.7 56.9C1151.4 56.9 1158.2 56.2 1163 52.8C1172.3 46.2 1171.9 33.2 1162.2 27.3C1157.3 24.3 1150.9 23.6 1145.3 23.6ZM86.4 76.4L31.3 76.4L31.3 113.8L86.9 113.8C99.2 113.8 111.3 110.8 111.8 96.3C112 91.7 111.7 87 108.7 83.3C103.6 77.2 93.7 76.4 86.4 76.4ZM215.7 187L208.6 200.1L205.8 204.6C204.6 204.2 203.9 203.9 202.8 203.2C202.9 202.7 203.3 201.9 203.2 201.4C203.1 193.9 179.9 187.6 173.9 186.7C147.1 182.7 116.8 195.4 116.7 226.2C116.7 259.3 148.1 269.2 175.7 264C183.4 262.6 202 256.7 205.6 249.2C206.3 247.8 206.4 246.1 206.5 244.7C207.5 244 207.9 243.8 209.1 243.6L212.3 248L220.8 260.3L223.5 264.2C220.2 266.4 219.4 264.9 216.3 266.3C213.7 267.4 211.5 270.2 209.2 271.7C200.6 277.4 190.7 280.2 180.7 281.8C156.2 285.9 127.1 283 109 264.3C92 246.7 89.7 217.7 102.9 197.3C109 188 118.4 180.6 128.2 175.8C139.7 170.3 153.3 167.8 166 167.9C169.6 168 173.2 168.5 176.8 168.7C185.7 169.1 197.4 172.7 205.6 176.1C208.1 177.1 210.6 179.1 213.2 179.6C216.1 180.2 215.5 178.7 218.7 180.6C218.2 182.8 216.8 184.9 215.7 187ZM248.8 226.3C248.7 217.2 251.1 207.8 255.6 200C285.6 148.3 386.2 161.2 386.7 225.2C387.1 290.2 284.7 303.6 255.6 251.5C251.3 243.9 248.8 235.1 248.8 226.3ZM788.3 281.7L694.1 281.7C692.2 281.7 690.5 281.7 688.8 281.3L689.3 279.1L691.5 278.2C692 275.4 692.1 272.7 692.1 269.8L692.1 180.4L691.5 173.3L689.3 172.4L688.9 170.2C690.6 169.8 692.3 169.8 694.1 169.8L785.9 169.8C787.6 169.8 789.7 170 791.3 169.5C793.8 168.7 793.2 167.3 796 168.2L796.1 174.7L796.1 184.9C796.1 186.2 796.7 189.2 796.1 190.3C796 190.5 795.2 190.9 795.1 191C790.3 189.2 794.2 187.8 785.6 187.8L714.6 187.8L714.6 216L759.5 216C768.3 216 766.2 214 768.3 213.5C770 213.1 767.9 213.8 769.4 213.8C770.1 215.4 770 217 770 218.9L770 231.5C770 232.6 770.5 235.3 769.8 236.3C769.7 236.4 769.4 236.4 769.3 236.6C768.5 236.4 769 236.9 768.1 236.6C765.4 235.7 767.9 233.9 759.4 233.9L714.6 233.9L714.6 263.7L786.4 263.7C788.7 263.7 792.1 264.1 794.1 262.6C794.5 262.3 794.7 261.4 795.1 261.2C795.7 260.9 796.3 261.2 796.9 261.2C797.7 263.4 797.5 265.8 797.5 268.2L797.5 278.4C797.5 280.2 797.5 282 797.2 283.7C793.5 284 795.6 281.7 788.3 281.7ZM946.9 187.1L939.8 200.2L937 204.7L934.4 203.4C934.5 202.4 934.7 201.2 934.3 200.1C934 199.3 933 198.5 932.3 197.8C925.3 190.8 912.2 187.4 902.6 186.4C876.6 183.7 848.3 196.2 848 225.8C847.7 259 879.3 269.5 907.2 264C915 262.4 934 256.6 937.3 248.5C937.8 247.3 937.7 245.8 938 244.5L940.1 243.5L944.4 249.1L951.5 259.4L954.5 264.4C951.7 266.3 950.6 265 947.9 266.1C945.8 267 944 269.2 942.2 270.5C937.4 274 931.8 276.8 926.2 278.6C917.9 281.4 909.1 282.5 900.3 283C897.4 283.2 894.4 283.7 891.4 283.6C870.1 283 847.4 275.9 834.9 257.5C831.2 252.2 828.7 246.4 827.3 240.1C817.7 195.1 856.7 166.6 898.3 168C912.4 168.4 919 170 932.1 174.5C933.8 175.1 935.6 175.5 937.2 176.1C939.5 177.1 941.8 178.9 944.2 179.4C946.9 180 946.7 179 949.9 180.2C949.7 182.7 948.2 184.9 946.9 187.1ZM1042.2 281.7L1024.8 281.7C1022.7 281.7 1020.8 281.8 1019 281.1C1019.1 280.1 1019.3 279.9 1019.7 279.1L1021.8 278.1C1022.8 275.6 1022.7 273.2 1022.7 270.5L1022.7 187.8L988.1 187.8C981 187.8 982.9 189.6 979.2 189.9C978.5 187.9 978.7 185.7 978.7 183.5L978.7 173.3L978.9 168C981.8 167.6 981 168.8 983.5 169.6C985.4 170.2 988.1 169.8 990.1 169.8L1079.5 169.8C1086.8 169.8 1084.6 168.4 1087.2 167.7C1088.6 167.3 1087.1 168 1088.4 167.8C1088.5 168 1088.8 168 1088.9 168.2C1089.4 168.8 1089 173.1 1089 174.1L1089 184.3C1089 185.5 1089.5 187.9 1089 189.1C1088.5 190.3 1088.9 188.7 1088.2 189.9C1085.8 189.2 1086.1 188.5 1085.2 188.2C1082.8 187.5 1080 187.8 1077.5 187.8L1045 187.8L1045 270.3C1045 273.2 1045.1 275.6 1046.2 278.4L1048.4 279.1L1048.6 281.4C1046.6 281.8 1044.4 281.7 1042.2 281.7ZM1436 281.7L1344.2 281.7L1338.9 281.5L1338.9 279.2L1341 278.3C1341.8 276 1341.8 273.7 1341.8 271.2L1341.8 179.4L1341.1 173.4L1339.1 172.5L1338.7 170.2C1340.3 169.8 1342.1 169.8 1343.9 169.8L1435.8 169.8C1443.6 169.8 1441.5 167.9 1445.3 167.8C1445.9 169.9 1445.8 172.4 1445.8 174.8L1445.8 185C1445.8 187.1 1445.8 189 1445.3 190.9C1441.2 190.5 1444.3 187.8 1435.2 187.8L1364.3 187.8L1364.3 216L1409.4 216C1417.9 216 1415.7 213.7 1419.4 213.8C1419.7 215.5 1419.7 217.2 1419.7 219.1L1419.7 231.7L1419.5 236.4C1416.2 236.5 1416.8 233.9 1409 233.9L1364.3 233.9L1364.3 263.7L1436.5 263.7C1445 263.7 1442.8 261.9 1445.2 261.1C1446.1 260.8 1445.6 261.3 1446.4 261.2C1447.3 263.2 1447.1 265.3 1447.1 267.6L1447.1 277.8C1447.1 279.1 1447.7 282.1 1447.1 283.2C1446.9 283.7 1446.5 283.4 1446.2 283.8C1444.3 283.3 1444 282.4 1443.2 282.2C1441 281.5 1438.3 281.7 1436 281.7ZM514.3 281.7L424.8 281.7C422.9 281.7 421.3 281.8 419.6 281.2L420.2 279L422.5 278.4C423.8 276.1 423.6 274 423.6 271.5L423.6 179.6C423.6 177.2 423.7 175.3 422.6 173.2L419.9 172.3L419.9 170L426.4 169.8L443.8 169.8C445.9 169.8 447.8 169.7 449.7 170.2C449.7 171.1 449.7 171.4 449.5 172.4L447.2 172.9C445.8 175.4 445.9 177.7 445.9 180.4L445.9 263.7L513.7 263.7C517.8 263.7 520.3 264.1 522.1 260L524.4 260.2L524.5 266.1L524.5 278.7C524.5 280.6 524.6 282.3 524.2 284C520.5 284.2 522.8 281.7 514.3 281.7ZM648.2 281.7L558.7 281.7L554 281.5L553.9 279.3C558.7 277.9 557.7 275.8 557.7 271.4L557.7 179.5C557.7 175.2 558.5 173.6 553.9 172.2L554 170L560.5 169.8L577.9 169.8C580 169.8 581.9 169.7 583.8 170.2C583.8 171.1 583.8 171.4 583.6 172.3L581.3 173C579.9 175.3 580 177.7 580 180.4L580 263.7L647.9 263.7C652.1 263.7 654.3 264 656.3 260C657.3 259.9 657.7 260.1 658.5 260.2L658.6 266.2L658.6 278.9C658.6 280.7 658.6 282.4 658.2 284.2C654.3 284 656.9 281.7 648.2 281.7ZM1147.2 281.7L1127.3 281.7C1125.3 281.7 1123.4 281.8 1121.5 281.2L1122.1 279C1127.9 278.4 1126.6 274.9 1126.6 269.4L1126.6 179.9C1126.6 177.2 1126.6 175.3 1125.2 173L1122.2 172.5C1121.8 171.7 1121.6 171.4 1121.5 170.4C1123.6 169.5 1125.9 169.8 1128.4 169.8L1148.2 169.8C1150 169.8 1151.7 169.8 1153.5 170.2C1153.4 171.2 1153.3 171.5 1152.9 172.4L1150.1 173C1148.5 175.8 1148.8 178.7 1148.8 181.8L1148.8 271.3C1148.8 273.9 1148.8 275.9 1150 278.3L1153.3 279.4C1153.4 280.4 1153.3 280.7 1153.2 281.6L1147.2 281.7ZM1257.4 281.7L1237.6 281.7L1232.8 281.5L1232.6 279.3L1234.5 278C1234.5 275.7 1233.5 274 1232.5 271.9L1190.6 180.1C1189 176.5 1188.1 173.4 1184 172.3L1183.9 170.1L1190.4 169.8L1210.2 169.8C1212.1 169.8 1213.7 169.7 1215.3 170.4C1215 172.3 1214.7 172.4 1212.9 173.1C1212.5 175.8 1214 177.9 1215.1 180.3L1248.3 254.1L1280.4 180.3C1281.4 178.1 1282.5 175.9 1282.5 173.6L1280 172.2C1279.9 171.2 1280 170.8 1280.1 169.9L1284.9 169.8L1302.3 169.8C1304.5 169.8 1306.1 169.6 1308 170.4C1307.9 171 1308.1 171.7 1307.8 172.2C1307.3 172.8 1306.7 172.5 1306.1 172.9C1303.3 174.6 1302 178.5 1300.7 181.3L1261.4 271.7C1260.4 274.1 1259.4 275.8 1260.1 278.4L1262.3 279.3L1262.2 281.6L1257.4 281.7ZM270.1 225.4C270.2 276.6 359.3 279.6 364.9 230.2C365.1 228.6 365.5 227 365.5 225.4C364.9 172.4 269.9 173.3 270.1 225.4Z"/>
</svg>
```
