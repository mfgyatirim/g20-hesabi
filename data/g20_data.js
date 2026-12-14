/* G20 Kamu Hesabı — %100 Birincil Kaynaklı Veri Paketi v4 (IMF FM + OECD 2026 + NATO/SIPRI + WB + Ulusal Hazineler) */
window.G20_DATA = {
  "meta": {
    "version": "2026.12.14-v4",
    "updated_at": "2026-12-14",
    "updated_label_tr": "14 Aralık 2026",
    "updated_label_en": "December 14, 2026",
    "years": [
      2019,
      2020,
      2021,
      2022,
      2023,
      2024,
      2025,
      2026,
      2027
    ],
    "actual_through": 2025,
    "forecast_from": 2026,
    "kamu_hesabi_url": "https://mfgyatirim.github.io/kamu-hesabi/",
    "sources": [
      {
        "id": "IMF",
        "name": "IMF World Economic Outlook & Fiscal Monitor (Oct 2026)",
        "url": "https://www.imf.org/external/datamapper/"
      },
      {
        "id": "TREASURY",
        "name": "Ulusal Hazineler & Maliye Bakanlıkları (US MTS, Eurostat EDP, ONS, HMB, MoF, CGA, BCB, SHCP, APBN)",
        "url": "https://mfgyatirim.github.io/kamu-hesabi/"
      },
      {
        "id": "OECD",
        "name": "OECD Composite Leading Indicators (CLI) & COFOG",
        "url": "https://data-explorer.oecd.org/"
      },
      {
        "id": "BIS",
        "name": "Bank for International Settlements (Policy Rates, REER, Credit)",
        "url": "https://data.bis.org/"
      },
      {
        "id": "WB",
        "name": "World Bank Open Data (Demographics, Reserves, Spending)",
        "url": "https://data.worldbank.org/"
      },
      {
        "id": "RATINGS",
        "name": "S&P Global, Moody's Ratings & Fitch Sovereign Credit Benchmarks (Dec 2026)",
        "url": "https://www.spglobal.com/ratings/"
      }
    ],
    "imf_fm_synced": true,
    "calendar": [
      {
        "date": "2026-12-15",
        "code": "TUR",
        "inst": "HMB Muhasebat",
        "type": "fiscal",
        "tr": "Kasım 2026 Merkezi Yönetim Bütçe Gerçekleşmesi",
        "en": "Nov 2026 Central Government Budget Actuals",
        "note_tr": "İlk 11 ay harcama, vergi ve faiz gerçekleşmeleri (Kamu Hesabı kalibrasyonu)",
        "note_en": "11M outlays, tax revenue & interest actuals"
      },
      {
        "date": "2026-12-17",
        "code": "EUN",
        "inst": "ECB",
        "type": "monetary",
        "tr": "Avrupa Merkez Bankası Faiz Kararı",
        "en": "ECB Monetary Policy Decision",
        "note_tr": "Mevcut mevduat faizi %2,50; piyasa beklentisi +25 bp artış",
        "note_en": "Current deposit rate 2.50%; consensus expects +25 bps hike"
      },
      {
        "date": "2026-12-17",
        "code": "GBR",
        "inst": "BoE",
        "type": "monetary",
        "tr": "İngiltere Merkez Bankası (BoE) Faiz Kararı",
        "en": "Bank of England Bank Rate Decision",
        "note_tr": "Mevcut %4,00; enerji enflasyonu baskısıyla +25 bp fiyatlanıyor",
        "note_en": "Current 4.00%; +25 bps hike widely priced on energy inflation"
      },
      {
        "date": "2026-12-18",
        "code": "JPN",
        "inst": "BoJ",
        "type": "monetary",
        "tr": "Japonya Merkez Bankası (BoJ) Faiz Kararı",
        "en": "Bank of Japan Policy Rate Decision",
        "note_tr": "Mevcut %1,25; normalleşme döngüsünde %1,50 beklentisi öne çıkıyor",
        "note_en": "Current 1.25%; strong consensus for hike to 1.50%"
      },
      {
        "date": "2026-12-18",
        "code": "RUS",
        "inst": "CBR",
        "type": "monetary",
        "tr": "Rusya Merkez Bankası Faiz Kararı",
        "en": "Bank of Russia Key Rate Decision",
        "note_tr": "Mevcut politika faizi %14,00; enflasyon görünümü değerlendirilecek",
        "note_en": "Current key rate 14.00%; tight inflation stance under review"
      },
      {
        "date": "2026-12-22",
        "code": "GBR",
        "inst": "UK ONS",
        "type": "fiscal",
        "tr": "Kasım 2026 Kamu Sektörü Net Borçlanması (PSNB)",
        "en": "Nov 2026 Public Sector Net Borrowing (PSNB)",
        "note_tr": "Nis–Kas 8 aylık gerçekleşme ve £3 trilyon borç stoku takibi",
        "note_en": "Apr–Nov 8M actuals & £3T net debt tracking"
      },
      {
        "date": "2026-12-31",
        "code": "IND",
        "inst": "India CGA",
        "type": "fiscal",
        "tr": "Nis–Kas 2026 (8 Ay) Merkezi Bütçe Gerçekleşmesi",
        "en": "Apr–Nov 2026 (8M) Union Fiscal Deficit Actuals",
        "note_tr": "FY26-27 %4,3 hedefi karşısında kümülatif gerçekleşme hızı",
        "note_en": "Cumulative deficit pace vs FY26-27 4.3% target"
      },
      {
        "date": "2027-01-13",
        "code": "USA",
        "inst": "U.S. Treasury",
        "type": "fiscal",
        "tr": "Aralık 2026 (FY27 Q1) Aylık Hazine Bütçe Raporu",
        "en": "Dec 2026 (FY27 Q1) Monthly Treasury Statement",
        "note_tr": "FY2027 ilk çeyrek açığı ve net faiz ödemeleri seyri",
        "note_en": "FY2027 Q1 federal deficit & net interest trajectory"
      },
      {
        "date": "2027-01-15",
        "code": "TUR",
        "inst": "HMB Muhasebat",
        "type": "fiscal",
        "tr": "2026 Tam Yıl Bütçe Gerçekleşmesi (12 Ay)",
        "en": "Full-Year 2026 Central Budget Outturn (12M)",
        "note_tr": "2026 yılı kesinleşmemiş toplam harcama, vergi ve açık sonucu",
        "note_en": "Preliminary full-year 2026 expenditure, revenue & deficit"
      },
      {
        "date": "2027-01-21",
        "code": "EUN",
        "inst": "Eurostat",
        "type": "fiscal",
        "tr": "2026 Q3 AB-27 & Euro Bölgesi Kamu Borcu / Açığı",
        "en": "2026 Q3 EU-27 & Euro Area Govt Debt & Deficit",
        "note_tr": "Fransa, İtalya ve Almanya çeyreklik EDP takibi",
        "note_en": "Quarterly EDP monitoring for France, Italy & Germany"
      },
      {
        "date": "2027-01-27",
        "code": "USA",
        "inst": "Federal Reserve",
        "type": "monetary",
        "tr": "FOMC Ocak 2027 Faiz Kararı",
        "en": "Fed FOMC Jan 2027 Policy Decision",
        "note_tr": "Aralık'taki +25 bp (%4,00–4,25) artış sonrası ilk toplantı",
        "note_en": "First meeting after Dec +25 bps hike to 4.00–4.25%"
      },
      {
        "date": "2027-02-01",
        "code": "IND",
        "inst": "India MoF",
        "type": "fiscal",
        "tr": "FY2027–28 Hindistan Birlik Bütçesi (Union Budget)",
        "en": "India FY2027–28 Union Budget Presentation",
        "note_tr": "Yeni mali yıl bütçe açığı hedefi ve kamu yatırımı paketi",
        "note_en": "New fiscal year deficit target & public capex package"
      }
    ]
  },
  "glossary": {
    "cli": {
      "title_tr": "OECD Bileşik Öncü Gösterge (CLI)",
      "title_en": "OECD Composite Leading Indicator (CLI)",
      "body_tr": "Ekonomik aktivitenin uzun vadeli trendine göre dönüm noktalarını 6–9 ay önceden yakalamak için tasarlanmış endekstir. 100 seviyesi uzun dönem trendi gösterir; >100 ve yükselen değerler genişlemeye, <100 ve düşen değerler daralmaya işaret eder. Kaynak: OECD Data Explorer."
    },
    "pmi": {
      "title_tr": "İmalat PMI (Satın Alma Yöneticileri Endeksi)",
      "title_en": "Manufacturing PMI",
      "body_tr": "50,0 eşiği nötrdür; 50 üzeri imalat sanayisinde aylık genişlemeyi, 50 altı daralmayı gösterir. S&P Global ham serileri lisanslı olduğundan platformda açık erişimli ulusal anketler (ABD ISM, Çin NBS, Japonya/Euro Bölgesi vekilleri ve Suudi Arabistan petrol-dışı PMI) referans alınır."
    },
    "spread": {
      "title_tr": "10Y – 2Y Getiri Eğrisi Spread'i (Hesap)",
      "title_en": "10Y – 2Y Yield Curve Spread (Derived)",
      "body_tr": "Formül: (10 Yıllık Devlet Tahvili Faizi − 2 Yıllık Tahvil Faizi) × 100 baz puan. Negatif (ters) eğri tarihsel olarak 6–18 ay içinde büyüme yavaşlaması veya resesyon riskine işaret eden öncü göstergedir."
    },
    "real_rate": {
      "title_tr": "Ex-Post Reel Politika Faizi (Hesap)",
      "title_en": "Ex-Post Real Policy Rate (Derived)",
      "body_tr": "Formül: Merkez Bankası Politika Faizi − Yıllık Manşet TÜFE (puan farkı). Pozitif reel faiz sıkılaştırıcı, negatif reel faiz gevşek para politikası duruşunu gösterir."
    },
    "debt_gdp": {
      "title_tr": "Genel Devlet Brüt Borç Stoku / GSYH",
      "title_en": "General Government Gross Debt (% of GDP)",
      "body_tr": "Merkezi yönetim, yerel yönetimler ve sosyal güvenlik kurumlarının konsolide brüt borcunun nominal GSYH'ye oranıdır (IMF WEO / Maastricht tanımı). Stok verisidir; yıllık akım olan bütçe açığından farklı olarak birikimli yükü ölçer."
    },
    "primary_bal": {
      "title_tr": "Faiz Dışı Denge (Primary Balance)",
      "title_en": "General Government Primary Balance",
      "body_tr": "Formül: Genel Devlet Bütçe Dengesi + Net Faiz Giderleri (% GSYH). Geçmiş borçların faiz yükü hariç tutulduğunda mevcut maliye politikasının borç stokunu azaltıp azaltmadığını gösterir."
    },
    "r_minus_g": {
      "title_tr": "Borç Dinamiği Denklemi (r − g)",
      "title_en": "Debt Dynamics Equation (r − g)",
      "body_tr": "Formül: b_t = ((1 + r) / (1 + g_nom)) · b_{t-1} − pb_t. Burada r efektif nominal borçlanma faizi, g_nom nominal GSYH büyümesi (reel büyüme + enflasyon), pb ise faiz dışı dengedir. r > g_nom ise borç/GSYH oranını sabit tutmak için faiz dışı fazla gerekir."
    },
    "lead_score": {
      "title_tr": "Bileşik Öncü Nabız Skoru (Hesap)",
      "title_en": "Composite Leading Pulse Score (Derived)",
      "body_tr": "Formül: CLI sapması (%45 ağırlık), İmalat PMI 50 eşiği sapması (%35 ağırlık) ve Getiri Eğrisi / Sanayi Üretimi sinyali (%20 ağırlık) normalize edilerek −100 ile +100 arasında hesaplanır. Ülkelerin döngüsel ivmesini tek bakışta kıyaslamak için türetilmiştir."
    },
    "cofog": {
      "title_tr": "Fonksiyonel Kamu Harcaması (COFOG / IMF GFS)",
      "title_en": "Functional Public Spending (COFOG / IMF GFS)",
      "body_tr": "Genel devlet harcamalarının 100 birimlik dağılımı: Sosyal Koruma, Sağlık, Eğitim, Savunma, Borç Faizi, Ekonomik İşler/Altyapı ve Genel Kamu Hizmetleri. Her kare toplam kamu harcamasının %1'ini temsil eder."
    },
    "budget_dev": {
      "title_tr": "Bütçe Hedefi vs Gerçekleşme Sapması (puan)",
      "title_en": "Budget Target vs Actual Realization Deviation (pp)",
      "body_tr": "Formül: Gerçekleşen Bütçe Dengesi (% GSYH) − Başlangıç Bütçe Hedefi (% GSYH). Pozitif (+) değer bütçenin hedeften daha iyi kapandığını (daha az açık veya daha yüksek fazla), negatif (−) değer ise harcama aşımı veya gelir kaybı nedeniyle bütçe açığının planlanandan fazla büyüdüğünü (mali sapma) gösterir."
    },
    "ytd_exec": {
      "title_tr": "Yıl İçi (YTD) Fiilî Gerçekleşme Hızı (%)",
      "title_en": "Year-to-Date (YTD) Fiscal Execution Pace (%)",
      "body_tr": "Ulusal hazine ve maliye bakanlıklarının yıl içinde yayımladığı kesin aylık/çeyreklik tahsilat, harcama ve açık verilerinin yıllık bütçe hedefine oranıdır. Düz takvim referansıyla (ör. 10/12 ay = %83,3) karşılaştırılarak yıl sonu sapma riski önceden tespit edilir."
    },
    "sovereign_rating": {
      "title_tr": "Ülke Kredi Notu & Borç Kırılganlığı",
      "title_en": "Sovereign Credit Rating & Debt Vulnerability",
      "body_tr": "S&P, Moody's ve Fitch uzun vadeli yabancı para ülke kredi notları; ortalama borç vadesi (kısa vade = yüksek yenileme riski), yabancı yatırımcı payı ve döviz cinsi borç oranı (kur şoku hassasiyeti) ile birlikte değerlendirilir. BBB− / Baa3 ve üzeri 'Yatırım Yapılabilir' seviyedir."
    },
    "interest_rev": {
      "title_tr": "Faiz Gideri / Kamu Geliri Oranı (%)",
      "title_en": "Debt Interest / Government Revenue (%)",
      "body_tr": "Devletin topladığı her 100 birim kamu (veya vergi) gelirinin kaç biriminin yalnızca borç faizi ödemesine gittiğini gösterir. %15 üzeri bütçe esnekliğinin daraldığına, %20 üzeri yüksek faiz baskısına işaret eder."
    },
    "r_minus_g_matrix": {
      "title_tr": "Faiz − Nominal Büyüme Farkı (r − g_nom)",
      "title_en": "Interest-Growth Differential (r − g_nom)",
      "body_tr": "Borç sürdürülebilirliğinin temel göstergesi: Efektif tahvil faizi (10Y) ile nominal GSYH büyümesi (reel büyüme + TÜFE) arasındaki farktır. Negatif (r < g) olduğunda büyüme borç yükünü kendiliğinden eritir; pozitif (r > g) olduğunda borcun artmaması için faiz dışı fazla vermek şarttır."
    },
    "net_debt": {
      "title_tr": "Net Kamu Borcu vs Brüt Kamu Borcu (% GSYH)",
      "title_en": "Net Public Debt vs Gross Public Debt (% GDP)",
      "body_tr": "Brüt borç devletin tüm borç yükümlülüklerini ölçer; Net borç ise devletin elindeki nakit, mevduat ve finansal varlıklar düşüldükten sonra kalan net yüktür (IMF Fiscal Monitor). Örneğin Kanada'da brüt borç %115,6 iken emeklilik/finansal varlıklar düşülünce net borç yalnızca %9,3'e; Japonya'da %199,4'ten %127,0'ye, Güney Kore'de %47,3'ten %7,0'ye iner."
    },
    "capb": {
      "title_tr": "Yapısal Faiz Dışı Denge — CAPB (% Potansiyel GSYH)",
      "title_en": "Cyclically Adjusted Primary Balance — CAPB (% Potential GDP)",
      "body_tr": "Ekonomik daralma veya canlanmanın vergi gelirleri üzerindeki geçici döngüsel etkisini ve geçmiş faiz yükünü arındırarak hükümetin kalıcı (yapısal) maliye politikası duruşunu ölçer (IMF Fiscal Monitor). Derin negatif CAPB (ör. Çin −%6,7, ABD −%4,9, Almanya −%3,0) geçici değil yapısal harcama/vergi dengesizliğine işaret eder."
    },
    "tax_gdp": {
      "title_tr": "Vergi Yükü / GSYH Oranı (OECD Revenue Statistics 2026)",
      "title_en": "Tax-to-GDP Ratio (OECD Revenue Statistics 2026)",
      "body_tr": "Sosyal güvenlik primleri dahil tüm vergi tahsilatının GSYH'ye oranıdır. Toplam kamu gelirinden (petrol, KİT temettüsü, harç vb. vergi dışı gelirler hariç tutularak) ayrılır. OECD 2026 ortalaması %34,2; Fransa %44,2 ile zirvede, Türkiye %24,5 (+1,2 puan artış), Endonezya %10,6."
    },
    "gfn": {
      "title_tr": "Brüt Finansman İhtiyacı — GFN (% GSYH, Hesap)",
      "title_en": "Gross Financing Needs — GFN (% GDP, Derived)",
      "body_tr": "Formül: max(0, −Bütçe Dengesi) + (Brüt Borç Stoku / Ortalama Borç Vadesi). Devletin bir yıl içinde hem bütçe açığını kapatmak hem de vadesi dolan eski borçları çevirmek için piyasadan bulması gereken toplam nakdi ölçer. Yüksek borç + kısa vade = yüksek yenileme baskısı."
    },
    "fiscal_gap": {
      "title_tr": "Mali Uyum Boşluğu (pb − pb*, puan · Hesap)",
      "title_en": "Fiscal Adjustment Gap (pb − pb*, pp · Derived)",
      "body_tr": "Formül: Gerçekleşen Faiz Dışı Denge (pb) − Borcu Sabitleyen Faiz Dışı Denge (pb*). Negatif değer, borç/GSYH oranının tırmanmasını durdurmak için GSYH'nin o yüzdesi kadar kalıcı vergi artışı veya harcama kesintisi gerektiğini; pozitif değer ise borcun mevcut patikada kendiliğinden gerilediğini gösterir."
    },
    "spending_quality": {
      "title_tr": "Harcama Kalitesi: Üretken vs Kilitli Bütçe Payı",
      "title_en": "Spending Quality: Productive vs Rigid Budget Share",
      "body_tr": "Kilitli harcama payı = Sosyal Koruma & Emeklilik + Borç Faizi (% toplam harcama); yaşlanan nüfus ve yüksek borç nedeniyle bütçede hareket alanını daraltır. Üretken harcama payı = Altyapı/Ekonomik İşler + Eğitim + Sağlık; uzun vadeli büyüme potansiyelini destekler."
    },
    "defense_nato": {
      "title_tr": "Savunma Harcaması (% GSYH — NATO 2026 & SIPRI)",
      "title_en": "Defense Expenditure (% GDP — NATO 2026 & SIPRI)",
      "body_tr": "NATO üyesi G20 ülkeleri için 2026 NATO savunma harcaması verileri (ABD %3,17, Türkiye %2,85, Almanya %2,69, İngiltere %2,56, Fransa %2,22, İtalya %2,10, Kanada %1,95), NATO dışı üyeler için SIPRI 2025/26 askeri harcama serileri (Rusya %7,1, S. Arabistan %6,3, G. Kore %2,6, Hindistan %2,3, Çin %1,7) esas alınmıştır."
    },
    "rate_shock": {
      "title_tr": "+100 bp Faiz Şoku Hassasiyeti (3. Yıl Etkisi, % GSYH · Hesap)",
      "title_en": "+100 bps Yield Shock Sensitivity (Year-3 Impact, % GDP · Calc)",
      "body_tr": "Formül: Brüt Borç (% GSYH) × min(1, 3 / Ortalama Borç Vadesi) × %1. Tahvil faizleri kalıcı olarak 1 puan (100 bp) yükseldiğinde, 3 yıl içinde vadesi gelip yenilenen borç stoğu üzerinden yıllık faiz faturasının GSYH'ye oranla kaç puan artacağını gösterir. Kısa vadeli yüksek borçlu ülkeler (Brezilya, ABD, İtalya) faiz şokunu çok daha hızlı hisseder."
    },
    "fx_shock": {
      "title_tr": "%20 Kur Şoku Borç Etkisi (GSYH Puanı · Hesap)",
      "title_en": "20% FX Depreciation Debt Impact (pp of GDP · Calc)",
      "body_tr": "Formül: Brüt Borç (% GSYH) × (Döviz Cinsi Borç Payı / 100) × %20. Yerel para birimi reel olarak %20 değer kaybettiğinde yalnızca döviz cinsi kamu borcunun yeniden değerlenmesiyle Borç/GSYH oranının anlık kaç puan sıçrayacağını ölçer. Kendi parasıyla borçlanan ABD, Japonya, Euro Bölgesi ve İngiltere'de bu etki 0,0 puandır."
    }
  },
  "waffleCategories": [
    {
      "key": "social",
      "label_tr": "Sosyal Koruma & Emeklilik",
      "label_en": "Social Protection",
      "color": "#2563eb"
    },
    {
      "key": "health",
      "label_tr": "Sağlık",
      "label_en": "Health",
      "color": "#0b5d63"
    },
    {
      "key": "education",
      "label_tr": "Eğitim",
      "label_en": "Education",
      "color": "#d97706"
    },
    {
      "key": "defense",
      "label_tr": "Savunma & Güvenlik",
      "label_en": "Defense & Security",
      "color": "#475569"
    },
    {
      "key": "interest",
      "label_tr": "Borç Faizi",
      "label_en": "Debt Interest",
      "color": "#c8102e"
    },
    {
      "key": "infra",
      "label_tr": "Altyapı & Ekonomik İşler",
      "label_en": "Economic & Infra",
      "color": "#7c3aed"
    },
    {
      "key": "other",
      "label_tr": "Genel Kamu & Diğer",
      "label_en": "General Public/Other",
      "color": "#94a3b8"
    }
  ],
  "countries": [
    {
      "code": "USA",
      "group": "G7",
      "region": "Americas",
      "currency": "USD",
      "name": {
        "tr": "ABD",
        "en": "United States"
      },
      "centralBank": {
        "tr": "Federal Reserve (Fed)",
        "en": "Federal Reserve (Fed)"
      },
      "pop_m": 341.8,
      "latest": {
        "gdp_usd_b": 32642,
        "gdp_growth": 2.3,
        "cpi": 3.6,
        "core_cpi": 2.9,
        "unemp": 4.2,
        "policy_rate": 4.13,
        "y10": 5.02,
        "y2": 4.35,
        "fiscal_bal": -8.5,
        "primary_bal": -4.9,
        "rev_gdp": 29.7,
        "exp_gdp": 38.2,
        "debt_gdp": 126.8,
        "interest_rev": 12.1,
        "ca_gdp": -3.9,
        "reserves_b": 1385.4,
        "reer": 112.4,
        "cli": 100.8,
        "cli_mom": 0.2,
        "pmi": 52.4,
        "ind_prod": 1.9,
        "bci": 100.6,
        "cci": 99.4,
        "credit_gap": -1.8,
        "ppp_world_share": 14.55,
        "net_debt_gdp": 98.4,
        "capb_gdp": -4.9,
        "capb_2025": -4.4,
        "tax_gdp": 25.6,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 29.6,
        "r_eff": 3.6,
        "pb_star": -2.85,
        "fiscal_gap_pp": -2.05,
        "social_gdp": 11.1,
        "defense_gdp": 3.17,
        "infra_gdp": 3.1,
        "defense_src": "NATO 2026",
        "defense_usd_b": 1034.8,
        "edu_health_gdp": 13.4,
        "rigid_share_pct": 39,
        "productive_share_pct": 43
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Eki – 30 Eyl (FY26)",
        "fiscal_year_en": "Oct 1 – Sep 30 (FY26)",
        "y2024_act": {
          "bal": -7.8,
          "rev": 29.8,
          "exp": 37.6,
          "debt": 122.3
        },
        "y2025_budget": -6.4,
        "y2025_act": {
          "bal": -7.1,
          "rev": 30.5,
          "exp": 37.6,
          "debt": 124.4,
          "local_tr": "Federal FY25: $5.235 mr gelir, $7.010 mr gider, -$1.775 mr açık",
          "local_en": "Federal FY25: $5,235B receipts, $7,010B outlays, -$1,775B deficit"
        },
        "y2026_budget": -6.5,
        "y2026_est": -8.5,
        "y2027_budget": -7.8,
        "ytd": {
          "status": "final",
          "period_tr": "FY2026 Kesin (Eki 25–Eyl 26)",
          "period_en": "FY2026 Final (Oct 25–Sep 26)",
          "rev_local": "$5.403 mr",
          "exp_local": "$7.396 mr",
          "bal_local": "-$1.992,5 mr",
          "exec_pct": 108.4,
          "pace_ref_pct": 100,
          "source_tr": "ABD Hazine Bakanlığı (MTS) & CBO",
          "source_en": "U.S. Treasury (MTS) & CBO",
          "note_tr": "FY2026 federal açığı %12,2 artarak $1.992,5 milyara ulaştı. Net faiz gideri ilk kez ~$1,08 trilyonu (federal gelirin ~%19'u) aşarak savunma harcamasını geride bıraktı.",
          "note_en": "FY2026 federal deficit rose 12.2% YoY to $1,992.5B. Net interest surpassed ~$1.08T (~19% of federal receipts) for the first time, overtaking defense outlays.",
          "primary_url": "https://www.fiscal.treasury.gov/reports-statements/mts/"
        },
        "y2025_dev_pp": -0.7,
        "y2026_dev_pp": -2
      },
      "sovereign": {
        "sp": "AA+",
        "moodys": "Aa1",
        "fitch": "AA+",
        "outlook": "Stable",
        "rating_score": 20,
        "avg_maturity_yr": 6,
        "foreign_held_pct": 29.8,
        "fx_debt_pct": 0,
        "fiscal_rule_tr": "Borç Tavanı (Statutory Limit)",
        "fiscal_rule_en": "Statutory Debt Ceiling"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "9 Ara 2026: +25 bp artışla %4,00–4,25",
        "last_move_en": "Dec 9, 2026: +25 bps hike to 4.00–4.25%"
      },
      "waffle": {
        "social": 29,
        "health": 22,
        "education": 13,
        "defense": 10,
        "interest": 10,
        "infra": 8,
        "other": 8
      },
      "series": {
        "gdp_usd_b": [
          21540,
          21375,
          23746,
          26060,
          27826,
          29381,
          30861,
          32642,
          34442
        ],
        "gdp_growth": [
          2.6,
          -2.1,
          6.3,
          2.4,
          2.9,
          3,
          2.3,
          2.3,
          2.3
        ],
        "cpi": [
          1.8,
          1.3,
          4.7,
          8,
          4.1,
          3,
          2.7,
          3.6,
          2.8
        ],
        "debt_gdp": [
          108.8,
          132.6,
          125,
          119.2,
          120,
          122.3,
          124.4,
          126.8,
          128.7
        ],
        "fiscal_bal": [
          -5.8,
          -14.1,
          -11.5,
          -3.8,
          -7.9,
          -7.8,
          -7.1,
          -8.5,
          -7.8
        ],
        "policy_rate": [
          1.63,
          0.13,
          0.13,
          4.38,
          5.38,
          4.38,
          3.88,
          4.13,
          3.75
        ],
        "ca_gdp": [
          -1.9,
          -2.8,
          -3.6,
          -3.7,
          -3.3,
          -4.1,
          -3.8,
          -3.9,
          -3.8
        ],
        "cli": [
          99.6,
          98.6,
          101.2,
          99.5,
          99.2,
          100.1,
          100.5,
          100.8,
          100.9
        ],
        "rev_gdp": [
          30,
          30.6,
          31.7,
          33.1,
          29.6,
          29.8,
          30.5,
          29.7,
          29.9
        ],
        "exp_gdp": [
          35.8,
          44.7,
          43.2,
          36.8,
          37.5,
          37.6,
          37.6,
          38.2,
          37.7
        ],
        "primary_bal": [
          -3.5,
          -12.1,
          -9.2,
          -1,
          -4.8,
          -4.6,
          -3.9,
          -4.9,
          -4
        ],
        "interest_gdp": [
          2.3,
          2,
          2.3,
          2.8,
          3.1,
          3.2,
          3.2,
          3.6,
          3.8
        ]
      },
      "notes": {
        "tr": "Yapay zekâ ve veri merkezi yatırımları büyümeyi ve ISM imalatını 50 üzerinde tutarken, %8,5'lik genel devlet açığı ve %5'i aşan 10Y tahvil faizleri faiz yükünü hızla yukarı çekiyor.",
        "en": "AI and data-center capex keep growth and ISM manufacturing in expansion, while an 8.5% fiscal deficit and 5%+ 10Y yields push net interest costs steadily higher."
      },
      "stress": {
        "rollover_3y_pct": 50,
        "rate_shock_100bp_3y": 0.63,
        "fx_shock_20pct": 0,
        "score": 59,
        "tier": "elevated"
      }
    },
    {
      "code": "CHN",
      "group": "EM",
      "region": "Asia-Pacific",
      "currency": "CNY",
      "name": {
        "tr": "Çin",
        "en": "China"
      },
      "centralBank": {
        "tr": "Çin Halk Bankası (PBoC)",
        "en": "People's Bank of China (PBoC)"
      },
      "pop_m": 1406.6,
      "latest": {
        "gdp_usd_b": 21546,
        "gdp_growth": 4.5,
        "cpi": 1,
        "core_cpi": 1.1,
        "unemp": 5.1,
        "policy_rate": 3,
        "y10": 1.55,
        "y2": 1.22,
        "fiscal_bal": -8,
        "primary_bal": -6.9,
        "rev_gdp": 24.3,
        "exp_gdp": 32.4,
        "debt_gdp": 104.4,
        "interest_rev": 4.5,
        "ca_gdp": 4,
        "reserves_b": 3748.7,
        "reer": 91.8,
        "cli": 100.1,
        "cli_mom": 0.1,
        "pmi": 50.4,
        "ind_prod": 5.2,
        "bci": 99.8,
        "cci": 96.2,
        "credit_gap": 4.2,
        "ppp_world_share": 19.87,
        "net_debt_gdp": null,
        "capb_gdp": -6.7,
        "capb_2025": -6.6,
        "tax_gdp": 19.2,
        "tax_src": "IMF GFS / China MoF",
        "gfn_gdp": 23.4,
        "r_eff": 1.23,
        "pb_star": -4.27,
        "fiscal_gap_pp": -2.63,
        "social_gdp": 6.8,
        "defense_gdp": 1.7,
        "infra_gdp": 8.1,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 366.3,
        "edu_health_gdp": 8.1,
        "rigid_share_pct": 25,
        "productive_share_pct": 50
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Calendar)",
        "y2024_act": {
          "bal": -7.2,
          "rev": 25.7,
          "exp": 33,
          "debt": 90.5
        },
        "y2025_budget": -7.2,
        "y2025_act": {
          "bal": -7.9,
          "rev": 25,
          "exp": 32.9,
          "debt": 98.6,
          "local_tr": "Resmî merkez+yerel hedef ~%4,0; IMF geniş kapsam (LGFV dahil) -%7,9",
          "local_en": "Official headline budget ~4.0%; IMF augmented perimeter (incl. LGFV) -7.9%"
        },
        "y2026_budget": -7.6,
        "y2026_est": -8,
        "y2027_budget": -8.3,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Ekim 2026 (10 Ay)",
          "period_en": "Jan–Oct 2026 (10M Actual)",
          "rev_local": "19,57 tr CNY",
          "exp_local": "22,80 tr CNY",
          "bal_local": "-3,23 tr CNY",
          "exec_pct": 79.4,
          "pace_ref_pct": 83.3,
          "source_tr": "Çin Maliye Bakanlığı (MoF) & IMF",
          "source_en": "China Ministry of Finance (MoF) & IMF",
          "note_tr": "Genel kamu bütçe geliri ilk 10 ayda %4,9 artışla 19,57 tr CNY (vergi +%6,0), gider %1,0 artışla 22,80 tr CNY oldu. Yerel özel tahviller ve LGFV dahil IMF geniş açığı -%8,0 bandında.",
          "note_en": "10M general public revenue rose 4.9% YoY to CNY 19.57T (tax +6.0%), outlays +1.0% to CNY 22.80T. Including special bonds and LGFVs, IMF augmented deficit tracks near -8.0% of GDP.",
          "primary_url": "https://www.mof.gov.cn/en/"
        },
        "y2025_dev_pp": -0.7,
        "y2026_dev_pp": -0.4
      },
      "sovereign": {
        "sp": "A+",
        "moodys": "A1",
        "fitch": "A",
        "outlook": "Negative",
        "rating_score": 17,
        "avg_maturity_yr": 6.8,
        "foreign_held_pct": 6.4,
        "fx_debt_pct": 1.2,
        "fiscal_rule_tr": "Proaktif Mali Politika (~%4 Resmî Hedef)",
        "fiscal_rule_en": "Proactive Fiscal Stance (~4% Official Target)"
      },
      "monetary": {
        "cpi_target": 3,
        "last_move_tr": "PBoC 1Y LPR: %3,00 (Destekleyici)",
        "last_move_en": "PBoC 1Y LPR: 3.00% (Accommodative)"
      },
      "waffle": {
        "social": 21,
        "health": 10,
        "education": 15,
        "defense": 7,
        "interest": 4,
        "infra": 25,
        "other": 18
      },
      "series": {
        "gdp_usd_b": [
          14581,
          15003,
          18195,
          18347,
          18367,
          18929,
          19626,
          21546,
          22939
        ],
        "gdp_growth": [
          6.1,
          2.3,
          8.6,
          3.1,
          5.4,
          5,
          5,
          4.5,
          4
        ],
        "cpi": [
          2.9,
          2.5,
          0.9,
          2,
          0.2,
          0.2,
          0,
          1,
          1.4
        ],
        "debt_gdp": [
          59.9,
          70.6,
          72.1,
          77.3,
          84.1,
          90.5,
          98.6,
          104.4,
          109.1
        ],
        "fiscal_bal": [
          -6,
          -9.6,
          -5.9,
          -7.3,
          -6.7,
          -7.2,
          -7.9,
          -8,
          -8.3
        ],
        "policy_rate": [
          4.15,
          3.85,
          3.8,
          3.65,
          3.45,
          3.1,
          3,
          3,
          2.85
        ],
        "ca_gdp": [
          0.6,
          1.5,
          1.6,
          2.2,
          1.4,
          2.4,
          3.7,
          4,
          3.9
        ],
        "cli": [
          99.8,
          99.4,
          100.5,
          98.8,
          99.3,
          99.6,
          99.9,
          100.1,
          100.2
        ],
        "rev_gdp": [
          27.6,
          25.5,
          26,
          25.3,
          26,
          25.7,
          25,
          24.3,
          24.5
        ],
        "exp_gdp": [
          33.6,
          35.1,
          31.9,
          32.6,
          32.7,
          33,
          32.9,
          32.4,
          32.9
        ],
        "primary_bal": [
          -5.2,
          -8.7,
          -5,
          -6.4,
          -5.8,
          -6.3,
          -6.9,
          -6.9,
          -7.1
        ],
        "interest_gdp": [
          0.8,
          0.9,
          0.9,
          0.9,
          0.9,
          0.9,
          1,
          1.1,
          1.2
        ]
      },
      "notes": {
        "tr": "IMF genel devlet borç tanımı yerel yönetim finansman araçlarını (LGFV) kapsadığından borç/GSYH %104'e ulaşıyor. Güçlü teknoloji/yeşil enerji ihracatı dış fazla verirken iç tüketim güveni temkinli.",
        "en": "IMF broad fiscal perimeter includes local government financing vehicles (LGFVs), lifting gross debt above 104% of GDP. Export strength offsets cautious domestic consumer confidence."
      },
      "stress": {
        "rollover_3y_pct": 44,
        "rate_shock_100bp_3y": 0.46,
        "fx_shock_20pct": 0.25,
        "score": 46,
        "tier": "elevated"
      }
    },
    {
      "code": "EUN",
      "group": "EU",
      "region": "Europe",
      "currency": "EUR",
      "name": {
        "tr": "Avrupa Birliği",
        "en": "European Union"
      },
      "centralBank": {
        "tr": "Avrupa Merkez Bankası (ECB)",
        "en": "European Central Bank (ECB)"
      },
      "pop_m": 451.1,
      "latest": {
        "gdp_usd_b": 22806,
        "gdp_growth": 1.1,
        "cpi": 3.1,
        "core_cpi": 2.5,
        "unemp": 6.3,
        "policy_rate": 2.5,
        "y10": 3.45,
        "y2": 2.72,
        "fiscal_bal": -3.6,
        "primary_bal": -1.8,
        "rev_gdp": 46.8,
        "exp_gdp": 50.4,
        "debt_gdp": 88,
        "interest_rev": 3.8,
        "ca_gdp": 1.2,
        "reserves_b": 1485,
        "reer": 103.5,
        "cli": 100.5,
        "cli_mom": 0.4,
        "pmi": 52.6,
        "ind_prod": 2.1,
        "bci": 100.4,
        "cci": 99.2,
        "credit_gap": -3.1,
        "ppp_world_share": null,
        "net_debt_gdp": 75.1,
        "capb_gdp": -1.7,
        "capb_2025": -1.3,
        "tax_gdp": 40.6,
        "tax_src": "Eurostat / OECD 2026",
        "gfn_gdp": 14.3,
        "r_eff": 2.54,
        "pb_star": -1.43,
        "fiscal_gap_pp": -0.37,
        "social_gdp": 19.7,
        "defense_gdp": 2.15,
        "infra_gdp": 5.5,
        "defense_src": "EDA / NATO Europe 2026",
        "defense_usd_b": 490.3,
        "edu_health_gdp": 12.6,
        "rigid_share_pct": 43,
        "productive_share_pct": 36
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Eurostat EDP)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Eurostat EDP)",
        "y2024_act": {
          "bal": -3,
          "rev": 46.2,
          "exp": 49.2,
          "debt": 86.3
        },
        "y2025_budget": -3,
        "y2025_act": {
          "bal": -3,
          "rev": 46.8,
          "exp": 49.8,
          "debt": 87.3,
          "local_tr": "Eurostat 2025 kesin: AB-27 açık -%3,1 (borç %81,5); Euro Bölgesi açık -%3,0 (borç %87,7)",
          "local_en": "Eurostat 2025 actual: EU-27 deficit -3.1% (debt 81.5%); Euro Area -3.0% (debt 87.7%)"
        },
        "y2026_budget": -3.1,
        "y2026_est": -3.6,
        "y2027_budget": -3.6,
        "ytd": {
          "status": "ytd",
          "period_tr": "2026 İlk Yarı (Eurostat Q1–Q2)",
          "period_en": "H1 2026 (Eurostat Q1–Q2)",
          "rev_local": "€4,28 tr",
          "exp_local": "€4,59 tr",
          "bal_local": "-€312 mr",
          "exec_pct": 52.4,
          "pace_ref_pct": 50,
          "source_tr": "Eurostat (EDP Bildirimi) & Avrupa Komisyonu",
          "source_en": "Eurostat (EDP Notification) & European Commission",
          "note_tr": "12 AB üyesi %60 borç eşiğini aşıyor; Fransa, İtalya ve Belçika dahil 8 ülke Aşırı Açık Prosedürü (EDP) altında. 2026'da savunma muafiyeti açığı %3,4'e taşıyor.",
          "note_en": "12 EU members exceed the 60% debt threshold; 8 states including France and Italy remain under Excessive Deficit Procedures (EDP). Defense flexibility widens 2026 balance to -3.4%.",
          "primary_url": "https://ec.europa.eu/eurostat/web/government-finance-statistics"
        },
        "y2025_dev_pp": 0,
        "y2026_dev_pp": -0.5
      },
      "sovereign": {
        "sp": "AA+",
        "moodys": "Aaa",
        "fitch": "AAA",
        "outlook": "Stable",
        "rating_score": 21,
        "avg_maturity_yr": 8.2,
        "foreign_held_pct": 38,
        "fx_debt_pct": 0,
        "fiscal_rule_tr": "AB Mali Kuralları (%3 Açık / %60 Borç)",
        "fiscal_rule_en": "EU Fiscal Framework (3% Deficit / 60% Debt)"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "ECB Mevduat: %2,50 (17 Ara toplantısı bekleniyor)",
        "last_move_en": "ECB Deposit: 2.50% (Dec 17 decision ahead)"
      },
      "waffle": {
        "social": 39,
        "health": 15,
        "education": 10,
        "defense": 4,
        "interest": 4,
        "infra": 11,
        "other": 17
      },
      "series": {
        "gdp_usd_b": [
          15833,
          15523,
          17542,
          17061,
          18704,
          19592,
          21298,
          22806,
          23693
        ],
        "gdp_growth": [
          1.7,
          -6,
          6.4,
          3.7,
          0.4,
          1.2,
          1.2,
          1.1,
          1.2
        ],
        "cpi": [
          1.2,
          0.3,
          2.6,
          8.4,
          5.4,
          2.4,
          2.1,
          3.1,
          2.8
        ],
        "debt_gdp": [
          83.1,
          95.9,
          93.2,
          88.7,
          86.3,
          86.3,
          87.3,
          88,
          88.5
        ],
        "fiscal_bal": [
          -0.5,
          -7,
          -5.1,
          -3.4,
          -3.4,
          -3,
          -3,
          -3.6,
          -3.6
        ],
        "policy_rate": [
          -0.5,
          -0.5,
          -0.5,
          2,
          4,
          3,
          2.5,
          2.5,
          2.5
        ],
        "ca_gdp": [
          2.4,
          1.8,
          2.7,
          -0.2,
          1.7,
          2.6,
          1.7,
          1.2,
          1.3
        ],
        "cli": [
          99.8,
          97.9,
          101.4,
          99.1,
          98.9,
          99.4,
          99.9,
          100.5,
          100.8
        ],
        "rev_gdp": [
          46.3,
          46.4,
          46.7,
          46.4,
          45.7,
          46.2,
          46.8,
          46.8,
          46.8
        ],
        "exp_gdp": [
          46.9,
          53.4,
          51.8,
          49.7,
          49.2,
          49.2,
          49.8,
          50.4,
          50.4
        ],
        "primary_bal": [
          0.9,
          -5.6,
          -3.8,
          -1.8,
          -2,
          -1.5,
          -1.4,
          -1.8,
          -1.6
        ],
        "interest_gdp": [
          1.4,
          1.4,
          1.3,
          1.6,
          1.4,
          1.5,
          1.6,
          1.8,
          2
        ]
      },
      "notes": {
        "tr": "Nominal GSYH ve ticaret AB-27 toplamını; politika faizi, bütçe/borç ve öncü göstergeler ise IMF/OECD standartlarına uygun olarak Euro Bölgesi çekirdek bileşiğini referans alır. Savunma harcamaları mali kuralları zorluyor.",
        "en": "Nominal GDP reflects the EU-27 bloc, while policy rate, debt, and CLI follow the Euro Area benchmark per IMF/OECD convention. Rising defense spending stretches EU fiscal rules."
      },
      "stress": {
        "rollover_3y_pct": 37,
        "rate_shock_100bp_3y": 0.32,
        "fx_shock_20pct": 0,
        "score": 29,
        "tier": "moderate"
      }
    },
    {
      "code": "DEU",
      "group": "G7",
      "region": "Europe",
      "currency": "EUR",
      "name": {
        "tr": "Almanya",
        "en": "Germany"
      },
      "centralBank": {
        "tr": "ECB / Deutsche Bundesbank",
        "en": "ECB / Deutsche Bundesbank"
      },
      "pop_m": 83.5,
      "latest": {
        "gdp_usd_b": 5471,
        "gdp_growth": 1.3,
        "cpi": 2.7,
        "core_cpi": 2.4,
        "unemp": 4,
        "policy_rate": 2.5,
        "y10": 3.12,
        "y2": 2.65,
        "fiscal_bal": -4.3,
        "primary_bal": -3.4,
        "rev_gdp": 46.9,
        "exp_gdp": 51.2,
        "debt_gdp": 64.6,
        "interest_rev": 1.9,
        "ca_gdp": 4.5,
        "reserves_b": 572.2,
        "reer": 102.8,
        "cli": 100.7,
        "cli_mom": 0.6,
        "pmi": 53.6,
        "ind_prod": 2.8,
        "bci": 100.8,
        "cci": 99,
        "credit_gap": -4,
        "ppp_world_share": 2.92,
        "net_debt_gdp": 49.6,
        "capb_gdp": -3,
        "capb_2025": -1.4,
        "tax_gdp": 39.4,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 12.9,
        "r_eff": 2,
        "pb_star": -1.26,
        "fiscal_gap_pp": -2.14,
        "social_gdp": 21,
        "defense_gdp": 2.69,
        "infra_gdp": 5.6,
        "defense_src": "NATO 2026",
        "defense_usd_b": 147.2,
        "edu_health_gdp": 12.8,
        "rigid_share_pct": 43,
        "productive_share_pct": 36
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Calendar)",
        "y2024_act": {
          "bal": -2.7,
          "rev": 46.2,
          "exp": 49,
          "debt": 61.4
        },
        "y2025_budget": -2.3,
        "y2025_act": {
          "bal": -2.9,
          "rev": 47.2,
          "exp": 50.1,
          "debt": 62.7,
          "local_tr": "Destatis 2025 kesin: Genel devlet açığı -€119,1 mr (-%2,7 GSYH); Federal Bund -€79,6 mr",
          "local_en": "Destatis 2025 actual: General govt deficit -€119.1B (-2.7% GDP); Bund -€79.6B"
        },
        "y2026_budget": -3.2,
        "y2026_est": -4.3,
        "y2027_budget": -4.7,
        "ytd": {
          "status": "ytd",
          "period_tr": "2026 İlk Yarı Kesin (H1 Destatis)",
          "period_en": "H1 2026 Actual (Destatis)",
          "rev_local": "€1.041 mr",
          "exp_local": "€1.112 mr",
          "bal_local": "-€71,3 mr",
          "exec_pct": 54.8,
          "pace_ref_pct": 50,
          "source_tr": "Destatis & Federal Maliye Bakanlığı (BMF)",
          "source_en": "Destatis & Federal Ministry of Finance (BMF)",
          "note_tr": "H1 2026 genel devlet açığı €71,3 mr (-%3,1 GSYH) ile Maastricht eşiğini aştı. Artan savunma, altyapı ve sosyal güvenlik giderleri yıl sonu açığını -%3,8'e çekiyor.",
          "note_en": "H1 2026 general government deficit reached €71.3B (-3.1% GDP), breaching Maastricht mid-year as defense, infrastructure, and social security outlays lift the 2026 track to -3.8%.",
          "primary_url": "https://www.destatis.de/EN/Themes/Government/Public-Finance/_node.html"
        },
        "y2025_dev_pp": -0.6,
        "y2026_dev_pp": -1.1
      },
      "sovereign": {
        "sp": "AAA",
        "moodys": "Aaa",
        "fitch": "AAA",
        "outlook": "Stable",
        "rating_score": 21,
        "avg_maturity_yr": 7.5,
        "foreign_held_pct": 44.2,
        "fx_debt_pct": 0,
        "fiscal_rule_tr": "Borç Freni (Schuldenbremse — Savunma Muaf)",
        "fiscal_rule_en": "Debt Brake (Schuldenbremse — Defense Carve-out)"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "ECB Mevduat: %2,50 (17 Ara toplantısı bekleniyor)",
        "last_move_en": "ECB Deposit: 2.50% (Dec 17 decision ahead)"
      },
      "waffle": {
        "social": 41,
        "health": 16,
        "education": 9,
        "defense": 4,
        "interest": 2,
        "infra": 11,
        "other": 17
      },
      "series": {
        "gdp_usd_b": [
          3983,
          3969,
          4395,
          4227,
          4602,
          4747,
          5116,
          5471,
          5661
        ],
        "gdp_growth": [
          1.1,
          -4,
          4,
          1.9,
          -1,
          0,
          0.2,
          1.3,
          1.1
        ],
        "cpi": [
          1.4,
          0.4,
          3.2,
          8.7,
          6,
          2.5,
          2.3,
          2.7,
          3.1
        ],
        "debt_gdp": [
          58.4,
          67.5,
          67.4,
          64.1,
          61.8,
          61.4,
          62.7,
          64.6,
          67
        ],
        "fiscal_bal": [
          1.3,
          -4.3,
          -3.2,
          -1.9,
          -2.2,
          -2.7,
          -2.9,
          -4.3,
          -4.7
        ],
        "policy_rate": [
          -0.5,
          -0.5,
          -0.5,
          2,
          4,
          3,
          2.5,
          2.5,
          2.5
        ],
        "ca_gdp": [
          7.8,
          6.3,
          6.9,
          4.1,
          5.5,
          5.8,
          4.5,
          4.5,
          4.2
        ],
        "cli": [
          99.3,
          98.1,
          101.6,
          98.7,
          98.2,
          98.8,
          99.7,
          100.7,
          101.1
        ],
        "rev_gdp": [
          46.6,
          46.4,
          47.1,
          46.5,
          45.5,
          46.2,
          47.2,
          46.9,
          47
        ],
        "exp_gdp": [
          45.3,
          50.7,
          50.3,
          48.3,
          47.7,
          49,
          50.1,
          51.2,
          51.6
        ],
        "primary_bal": [
          1.9,
          -3.9,
          -2.7,
          -1.3,
          -1.6,
          -1.9,
          -2.1,
          -3.4,
          -3.6
        ],
        "interest_gdp": [
          0.6,
          0.4,
          0.5,
          0.6,
          0.6,
          0.8,
          0.8,
          0.9,
          1.1
        ]
      },
      "notes": {
        "tr": "İki yıllık durgunluğun ardından imalat PMI 53,6 ve CLI 100,7 ile güçlü bir döngüsel toparlanmaya geçti; ancak savunma ve altyapı harcamaları bütçe açığını %4,3'e genişletti.",
        "en": "Rebounding strongly from stagnation (PMI 53.6, CLI 100.7) on industrial orders and fiscal stimulus, though higher defense and infrastructure outlays pushed the deficit to 4.3% of GDP."
      },
      "stress": {
        "rollover_3y_pct": 40,
        "rate_shock_100bp_3y": 0.26,
        "fx_shock_20pct": 0,
        "score": 25,
        "tier": "moderate"
      }
    },
    {
      "code": "JPN",
      "group": "G7",
      "region": "Asia-Pacific",
      "currency": "JPY",
      "name": {
        "tr": "Japonya",
        "en": "Japan"
      },
      "centralBank": {
        "tr": "Japonya Merkez Bankası (BoJ)",
        "en": "Bank of Japan (BoJ)"
      },
      "pop_m": 123.4,
      "latest": {
        "gdp_usd_b": 4342,
        "gdp_growth": 0.7,
        "cpi": 2,
        "core_cpi": 2.2,
        "unemp": 2.5,
        "policy_rate": 1.25,
        "y10": 2.64,
        "y2": 1.48,
        "fiscal_bal": -1.4,
        "primary_bal": -1.2,
        "rev_gdp": 36,
        "exp_gdp": 37.5,
        "debt_gdp": 199.4,
        "interest_rev": 0.6,
        "ca_gdp": 4.6,
        "reserves_b": 1371.4,
        "reer": 76.5,
        "cli": 100.9,
        "cli_mom": 0.5,
        "pmi": 53.4,
        "ind_prod": 3.1,
        "bci": 101.1,
        "cci": 100.2,
        "credit_gap": 1.5,
        "ppp_world_share": 3.27,
        "net_debt_gdp": 127,
        "capb_gdp": -1.3,
        "capb_2025": -0.7,
        "tax_gdp": 33.2,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 23.1,
        "r_eff": 0.99,
        "pb_star": -3.35,
        "fiscal_gap_pp": 2.15,
        "social_gdp": 15.8,
        "defense_gdp": 1.5,
        "infra_gdp": 4.1,
        "defense_src": "SIPRI / MoD 2026",
        "defense_usd_b": 65.1,
        "edu_health_gdp": 10.1,
        "rigid_share_pct": 45,
        "productive_share_pct": 38
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Nis – 31 Mar (FY26)",
        "fiscal_year_en": "Apr 1 – Mar 31 (FY26)",
        "y2024_act": {
          "bal": -1.7,
          "rev": 35.5,
          "exp": 37.1,
          "debt": 213.6
        },
        "y2025_budget": -2.9,
        "y2025_act": {
          "bal": -0.7,
          "rev": 36.3,
          "exp": 37,
          "debt": 204.8,
          "local_tr": "MoF FY25 kesin: Vergi geliri +%12,0 ile rekor ¥84,22 tr; yeni tahvil ihracı kısıldı",
          "local_en": "MoF FY25 actual: Tax receipts jumped +12.0% to record ¥84.22T, cutting new JGB issuance"
        },
        "y2026_budget": -1.9,
        "y2026_est": -1.4,
        "y2027_budget": -2.1,
        "ytd": {
          "status": "ytd",
          "period_tr": "FY2026 (Nis–Eki 2026, 7 Ay)",
          "period_en": "FY2026 (Apr–Oct 2026, 7M)",
          "rev_local": "¥45,8 tr",
          "exp_local": "¥68,9 tr",
          "bal_local": "-¥23,1 tr",
          "exec_pct": 56.3,
          "pace_ref_pct": 58.3,
          "source_tr": "Japonya Maliye Bakanlığı (MoF)",
          "source_en": "Ministry of Finance Japan (MoF)",
          "note_tr": "FY25 vergi geliri ¥84,22 trilyonla üst üste 6. yıl rekor kırdı. FY26 başlangıç bütçesi ¥122,3 trilyon gider, ¥83,7 trilyon vergi ve ¥29,6 trilyon yeni tahvil ihracı öngörüyor.",
          "note_en": "FY25 tax revenue hit a 6th consecutive record (¥84.22T). FY26 initial budget plans ¥122.3T spending, ¥83.7T tax receipts, and ¥29.6T in new JGB issuance (below ¥30T).",
          "primary_url": "https://www.mof.go.jp/english/policy/budget/index.html"
        },
        "y2025_dev_pp": 2.2,
        "y2026_dev_pp": 0.5
      },
      "sovereign": {
        "sp": "A+",
        "moodys": "A1",
        "fitch": "A",
        "outlook": "Stable",
        "rating_score": 17,
        "avg_maturity_yr": 9.2,
        "foreign_held_pct": 12.1,
        "fx_debt_pct": 0,
        "fiscal_rule_tr": "Faiz Dışı Denge Hedefi (FY26 Başabaş)",
        "fiscal_rule_en": "Primary Balance Target (Near-Balanced FY26)"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "BoJ: %1,25 (17–18 Ara toplantısı bekleniyor)",
        "last_move_en": "BoJ: 1.25% (Dec 17–18 decision ahead)"
      },
      "waffle": {
        "social": 42,
        "health": 19,
        "education": 8,
        "defense": 3,
        "interest": 3,
        "infra": 11,
        "other": 14
      },
      "series": {
        "gdp_usd_b": [
          5246,
          5189,
          5227,
          4445,
          4389,
          4208,
          4453,
          4342,
          4468
        ],
        "gdp_growth": [
          -0.3,
          -4.3,
          3.6,
          1.2,
          0.9,
          0.1,
          1.2,
          0.7,
          0.7
        ],
        "cpi": [
          0.5,
          0,
          -0.2,
          2.5,
          3.3,
          2.7,
          3.2,
          2,
          2.6
        ],
        "debt_gdp": [
          206.3,
          228.8,
          222.6,
          228,
          220.1,
          213.6,
          204.8,
          199.4,
          196.4
        ],
        "fiscal_bal": [
          -3,
          -9,
          -6.3,
          -4.2,
          -2.4,
          -1.7,
          -0.7,
          -1.4,
          -2.1
        ],
        "policy_rate": [
          -0.1,
          -0.1,
          -0.1,
          -0.1,
          -0.1,
          0.25,
          0.75,
          1.25,
          1.5
        ],
        "ca_gdp": [
          3.4,
          2.9,
          3.8,
          2,
          3.6,
          4.6,
          4.9,
          4.6,
          4.3
        ],
        "cli": [
          99.5,
          98.4,
          100.4,
          99.8,
          99.7,
          100,
          100.3,
          100.9,
          101
        ],
        "rev_gdp": [
          33.4,
          34.5,
          35,
          36,
          35.3,
          35.5,
          36.3,
          36,
          36
        ],
        "exp_gdp": [
          36.4,
          43.6,
          41.3,
          40.2,
          37.7,
          37.1,
          37,
          37.5,
          38.1
        ],
        "primary_bal": [
          -2.4,
          -8.4,
          -5.7,
          -3.8,
          -2.2,
          -1.5,
          -0.5,
          -1.2,
          -1.5
        ],
        "interest_gdp": [
          0.6,
          0.6,
          0.6,
          0.4,
          0.2,
          0.2,
          0.2,
          0.2,
          0.6
        ]
      },
      "notes": {
        "tr": "Nominal GSYH enflasyonu borç/GSYH oranını %200'ün altına indirdi. BoJ'un normalleşmesiyle 10Y JGB faizinin %2,64'e yükselmesi uzun vadeli borç servis hassasiyetini artırıyor; yarı iletken ekipman döngüsü PMI'ı destekliyor.",
        "en": "Nominal GDP growth helped lower debt below 200% of GDP. BoJ normalization pushed 10Y JGB yields to 2.64%, raising sensitivity to refinancing costs, while semiconductor capex boosts PMI."
      },
      "stress": {
        "rollover_3y_pct": 33,
        "rate_shock_100bp_3y": 0.65,
        "fx_shock_20pct": 0,
        "score": 52,
        "tier": "elevated"
      }
    },
    {
      "code": "IND",
      "group": "EM",
      "region": "Asia-Pacific",
      "currency": "INR",
      "name": {
        "tr": "Hindistan",
        "en": "India"
      },
      "centralBank": {
        "tr": "Hindistan Merkez Bankası (RBI)",
        "en": "Reserve Bank of India (RBI)"
      },
      "pop_m": 1463.9,
      "latest": {
        "gdp_usd_b": 4060,
        "gdp_growth": 7,
        "cpi": 5,
        "core_cpi": 3.8,
        "unemp": 5,
        "policy_rate": 6,
        "y10": 7.3,
        "y2": 6.7,
        "fiscal_bal": -7.5,
        "primary_bal": -2.2,
        "rev_gdp": 21,
        "exp_gdp": 28.5,
        "debt_gdp": 83.1,
        "interest_rev": 25.2,
        "ca_gdp": -1.5,
        "reserves_b": 700.1,
        "reer": 104.2,
        "cli": 101.6,
        "cli_mom": 0.4,
        "pmi": 56.2,
        "ind_prod": 6.1,
        "bci": 102,
        "cci": 101.4,
        "credit_gap": 2.1,
        "ppp_world_share": 8.56,
        "net_debt_gdp": null,
        "capb_gdp": -2.1,
        "capb_2025": -2.8,
        "tax_gdp": 17.8,
        "tax_src": "IMF GFS / India MoF (Centre+States)",
        "gfn_gdp": 14.4,
        "r_eff": 6.7,
        "pb_star": -4.18,
        "fiscal_gap_pp": 1.98,
        "social_gdp": 4,
        "defense_gdp": 2.3,
        "infra_gdp": 6,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 93.4,
        "edu_health_gdp": 6.6,
        "rigid_share_pct": 33,
        "productive_share_pct": 44
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Nis – 31 Mar (FY26-27)",
        "fiscal_year_en": "Apr 1 – Mar 31 (FY26-27)",
        "y2024_act": {
          "bal": -7.9,
          "rev": 21.4,
          "exp": 29.3,
          "debt": 84.8
        },
        "y2025_budget": -7.7,
        "y2025_act": {
          "bal": -7.4,
          "rev": 20.9,
          "exp": 28.2,
          "debt": 84.3,
          "local_tr": "Merkezi Bütçe FY25-26: -%4,4 GSYH (₹15,59 lakh cr); eyaletler dahil konsolide -%7,5",
          "local_en": "Union FY25-26 RE: -4.4% GDP (₹15.59 lakh cr); general govt incl. states -7.5%"
        },
        "y2026_budget": -7.3,
        "y2026_est": -7.5,
        "y2027_budget": -7.3,
        "ytd": {
          "status": "ytd",
          "period_tr": "Nis–Eki 2026 (CGA 7 Ay, FY26-27)",
          "period_en": "Apr–Oct 2026 (CGA 7M, FY26-27)",
          "rev_local": "₹19,98 lk cr",
          "exp_local": "₹29,52 lk cr",
          "bal_local": "-₹9,54 lk cr",
          "exec_pct": 56.3,
          "pace_ref_pct": 58.3,
          "source_tr": "Hindistan Hesaplar Genel Kontrolörü (CGA) & Union Budget",
          "source_en": "Controller General of Accounts (CGA) & Union Budget",
          "note_tr": "FY26-27 merkezi bütçe açığı hedefi %4,3 (₹16,96 lakh cr). İlk 7 ayda açık ₹9,54 lakh cr ile yıllık hedefin %56,3'ünde (geçen yıl %52,6). Eyaletler dahil IMF konsolide açığı -%7,5.",
          "note_en": "FY26-27 Union deficit target is 4.3% (₹16.96 lakh cr). Apr–Oct deficit reached ₹9.54 lakh cr (56.3% of full-year target vs 52.6% a year ago). Combined central+state deficit sits near -7.5%.",
          "primary_url": "https://cga.nic.in/"
        },
        "y2025_dev_pp": 0.3,
        "y2026_dev_pp": -0.2
      },
      "sovereign": {
        "sp": "BBB",
        "moodys": "Baa3",
        "fitch": "BBB-",
        "outlook": "Stable",
        "rating_score": 13,
        "avg_maturity_yr": 12.1,
        "foreign_held_pct": 3.1,
        "fx_debt_pct": 4.5,
        "fiscal_rule_tr": "FRBM Patikası (Merkezi <%4,5 → %4,3)",
        "fiscal_rule_en": "FRBM Glide Path (Union <4.5% → 4.3%)"
      },
      "monetary": {
        "cpi_target": 4,
        "last_move_tr": "4 Ara 2026: +50 bp artışla %6,00",
        "last_move_en": "Dec 4, 2026: +50 bps hike to 6.00%"
      },
      "waffle": {
        "social": 14,
        "health": 9,
        "education": 14,
        "defense": 9,
        "interest": 19,
        "infra": 21,
        "other": 14
      },
      "series": {
        "gdp_usd_b": [
          2781,
          2617,
          3091,
          3257,
          3512,
          3760,
          3909,
          4060,
          4521
        ],
        "gdp_growth": [
          3.9,
          -5.8,
          9.7,
          7.6,
          7.3,
          7.2,
          7.8,
          7,
          7
        ],
        "cpi": [
          4.8,
          6.2,
          5.5,
          6.6,
          5.4,
          4.6,
          2,
          5,
          4.4
        ],
        "debt_gdp": [
          76.5,
          90.4,
          85.5,
          84.4,
          84.8,
          84.8,
          84.3,
          83.1,
          81.3
        ],
        "fiscal_bal": [
          -7.8,
          -13.2,
          -9.7,
          -9.2,
          -8.3,
          -7.9,
          -7.4,
          -7.5,
          -7.3
        ],
        "policy_rate": [
          5.15,
          4,
          4,
          6.25,
          6.5,
          6.5,
          5.75,
          6,
          5.25
        ],
        "ca_gdp": [
          -0.9,
          0.9,
          -1.3,
          -2.1,
          -0.7,
          -0.6,
          -0.7,
          -1.5,
          -1.3
        ],
        "cli": [
          99.8,
          98.9,
          100.8,
          100.4,
          100.9,
          101,
          101.2,
          101.6,
          101.5
        ],
        "rev_gdp": [
          19.5,
          18.6,
          20.9,
          20.7,
          21.3,
          21.4,
          20.9,
          21,
          21.1
        ],
        "exp_gdp": [
          27.4,
          31.7,
          30.6,
          29.9,
          29.6,
          29.3,
          28.2,
          28.5,
          28.4
        ],
        "primary_bal": [
          -3.1,
          -7.4,
          -4.4,
          -4,
          -3.1,
          -3,
          -2.2,
          -2.2,
          -1.8
        ],
        "interest_gdp": [
          4.7,
          5.8,
          5.3,
          5.2,
          5.2,
          4.9,
          5.2,
          5.3,
          5.5
        ]
      },
      "notes": {
        "tr": "G20'nin en hızlı büyüyen büyük ekonomisi (PMI 56,2; CLI 101,6). Ancak merkezi + eyalet konsolide açığı (-%7,5) ve kamu gelirlerinin %26'sını aşan faiz ödemeleri mali alanı kısıtlıyor.",
        "en": "Fastest-growing major G20 economy (PMI 56.2, CLI 101.6), yet combined central+state deficits (-7.5%) and interest absorbing over 26% of public revenue constrain fiscal headroom."
      },
      "stress": {
        "rollover_3y_pct": 25,
        "rate_shock_100bp_3y": 0.21,
        "fx_shock_20pct": 0.75,
        "score": 28,
        "tier": "moderate"
      }
    },
    {
      "code": "GBR",
      "group": "G7",
      "region": "Europe",
      "currency": "GBP",
      "name": {
        "tr": "Birleşik Krallık",
        "en": "United Kingdom"
      },
      "centralBank": {
        "tr": "İngiltere Merkez Bankası (BoE)",
        "en": "Bank of England (BoE)"
      },
      "pop_m": 69.5,
      "latest": {
        "gdp_usd_b": 4268,
        "gdp_growth": 1.3,
        "cpi": 3.3,
        "core_cpi": 3.1,
        "unemp": 5.3,
        "policy_rate": 4,
        "y10": 5.18,
        "y2": 4.45,
        "fiscal_bal": -3.8,
        "primary_bal": -1.1,
        "rev_gdp": 39.7,
        "exp_gdp": 43.5,
        "debt_gdp": 102,
        "interest_rev": 6.8,
        "ca_gdp": -3.3,
        "reserves_b": 214.4,
        "reer": 107.1,
        "cli": 100.3,
        "cli_mom": 0.2,
        "pmi": 51.1,
        "ind_prod": 1.3,
        "bci": 100.1,
        "cci": 99.6,
        "credit_gap": -5.2,
        "ppp_world_share": 2.13,
        "net_debt_gdp": 93.4,
        "capb_gdp": -1,
        "capb_2025": -2.5,
        "tax_gdp": 34.6,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 11,
        "r_eff": 3.53,
        "pb_star": -1.08,
        "fiscal_gap_pp": -0.02,
        "social_gdp": 15.2,
        "defense_gdp": 2.56,
        "infra_gdp": 3.9,
        "defense_src": "NATO 2026",
        "defense_usd_b": 109.3,
        "edu_health_gdp": 13.5,
        "rigid_share_pct": 42,
        "productive_share_pct": 40
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Nis – 31 Mar (FY26-27)",
        "fiscal_year_en": "Apr 1 – Mar 31 (FY26-27)",
        "y2024_act": {
          "bal": -6,
          "rev": 37.4,
          "exp": 43.4,
          "debt": 99.4
        },
        "y2025_budget": -3.9,
        "y2025_act": {
          "bal": -5.3,
          "rev": 38.2,
          "exp": 43.5,
          "debt": 102.1,
          "local_tr": "ONS FY25-26: Net kamu borcu £3 trilyon eşiğini aştı; faiz yükü GSYH'nin ~%3,5'i",
          "local_en": "ONS FY25-26: Public sector net debt crossed £3T; debt interest near ~3.5% of GDP"
        },
        "y2026_budget": -3.5,
        "y2026_est": -3.8,
        "y2027_budget": -3,
        "ytd": {
          "status": "ytd",
          "period_tr": "Nis–Eki 2026 (ONS 7 Ay)",
          "period_en": "Apr–Oct 2026 (ONS 7M)",
          "rev_local": "£628 mr",
          "exp_local": "£739 mr",
          "bal_local": "-£111,3 mr",
          "exec_pct": 61.2,
          "pace_ref_pct": 58.3,
          "source_tr": "Birleşik Krallık ONS & OBR",
          "source_en": "UK ONS & Office for Budget Responsibility",
          "note_tr": "Nisan–Ekim 2026 net kamu borçlanması £111,3 mr (yalnız Ekim £17,0 mr). Enflasyona endeksli Gilt'lerin £4,2 mr'lık Ekim kupon artışı ve %5,2'lik 10Y faiz baskı yaratıyor.",
          "note_en": "Apr–Oct 2026 public sector net borrowing reached £111.3B (Oct alone £17.0B), pressured by a £4.2B index-linked gilt inflation uplift and 5.18% 10Y Gilt yields.",
          "primary_url": "https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance"
        },
        "y2025_dev_pp": -1.4,
        "y2026_dev_pp": -0.3
      },
      "sovereign": {
        "sp": "AA",
        "moodys": "Aa3",
        "fitch": "AA-",
        "outlook": "Stable",
        "rating_score": 19,
        "avg_maturity_yr": 14.1,
        "foreign_held_pct": 31.4,
        "fx_debt_pct": 0,
        "fiscal_rule_tr": "OBR Cari Bütçe Dengesi & Net Finansal Borç",
        "fiscal_rule_en": "OBR Stability Rule (Current Balance)"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "BoE: %4,00 (17 Ara toplantısı bekleniyor)",
        "last_move_en": "BoE: 4.00% (Dec 17 decision ahead)"
      },
      "waffle": {
        "social": 35,
        "health": 20,
        "education": 11,
        "defense": 6,
        "interest": 7,
        "infra": 9,
        "other": 12
      },
      "series": {
        "gdp_usd_b": [
          2891,
          2735,
          3209,
          3205,
          3440,
          3714,
          4012,
          4268,
          4489
        ],
        "gdp_growth": [
          1.4,
          -10,
          8.5,
          5,
          0.4,
          1.1,
          1.2,
          1.3,
          1.2
        ],
        "cpi": [
          1.8,
          0.9,
          2.6,
          9.1,
          7.3,
          2.5,
          3.4,
          3.3,
          2.8
        ],
        "debt_gdp": [
          84.5,
          104.4,
          103,
          97.1,
          98.3,
          99.4,
          102.1,
          102,
          102.5
        ],
        "fiscal_bal": [
          -2.4,
          -12.9,
          -7.5,
          -4.6,
          -6,
          -6,
          -5.3,
          -3.8,
          -3
        ],
        "policy_rate": [
          0.75,
          0.1,
          0.25,
          3.5,
          5.25,
          4.75,
          4,
          4,
          3.75
        ],
        "ca_gdp": [
          -2.3,
          -2.8,
          -0.8,
          -2,
          -2.5,
          -2.9,
          -3,
          -3.3,
          -3.2
        ],
        "cli": [
          99.6,
          97.5,
          101.3,
          99.4,
          99.1,
          99.8,
          100.1,
          100.3,
          100.5
        ],
        "rev_gdp": [
          35.8,
          36.3,
          37.2,
          38.5,
          38,
          37.4,
          38.2,
          39.7,
          40.6
        ],
        "exp_gdp": [
          38.1,
          49.1,
          44.7,
          43.1,
          44,
          43.4,
          43.5,
          43.5,
          43.7
        ],
        "primary_bal": [
          -0.9,
          -11.8,
          -5.4,
          -1,
          -3.7,
          -4,
          -2.7,
          -1.1,
          -0.3
        ],
        "interest_gdp": [
          1.5,
          1.1,
          2.1,
          3.6,
          2.3,
          2,
          2.6,
          2.7,
          2.7
        ]
      },
      "notes": {
        "tr": "Hizmet enflasyonundaki katılık BoE'yi %4,00 politika faizinde tutarken 10Y Gilt faizi %5,18 ile bütçe faiz yükünü artırıyor; borç/GSYH %102 bandında dengeleniyor.",
        "en": "Sticky services inflation keeps BoE at 4.00% and 10Y Gilt yields around 5.18%, elevating debt-service costs as gross debt hovers near 102% of GDP."
      },
      "stress": {
        "rollover_3y_pct": 21,
        "rate_shock_100bp_3y": 0.22,
        "fx_shock_20pct": 0,
        "score": 21,
        "tier": "low"
      }
    },
    {
      "code": "FRA",
      "group": "G7",
      "region": "Europe",
      "currency": "EUR",
      "name": {
        "tr": "Fransa",
        "en": "France"
      },
      "centralBank": {
        "tr": "ECB / Banque de France",
        "en": "ECB / Banque de France"
      },
      "pop_m": 68.7,
      "latest": {
        "gdp_usd_b": 3554,
        "gdp_growth": 0.4,
        "cpi": 2.4,
        "core_cpi": 2.3,
        "unemp": 8.4,
        "policy_rate": 2.5,
        "y10": 4.42,
        "y2": 2.9,
        "fiscal_bal": -5.3,
        "primary_bal": -2.9,
        "rev_gdp": 52.4,
        "exp_gdp": 57.7,
        "debt_gdp": 118.5,
        "interest_rev": 4.6,
        "ca_gdp": -0.7,
        "reserves_b": 428.2,
        "reer": 100.6,
        "cli": 99.6,
        "cli_mom": -0.1,
        "pmi": 50.2,
        "ind_prod": 0.5,
        "bci": 99.2,
        "cci": 98.1,
        "credit_gap": -1.4,
        "ppp_world_share": 2.12,
        "net_debt_gdp": 111.3,
        "capb_gdp": -2.5,
        "capb_2025": -2.9,
        "tax_gdp": 44.2,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 19.2,
        "r_eff": 2.86,
        "pb_star": 0.06,
        "fiscal_gap_pp": -2.96,
        "social_gdp": 24.2,
        "defense_gdp": 2.22,
        "infra_gdp": 5.8,
        "defense_src": "NATO 2026",
        "defense_usd_b": 78.9,
        "edu_health_gdp": 15,
        "rigid_share_pct": 46,
        "productive_share_pct": 36
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Calendar)",
        "y2024_act": {
          "bal": -5.8,
          "rev": 51.2,
          "exp": 57,
          "debt": 112.6
        },
        "y2025_budget": -5,
        "y2025_act": {
          "bal": -5.1,
          "rev": 52.2,
          "exp": 57.2,
          "debt": 115.5,
          "local_tr": "Eurostat/INSEE 2025: Açık -%5,1–5,4 bandında, borç %115,7 (2024'te -%5,8)",
          "local_en": "Eurostat/INSEE 2025: Deficit ~-5.1–5.4% GDP, debt 115.7% (vs -5.8% in 2024)"
        },
        "y2026_budget": -4.7,
        "y2026_est": -5.3,
        "y2027_budget": -5.2,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Ekim 2026 (Merkezi Devlet 10 Ay)",
          "period_en": "Jan–Oct 2026 (Central State 10M)",
          "rev_local": "€289 mr",
          "exp_local": "€445 mr",
          "bal_local": "-€156 mr",
          "exec_pct": 91.2,
          "pace_ref_pct": 83.3,
          "source_tr": "Fransa Maliye Bakanlığı (DGFiP) & Avrupa Komisyonu",
          "source_en": "French Treasury (DGFiP) & European Commission",
          "note_tr": "Parlamento parçalanması ilk -%4,7 hedefinin -%5,4–5,5'e revize edilmesine yol açtı. GSYH'nin %57'lik harcaması G20 rekoru; 3 kredi kuruluşu da görünümü Negatif tutuyor.",
          "note_en": "Parliamentary deadlock forced revision from an initial -4.7% goal to -5.4–5.5%. Spending at 57% of GDP leads the G20; all three rating agencies hold Negative outlooks.",
          "primary_url": "https://www.insee.fr/en/statistiques"
        },
        "y2025_dev_pp": -0.1,
        "y2026_dev_pp": -0.6
      },
      "sovereign": {
        "sp": "A+",
        "moodys": "Aa3",
        "fitch": "A+",
        "outlook": "Negative",
        "rating_score": 17,
        "avg_maturity_yr": 8.5,
        "foreign_held_pct": 52.8,
        "fx_debt_pct": 0,
        "fiscal_rule_tr": "AB EDP Sürecinde (Hedef 2029'da <%3)",
        "fiscal_rule_en": "EU EDP Procedure (Target <3% by 2029)"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "ECB Mevduat: %2,50 (17 Ara toplantısı bekleniyor)",
        "last_move_en": "ECB Deposit: 2.50% (Dec 17 decision ahead)"
      },
      "waffle": {
        "social": 42,
        "health": 16,
        "education": 10,
        "defense": 4,
        "interest": 4,
        "infra": 10,
        "other": 14
      },
      "series": {
        "gdp_usd_b": [
          2723,
          2646,
          2968,
          2797,
          3065,
          3178,
          3383,
          3554,
          3649
        ],
        "gdp_growth": [
          2.1,
          -7.6,
          6.8,
          2.8,
          1.8,
          1.4,
          0.9,
          0.4,
          0.7
        ],
        "cpi": [
          1.3,
          0.5,
          2.1,
          5.9,
          5.7,
          2.3,
          0.9,
          2.4,
          2.2
        ],
        "debt_gdp": [
          98.2,
          114.9,
          112.8,
          111.4,
          109.5,
          112.6,
          115.5,
          118.5,
          120.4
        ],
        "fiscal_bal": [
          -2.4,
          -8.9,
          -6.6,
          -4.7,
          -5.4,
          -5.8,
          -5.1,
          -5.3,
          -5.2
        ],
        "policy_rate": [
          -0.5,
          -0.5,
          -0.5,
          2,
          4,
          3,
          2.5,
          2.5,
          2.5
        ],
        "ca_gdp": [
          0.6,
          -2.1,
          0.3,
          -1.4,
          -0.9,
          -0.3,
          -0.4,
          -0.7,
          -0.2
        ],
        "cli": [
          99.9,
          98,
          101.2,
          99.6,
          99.4,
          99.7,
          99.7,
          99.6,
          99.8
        ],
        "rev_gdp": [
          53,
          52.8,
          52.9,
          53.7,
          51.3,
          51.2,
          52.2,
          52.4,
          52.5
        ],
        "exp_gdp": [
          55.3,
          61.7,
          59.5,
          58.4,
          56.8,
          57,
          57.2,
          57.7,
          57.7
        ],
        "primary_bal": [
          -0.9,
          -7.7,
          -5.2,
          -2.9,
          -3.7,
          -3.9,
          -3,
          -2.9,
          -2.5
        ],
        "interest_gdp": [
          1.5,
          1.2,
          1.4,
          1.8,
          1.7,
          1.9,
          2.1,
          2.4,
          2.7
        ]
      },
      "notes": {
        "tr": "GSYH'nin %57'sine ulaşan kamu harcama oranı G20'nin en yükseği. %5,4'lük açık ve siyasi bütçe belirsizliği OAT–Bund 10Y makasını 130 baz puana açmış durumda.",
        "en": "Public spending at 57% of GDP is the highest in the G20. Persistent 5.4% deficits and fiscal fragmentation widened the 10Y OAT–Bund spread to 130 bps."
      },
      "stress": {
        "rollover_3y_pct": 35,
        "rate_shock_100bp_3y": 0.42,
        "fx_shock_20pct": 0,
        "score": 39,
        "tier": "moderate"
      }
    },
    {
      "code": "ITA",
      "group": "G7",
      "region": "Europe",
      "currency": "EUR",
      "name": {
        "tr": "İtalya",
        "en": "Italy"
      },
      "centralBank": {
        "tr": "ECB / Banca d'Italia",
        "en": "ECB / Banca d'Italia"
      },
      "pop_m": 58.9,
      "latest": {
        "gdp_usd_b": 2702,
        "gdp_growth": 0.8,
        "cpi": 3.3,
        "core_cpi": 2.2,
        "unemp": 5.6,
        "policy_rate": 2.5,
        "y10": 4.15,
        "y2": 2.85,
        "fiscal_bal": -2.9,
        "primary_bal": 1,
        "rev_gdp": 47.8,
        "exp_gdp": 50.7,
        "debt_gdp": 137.9,
        "interest_rev": 8.2,
        "ca_gdp": 0.7,
        "reserves_b": 434,
        "reer": 101.2,
        "cli": 100.2,
        "cli_mom": 0.2,
        "pmi": 51.4,
        "ind_prod": 1.2,
        "bci": 100.1,
        "cci": 99.7,
        "credit_gap": -6.1,
        "ppp_world_share": 1.74,
        "net_debt_gdp": 128.5,
        "capb_gdp": 1,
        "capb_2025": 0.5,
        "tax_gdp": 43.1,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 22.6,
        "r_eff": 3.29,
        "pb_star": -1.11,
        "fiscal_gap_pp": 2.11,
        "social_gdp": 21.8,
        "defense_gdp": 2.1,
        "infra_gdp": 5.1,
        "defense_src": "NATO 2026",
        "defense_usd_b": 56.7,
        "edu_health_gdp": 11.2,
        "rigid_share_pct": 51,
        "productive_share_pct": 32
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Calendar)",
        "y2024_act": {
          "bal": -3.4,
          "rev": 47,
          "exp": 50.4,
          "debt": 134.7
        },
        "y2025_budget": -3.3,
        "y2025_act": {
          "bal": -3.1,
          "rev": 48.1,
          "exp": 51.2,
          "debt": 137.1,
          "local_tr": "ISTAT 2025 kesin: Superbonus revizyonuyla -%3,1 GSYH (hedef %3,0'ın 0,1p üstü); borç %136,7",
          "local_en": "ISTAT 2025 actual: -3.1% GDP after Superbonus revisions (0.1pp above 3.0% threshold); debt 136.7%"
        },
        "y2026_budget": -2.8,
        "y2026_est": -2.9,
        "y2027_budget": -2.8,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Ekim 2026 (Hazine Nakit 10 Ay)",
          "period_en": "Jan–Oct 2026 (MEF Cash 10M)",
          "rev_local": "€521 mr",
          "exp_local": "€586 mr",
          "bal_local": "-€65 mr",
          "exec_pct": 82.1,
          "pace_ref_pct": 83.3,
          "source_tr": "ISTAT & İtalya Ekonomi Bakanlığı (MEF)",
          "source_en": "ISTAT & Ministry of Economy and Finance (MEF)",
          "note_tr": "2025'te -%3,1 ile EDP eşiğini kıl payı kaçıran İtalya, +%1,1 faiz dışı fazla disipliniyle 2026'da -%2,9'a inerek EDP'den çıkış yolunda; 10Y BTP Fransa OAT'ının altına geriledi.",
          "note_en": "After narrowly missing 3.0% in 2025 (-3.1%), Italy's +1.1% primary surplus brings 2026 to -2.9% toward an EDP exit; 10Y BTP yields now trade below French OATs.",
          "primary_url": "https://www.istat.it/en/economy/"
        },
        "y2025_dev_pp": 0.2,
        "y2026_dev_pp": -0.1
      },
      "sovereign": {
        "sp": "BBB+",
        "moodys": "Baa2",
        "fitch": "BBB+",
        "outlook": "Positive",
        "rating_score": 14,
        "avg_maturity_yr": 7,
        "foreign_held_pct": 28.5,
        "fx_debt_pct": 0,
        "fiscal_rule_tr": "AB EDP (2026'da <%3 ile Çıkış Yolunda)",
        "fiscal_rule_en": "EU EDP (On Track to Exit <3% in 2026)"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "ECB Mevduat: %2,50 (17 Ara toplantısı bekleniyor)",
        "last_move_en": "ECB Deposit: 2.50% (Dec 17 decision ahead)"
      },
      "waffle": {
        "social": 43,
        "health": 14,
        "education": 8,
        "defense": 3,
        "interest": 8,
        "infra": 10,
        "other": 14
      },
      "series": {
        "gdp_usd_b": [
          2020,
          1906,
          2181,
          2106,
          2318,
          2383,
          2550,
          2702,
          2772
        ],
        "gdp_growth": [
          0.4,
          -8.9,
          8.9,
          4.8,
          0.9,
          0.8,
          0.5,
          0.8,
          0.6
        ],
        "cpi": [
          0.7,
          -0.2,
          2,
          8.7,
          5.9,
          1.1,
          1.6,
          3.3,
          2.8
        ],
        "debt_gdp": [
          133.9,
          154.4,
          145.8,
          138.4,
          133.9,
          134.7,
          137.1,
          137.9,
          137.6
        ],
        "fiscal_bal": [
          -1.4,
          -9.4,
          -8.9,
          -8.1,
          -7.1,
          -3.4,
          -3.1,
          -2.9,
          -2.8
        ],
        "policy_rate": [
          -0.5,
          -0.5,
          -0.5,
          2,
          4,
          3,
          2.5,
          2.5,
          2.5
        ],
        "ca_gdp": [
          3.2,
          3.8,
          2,
          -1.8,
          0.2,
          1.1,
          1.1,
          0.7,
          1.2
        ],
        "cli": [
          99.6,
          97.8,
          101.5,
          99.6,
          99.3,
          99.8,
          100,
          100.2,
          100.4
        ],
        "rev_gdp": [
          47,
          47.4,
          47.2,
          46.8,
          46.5,
          47,
          48.1,
          47.8,
          47.9
        ],
        "exp_gdp": [
          48.4,
          56.8,
          56,
          54.9,
          53.6,
          50.4,
          51.2,
          50.7,
          50.7
        ],
        "primary_bal": [
          1.7,
          -6.1,
          -5.6,
          -4.2,
          -3.7,
          0.3,
          0.5,
          1,
          1.2
        ],
        "interest_gdp": [
          3.1,
          3.3,
          3.3,
          3.9,
          3.4,
          3.7,
          3.6,
          3.9,
          4
        ]
      },
      "notes": {
        "tr": "Bütçe açığının %3'ün altına çekilmesi ve +%1,1 faiz dışı fazla verilmesiyle BTP faizleri Fransa'nın altına geriledi; ancak %137,9'luk borç stoku r − g hassasiyetini yüksek tutuyor.",
        "en": "Bringing the deficit below 3% with a +1.1% primary surplus pushed 10Y BTP yields below France, though 137.9% debt/GDP maintains high sensitivity to r − g dynamics."
      },
      "stress": {
        "rollover_3y_pct": 43,
        "rate_shock_100bp_3y": 0.59,
        "fx_shock_20pct": 0,
        "score": 49,
        "tier": "elevated"
      }
    },
    {
      "code": "CAN",
      "group": "G7",
      "region": "Americas",
      "currency": "CAD",
      "name": {
        "tr": "Kanada",
        "en": "Canada"
      },
      "centralBank": {
        "tr": "Kanada Merkez Bankası (BoC)",
        "en": "Bank of Canada (BoC)"
      },
      "pop_m": 41.7,
      "latest": {
        "gdp_usd_b": 2490,
        "gdp_growth": 1.1,
        "cpi": 2.8,
        "core_cpi": 2.4,
        "unemp": 6.5,
        "policy_rate": 2.75,
        "y10": 3.62,
        "y2": 3.05,
        "fiscal_bal": -2.5,
        "primary_bal": -2.5,
        "rev_gdp": 42.1,
        "exp_gdp": 44.6,
        "debt_gdp": 115.6,
        "interest_rev": 0.2,
        "ca_gdp": -0.1,
        "reserves_b": 125.6,
        "reer": 96.4,
        "cli": 99.9,
        "cli_mom": 0,
        "pmi": 50.1,
        "ind_prod": 0.8,
        "bci": 99.6,
        "cci": 98.9,
        "credit_gap": -2.6,
        "ppp_world_share": 1.3,
        "net_debt_gdp": 9.3,
        "capb_gdp": -2.2,
        "capb_2025": -1.5,
        "tax_gdp": 33.8,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 20.6,
        "r_eff": 1.32,
        "pb_star": -2.9,
        "fiscal_gap_pp": 0.4,
        "social_gdp": 11.6,
        "defense_gdp": 1.95,
        "infra_gdp": 4.9,
        "defense_src": "NATO 2026",
        "defense_usd_b": 48.6,
        "edu_health_gdp": 15.2,
        "rigid_share_pct": 31,
        "productive_share_pct": 45
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Nis – 31 Mar (FY25-26 / FY26-27)",
        "fiscal_year_en": "Apr 1 – Mar 31 (FY25-26 / FY26-27)",
        "y2024_act": {
          "bal": -2.1,
          "rev": 42.2,
          "exp": 44.3,
          "debt": 110
        },
        "y2025_budget": -1.8,
        "y2025_act": {
          "bal": -1.7,
          "rev": 42.3,
          "exp": 44,
          "debt": 113.6,
          "local_tr": "Federal AFR FY25-26 kesin: -$39,3 mr CAD (~%1,3 GSYH); eyaletler dahil IMF -%2,3",
          "local_en": "Federal AFR FY25-26 final: -$39.3B CAD (~1.3% GDP); general govt incl. provinces -2.3%"
        },
        "y2026_budget": -2.1,
        "y2026_est": -2.5,
        "y2027_budget": -2.4,
        "ytd": {
          "status": "ytd",
          "period_tr": "Nis–Eyl 2026 (Fiscal Monitor 6 Ay)",
          "period_en": "Apr–Sep 2026 (Fiscal Monitor 6M)",
          "rev_local": "C$242 mr",
          "exp_local": "C$265 mr",
          "bal_local": "-C$23,1 mr",
          "exec_pct": 51.8,
          "pace_ref_pct": 50,
          "source_tr": "Kanada Maliye Bakanlığı (Fiscal Monitor / AFR)",
          "source_en": "Department of Finance Canada (Fiscal Monitor)",
          "note_tr": "FY25-26 federal açığı yıl sonu düzeltmeleriyle C$39,3 milyarda kapandı. FY26-27'de ticaret gerilimleri ve eyalet harcamaları genel devlet açığını -%2,5'e taşıyor; net borç brüt borcun çok altında.",
          "note_en": "FY25-26 federal operating deficit closed at C$39.3B. Trade frictions and provincial deficits nudge FY26-27 general government balance to -2.5%, though net debt stays far below gross.",
          "primary_url": "https://www.canada.ca/en/department-finance/services/publications/fiscal-monitor.html"
        },
        "y2025_dev_pp": 0.1,
        "y2026_dev_pp": -0.4
      },
      "sovereign": {
        "sp": "AAA",
        "moodys": "Aaa",
        "fitch": "AA+",
        "outlook": "Stable",
        "rating_score": 21,
        "avg_maturity_yr": 6.4,
        "foreign_held_pct": 26.8,
        "fx_debt_pct": 1.5,
        "fiscal_rule_tr": "Federal Açık/GSYH Çıpası (<%1,5 Federal)",
        "fiscal_rule_en": "Federal Deficit Anchor (<1.5% Federal GDP)"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "9 Ara 2026: +25 bp artışla %2,75",
        "last_move_en": "Dec 9, 2026: +25 bps hike to 2.75%"
      },
      "waffle": {
        "social": 26,
        "health": 21,
        "education": 13,
        "defense": 4,
        "interest": 5,
        "infra": 11,
        "other": 20
      },
      "series": {
        "gdp_usd_b": [
          1744,
          1656,
          2022,
          2201,
          2197,
          2270,
          2321,
          2490,
          2625
        ],
        "gdp_growth": [
          1.9,
          -5,
          6,
          4.7,
          2,
          2,
          1.9,
          1.1,
          1.7
        ],
        "cpi": [
          1.9,
          0.7,
          3.4,
          6.8,
          3.9,
          2.4,
          2.1,
          2.8,
          2.4
        ],
        "debt_gdp": [
          90.1,
          118.1,
          112.6,
          103.5,
          105.1,
          110,
          113.6,
          115.6,
          113.4
        ],
        "fiscal_bal": [
          0,
          -10.9,
          -3.1,
          0.6,
          -0.2,
          -2.1,
          -1.7,
          -2.5,
          -2.4
        ],
        "policy_rate": [
          1.75,
          0.25,
          0.25,
          4.25,
          5,
          3.25,
          2.75,
          2.75,
          2.5
        ],
        "ca_gdp": [
          -2,
          -2,
          0,
          -0.5,
          -0.7,
          -0.5,
          -0.9,
          -0.1,
          -0.2
        ],
        "cli": [
          99.6,
          98.2,
          101,
          99.5,
          99.2,
          99.6,
          99.9,
          99.9,
          100.2
        ],
        "rev_gdp": [
          40.6,
          41.4,
          42.4,
          41,
          41.6,
          42.2,
          42.3,
          42.1,
          41.9
        ],
        "exp_gdp": [
          40.6,
          52.4,
          45.5,
          40.4,
          41.8,
          44.3,
          44,
          44.6,
          44.3
        ],
        "primary_bal": [
          0.1,
          -10.4,
          -3.7,
          0.2,
          0,
          -2.1,
          -1.9,
          -2.5,
          -2.3
        ],
        "interest_gdp": [
          0.1,
          0.5,
          0.1,
          0.1,
          0.2,
          0.1,
          0.1,
          0.1,
          0.1
        ]
      },
      "notes": {
        "tr": "IMF brüt borç verisi eyaletleri ve sosyal güvenlik karşılıklarını içerir (net borç çok daha düşüktür). ABD ticaret gerilimleri imalat PMI'ını 50 sınırında tutuyor.",
        "en": "IMF gross debt includes provincial liabilities and pension accounts (net debt is substantially lower). Cross-border trade frictions keep manufacturing PMI right near 50."
      },
      "stress": {
        "rollover_3y_pct": 47,
        "rate_shock_100bp_3y": 0.54,
        "fx_shock_20pct": 0.35,
        "score": 46,
        "tier": "elevated"
      }
    },
    {
      "code": "BRA",
      "group": "EM",
      "region": "Americas",
      "currency": "BRL",
      "name": {
        "tr": "Brezilya",
        "en": "Brazil"
      },
      "centralBank": {
        "tr": "Brezilya Merkez Bankası (BCB)",
        "en": "Central Bank of Brazil (BCB)"
      },
      "pop_m": 212.8,
      "latest": {
        "gdp_usd_b": 2655,
        "gdp_growth": 2.2,
        "cpi": 4.4,
        "core_cpi": 4.5,
        "unemp": 6.2,
        "policy_rate": 13.75,
        "y10": 13.8,
        "y2": 13.45,
        "fiscal_bal": -8.1,
        "primary_bal": -0.3,
        "rev_gdp": 40.5,
        "exp_gdp": 48.7,
        "debt_gdp": 97,
        "interest_rev": 19.3,
        "ca_gdp": -2.4,
        "reserves_b": 358.5,
        "reer": 93.2,
        "cli": 99.7,
        "cli_mom": -0.2,
        "pmi": 50.8,
        "ind_prod": 1.6,
        "bci": 99.4,
        "cci": 99.1,
        "credit_gap": 1.9,
        "ppp_world_share": 2.35,
        "net_debt_gdp": 68,
        "capb_gdp": -0.5,
        "capb_2025": -0.4,
        "tax_gdp": 32.4,
        "tax_src": "IMF GFS / Receita Federal",
        "gfn_gdp": 31.8,
        "r_eff": 10.06,
        "pb_star": 3.06,
        "fiscal_gap_pp": -3.36,
        "social_gdp": 18,
        "defense_gdp": 1.1,
        "infra_gdp": 3.9,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 29.2,
        "edu_health_gdp": 11.7,
        "rigid_share_pct": 53,
        "productive_share_pct": 32
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Calendar)",
        "y2024_act": {
          "bal": -6.3,
          "rev": 39.4,
          "exp": 45.7,
          "debt": 87
        },
        "y2025_budget": -6.8,
        "y2025_act": {
          "bal": -7.4,
          "rev": 39.5,
          "exp": 46.9,
          "debt": 93.3,
          "local_tr": "BCB 2025 kesin: Faiz dışı açık -R$55,0 mr (-%0,43), faiz R$1.007,6 mr (%7,91), nominal açık -R$1.062,6 mr (-%8,34)",
          "local_en": "BCB 2025 actual: Primary deficit -R$55.0B (-0.43%), interest R$1,007.6B (7.91%), nominal deficit -R$1,062.6B (-8.34%)"
        },
        "y2026_budget": -7.2,
        "y2026_est": -8.1,
        "y2027_budget": -7.7,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Ekim 2026 (BCB/STN 10 Ay)",
          "period_en": "Jan–Oct 2026 (BCB/STN 10M)",
          "rev_local": "R$2,19 tr",
          "exp_local": "R$2,26 tr (f.dışı)",
          "bal_local": "-R$918 mr (nom.)",
          "exec_pct": 89.4,
          "pace_ref_pct": 83.3,
          "source_tr": "Brezilya Merkez Bankası (BCB) & Ulusal Hazine (STN)",
          "source_en": "Central Bank of Brazil (BCB) & Treasury (STN)",
          "note_tr": "Merkezi hükümet faiz dışı açığı ~R$89,3 mr (-%0,7) patikasında; ancak %14,0 Selic nedeniyle yıllık faiz faturası 1 trilyon realin (~%8 GSYH) üstünde kalarak IMF brüt borcunu %97'ye itiyor.",
          "note_en": "Central primary deficit tracks ~R$89.3B (-0.7% GDP), yet 14.0% Selic keeps annual nominal interest above R$1T (~8% GDP), pushing IMF gross debt toward 97% of GDP.",
          "primary_url": "https://www.bcb.gov.br/en/statistics"
        },
        "y2025_dev_pp": -0.6,
        "y2026_dev_pp": -0.9
      },
      "sovereign": {
        "sp": "BB",
        "moodys": "Ba2",
        "fitch": "BB",
        "outlook": "Stable",
        "rating_score": 10,
        "avg_maturity_yr": 4.1,
        "foreign_held_pct": 9.8,
        "fx_debt_pct": 4.2,
        "fiscal_rule_tr": "Yeni Mali Çerçeve (Arcabouço — %0 ±0,25p pb)",
        "fiscal_rule_en": "Fiscal Framework (Arcabouço — 0% ±0.25pp pb)"
      },
      "monetary": {
        "cpi_target": 3,
        "last_move_tr": "9 Ara 2026: Selic %13,75'te sabit",
        "last_move_en": "Dec 9, 2026: Selic held at 13.75%"
      },
      "waffle": {
        "social": 37,
        "health": 12,
        "education": 12,
        "defense": 3,
        "interest": 16,
        "infra": 8,
        "other": 12
      },
      "series": {
        "gdp_usd_b": [
          1873,
          1476,
          1671,
          1952,
          2191,
          2186,
          2280,
          2655,
          2796
        ],
        "gdp_growth": [
          1.2,
          -3.3,
          4.8,
          3,
          3.2,
          3.4,
          2.3,
          2.2,
          1.9
        ],
        "cpi": [
          3.7,
          3.2,
          8.3,
          9.3,
          4.6,
          4.4,
          5,
          4.4,
          4.1
        ],
        "debt_gdp": [
          87.1,
          96,
          88.9,
          83.9,
          84,
          87,
          93.3,
          97,
          99.3
        ],
        "fiscal_bal": [
          -4.9,
          -11.6,
          -2.6,
          -4,
          -7.7,
          -6.3,
          -7.4,
          -8.1,
          -7.7
        ],
        "policy_rate": [
          4.5,
          2,
          9.25,
          13.75,
          11.75,
          12.25,
          14.25,
          13.75,
          12.5
        ],
        "ca_gdp": [
          -3.4,
          -1.6,
          -2.4,
          -2.1,
          -1.2,
          -3,
          -2.9,
          -2.4,
          -2
        ],
        "cli": [
          99.7,
          98.6,
          100.7,
          99.5,
          99.8,
          100.2,
          99.9,
          99.7,
          99.9
        ],
        "rev_gdp": [
          38.2,
          34.5,
          37.7,
          39.5,
          37.6,
          39.4,
          39.5,
          40.5,
          40.4
        ],
        "exp_gdp": [
          43,
          46.2,
          40.4,
          43.5,
          45.3,
          45.7,
          46.9,
          48.7,
          48.1
        ],
        "primary_bal": [
          -0.1,
          -7.5,
          2,
          1.3,
          -2.2,
          -0.3,
          -0.1,
          -0.3,
          -0.1
        ],
        "interest_gdp": [
          4.8,
          4.1,
          4.6,
          5.3,
          5.5,
          6,
          7.3,
          7.8,
          7.6
        ]
      },
      "notes": {
        "tr": "%9,7'lik reel politika faizi G20'nin en sıkı duruşlarından biri. Faiz dışı denge sıfıra yakın olsa da yüksek faiz faturası (GSYH'nin %7,7'si) toplam açığı -%8,1'de ve borcu %97'de tutuyor.",
        "en": "A 9.7% ex-post real Selic rate is among the tightest in the G20. Near-balanced primary accounts are overwhelmed by a massive interest bill (~7.7% of GDP), keeping debt rising toward 97%."
      },
      "stress": {
        "rollover_3y_pct": 73,
        "rate_shock_100bp_3y": 0.71,
        "fx_shock_20pct": 0.81,
        "score": 68,
        "tier": "high"
      }
    },
    {
      "code": "KOR",
      "group": "ADV",
      "region": "Asia-Pacific",
      "currency": "KRW",
      "name": {
        "tr": "Güney Kore",
        "en": "South Korea"
      },
      "centralBank": {
        "tr": "Kore Merkez Bankası (BoK)",
        "en": "Bank of Korea (BoK)"
      },
      "pop_m": 51.7,
      "latest": {
        "gdp_usd_b": 2246,
        "gdp_growth": 3.3,
        "cpi": 2.7,
        "core_cpi": 2.1,
        "unemp": 2.8,
        "policy_rate": 3.25,
        "y10": 3.68,
        "y2": 3.3,
        "fiscal_bal": -1.3,
        "primary_bal": -1,
        "rev_gdp": 34.2,
        "exp_gdp": 35.5,
        "debt_gdp": 47.3,
        "interest_rev": 0.9,
        "ca_gdp": 18.8,
        "reserves_b": 436.6,
        "reer": 94.1,
        "cli": 101.2,
        "cli_mom": 0.5,
        "pmi": 52.9,
        "ind_prod": 5.8,
        "bci": 101.3,
        "cci": 100.5,
        "credit_gap": 0.8,
        "ppp_world_share": 1.62,
        "net_debt_gdp": 7,
        "capb_gdp": -1.3,
        "capb_2025": -1.7,
        "tax_gdp": 26.2,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 5,
        "r_eff": 1.7,
        "pb_star": -1.96,
        "fiscal_gap_pp": 0.96,
        "social_gdp": 9.9,
        "defense_gdp": 2.6,
        "infra_gdp": 5.3,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 58.4,
        "edu_health_gdp": 11.4,
        "rigid_share_pct": 32,
        "productive_share_pct": 47
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Calendar)",
        "y2024_act": {
          "bal": -2.6,
          "rev": 32,
          "exp": 34.6,
          "debt": 49.6
        },
        "y2025_budget": -1.8,
        "y2025_act": {
          "bal": -2.3,
          "rev": 33.6,
          "exp": 35.9,
          "debt": 52.4,
          "local_tr": "Yönetilen mali açık planı 73,9 tr KRW; güçlü yarı iletken kurumlar vergisiyle IMF konsolide -%1,4",
          "local_en": "Managed deficit plan KRW 73.9T; strong chip corporate taxes held IMF consolidated deficit to -1.4%"
        },
        "y2026_budget": -2.2,
        "y2026_est": -1.3,
        "y2027_budget": 1.4,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Ekim 2026 (MOEF 10 Ay)",
          "period_en": "Jan–Oct 2026 (MOEF 10M)",
          "rev_local": "514 tr KRW",
          "exp_local": "528 tr KRW",
          "bal_local": "-14,2 tr KRW",
          "exec_pct": 48.2,
          "pace_ref_pct": 83.3,
          "source_tr": "Kore Ekonomi ve Maliye Bakanlığı (MOEF)",
          "source_en": "Ministry of Economy and Finance (MOEF)",
          "note_tr": "2026 bütçesi 109 tr KRW yönetilen açık hedeflese de yapay zekâ bellek (HBM) kaynaklı kurumlar vergisi sıçraması Ekim itibarıyla kümülatif açığı 14,2 tr KRW'ye daralttı.",
          "note_en": "Despite a budgeted KRW 109T managed deficit, a surge in semiconductor corporate tax collections narrowed the cumulative Jan–Oct deficit sharply to KRW 14.2T.",
          "primary_url": "https://english.moef.go.kr/"
        },
        "y2025_dev_pp": -0.5,
        "y2026_dev_pp": 0.9
      },
      "sovereign": {
        "sp": "AA",
        "moodys": "Aa2",
        "fitch": "AA-",
        "outlook": "Stable",
        "rating_score": 19,
        "avg_maturity_yr": 12.8,
        "foreign_held_pct": 21.4,
        "fx_debt_pct": 1.1,
        "fiscal_rule_tr": "Yönetilen Açık <%3 Mali Kural Tasarısı",
        "fiscal_rule_en": "Managed Fiscal Balance <3% Rule"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "BoK: +25 bp ile %3,25 (2026'da 3. artış)",
        "last_move_en": "BoK: +25 bps to 3.25% (3rd hike of 2026)"
      },
      "waffle": {
        "social": 28,
        "health": 17,
        "education": 15,
        "defense": 9,
        "interest": 4,
        "infra": 15,
        "other": 12
      },
      "series": {
        "gdp_usd_b": [
          1751,
          1744,
          1944,
          1803,
          1844,
          1881,
          1882,
          2246,
          2539
        ],
        "gdp_growth": [
          2.3,
          -0.7,
          4.7,
          2.9,
          1.5,
          2.2,
          1.1,
          3.3,
          2.8
        ],
        "cpi": [
          0.4,
          0.5,
          2.5,
          5.1,
          3.6,
          2.3,
          2.1,
          2.7,
          2.3
        ],
        "debt_gdp": [
          39.7,
          45.9,
          48,
          49.7,
          50.6,
          49.6,
          52.4,
          47.3,
          46.2
        ],
        "fiscal_bal": [
          0.8,
          -2.5,
          -0.3,
          0.1,
          -1.2,
          -2.6,
          -2.3,
          -1.3,
          1.4
        ],
        "policy_rate": [
          1.25,
          0.5,
          1,
          3.25,
          3.5,
          3,
          3,
          3.25,
          3
        ],
        "ca_gdp": [
          3.4,
          4.4,
          4.3,
          1.3,
          1.8,
          5.3,
          6.5,
          18.8,
          16.1
        ],
        "cli": [
          99.4,
          99.2,
          100.9,
          98.9,
          99.1,
          100.1,
          100.7,
          101.2,
          101.3
        ],
        "rev_gdp": [
          32.1,
          32.3,
          34.4,
          36.2,
          33.9,
          32,
          33.6,
          34.2,
          37
        ],
        "exp_gdp": [
          31.3,
          34.9,
          34.7,
          36.1,
          35.1,
          34.6,
          35.9,
          35.5,
          35.7
        ],
        "primary_bal": [
          0.9,
          -2.3,
          -0.1,
          0.4,
          -1,
          -2.3,
          -2,
          -1,
          1.6
        ],
        "interest_gdp": [
          0.1,
          0.2,
          0.2,
          0.3,
          0.2,
          0.3,
          0.3,
          0.3,
          0.2
        ]
      },
      "notes": {
        "tr": "Yapay zekâ bellek (HBM) ve yarı iletken ihracat döngüsü sanayi üretimini (+%5,8) ve cari fazlayı güçlü taşıyor. Düşük kamu borcu (%47,3) ve dar bütçe açığı mali tamponu koruyor.",
        "en": "AI memory (HBM) and semiconductor exports drive strong industrial output (+5.8%) and a wide current account surplus, backed by disciplined public debt (47.3% of GDP)."
      },
      "stress": {
        "rollover_3y_pct": 23,
        "rate_shock_100bp_3y": 0.11,
        "fx_shock_20pct": 0.1,
        "score": 11,
        "tier": "low"
      }
    },
    {
      "code": "MEX",
      "group": "EM",
      "region": "Americas",
      "currency": "MXN",
      "name": {
        "tr": "Meksika",
        "en": "Mexico"
      },
      "centralBank": {
        "tr": "Meksika Merkez Bankası (Banxico)",
        "en": "Bank of Mexico (Banxico)"
      },
      "pop_m": 131.9,
      "latest": {
        "gdp_usd_b": 2176,
        "gdp_growth": 1.5,
        "cpi": 3.8,
        "core_cpi": 3.9,
        "unemp": 2.8,
        "policy_rate": 6.25,
        "y10": 9.22,
        "y2": 8.4,
        "fiscal_bal": -4.2,
        "primary_bal": 1.7,
        "rev_gdp": 24.9,
        "exp_gdp": 29.1,
        "debt_gdp": 62.1,
        "interest_rev": 23.7,
        "ca_gdp": -0.3,
        "reserves_b": 256.2,
        "reer": 114.6,
        "cli": 99.2,
        "cli_mom": -0.4,
        "pmi": 49.4,
        "ind_prod": -0.4,
        "bci": 98.9,
        "cci": 99.8,
        "credit_gap": -0.8,
        "ppp_world_share": 1.6,
        "net_debt_gdp": 53.6,
        "capb_gdp": 1.8,
        "capb_2025": 1.4,
        "tax_gdp": 19,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 11.9,
        "r_eff": 9.4,
        "pb_star": 2.38,
        "fiscal_gap_pp": -0.68,
        "social_gdp": 7.6,
        "defense_gdp": 0.7,
        "infra_gdp": 4.4,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 15.2,
        "edu_health_gdp": 7.9,
        "rigid_share_pct": 40,
        "productive_share_pct": 42
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Calendar)",
        "y2024_act": {
          "bal": -5.8,
          "rev": 24.9,
          "exp": 30.7,
          "debt": 59
        },
        "y2025_budget": -3.9,
        "y2025_act": {
          "bal": -4.9,
          "rev": 25,
          "exp": 29.8,
          "debt": 61.7,
          "local_tr": "SHCP 2025 kesin: RFSP açığı ~1,1 tr MXN (-%4,3–4,4 GSYH), seçim sonrası daralma",
          "local_en": "SHCP 2025 actual: PSBR deficit ~MXN 1.1T (-4.3–4.4% GDP), post-election tightening"
        },
        "y2026_budget": -4.1,
        "y2026_est": -4.2,
        "y2027_budget": -3.9,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Eylül 2026 (SHCP 9 Ay)",
          "period_en": "Jan–Sep 2026 (SHCP 9M)",
          "rev_local": "6,02 tr MXN",
          "exp_local": "6,99 tr MXN",
          "bal_local": "-969 mr MXN",
          "exec_pct": 84.3,
          "pace_ref_pct": 75,
          "source_tr": "Meksika Maliye Bakanlığı (SHCP)",
          "source_en": "Ministry of Finance & Public Credit (SHCP)",
          "note_tr": "2024'teki -%5,9'luk zirvenin ardından konsolidasyon sürüyor; ilk 9 ayda kamu açığı 969 milyar MXN ile -%4,1 hedefine yakın (-%4,2) ilerliyor. Pemex transferleri ve faiz risk unsuru.",
          "note_en": "Consolidation continues from 2024's -5.9% peak; 9M deficit of MXN 969B tracks closely to the -4.1% budget package (-4.2% est.), though Pemex support and debt costs linger.",
          "primary_url": "https://www.finanzaspublicas.hacienda.gob.mx/"
        },
        "y2025_dev_pp": -1,
        "y2026_dev_pp": -0.1
      },
      "sovereign": {
        "sp": "BBB",
        "moodys": "Baa2",
        "fitch": "BBB-",
        "outlook": "Stable",
        "rating_score": 13,
        "avg_maturity_yr": 8.1,
        "foreign_held_pct": 15.6,
        "fx_debt_pct": 17.8,
        "fiscal_rule_tr": "Bütçe Sorumluluğu Yasası (RFSP Konsolidasyon)",
        "fiscal_rule_en": "Fiscal Responsibility Law (PSBR Glide Path)"
      },
      "monetary": {
        "cpi_target": 3,
        "last_move_tr": "Banxico: %6,25 (Kasım'da -25 bp indirim)",
        "last_move_en": "Banxico: 6.25% (Nov -25 bps cut)"
      },
      "waffle": {
        "social": 26,
        "health": 12,
        "education": 15,
        "defense": 4,
        "interest": 14,
        "infra": 15,
        "other": 14
      },
      "series": {
        "gdp_usd_b": [
          1304,
          1121,
          1317,
          1467,
          1795,
          1835,
          1835,
          2176,
          2315
        ],
        "gdp_growth": [
          -0.4,
          -8.4,
          6,
          3.7,
          3.1,
          1.5,
          0.5,
          1.5,
          1.8
        ],
        "cpi": [
          3.6,
          3.4,
          5.7,
          7.9,
          5.5,
          4.7,
          3.8,
          3.8,
          3.6
        ],
        "debt_gdp": [
          51.9,
          58.5,
          56.7,
          53.8,
          52.8,
          59,
          61.7,
          62.1,
          62.9
        ],
        "fiscal_bal": [
          -2.3,
          -4.3,
          -3.8,
          -4.3,
          -4.3,
          -5.8,
          -4.9,
          -4.2,
          -3.9
        ],
        "policy_rate": [
          7.25,
          4.25,
          5.5,
          10.5,
          11.25,
          10,
          7.5,
          6.25,
          5.75
        ],
        "ca_gdp": [
          -0.3,
          2.4,
          -0.3,
          -1,
          -0.6,
          -0.9,
          -0.5,
          -0.3,
          -0.5
        ],
        "cli": [
          99.6,
          98.4,
          100.6,
          100.1,
          100.5,
          100,
          99.6,
          99.2,
          99.5
        ],
        "rev_gdp": [
          23,
          23.5,
          22.9,
          24.2,
          24.3,
          24.9,
          25,
          24.9,
          25
        ],
        "exp_gdp": [
          25.3,
          27.8,
          26.7,
          28.5,
          28.6,
          30.7,
          29.8,
          29.1,
          28.8
        ],
        "primary_bal": [
          2.1,
          0.1,
          0.6,
          0.7,
          1.5,
          0.2,
          1.2,
          1.7,
          1.8
        ],
        "interest_gdp": [
          4.4,
          4.4,
          4.4,
          5,
          5.8,
          6,
          6.1,
          5.9,
          5.7
        ]
      },
      "notes": {
        "tr": "ABD ile ticaret/tarife belirsizlikleri imalat PMI'ını 50'nin hafif altına (49,4) ve CLI ivmesini negatife çekti. Mali konsolidasyon süreciyle açık -%5,9'dan -%4,2'ye indiriliyor.",
        "en": "US trade and tariff frictions weighed on manufacturing PMI (49.4) and CLI momentum. Ongoing fiscal consolidation is narrowing the deficit from 2024 highs toward 4.2%."
      },
      "stress": {
        "rollover_3y_pct": 37,
        "rate_shock_100bp_3y": 0.23,
        "fx_shock_20pct": 2.21,
        "score": 32,
        "tier": "moderate"
      }
    },
    {
      "code": "AUS",
      "group": "ADV",
      "region": "Asia-Pacific",
      "currency": "AUD",
      "name": {
        "tr": "Avustralya",
        "en": "Australia"
      },
      "centralBank": {
        "tr": "Avustralya Merkez Bankası (RBA)",
        "en": "Reserve Bank of Australia (RBA)"
      },
      "pop_m": 27.6,
      "latest": {
        "gdp_usd_b": 2111,
        "gdp_growth": 1.9,
        "cpi": 3.9,
        "core_cpi": 3.2,
        "unemp": 4.4,
        "policy_rate": 4.85,
        "y10": 4.7,
        "y2": 4.48,
        "fiscal_bal": -3.2,
        "primary_bal": -2.2,
        "rev_gdp": 36.6,
        "exp_gdp": 39.8,
        "debt_gdp": 52.6,
        "interest_rev": 2.7,
        "ca_gdp": -3.1,
        "reserves_b": 72.6,
        "reer": 101.8,
        "cli": 100.2,
        "cli_mom": 0.1,
        "pmi": 51.5,
        "ind_prod": 1.7,
        "bci": 100.1,
        "cci": 98.7,
        "credit_gap": -1.1,
        "ppp_world_share": 0.94,
        "net_debt_gdp": 34,
        "capb_gdp": -2.3,
        "capb_2025": -2,
        "tax_gdp": 29.1,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 11.1,
        "r_eff": 2.88,
        "pb_star": -1.49,
        "fiscal_gap_pp": -0.71,
        "social_gdp": 11.1,
        "defense_gdp": 2.05,
        "infra_gdp": 5.2,
        "defense_src": "AU Defence Budget 2026",
        "defense_usd_b": 43.3,
        "edu_health_gdp": 13.9,
        "rigid_share_pct": 32,
        "productive_share_pct": 48
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Tem – 30 Haz (FY25-26 / FY26-27)",
        "fiscal_year_en": "Jul 1 – Jun 30 (FY25-26 / FY26-27)",
        "y2024_act": {
          "bal": -2.1,
          "rev": 36.7,
          "exp": 38.8,
          "debt": 50.9
        },
        "y2025_budget": -2.4,
        "y2025_act": {
          "bal": -2.9,
          "rev": 36.7,
          "exp": 39.6,
          "debt": 51.9,
          "local_tr": "Federal FBO FY25-26 kesin: -A$22,3 mr (-%0,8 GSYH); eyaletler dahil IMF -%2,3",
          "local_en": "Federal Final Budget Outcome FY25-26: -A$22.3B (-0.8% GDP); general govt incl. states -2.3%"
        },
        "y2026_budget": -2.8,
        "y2026_est": -3.2,
        "y2027_budget": -3,
        "ytd": {
          "status": "final",
          "period_tr": "FY25-26 Kesin (Tem 25–Haz 26)",
          "period_en": "FY25-26 Final (Jul 25–Jun 26)",
          "rev_local": "A$692 mr",
          "exp_local": "A$714 mr",
          "bal_local": "-A$22,3 mr (Fed.)",
          "exec_pct": 84.5,
          "pace_ref_pct": 100,
          "source_tr": "Avustralya Hazinesi (Final Budget Outcome)",
          "source_en": "Australian Treasury (Final Budget Outcome)",
          "note_tr": "Federal nakit açığı FY25-26'da A$22,3 mr (-%0,8 GSYH) ile ara dönem tahminlerinden iyi gerçekleşti; ancak eyalet altyapı açıkları genel devlet açığını -%3,0'a çıkarıyor.",
          "note_en": "Federal underlying cash deficit beat mid-year projections at -A$22.3B (-0.8% GDP), though state infrastructure deficits keep general government balance near -3.0%.",
          "primary_url": "https://budget.gov.au/"
        },
        "y2025_dev_pp": -0.5,
        "y2026_dev_pp": -0.4
      },
      "sovereign": {
        "sp": "AAA",
        "moodys": "Aaa",
        "fitch": "AAA",
        "outlook": "Stable",
        "rating_score": 21,
        "avg_maturity_yr": 6.7,
        "foreign_held_pct": 48.2,
        "fx_debt_pct": 0,
        "fiscal_rule_tr": "Bütçe Dürüstlük Yasası (Orta Vadede Denge)",
        "fiscal_rule_en": "Charter of Budget Honesty (Medium-Term Balance)"
      },
      "monetary": {
        "cpi_target": 2.5,
        "last_move_tr": "8 Ara 2026: %4,85'te sabit",
        "last_move_en": "Dec 8, 2026: Held at 4.85%"
      },
      "waffle": {
        "social": 28,
        "health": 20,
        "education": 15,
        "defense": 6,
        "interest": 4,
        "infra": 13,
        "other": 14
      },
      "series": {
        "gdp_usd_b": [
          1392,
          1367,
          1660,
          1731,
          1748,
          1799,
          1841,
          2111,
          2217
        ],
        "gdp_growth": [
          2,
          -2,
          5.4,
          4.2,
          2.1,
          1,
          2,
          1.9,
          1.6
        ],
        "cpi": [
          1.6,
          0.9,
          2.8,
          6.6,
          5.6,
          3.2,
          2.8,
          3.9,
          3.1
        ],
        "debt_gdp": [
          46.5,
          56.9,
          55.4,
          50,
          49.4,
          50.9,
          51.9,
          52.6,
          53.2
        ],
        "fiscal_bal": [
          -4.4,
          -8.7,
          -6.3,
          -2.2,
          -1.3,
          -2.1,
          -2.9,
          -3.2,
          -3
        ],
        "policy_rate": [
          0.75,
          0.1,
          0.1,
          3.1,
          4.35,
          4.35,
          4.35,
          4.85,
          4.35
        ],
        "ca_gdp": [
          -0.1,
          1.6,
          2.3,
          0.3,
          -0.4,
          -2.2,
          -2.6,
          -3.1,
          -2.7
        ],
        "cli": [
          99.6,
          99.1,
          100.9,
          100.1,
          99.6,
          99.8,
          100.1,
          100.2,
          100.4
        ],
        "rev_gdp": [
          34.4,
          35.6,
          35.3,
          35.2,
          36.2,
          36.7,
          36.7,
          36.6,
          36.3
        ],
        "exp_gdp": [
          38.7,
          44.3,
          41.7,
          37.4,
          37.5,
          38.8,
          39.6,
          39.8,
          39.3
        ],
        "primary_bal": [
          -3.5,
          -7.8,
          -5.5,
          -1.5,
          -0.6,
          -1.3,
          -1.9,
          -2.2,
          -1.9
        ],
        "interest_gdp": [
          0.9,
          0.9,
          0.8,
          0.7,
          0.7,
          0.8,
          1,
          1,
          1.1
        ]
      },
      "notes": {
        "tr": "RBA'nın %4,85'e yükselttiği politika faiziyle getiri eğrisi oldukça yatay (+22 bp). Kamu borcu %52,6 ile G7/gelişmiş akranlarının oldukça altında, ancak emtia/enerji dalgalanması cari açığı genişletti.",
        "en": "RBA's hawkish 4.85% cash rate keeps the yield curve relatively flat (+22 bps). Public debt at 52.6% remains well below advanced-economy peers despite a wider current account deficit."
      },
      "stress": {
        "rollover_3y_pct": 45,
        "rate_shock_100bp_3y": 0.24,
        "fx_shock_20pct": 0,
        "score": 22,
        "tier": "low"
      }
    },
    {
      "code": "RUS",
      "group": "EM",
      "region": "EMEA",
      "currency": "RUB",
      "name": {
        "tr": "Rusya",
        "en": "Russia"
      },
      "centralBank": {
        "tr": "Rusya Merkez Bankası (CBR)",
        "en": "Bank of Russia (CBR)"
      },
      "pop_m": 143.5,
      "latest": {
        "gdp_usd_b": 2861,
        "gdp_growth": 0.9,
        "cpi": 6.1,
        "core_cpi": 6.4,
        "unemp": 2.2,
        "policy_rate": 14,
        "y10": 17.27,
        "y2": 16.8,
        "fiscal_bal": -3.2,
        "primary_bal": -2.1,
        "rev_gdp": 36.1,
        "exp_gdp": 39.3,
        "debt_gdp": 19.3,
        "interest_rev": 3,
        "ca_gdp": 3.8,
        "reserves_b": 608.4,
        "reer": 95,
        "cli": 98.8,
        "cli_mom": -0.5,
        "pmi": 49.1,
        "ind_prod": 0.4,
        "bci": 98.4,
        "cci": 98.8,
        "credit_gap": 3.4,
        "ppp_world_share": 3.36,
        "net_debt_gdp": null,
        "capb_gdp": -2.2,
        "capb_2025": -4.3,
        "tax_gdp": 28.4,
        "tax_src": "IMF GFS / MinFin",
        "gfn_gdp": 6.4,
        "r_eff": 9.75,
        "pb_star": 0.49,
        "fiscal_gap_pp": -2.59,
        "social_gdp": 12.2,
        "defense_gdp": 7.1,
        "infra_gdp": 5.1,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 203.1,
        "edu_health_gdp": 7.5,
        "rigid_share_pct": 35,
        "productive_share_pct": 32
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Calendar)",
        "y2024_act": {
          "bal": -1.6,
          "rev": 35.1,
          "exp": 36.7,
          "debt": 14.8
        },
        "y2025_budget": -1.7,
        "y2025_act": {
          "bal": -3.9,
          "rev": 35.3,
          "exp": 39.1,
          "debt": 16.6,
          "local_tr": "MinFin 2025 kesin: Federal açık ~-%2,6 GSYH (~3,8 tr RUB); savunma harcamaları %21 payda",
          "local_en": "MinFin 2025 actual: Federal deficit ~-2.6% GDP (~RUB 3.8T); defense accounts for ~21% of outlays"
        },
        "y2026_budget": -1.6,
        "y2026_est": -3.2,
        "y2027_budget": -3.2,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Kasım 2026 (MinFin 11 Ay)",
          "period_en": "Jan–Nov 2026 (MinFin 11M)",
          "rev_local": "35,2 tr RUB",
          "exp_local": "39,9 tr RUB",
          "bal_local": "-4,72 tr RUB",
          "exec_pct": 124.5,
          "pace_ref_pct": 91.7,
          "source_tr": "Rusya Maliye Bakanlığı (MinFin) Ön Gerçekleşme",
          "source_en": "Ministry of Finance of Russia (MinFin) Prelim.",
          "note_tr": "İlk 2026 bütçe yasası 3,79 tr RUB (-%1,6 GSYH) açık planladı; ancak Ocak–Kasım açığı 4,72 tr RUB'a (-%2,0 GSYH) ulaşarak ilk hedefi aştı. Yıl sonu beklentisi ~-%2,8.",
          "note_en": "Initial 2026 law targeted RUB 3.79T (-1.6% GDP), yet Jan–Nov actuals already reached RUB 4.72T (-2.0% GDP), pushing full-year official guidance toward -2.8%.",
          "primary_url": "https://minfin.gov.ru/en/"
        },
        "y2025_dev_pp": -2.2,
        "y2026_dev_pp": -1.6
      },
      "sovereign": {
        "sp": "NR",
        "moodys": "NR",
        "fitch": "NR",
        "outlook": "NR",
        "rating_score": 0,
        "avg_maturity_yr": 6.1,
        "foreign_held_pct": 6.2,
        "fx_debt_pct": 14.5,
        "fiscal_rule_tr": "Petrol Fiyatı Çıpası (Esnetilmiş)",
        "fiscal_rule_en": "Oil-Price Budget Rule (Modified)"
      },
      "monetary": {
        "cpi_target": 4,
        "last_move_tr": "CBR: %14,00 (18 Ara toplantısı bekleniyor)",
        "last_move_en": "CBR: 14.00% (Dec 18 decision ahead)"
      },
      "waffle": {
        "social": 31,
        "health": 10,
        "education": 9,
        "defense": 21,
        "interest": 4,
        "infra": 13,
        "other": 12
      },
      "series": {
        "gdp_usd_b": [
          1696,
          1488,
          1829,
          2296,
          2035,
          2186,
          2572,
          2861,
          2675
        ],
        "gdp_growth": [
          2.2,
          -2.7,
          5.9,
          -1.4,
          4.1,
          4.9,
          1,
          0.9,
          0.9
        ],
        "cpi": [
          4.5,
          3.4,
          6.7,
          13.7,
          5.9,
          8.4,
          8.7,
          6.1,
          4.8
        ],
        "debt_gdp": [
          13.8,
          19.2,
          16.5,
          15.1,
          15.2,
          14.8,
          16.6,
          19.3,
          22.2
        ],
        "fiscal_bal": [
          1.9,
          -4,
          0.8,
          -1.3,
          -2.2,
          -1.6,
          -3.9,
          -3.2,
          -3.2
        ],
        "policy_rate": [
          6.25,
          4.25,
          8.5,
          7.5,
          16,
          21,
          18,
          14,
          14.5
        ],
        "ca_gdp": [
          3.9,
          2.4,
          6.8,
          10.4,
          2.4,
          2.9,
          1.5,
          3.8,
          3.2
        ],
        "cli": [
          99.9,
          98.7,
          100.8,
          98.2,
          100.1,
          100.4,
          99.3,
          98.8,
          99
        ],
        "rev_gdp": [
          35.7,
          35.2,
          35.7,
          33.8,
          33.9,
          35.1,
          35.3,
          36.1,
          35.6
        ],
        "exp_gdp": [
          33.8,
          39.1,
          34.9,
          35.1,
          36.1,
          36.7,
          39.1,
          39.3,
          38.8
        ],
        "primary_bal": [
          2.2,
          -3.8,
          1.1,
          -1,
          -2,
          -1.5,
          -3.6,
          -2.1,
          -2.4
        ],
        "interest_gdp": [
          0.3,
          0.2,
          0.3,
          0.3,
          0.2,
          0.1,
          0.3,
          1.1,
          0.8
        ]
      },
      "notes": {
        "tr": "Raporlama kısıtı notu: IMF Fiscal Monitor ve OECD CLI serilerinde uluslararası raporlama kesintisi bulunduğundan maliye/öncü veriler ulusal Maliye Bakanlığı, CBR ve vekil sanayi serilerinden derlenmiştir. Yüksek savunma payı ve %17 politika faizi sivil büyümeyi frenliyor.",
        "en": "Reporting caveat: Due to international statistical gaps in IMF Fiscal Monitor and OECD CLI, figures incorporate national Ministry of Finance, CBR, and proxy industrial data. High defense outlays and 17% rates cool civilian activity."
      },
      "stress": {
        "rollover_3y_pct": 49,
        "rate_shock_100bp_3y": 0.09,
        "fx_shock_20pct": 0.56,
        "score": 13,
        "tier": "low"
      }
    },
    {
      "code": "TUR",
      "group": "EM",
      "region": "EMEA",
      "currency": "TRY",
      "name": {
        "tr": "Türkiye",
        "en": "Türkiye"
      },
      "centralBank": {
        "tr": "Türkiye Cumhuriyet Merkez Bankası (TCMB)",
        "en": "Central Bank of Türkiye (CBRT)"
      },
      "pop_m": 85.9,
      "latest": {
        "gdp_usd_b": 1818,
        "gdp_growth": 2.7,
        "cpi": 31.2,
        "core_cpi": 28.9,
        "unemp": 8.2,
        "policy_rate": 36,
        "y10": 34.61,
        "y2": 39.1,
        "fiscal_bal": -3.1,
        "primary_bal": -0.4,
        "rev_gdp": 29.5,
        "exp_gdp": 32.6,
        "debt_gdp": 22.3,
        "interest_rev": 22.1,
        "ca_gdp": -2.3,
        "reserves_b": 136.7,
        "reer": 74.8,
        "cli": 98.9,
        "cli_mom": -0.3,
        "pmi": 48.2,
        "ind_prod": -1.1,
        "bci": 98.6,
        "cci": 97.4,
        "credit_gap": -3.5,
        "ppp_world_share": 1.79,
        "net_debt_gdp": 18.3,
        "capb_gdp": -0.2,
        "capb_2025": -0.3,
        "tax_gdp": 24.5,
        "tax_src": "OECD Revenue Statistics 2026 (+1,2p)",
        "gfn_gdp": 6.8,
        "r_eff": 19.95,
        "pb_star": -2.46,
        "fiscal_gap_pp": 2.06,
        "social_gdp": 8.5,
        "defense_gdp": 2.85,
        "infra_gdp": 3.6,
        "defense_src": "NATO 2026",
        "defense_usd_b": 51.8,
        "edu_health_gdp": 9.1,
        "rigid_share_pct": 40,
        "productive_share_pct": 39
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Merkezi Yönetim / OVP)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Central Govt / MTP)",
        "y2024_act": {
          "bal": -5,
          "rev": 28.3,
          "exp": 33.3,
          "debt": 23.6
        },
        "y2025_budget": -3.1,
        "y2025_act": {
          "bal": -2.8,
          "rev": 29.5,
          "exp": 32.3,
          "debt": 23.7,
          "local_tr": "HMB 2025 kesin: 14,64 tr TL gider, 12,84 tr TL gelir, -1,80 tr TL açık (deprem hariç -%2,2)",
          "local_en": "HMB 2025 actual: TRY 14.64T outlays, TRY 12.84T revenue, -TRY 1.80T deficit"
        },
        "y2026_budget": -3.5,
        "y2026_est": -3.1,
        "y2027_budget": -3.9,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Ekim 2026 Kesin (HMB 10 Ay)",
          "period_en": "Jan–Oct 2026 Actual (HMB 10M)",
          "rev_local": "13,41 tr TL",
          "exp_local": "15,73 tr TL",
          "bal_local": "-2,32 tr TL",
          "exec_pct": 82.9,
          "pace_ref_pct": 83.3,
          "source_tr": "T.C. Hazine ve Maliye Bakanlığı (Muhasebat) · Kamu Hesabı",
          "source_en": "Ministry of Treasury and Finance (HMB) · Kamu Hesabı",
          "note_tr": "İlk 10 ayda harcama 15,73 tr TL (18,98 tr başlangıç ödeneğinin %82,9'u), gelir 13,41 tr TL, faiz gideri 2,55 tr TL (%93,1; iç borç faizi %100,3). Verginin %22,1'i faize gitti; AB tanımlı borç %22,3, TCMB brüt rezerv $136,7 mr.",
          "note_en": "10M outlays hit TRY 15.73T (82.9% of TRY 18.98T budget), revenue TRY 13.41T, interest TRY 2.55T (93.1% of allocation; 22.1% of tax receipts). EU-defined debt is 22.3%, CBRT gross reserves $136.7B.",
          "primary_url": "https://mfgyatirim.github.io/kamu-hesabi/"
        },
        "y2025_dev_pp": 0.3,
        "y2026_dev_pp": 0.4
      },
      "sovereign": {
        "sp": "BB-",
        "moodys": "Ba3",
        "fitch": "BB-",
        "outlook": "Stable",
        "rating_score": 9,
        "avg_maturity_yr": 6.1,
        "foreign_held_pct": 24.5,
        "fx_debt_pct": 55.2,
        "fiscal_rule_tr": "OVP 2026–2028 (Deprem Azalımı + Dezenflasyon)",
        "fiscal_rule_en": "MTP 2026–2028 (Quake Tapering + Disinflation)"
      },
      "monetary": {
        "cpi_target": 5,
        "last_move_tr": "10 Ara 2026 PPK: %36,00'da sabit",
        "last_move_en": "Dec 10, 2026 MPC: Held at 36.00%"
      },
      "waffle": {
        "social": 26,
        "health": 14,
        "education": 14,
        "defense": 8,
        "interest": 14,
        "infra": 11,
        "other": 13
      },
      "series": {
        "gdp_usd_b": [
          775,
          730,
          828,
          925,
          1153,
          1361,
          1603,
          1818,
          1951
        ],
        "gdp_growth": [
          1.3,
          1.8,
          11.8,
          5.4,
          5,
          3.5,
          3.7,
          2.7,
          3.6
        ],
        "cpi": [
          15.2,
          12.3,
          19.6,
          72.3,
          53.9,
          58.5,
          34.9,
          31.2,
          26.5
        ],
        "debt_gdp": [
          31.2,
          38.3,
          38.9,
          29.4,
          28.3,
          23.6,
          23.7,
          22.3,
          22.6
        ],
        "fiscal_bal": [
          -5.2,
          -5,
          -3.4,
          -1.4,
          -5.6,
          -5,
          -2.8,
          -3.1,
          -3.9
        ],
        "policy_rate": [
          12,
          17,
          14,
          9,
          42.5,
          47.5,
          40,
          36,
          26
        ],
        "ca_gdp": [
          1.9,
          -4.2,
          -0.9,
          -5,
          -3.6,
          -1,
          -1.9,
          -2.3,
          -2.4
        ],
        "cli": [
          99.1,
          99.6,
          101.2,
          100.5,
          100.2,
          99.6,
          99.2,
          98.9,
          99.5
        ],
        "rev_gdp": [
          30.1,
          29.4,
          27.6,
          25.7,
          27.5,
          28.3,
          29.5,
          29.5,
          29.8
        ],
        "exp_gdp": [
          35.4,
          34.4,
          31,
          27.1,
          33.1,
          33.3,
          32.3,
          32.6,
          33.7
        ],
        "primary_bal": [
          -3.5,
          -3.2,
          -1.7,
          -0.3,
          -3.9,
          -3.1,
          -0.1,
          -0.4,
          -0.8
        ],
        "interest_gdp": [
          1.7,
          1.8,
          1.7,
          1.1,
          1.7,
          1.9,
          2.7,
          2.7,
          3.1
        ]
      },
      "notes": {
        "tr": "Kamu Hesabı (14 Ara 2026) & IMF Fiscal Monitor ile senkron: AB tanımlı borç (%22,3; net %18,3) G20'nin en düşükleri arasında, ancak merkezi bütçede verginin %22,1'i faize gidiyor. IMF genel devlet açığı -%3,1 (merkezi bütçe Oca–Eki -2,32 tr TL). TCMB 10 Ara PPK %36,0 sabit; brüt rezerv $136,7 mr.",
        "en": "Synced with Kamu Hesabı (Dec 14, 2026) & IMF Fiscal Monitor: EU-defined gross debt (22.3%, net 18.3%) is among the lowest in the G20, yet interest absorbs 22.1% of central tax receipts. IMF general govt deficit is -3.1% (10M central balance -TRY 2.32T). CBRT held at 36.0% on Dec 10; gross reserves $136.7B."
      },
      "stress": {
        "rollover_3y_pct": 49,
        "rate_shock_100bp_3y": 0.11,
        "fx_shock_20pct": 2.46,
        "score": 23,
        "tier": "low"
      }
    },
    {
      "code": "IDN",
      "group": "EM",
      "region": "Asia-Pacific",
      "currency": "IDR",
      "name": {
        "tr": "Endonezya",
        "en": "Indonesia"
      },
      "centralBank": {
        "tr": "Endonezya Merkez Bankası (BI)",
        "en": "Bank Indonesia (BI)"
      },
      "pop_m": 285.7,
      "latest": {
        "gdp_usd_b": 1480,
        "gdp_growth": 5.1,
        "cpi": 3.3,
        "core_cpi": 2.7,
        "unemp": 4.7,
        "policy_rate": 6,
        "y10": 7.98,
        "y2": 6.85,
        "fiscal_bal": -2.9,
        "primary_bal": -0.6,
        "rev_gdp": 14,
        "exp_gdp": 16.9,
        "debt_gdp": 41.7,
        "interest_rev": 16.4,
        "ca_gdp": -1.6,
        "reserves_b": 156.5,
        "reer": 96.8,
        "cli": 100.6,
        "cli_mom": 0.2,
        "pmi": 51.8,
        "ind_prod": 4.3,
        "bci": 100.7,
        "cci": 101.1,
        "credit_gap": -0.4,
        "ppp_world_share": 2.44,
        "net_debt_gdp": 39.5,
        "capb_gdp": -0.6,
        "capb_2025": -0.7,
        "tax_gdp": 10.6,
        "tax_src": "IMF GFS / Kemenkeu",
        "gfn_gdp": 8.1,
        "r_eff": 6.38,
        "pb_star": -0.84,
        "fiscal_gap_pp": 0.24,
        "social_gdp": 2.7,
        "defense_gdp": 0.8,
        "infra_gdp": 3.4,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 11.8,
        "edu_health_gdp": 4.7,
        "rigid_share_pct": 30,
        "productive_share_pct": 48
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (APBN Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (APBN Calendar)",
        "y2024_act": {
          "bal": -2.3,
          "rev": 14.6,
          "exp": 16.9,
          "debt": 40.2
        },
        "y2025_budget": -2.5,
        "y2025_act": {
          "bal": -2.9,
          "rev": 13.3,
          "exp": 16.2,
          "debt": 40.9,
          "local_tr": "APBN 2025 kesin: Açık ~610 tr IDR (-%2,6 GSYH), %3 yasal sınır içinde",
          "local_en": "APBN 2025 actual: Deficit ~IDR 610T (-2.6% GDP), inside 3% statutory ceiling"
        },
        "y2026_budget": -2.5,
        "y2026_est": -2.9,
        "y2027_budget": -2.9,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Kasım 2026 (APBN 11 Ay)",
          "period_en": "Jan–Nov 2026 (APBN 11M)",
          "rev_local": "2.510 tr IDR",
          "exp_local": "2.975 tr IDR",
          "bal_local": "-464,7 tr IDR",
          "exec_pct": 77.5,
          "pace_ref_pct": 91.7,
          "source_tr": "Endonezya Maliye Bakanlığı (Kemenkeu — APBN KiTa)",
          "source_en": "Ministry of Finance Indonesia (APBN KiTa)",
          "note_tr": "Kasım 2026 itibarıyla APBN açığı 464,7 tr IDR (-%1,8 GSYH). Aralık ödemeleriyle yıl sonu beklentisi 598–600 tr IDR (-%2,85 GSYH) ile %3 yasal tavanının altında kalıyor.",
          "note_en": "APBN deficit through November reached IDR 464.7T (-1.8% GDP). Year-end disbursements are projected to lift the full-year deficit to IDR 598–600T (-2.85% GDP), below the 3% legal cap.",
          "primary_url": "https://www.kemenkeu.go.id/en/home"
        },
        "y2025_dev_pp": -0.4,
        "y2026_dev_pp": -0.4
      },
      "sovereign": {
        "sp": "BBB",
        "moodys": "Baa2",
        "fitch": "BBB",
        "outlook": "Stable",
        "rating_score": 13,
        "avg_maturity_yr": 8,
        "foreign_held_pct": 14.6,
        "fx_debt_pct": 28.4,
        "fiscal_rule_tr": "Yasal %3 Açık & %60 Borç Tavanı (Uyumlu)",
        "fiscal_rule_en": "Statutory 3% Deficit & 60% Debt Cap (Compliant)"
      },
      "monetary": {
        "cpi_target": 2.5,
        "last_move_tr": "BI-Rate: %6,00 (Kasım +25 bp sonrası sabit)",
        "last_move_en": "BI-Rate: 6.00% (Held after Nov +25 bps)"
      },
      "waffle": {
        "social": 16,
        "health": 10,
        "education": 18,
        "defense": 6,
        "interest": 14,
        "infra": 20,
        "other": 16
      },
      "series": {
        "gdp_usd_b": [
          1119,
          1059,
          1187,
          1319,
          1371,
          1396,
          1446,
          1480,
          1609
        ],
        "gdp_growth": [
          5,
          -2.1,
          3.7,
          5.3,
          5,
          5,
          5.1,
          5.1,
          5.1
        ],
        "cpi": [
          2.8,
          2,
          1.6,
          4.1,
          3.7,
          2.3,
          1.9,
          3.3,
          2.8
        ],
        "debt_gdp": [
          30.6,
          39.8,
          41.1,
          40.1,
          39.6,
          40.2,
          40.9,
          41.7,
          41.5
        ],
        "fiscal_bal": [
          -2.1,
          -6.1,
          -4.4,
          -2.3,
          -1.6,
          -2.3,
          -2.9,
          -2.9,
          -2.9
        ],
        "policy_rate": [
          5,
          3.75,
          3.5,
          5.5,
          6,
          6,
          5.75,
          6,
          5.5
        ],
        "ca_gdp": [
          -2.7,
          -0.4,
          0.3,
          1,
          -0.1,
          -0.6,
          -0.1,
          -1.6,
          -1
        ],
        "cli": [
          99.8,
          98.8,
          100.1,
          100.3,
          100.2,
          100.3,
          100.4,
          100.6,
          100.7
        ],
        "rev_gdp": [
          14.3,
          12.3,
          13.7,
          14.9,
          15,
          14.6,
          13.3,
          14,
          13.8
        ],
        "exp_gdp": [
          16.4,
          18.4,
          18.1,
          17.3,
          16.6,
          16.9,
          16.2,
          16.9,
          16.7
        ],
        "primary_bal": [
          -0.3,
          -4,
          -2.4,
          -0.3,
          0.5,
          -0.1,
          -0.8,
          -0.6,
          -0.6
        ],
        "interest_gdp": [
          1.8,
          2.1,
          2,
          2,
          2.1,
          2.2,
          2.1,
          2.3,
          2.3
        ]
      },
      "notes": {
        "tr": "Yasal %3 bütçe açığı tavanına yakın mali disiplin ve %5,1 istikrarlı büyüme öne çıkıyor. Ancak %14,8'lik düşük kamu geliri/GSYH oranı nedeniyle faiz giderleri gelirlerin %15,5'ini oluşturuyor.",
        "en": "Steady 5.1% growth anchored by the statutory 3% fiscal deficit ceiling. Still, a narrow revenue base (14.8% of GDP) means interest payments consume ~15.5% of government revenues."
      },
      "stress": {
        "rollover_3y_pct": 38,
        "rate_shock_100bp_3y": 0.16,
        "fx_shock_20pct": 2.37,
        "score": 26,
        "tier": "moderate"
      }
    },
    {
      "code": "SAU",
      "group": "EM",
      "region": "EMEA",
      "currency": "SAR",
      "name": {
        "tr": "Suudi Arabistan",
        "en": "Saudi Arabia"
      },
      "centralBank": {
        "tr": "Suudi Merkez Bankası (SAMA)",
        "en": "Saudi Central Bank (SAMA)"
      },
      "pop_m": 37,
      "latest": {
        "gdp_usd_b": 1343,
        "gdp_growth": -3.3,
        "cpi": 1.9,
        "core_cpi": 2.1,
        "unemp": 3.2,
        "policy_rate": 4.25,
        "y10": 5.35,
        "y2": 4.65,
        "fiscal_bal": -6.5,
        "primary_bal": -5.9,
        "rev_gdp": 21.8,
        "exp_gdp": 28.3,
        "debt_gdp": 35.4,
        "interest_rev": 2.8,
        "ca_gdp": -3.5,
        "reserves_b": 505.2,
        "reer": 105.6,
        "cli": 99.4,
        "cli_mom": -0.2,
        "pmi": 53.2,
        "ind_prod": -1.8,
        "bci": 100.5,
        "cci": 100.2,
        "credit_gap": 3.8,
        "ppp_world_share": 1.22,
        "net_debt_gdp": 27.9,
        "capb_gdp": null,
        "capb_2025": null,
        "tax_gdp": 9.4,
        "tax_src": "IMF GFS / Saudi MoF (Petrol dışı vergi)",
        "gfn_gdp": 10.5,
        "r_eff": 2.97,
        "pb_star": 1.59,
        "fiscal_gap_pp": -7.49,
        "social_gdp": 4,
        "defense_gdp": 6.3,
        "infra_gdp": 4.8,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 84.6,
        "edu_health_gdp": 9.6,
        "rigid_share_pct": 18,
        "productive_share_pct": 51
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Takvim)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Calendar)",
        "y2024_act": {
          "bal": -2.5,
          "rev": 26.8,
          "exp": 29.2,
          "debt": 25.9
        },
        "y2025_budget": -2.3,
        "y2025_act": {
          "bal": -5.8,
          "rev": 23.3,
          "exp": 29.1,
          "debt": 31.8,
          "local_tr": "MoF 2025 kesin: Açık -SAR 276,6 mr (-%5,3 GSYH), başlangıç planının 2 katından fazla",
          "local_en": "MoF 2025 actual: Deficit widened to -SAR 276.6B (-5.3% GDP), more than double initial plan"
        },
        "y2026_budget": -3.5,
        "y2026_est": -6.5,
        "y2027_budget": -4,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Eylül 2026 (MoF 9 Ay)",
          "period_en": "Jan–Sep 2026 (MoF 9M)",
          "rev_local": "894 mr SAR",
          "exp_local": "1.089 mr SAR",
          "bal_local": "-195 mr SAR",
          "exec_pct": 117.9,
          "pace_ref_pct": 75,
          "source_tr": "Suudi Arabistan Maliye Bakanlığı (MoF Quarterly)",
          "source_en": "Saudi Ministry of Finance (Quarterly Budget)",
          "note_tr": "2026 başlangıç bütçesi SAR 165,4 mr açık öngördü; ancak Vizyon 2030 yatırımları ve düşük petrol geliriyle yıl sonu beklentisi SAR 244,3 mr'a (~$65,3 mr, -%6,0 GSYH) yükseldi.",
          "note_en": "Initial 2026 budget targeted SAR 165.4B deficit, but Vision 2030 capex and softer oil receipts pushed full-year Ministry guidance to SAR 244.3B (~$65.3B, -6.0% GDP).",
          "primary_url": "https://www.mof.gov.sa/en/budget/Pages/default.aspx"
        },
        "y2025_dev_pp": -3.5,
        "y2026_dev_pp": -3
      },
      "sovereign": {
        "sp": "A",
        "moodys": "A1",
        "fitch": "A+",
        "outlook": "Stable",
        "rating_score": 17,
        "avg_maturity_yr": 8.9,
        "foreign_held_pct": 36.2,
        "fx_debt_pct": 41.5,
        "fiscal_rule_tr": "Vizyon 2030 Orta Vadeli Mali Sürdürülebilirlik",
        "fiscal_rule_en": "Vision 2030 Fiscal Sustainability Program"
      },
      "monetary": {
        "cpi_target": 2,
        "last_move_tr": "SAMA Repo: %4,25 (USD çıpası / Fed uyumlu)",
        "last_move_en": "SAMA Repo: 4.25% (USD peg / Fed-aligned)"
      },
      "waffle": {
        "social": 14,
        "health": 16,
        "education": 18,
        "defense": 21,
        "interest": 4,
        "infra": 17,
        "other": 10
      },
      "series": {
        "gdp_usd_b": [
          889,
          767,
          983,
          1239,
          1219,
          1254,
          1274,
          1343,
          1428
        ],
        "gdp_growth": [
          1.7,
          -3.8,
          6.5,
          12,
          0.5,
          2.6,
          4.6,
          -3.3,
          7.9
        ],
        "cpi": [
          -2,
          3.2,
          3.1,
          2.5,
          2.5,
          1.5,
          2,
          1.9,
          2.2
        ],
        "debt_gdp": [
          20.3,
          29.7,
          25.4,
          21.3,
          23,
          25.9,
          31.8,
          35.4,
          37.3
        ],
        "fiscal_bal": [
          -4,
          -10.2,
          -2,
          2.2,
          -1.8,
          -2.5,
          -5.8,
          -6.5,
          -4
        ],
        "policy_rate": [
          2.25,
          1,
          1,
          5,
          6,
          5,
          4.5,
          4.25,
          4
        ],
        "ca_gdp": [
          3.6,
          -4.5,
          4.6,
          11.7,
          2.1,
          -1.3,
          -2.6,
          -3.5,
          -1.3
        ],
        "cli": [
          99.4,
          98.6,
          100.4,
          101.4,
          100,
          99.8,
          99.6,
          99.4,
          99.9
        ],
        "rev_gdp": [
          27.8,
          27.2,
          26.2,
          27.5,
          26.5,
          26.8,
          23.3,
          21.8,
          23.5
        ],
        "exp_gdp": [
          31.8,
          37.4,
          28.2,
          25.3,
          28.3,
          29.2,
          29.1,
          28.3,
          27.5
        ],
        "primary_bal": [
          -4,
          -11.9,
          -1.8,
          2.1,
          -1.8,
          -2.4,
          -5.6,
          -5.9,
          -3.3
        ],
        "interest_gdp": [
          0.1,
          0.1,
          0.2,
          0.1,
          0.1,
          0.1,
          0.2,
          0.6,
          0.7
        ]
      },
      "notes": {
        "tr": "USD kur çıpası nedeniyle SAMA faizi Fed ile paralel hareket ediyor. Vizyon 2030 yatırımları petrol-dışı PMI'ı güçlü (53,2) tutarken petrol üretim/fiyat oynaklığı mali açığı (-%6,5) genişletti.",
        "en": "USD currency peg ties SAMA rates closely to the Fed. Vision 2030 capex keeps non-oil PMI buoyant (53.2), while oil output dynamics widened the fiscal deficit to -6.5% of GDP."
      },
      "stress": {
        "rollover_3y_pct": 34,
        "rate_shock_100bp_3y": 0.12,
        "fx_shock_20pct": 2.94,
        "score": 30,
        "tier": "moderate"
      }
    },
    {
      "code": "ARG",
      "group": "EM",
      "region": "Americas",
      "currency": "ARS",
      "name": {
        "tr": "Arjantin",
        "en": "Argentina"
      },
      "centralBank": {
        "tr": "Arjantin Merkez Bankası (BCRA)",
        "en": "Central Bank of Argentina (BCRA)"
      },
      "pop_m": 45.9,
      "latest": {
        "gdp_usd_b": 768,
        "gdp_growth": 2.1,
        "cpi": 32.5,
        "core_cpi": 26.8,
        "unemp": 7.6,
        "policy_rate": 25.06,
        "y10": 11.2,
        "y2": 10.4,
        "fiscal_bal": 0.4,
        "primary_bal": 1.7,
        "rev_gdp": 30.9,
        "exp_gdp": 30.5,
        "debt_gdp": 69.3,
        "interest_rev": 4.2,
        "ca_gdp": 0.6,
        "reserves_b": 41,
        "reer": 118.2,
        "cli": 100.4,
        "cli_mom": 0.6,
        "pmi": 50.6,
        "ind_prod": 3.4,
        "bci": 100.3,
        "cci": 99.5,
        "credit_gap": -4.8,
        "ppp_world_share": 0.7,
        "net_debt_gdp": null,
        "capb_gdp": 2.4,
        "capb_2025": 2,
        "tax_gdp": 27.6,
        "tax_src": "IMF GFS / OECD LAC",
        "gfn_gdp": 10.8,
        "r_eff": 5.14,
        "pb_star": -15.44,
        "fiscal_gap_pp": 17.14,
        "social_gdp": 12.8,
        "defense_gdp": 0.65,
        "infra_gdp": 3,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 5,
        "edu_health_gdp": 8.2,
        "rigid_share_pct": 48,
        "productive_share_pct": 37
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Oca – 31 Ara (Nakit Bütçe / Sıfır Açık)",
        "fiscal_year_en": "Jan 1 – Dec 31 (Cash Budget / Zero Deficit)",
        "y2024_act": {
          "bal": 0.5,
          "rev": 31.4,
          "exp": 31,
          "debt": 84.6
        },
        "y2025_budget": 0,
        "y2025_act": {
          "bal": -0.2,
          "rev": 31,
          "exp": 31.1,
          "debt": 80.1,
          "local_tr": "Ekonomi Bakanlığı 2025 kesin: Faiz dışı fazla +%1,5 GSYH, finansal fazla +%0,5 (G20'de tek)",
          "local_en": "MinEcon 2025 actual: Primary surplus +1.5% GDP, overall financial surplus +0.5% (sole G20 surplus)"
        },
        "y2026_budget": 0.2,
        "y2026_est": 0.4,
        "y2027_budget": 0.8,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Ekim 2026 (MinEcon 10 Ay)",
          "period_en": "Jan–Oct 2026 (MinEcon 10M)",
          "rev_local": "118,4 tr ARS",
          "exp_local": "112,6 tr ARS",
          "bal_local": "+5,8 tr ARS",
          "exec_pct": 109,
          "pace_ref_pct": 83.3,
          "source_tr": "Arjantin Ekonomi Bakanlığı (Hacienda) & IMF",
          "source_en": "Argentina Ministry of Economy & IMF",
          "note_tr": "G20'de genel devlet fazlası veren tek ekonomi. Yalnız Ekim 2026'da 1,93 tr ARS faiz dışı ve 1,58 tr ARS finansal fazla verildi; yıllık faiz dışı fazla %1,5 IMF hedefini aşıyor.",
          "note_en": "Sole G20 country running an overall fiscal surplus. Oct 2026 alone delivered ARS 1.93T primary and ARS 1.58T financial surplus, beating the 1.5% GDP IMF primary target.",
          "primary_url": "https://www.argentina.gob.ar/economia"
        },
        "y2025_dev_pp": -0.2,
        "y2026_dev_pp": 0.2
      },
      "sovereign": {
        "sp": "CCC+",
        "moodys": "Caa3",
        "fitch": "CCC",
        "outlook": "Positive",
        "rating_score": 5,
        "avg_maturity_yr": 6.4,
        "foreign_held_pct": 48,
        "fx_debt_pct": 73.5,
        "fiscal_rule_tr": "Sıfır Mali Açık Kuralı (Fazla Veriyor)",
        "fiscal_rule_en": "Zero-Deficit Rule (Running Surplus)"
      },
      "monetary": {
        "cpi_target": 18,
        "last_move_tr": "BCRA piyasa referansı (TAMAR ~%25,1)",
        "last_move_en": "BCRA market benchmark (TAMAR ~25.1%)"
      },
      "waffle": {
        "social": 42,
        "health": 14,
        "education": 13,
        "defense": 3,
        "interest": 6,
        "infra": 10,
        "other": 12
      },
      "series": {
        "gdp_usd_b": [
          447,
          385,
          486,
          634,
          654,
          638,
          684,
          768,
          762
        ],
        "gdp_growth": [
          -2,
          -9.9,
          10.4,
          6,
          -1.9,
          -1.4,
          4.5,
          2.1,
          3.5
        ],
        "cpi": [
          53.5,
          42,
          48.4,
          72.4,
          133.5,
          219.9,
          41.9,
          32.5,
          21.2
        ],
        "debt_gdp": [
          89.8,
          103.8,
          81,
          84.3,
          153.4,
          84.6,
          80.1,
          69.3,
          70.4
        ],
        "fiscal_bal": [
          -4.4,
          -8.7,
          -4.3,
          -3.8,
          -5.3,
          0.5,
          -0.2,
          0.4,
          0.8
        ],
        "policy_rate": [
          55,
          38,
          38,
          75,
          100,
          32,
          29,
          25.06,
          18
        ],
        "ca_gdp": [
          -0.8,
          0.7,
          1.4,
          -0.6,
          -3.4,
          0.9,
          -1.1,
          0.6,
          0.6
        ],
        "cli": [
          98,
          97.2,
          100.6,
          100.1,
          98.2,
          98.1,
          99.8,
          100.4,
          100.9
        ],
        "rev_gdp": [
          33.7,
          33.8,
          33.5,
          33.8,
          32.1,
          31.4,
          31,
          30.9,
          31.3
        ],
        "exp_gdp": [
          38.1,
          42.5,
          37.9,
          37.6,
          37.3,
          31,
          31.1,
          30.5,
          30.5
        ],
        "primary_bal": [
          -0.4,
          -6.2,
          -2.5,
          -1.7,
          -2.8,
          2.2,
          1.3,
          1.7,
          2.1
        ],
        "interest_gdp": [
          4,
          2.5,
          1.8,
          2.1,
          2.5,
          1.7,
          1.5,
          1.3,
          1.3
        ]
      },
      "notes": {
        "tr": "G20 içinde 2026'da genel devlet bütçe fazlası (+%0,4) veren tek ekonomi. Sert dezenflasyon (%220'den %28,5'e) ve +%2,1 faiz dışı fazla borç/GSYH oranını hızla düşürüyor. (10Y getiri: yeniden yapılandırılmış USD tahvil referansı.)",
        "en": "The only G20 economy running an overall fiscal surplus (+0.4% of GDP) in 2026. Rapid disinflation and a +2.1% primary surplus drive steep deleveraging. (10Y yield reflects restructured USD sovereign benchmark.)"
      },
      "stress": {
        "rollover_3y_pct": 47,
        "rate_shock_100bp_3y": 0.32,
        "fx_shock_20pct": 10.19,
        "score": 50,
        "tier": "elevated"
      }
    },
    {
      "code": "ZAF",
      "group": "EM",
      "region": "EMEA",
      "currency": "ZAR",
      "name": {
        "tr": "Güney Afrika",
        "en": "South Africa"
      },
      "centralBank": {
        "tr": "Güney Afrika Merkez Bankası (SARB)",
        "en": "South African Reserve Bank (SARB)"
      },
      "pop_m": 64.7,
      "latest": {
        "gdp_usd_b": 489,
        "gdp_growth": 1,
        "cpi": 4.4,
        "core_cpi": 4.3,
        "unemp": 33.2,
        "policy_rate": 7.25,
        "y10": 8.8,
        "y2": 7.9,
        "fiscal_bal": -4.4,
        "primary_bal": 1.1,
        "rev_gdp": 28.8,
        "exp_gdp": 33.1,
        "debt_gdp": 78,
        "interest_rev": 19.1,
        "ca_gdp": -0.7,
        "reserves_b": 76,
        "reer": 94.5,
        "cli": 99.5,
        "cli_mom": 0.1,
        "pmi": 49.7,
        "ind_prod": 0.6,
        "bci": 99.2,
        "cci": 98.4,
        "credit_gap": -2.2,
        "ppp_world_share": 0.48,
        "net_debt_gdp": 76,
        "capb_gdp": 1.1,
        "capb_2025": -0.1,
        "tax_gdp": 25.8,
        "tax_src": "IMF GFS / SARS National Treasury",
        "gfn_gdp": 11.8,
        "r_eff": 7.66,
        "pb_star": 1.64,
        "fiscal_gap_pp": -0.54,
        "social_gdp": 7,
        "defense_gdp": 0.75,
        "infra_gdp": 3.6,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 3.7,
        "edu_health_gdp": 11.3,
        "rigid_share_pct": 38,
        "productive_share_pct": 45
      },
      "fiscal_actuals": {
        "fiscal_year_tr": "1 Nis – 31 Mar (FY25-26 / FY26-27)",
        "fiscal_year_en": "Apr 1 – Mar 31 (FY25-26 / FY26-27)",
        "y2024_act": {
          "bal": -5.7,
          "rev": 27.3,
          "exp": 33,
          "debt": 76
        },
        "y2025_budget": -4.6,
        "y2025_act": {
          "bal": -5.6,
          "rev": 28.6,
          "exp": 34.1,
          "debt": 78.4,
          "local_tr": "National Treasury FY25-26: Gelir aşımıyla ana açık hedeften R12,4 mr iyi; konsolide -%4,5",
          "local_en": "National Treasury FY25-26: Revenue beat cut main deficit by R12.4B; consolidated -4.5%"
        },
        "y2026_budget": -4,
        "y2026_est": -4.4,
        "y2027_budget": -3.9,
        "ytd": {
          "status": "ytd",
          "period_tr": "Nis–Eki 2026 (Treasury 7 Ay)",
          "period_en": "Apr–Oct 2026 (Treasury 7M)",
          "rev_local": "1,02 tr ZAR",
          "exp_local": "1,24 tr ZAR",
          "bal_local": "-218 mr ZAR",
          "exec_pct": 60.4,
          "pace_ref_pct": 58.3,
          "source_tr": "Güney Afrika Ulusal Hazinesi (MTBPS)",
          "source_en": "South African National Treasury (MTBPS)",
          "note_tr": "Faiz dışı fazla (+%1,0) büyüse de vergi gelirlerinin %19,2'si borç faizine gidiyor. FY26-27 konsolide açığı -%4,0–4,2 patikasında; kredi notunda pozitif ivme (S&P BB+).",
          "note_en": "Despite a growing +1.0% primary surplus, debt service absorbs 19.2% of revenue. FY26-27 consolidated deficit narrows toward -4.0–4.2%, supporting positive sovereign rating momentum.",
          "primary_url": "https://www.treasury.gov.za/"
        },
        "y2025_dev_pp": -1,
        "y2026_dev_pp": -0.4
      },
      "sovereign": {
        "sp": "BB+",
        "moodys": "Ba2",
        "fitch": "BB-",
        "outlook": "Positive",
        "rating_score": 11,
        "avg_maturity_yr": 10.6,
        "foreign_held_pct": 25.1,
        "fx_debt_pct": 10.8,
        "fiscal_rule_tr": "MTBPS Faiz Dışı Fazla & Borç Sabitleme",
        "fiscal_rule_en": "MTBPS Primary Surplus & Debt Stabilization"
      },
      "monetary": {
        "cpi_target": 4.5,
        "last_move_tr": "SARB Repo: %7,25'te sabit",
        "last_move_en": "SARB Repo: Held at 7.25%"
      },
      "waffle": {
        "social": 21,
        "health": 14,
        "education": 20,
        "defense": 4,
        "interest": 17,
        "infra": 11,
        "other": 13
      },
      "series": {
        "gdp_usd_b": [
          389,
          338,
          420,
          407,
          381,
          401,
          427,
          489,
          518
        ],
        "gdp_growth": [
          0.3,
          -6.2,
          4.9,
          2.1,
          0.8,
          0.5,
          1.1,
          1,
          1.3
        ],
        "cpi": [
          4.1,
          3.3,
          4.6,
          6.9,
          5.9,
          4.4,
          3.2,
          4.4,
          3.9
        ],
        "debt_gdp": [
          56.1,
          68.9,
          68.8,
          70.7,
          73.2,
          76,
          78.4,
          78,
          78.1
        ],
        "fiscal_bal": [
          -5.1,
          -9.6,
          -5.5,
          -4.3,
          -5.6,
          -5.7,
          -5.6,
          -4.4,
          -3.9
        ],
        "policy_rate": [
          6.5,
          3.5,
          3.75,
          7,
          8.25,
          7.75,
          7.75,
          7.25,
          7.5
        ],
        "ca_gdp": [
          -2.6,
          2,
          3.7,
          -0.3,
          -1.1,
          -0.7,
          -0.5,
          -0.7,
          -0.9
        ],
        "cli": [
          99.3,
          98.4,
          100.7,
          99.8,
          99.1,
          99.2,
          99.4,
          99.5,
          99.8
        ],
        "rev_gdp": [
          26.3,
          25,
          27.1,
          27.6,
          26.9,
          27.3,
          28.6,
          28.8,
          28.8
        ],
        "exp_gdp": [
          31.4,
          34.6,
          32.6,
          31.9,
          32.5,
          33,
          34.1,
          33.1,
          32.6
        ],
        "primary_bal": [
          -1.5,
          -5.5,
          -1.3,
          0.3,
          -0.7,
          -0.5,
          -0.2,
          1.1,
          1.5
        ],
        "interest_gdp": [
          3.6,
          4.1,
          4.2,
          4.6,
          4.9,
          5.2,
          5.4,
          5.5,
          5.4
        ]
      },
      "notes": {
        "tr": "Faiz dışı fazla (+%0,9) verilmesine rağmen vergi gelirlerinin %19,2'si borç faizine gidiyor. %33,2'lik yapısal işsizlik ve düşük potansiyel büyüme (%1,0) mali esnekliği sınırlıyor.",
        "en": "Despite returning to a +0.9% primary surplus, debt service absorbs 19.2% of revenue. Structural unemployment (33.2%) and muted 1.0% growth weigh on medium-term fiscal flexibility."
      },
      "stress": {
        "rollover_3y_pct": 28,
        "rate_shock_100bp_3y": 0.22,
        "fx_shock_20pct": 1.68,
        "score": 29,
        "tier": "moderate"
      }
    }
  ]
};
