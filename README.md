# G20 Makro & Kamu Hesabı

19 egemen G20 ülkesi ve Avrupa Birliği (toplam 20 birim) için kamu maliyesi, borç dinamiği, merkez bankası faizleri ve **öncü döngü göstergelerini** (OECD CLI, İmalat PMI, 10Y–2Y getiri eğrisi, sanayi üretimi, güven endeksleri) tek çatı altında sunan sıfır sunuculu statik web platformu.

## Öne Çıkan Özellikler
* **Sıfır Dış Bağımlılık:** Harici CDN, Chart.js/D3 veya kurulum gerektirmez. Özel SVG grafik motoru (`js/charts.js`) ile Waffle, Sütun (taralı tahmin), Çoklu Çizgi, 4-Kadran Döngü Saati ve G20 Haritası üretir.
* **Lokal (`file://`) & GitHub Pages Uyumlu:** `index.html` dosyasını doğrudan tarayıcıda çift tıklayarak açabilirsiniz; hiçbir yerel sunucu gerekmez.
* **Epistemik Şeffaflık:** Türetilen her gösterge `(hesap)` formül rozetiyle, her kavram `(i)` sözlük penceresiyle belgelenir.
* **Etkileşimli Araçlar:**
  1. **G20 Genel Bakış & Harita:** 7 gösterge modlu interaktif G20 haritası + 13 sütunlu sıralanabilir matris.
  2. **20 Ülke Karnesi:** Otomatik editorial manşet, 10×10 COFOG harcama Waffle grafiği, 6 öncü gösterge kutusu, 2020–2027T grafikleri.
  3. **4 Kadranlı Döngü Saati:** OECD CLI seviyesi ve 3 aylık ivmeye göre Genişleme / Toparlanma / Yavaşlama / Daralma haritası.
  4. **Çoklu Ülke Kıyaslama:** 4 G20 ekonomisini % GSYH, Milyar USD, Kişi Başı veya 2020=100 Endeks bazında yan yana kıyaslama.
  5. **`r − g` Borç Sürdürülebilirliği Simülatörü:** Herhangi bir G20 ülkesi için 2026–2031 Borç/GSYH patikası ve borcu sabitleyen faiz dışı denge (`pb*`) hesabı.
* **Çıktı & Çift Dil:** Her grafikte tek tıkla **Tablo / CSV / PNG** ihracı, sayfa geneli **Vektörel PDF Yazdırma**, **TR/EN** dil geçişi, **Açık/Koyu Tema** ve `Ctrl+K` hızlı arama.

## Klasör Yapısı
```text
g20-hesabi/
├── index.html                           # Ana uygulama
├── css/site.css                         # Editorial tasarım sistemi (Açık/Koyu + Print PDF)
├── js/charts.js                         # Sıfır bağımlılıklı özel SVG grafik motoru
├── js/app.js                            # Uygulama çekirdeği, simülatör ve canlı API senkronu
├── data/g20_data.js                     # 20 birimlik güncel resmî veri katmanı
├── data/g20_data.json                   # Saf JSON açık veri dosyası
├── scripts/fetch_g20_data.py            # Saf Python stdlib API çekici (IMF, WB, BIS)
└── .github/workflows/update-g20-data.yml # Haftalık otomatik GitHub Actions güncelleyici
```

## Verileri Otomatik Güncelleme
1. **Lokal / Python (sıfır `pip install`):**
   ```bash
   python scripts/fetch_g20_data.py
   ```
   Betik IMF DataMapper, Dünya Bankası ve BIS/DBnomics API'lerinden güncel serileri çekerek `data/g20_data.json` ve `data/g20_data.js` dosyalarını günceller.
2. **GitHub Pages + GitHub Actions:**
   Bu klasörü bir GitHub deposuna yükleyip **Settings → Pages** üzerinden yayınladığınızda, `.github/workflows/update-g20-data.yml` iş akışı her Pazartesi sabahı resmî verileri otomatik olarak günceller.
3. **Tarayıcıdan Canlı Senkron:**
   Üst çubuktaki **↻ Canlı Veri** butonu, ağ erişimi açıksa IMF DataMapper'dan doğrudan canlı veri güncellemeyi dener.
