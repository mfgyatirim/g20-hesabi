/* =========================================================================
   G20 Kamu Hesabı — Universal Informative Table Column-Header Tooltips
   Hover any abbreviated financial column header (CAPB, GFN, SAPMA, 25 KESİN,
   2S10S, REER Z10, PM SKOR, 26 DÜRTÜ, vb.) for a crisp Turkish/English card.
   ========================================================================= */
(function () {
  "use strict";

  // Normalized key -> { tr: [title, body], en: [title, body] }
  const TIPS = {
    // --- Master G20 Matrix (#genel) ---
    "ulke": {
      tr: ["Ülke / Ekonomi", "G20 üyesi 19 egemen ekonomi ve Avrupa Birliği (AB-27). Herhangi bir satıra tıklayarak o ülkenin tam bütçe, borç, kur ve piyasa karnesini açabilirsiniz."],
      en: ["Country / Economy", "19 sovereign G20 economies plus the European Union (EU-27). Click any row to open that economy's full fiscal, debt, FX, and market dossier."]
    },
    "sp": {
      tr: ["S&P Uzun Vadeli Kredi Notu", "Standard & Poor's yabancı para cinsinden uzun vadeli ülke kredi notu. BBB− ve üzeri 'Yatırım Yapılabilir' (yeşil/mavi), BB+ ve altı 'Yatırım Yapılabilir Altı / Yüksek Getiri' (turuncu/kırmızı) kabul edilir."],
      en: ["S&P Sovereign Credit Rating", "Standard & Poor's long-term foreign-currency sovereign rating. BBB− and above is Investment Grade; BB+ and below is Sub-Investment Grade (High Yield)."]
    },
    "sp_moodys_fitch": {
      tr: ["Üç Büyük Kredi Derecelendirme Notu", "S&P, Moody's ve Fitch uzun vadeli yabancı para kredi notları. Kurumsal tahvil fonları (WGBI / yatırım yapılabilir yetkiler) bu üç kuruluşun not medyanını baz alır."],
      en: ["Big-3 Sovereign Credit Ratings", "Long-term foreign-currency ratings from S&P, Moody's, and Fitch — the core benchmark used by global bond indices and institutional mandates."]
    },
    "gsyh_mr": {
      tr: ["Nominal GSYH (Milyar USD)", "2026 yılı cari fiyatlarla dolar bazındaki ekonomik büyüklük (IMF WEO Ekim 2026). Ülkenin küresel ekonomi ve borç piyasalarındaki ölçeğini gösterir."],
      en: ["Nominal GDP (USD Billions)", "2026 current-price economic output in US dollars (IMF WEO Oct 2026), measuring overall market and economic scale."]
    },
    "25_kesin": {
      tr: ["2025 Kesin Bütçe Dengesi (% GSYH)", "2025 yılında kesinleşen genel devlet bütçe dengesi (Gelir − Harcama, % GSYH). Eksi değer (−) bütçe açığını, artı değer (+) bütçe fazlasını gösterir."],
      en: ["2025 Actual Fiscal Balance (% GDP)", "Final realized 2025 general government fiscal balance (Revenue − Outlays, % GDP). Negative = deficit; positive = surplus."]
    },
    "24_kesin": {
      tr: ["2024 Kesin Bütçe Dengesi (% GSYH)", "2024 yılında kesinleşen genel devlet bütçe dengesi (IMF Fiscal Monitor). Çok yıllı mali konsolidasyon ya da bozulma eğilimini kıyaslamak için referans alınır."],
      en: ["2024 Actual Fiscal Balance (% GDP)", "Final 2024 general government fiscal balance (IMF Fiscal Monitor), serving as multi-year fiscal baseline."]
    },
    "26_denge": {
      tr: ["2026T Bütçe Dengesi (% GSYH)", "2026 yıl sonu beklenen genel devlet bütçe dengesi (IMF Fiscal Monitor Ekim 2026 + güncel YTD hazine patikası). Eksi değer bütçe açığını, artı değer fazlayı gösterir."],
      en: ["2026E Fiscal Balance (% GDP)", "Expected full-year 2026 general government fiscal balance (IMF FM Oct 2026 + live Treasury YTD trajectory)."]
    },
    "capb": {
      tr: ["CAPB — Yapısal Faiz Dışı Denge (% Pot. GSYH)", "Ekonomideki geçici büyüme/daralma dalgalanmaları ile borç faiz ödemeleri arındırıldıktan sonra kalan kalıcı bütçe dengesidir. Suudi Arabistan gibi petrol ihracatçılarında IMF'nin standart çıktı açığı yerine yayımladığı resmî MCDREO 'Petrol dışı' mali denge (% petrol dışı GSYH) otomatik çekilir."],
      en: ["CAPB — Cyclically Adjusted Primary Balance", "Underlying fiscal stance stripped of business-cycle swings and interest costs (% of potential GDP). For Saudi Arabia, automatically pulls IMF MCDREO official Non-Oil Fiscal Balance (% of non-oil GDP)."]
    },
    "sapma": {
      tr: ["2026 Bütçe Hedefinden Sapma (Puan)", "2026 yıl sonu tahmini (2026T) ile yıl başında Meclis'ten geçen başlangıç bütçe hedefi arasındaki farktır. Kırmızı (−) = bütçe açığı hedefi aştı; Yeşil (+) = bütçe hedeften daha iyi seyrediyor."],
      en: ["2026 Budget Deviation vs Initial Plan (pp)", "2026E fiscal balance minus the original 2026 enacted budget target. Red (−) = deficit wider than planned (slippage); Green (+) = outperforming budget."]
    },
    "sapma_season": {
      tr: ["5 Yıllık Mevsimsellik Sapması (Puan)", "Bu yılki gerçekleşme hızının, son 5 yılın (2021–2025) aynı ayındaki tarihsel medyan gerçekleşme oranından farkıdır. Giderde yüksek (+) değer ödenek aşımı baskısına, gelirde (+) değer güçlü tahsilata işaret eder."],
      en: ["5-Year Seasonality Deviation (pp)", "Current YTD execution pace minus the 5-year (2021–2025) historical median for the exact same month — avoiding naive linear-pace distortion."]
    },
    "brut_borc": {
      tr: ["Brüt Kamu Borcu (% GSYH)", "Genel devletin (merkezi yönetim + yerel yönetimler + sosyal güvenlik) tüm finansal borç stokunun GSYH'ye oranı (IMF Fiscal Monitor). %100 üzeri yüksek borç eşiği olarak kırmızı vurgulanır."],
      en: ["Gross Public Debt (% GDP)", "Total general government gross debt stock relative to GDP (IMF Fiscal Monitor). Readings above 100% are flagged crimson."]
    },
    "net_borc": {
      tr: ["Net Kamu Borcu (% GSYH)", "Brüt kamu borcundan devletin elindeki likit finansal varlıklar düşülerek bulunur (IMF Fiscal Monitor). IMF FM'nin standart net borç yayımlamadığı Çin, Hindistan, Arjantin ve Rusya'da 'Nakit-net' (IMF Brüt Borç − IMF MFS/GFS kamu nakit ve mevduatı) otomatik hesaplanır."],
      en: ["Net Public Debt (% GDP)", "Gross public debt minus liquid government financial assets (IMF Fiscal Monitor). For China, India, Argentina, and Russia, automatically computes 'Cash-net' (IMF Gross Debt minus IMF MFS/GFS government cash & deposits)."]
    },
    "gfn": {
      tr: ["GFN — Brüt Finansman İhtiyacı (% GSYH)", "Devletin önümüzdeki 12 ayda piyasadan bulması gereken toplam borçlanma tutarıdır (Bütçe Açığı + Vadesi Dolan Anapara İtfaları). Yüksek GFN (%20+), tahvil piyasasında arz ve faiz şoku hassasiyetini artırır."],
      en: ["GFN — Gross Financing Need (% GDP)", "Total sovereign funding required over the next 12 months (Fiscal Deficit + Maturing Principal). High GFN (>20%) raises rollover and yield-shock sensitivity."]
    },
    "vergi": {
      tr: ["Vergi Yükü (% GSYH)", "Sosyal güvenlik primleri dahil toplam vergi gelirlerinin GSYH'ye oranı (OECD Revenue Statistics / IMF). Devletin ekonomik kaynak toplama kapasitesini gösterir (OECD ortalaması ~%34)."],
      en: ["Tax Burden (% GDP)", "Total tax receipts including social security contributions as % of GDP (OECD / IMF), measuring fiscal revenue capacity."]
    },
    "savunma": {
      tr: ["Savunma Harcaması (% GSYH)", "Ülkenin yıllık savunma ve askeri harcamalarının GSYH'ye oranı (NATO / SIPRI 2026). NATO'nun resmî alt hedefi %2,0'dır."],
      en: ["Defense Spending (% GDP)", "Annual military and defense expenditure as % of GDP (NATO / SIPRI 2026). NATO's official floor benchmark is 2.0%."]
    },
    "faiz_ef": {
      tr: ["Efektif Merkez Bankası Fonlama Faizi (%)", "Piyasada bankaların fiilen fonlandığı merkez bankası faiz oranıdır. Türkiye (%39 AOFM vs %36 manşet), Çin (%1,5 7G repo vs %3,0 LPR) gibi ülkelerde manşet faizden ayrıştığı için reel faiz ve carry hesabında efektif oran esas alınır."],
      en: ["Effective Central Bank Funding Rate (%)", "Actual market funding rate enforced by the central bank (e.g., Türkiye 39% AOFM vs 36% headline; China 1.5% 7D repo vs 3.0% LPR). Used for exact real-rate & carry math."]
    },
    "buyume": {
      tr: ["2026T Reel GSYH Büyümesi (%)", "Enflasyondan arındırılmış yıllık ekonomik büyüme tahmini (IMF WEO Ekim 2026). Borç dinamiğinde (r − g) büyüme yükseldikçe borç/GSYH oranı aşağı çekilir."],
      en: ["2026E Real GDP Growth (%)", "Inflation-adjusted real economic growth forecast (IMF WEO Oct 2026). Stronger growth improves debt dynamics via lower (r − g)."]
    },

    // --- Budget Targets, Actuals & Stress (#gerceklesme) ---
    "25_hedef": {
      tr: ["2025 Başlangıç Bütçe Hedefi (% GSYH)", "2025 yılı başında onaylanan orijinal bütçe dengesi hedefi. 2025 Kesin sütunuyla kıyaslanarak ülkenin mali kredibilitesi ölçülür."],
      en: ["2025 Initial Budget Target (% GDP)", "Original enacted 2025 fiscal balance target, compared against 2025 actuals to gauge fiscal credibility."]
    },
    "26_hedef": {
      tr: ["2026 Başlangıç Bütçe Hedefi (% GSYH)", "2026 mali yılı başında onaylanan resmî bütçe dengesi hedefi."],
      en: ["2026 Initial Budget Target (% GDP)", "Original enacted fiscal balance target for the 2026 fiscal year."]
    },
    "2026t": {
      tr: ["2026T — Yıl Sonu Tahmini", "2026 yılı henüz tamamlanmadığı için güncel YTD hazine gerçekleşmeleri ve IMF Ekim 2026 projeksiyonunu yansıtan yıl sonu tahmini."],
      en: ["2026E — Full-Year Estimate", "Full-year 2026 estimate combining latest Treasury YTD realizations with IMF Oct 2026 projections."]
    },
    "2027b": {
      tr: ["2027B — 2027 Bütçe Teklifi / Hedefi", "Ülkelerin 2027 bütçe kanunu teklifleri, OVP veya Maliye Bakanlığı mali patika hedefleri."],
      en: ["2027B — 2027 Budget Proposal / Plan", "Official 2027 budget proposal, medium-term fiscal framework, or Ministry of Finance target."]
    },
    "gerc_hizi": {
      tr: ["Bütçe Gerçekleşme Hızı (%)", "Yıl başından bugüne kadar fiilen harcanan tutarın, yıllık başlangıç bütçe ödeneğine oranı. Tek başına takvim oranıyla değil, 5Y Medyan sütunuyla kıyaslanmalıdır."],
      en: ["YTD Budget Execution Pace (%)", "Cumulative year-to-date outlays divided by full-year initial budget allocation. Best benchmarked against the 5Y seasonal median."]
    },
    "fiili": {
      tr: ["Fiilî Gerçekleşme Oranı (%)", "Yıl başından güncel aya kadar gerçekleşen bütçe kullanımının yıllık başlangıç ödeneğine oranı."],
      en: ["Actual YTD Execution (%)", "Realized cumulative spending through the latest reporting month as % of annual budget."]
    },
    "duz": {
      tr: ["Düz Takvim Oranı (%)", "Harcamaların yılın 12 ayına eşit dağıldığını varsayan doğrusal oran (ör. 10 ay = %83,3). Aralık harcaması yoğun ülkelerde tek başına yanıltıcı olabilir."],
      en: ["Naive Linear Pace (%)", "Pro-rata calendar share assuming equal monthly spending (e.g., 10/12 = 83.3%). Can mislead where year-end outlays cluster."]
    },
    "5y_med": {
      tr: ["5 Yıllık Tarihsel Medyan (%)", "2021–2025 yıllarının aynı ayında gerçekleşen bütçe kullanım oranlarının ortanca (medyan) değeri. Mevsimsellikten arındırılmış gerçek referans eşiktir."],
      en: ["5-Year Historical Median (%)", "Median execution share observed in the exact same month across 2021–2025 — the true seasonality-adjusted benchmark."]
    },
    "ima_26": {
      tr: ["Mevsimselliğin İma Ettiği 2026 Dengesi (% GSYH)", "Mevcut yıl içi gerçekleşme hızı, 5 yıllık tarihsel mevsimsellik profiline oranlandığında ortaya çıkan yıl sonu bütçe dengesi tahmini."],
      en: ["Seasonality-Implied FY26 Balance (% GDP)", "Full-year 2026 fiscal balance implied by scaling current YTD execution through the 5-year seasonal profile."]
    },
    "kilitli_pay": {
      tr: ["Kilitli (Katı) Harcama Payı (%)", "Toplam kamu harcaması içinde borç faizi + sosyal koruma/emeklilik gibi kısa vadede kesilmesi yasal ve siyasi olarak çok zor olan zorunlu harcamaların payı."],
      en: ["Rigid / Non-Discretionary Share (%)", "Share of public spending locked into mandatory debt interest and social protection/pensions, limiting fiscal flexibility."]
    },
    "uretken_pay": {
      tr: ["Üretken Harcama Payı (%)", "Uzun vadeli büyüme potansiyelini artıran altyapı/ekonomik işler, eğitim ve sağlık harcamalarının toplam kamu bütçesindeki payı."],
      en: ["Productive Spending Share (%)", "Share of public outlays directed toward growth-enhancing infrastructure, education, and healthcare."]
    },
    "sosyal": {
      tr: ["Sosyal Koruma & Emeklilik Payı (%)", "COFOG sınıflamasına göre emekli aylıkları, sosyal yardımlar ve işsizlik ödemelerinin toplam kamu harcamasındaki payı."],
      en: ["Social Protection Share (%)", "Share of pensions, welfare, and social safety-net transfers in total general government expenditure (COFOG)."]
    },
    "altyapi": {
      tr: ["Altyapı & Ekonomik İşler Payı (%)", "COFOG sınıflamasına göre ulaştırma, enerji, tarım ve kamu yatırımlarının toplam harcama içindeki payı."],
      en: ["Infrastructure & Economic Affairs (%)", "Share of transport, energy, agriculture, and public investment in total public expenditure (COFOG)."]
    },
    "stres_duzeyi": {
      tr: ["Mali Stres Skoru & Düzeyi", "Borç/GSYH, GFN, borç vadesi, 12 aylık yeniden fiyatlama payı, döviz borç oranı ve r−g baskısı birleştirilerek hesaplanan bileşik mali kırılganlık puanı."],
      en: ["Fiscal Stress Tier & Score", "Composite vulnerability score combining debt/GDP, GFN, average maturity, 12M repricing share, FX debt share, and r−g dynamics."]
    },
    "ort_vade": {
      tr: ["Ortalama Borç Vadesi (Yıl)", "Devlet borç stokunun kalan ortalama vadesi. Kısa vade (ör. Türkiye 4,0 yıl, Brezilya 4,1 yıl) faiz artışlarının bütçeye hızla yansımasına yol açar; uzun vade (İngiltere 14,1 yıl) koruma sağlar."],
      en: ["Average Debt Maturity (Years)", "Remaining weighted-average maturity of public debt. Shorter maturities pass rate hikes into budget interest bills much faster."]
    },
    "12a_fiyatlama": {
      tr: ["12 Ayda Faizi Yenilenecek Borç (%)", "Önümüzdeki 12 ayda vadesi dolacak sabit borçlar + değişken/enflasyona endeksli borçların toplam stok içindeki payı. Faiz şokunun bütçeye gerçek hızını belirler."],
      en: ["12-Month Interest Repricing Share (%)", "Share of debt stock maturing or resetting coupons (floating/inflation-linked) within 12 months — the true transmission speed of rate shocks."]
    },
    "doviz_borc": {
      tr: ["Döviz & Altın Cinsi Borç Payı (%)", "Kamu borç stokunun yabancı para (USD/EUR) veya altına endeksli kısmı. Yerel para değer kaybettiğinde bu oran kadar borç/GSYH otomatik yükselir."],
      en: ["FX & Gold-Denominated Debt Share (%)", "Share of public debt denominated in foreign currency or gold, driving automatic debt/GDP jump under currency depreciation."]
    },
    "faiz_sok_100": {
      tr: ["+100 bp Kalıcı Faiz Şoku (3. Yıl Etkisi)", "Borçlanma faizlerinin kalıcı olarak 1 puan (+100 bp) artması halinde, ülkenin 12 aylık yeniden fiyatlama yapısına göre 3. yılda faiz giderinin GSYH'ye ekleyeceği ek yük (puan)."],
      en: ["+100 bps Permanent Rate Shock (Year 3)", "Estimated Year-3 addition to interest/GDP (pp) from a permanent +100 bps yield shift, calibrated to each country's 12M repricing structure."]
    },
    "kur_sok_20": {
      tr: ["%20 Kur Değer Kaybı Şoku (Borç/GSYH)", "Yerel paranın dolara karşı %20 değer kaybetmesi durumunda döviz cinsi borç stokunun GSYH oranına doğrudan ekleyeceği sıçrama (puan)."],
      en: ["20% FX Depreciation Shock (Debt/GDP)", "Direct mechanical jump in public debt/GDP (pp) from a 20% local-currency depreciation via FX-denominated debt."]
    },
    "gorunum": {
      tr: ["Kredi Notu Görünümü", "Derecelendirme kuruluşlarının 12–18 aylık not yönü beklentisi (Pozitif / Durağan / Negatif)."],
      en: ["Credit Rating Outlook", "Rating agencies' 12–18 month directional bias (Positive / Stable / Negative)."]
    },

    // --- Portfolio Manager Desk (#portfoy) ---
    "pm_skor": {
      tr: ["Portföy Yöneticisi Bileşik Skoru (0–100)", "4 kurumsal sütunun ağırlıklı toplamı: %30 Mali Sağlık + %25 Dış Denge & CDS + %25 Parasal & Reel Getiri + %20 Büyüme & Özel Sektör Borç Alanı. Yüksek skor daha dengeli risk-getiri profilini gösterir."],
      en: ["Portfolio Manager Composite Score (0–100)", "Weighted institutional score: 30% Fiscal + 25% External/CDS + 25% Monetary/Real Yield + 20% Growth & Private Leverage headroom."]
    },
    "mali_30": {
      tr: ["Mali Sağlık Alt Skoru (%30 Ağırlık)", "Brüt/net borç, CAPB yapısal denge, GFN ve faiz/gelir yükünden türetilen mali dayanıklılık puanı (0–100)."],
      en: ["Fiscal Health Sub-Score (30% Weight)", "Fiscal resilience sub-score (0–100) from debt stock, structural CAPB, GFN, and interest burden."]
    },
    "dis_25": {
      tr: ["Dış Denge & CDS Alt Skoru (%25 Ağırlık)", "Cari denge, ikiz açık, rezerv yeterliliği (ithalat ayı + kısa vadeli dış borç karşılama) ve 5Y CDS primine dayalı dış tampon puanı (0–100)."],
      en: ["External & CDS Sub-Score (25% Weight)", "External buffer sub-score (0–100) from current account, twin balance, FX reserves adequacy, and 5Y CDS."]
    },
    "para_25": {
      tr: ["Parasal & Reel Getiri Alt Skoru (%25 Ağırlık)", "Ex-ante reel politika faizi, 10Y uzun vadeli reel tahvil getirisi, enflasyon hedef sapması ve BIS REER Z-skorundan türetilen getiri puanı (0–100)."],
      en: ["Monetary & Real Yield Sub-Score (25% Weight)", "Carry & real-yield sub-score (0–100) from ex-ante real policy rate, long-run real 10Y yield, inflation gap, and REER valuation."]
    },
    "buy_oz_20": {
      tr: ["Büyüme & Özel Sektör Borç Alanı (%20 Ağırlık)", "Reel büyüme ivmesi, OECD CLI döngüsü ve BIS 2024-Q4 hanehalkı + şirket borçluluğu üzerinden kredi genişleme alanı puanı (0–100)."],
      en: ["Growth & Private Leverage Sub-Score (20%)", "Economic momentum and private-sector balance-sheet headroom score (0–100) using growth, CLI, and BIS HH/corporate debt."]
    },
    "cds_5y": {
      tr: ["5 Yıllık Ülke CDS Primi (Baz Puan)", "Ülkenin 5 yıllık dış borç temerrüt sigortası primi (100 bp = %1). Parantez içi (+) değer piyasanın makro modelden daha yüksek/primli (ucuz), (−) değer daha sıkı (pahalı) fiyatladığını gösterir."],
      en: ["5-Year Sovereign CDS Spread (bps)", "Market cost to insure sovereign debt against default for 5 years. Parenthetical (+) = cheaper/wider than OLS macro fair value; (−) = richer/tighter."]
    },
    "10y_reel_uv": {
      tr: ["10Y Uzun Vadeli Reel Tahvil Getirisi (%)", "10 yıllık devlet tahvili getirisinin geçmiş enflasyondan değil, 10 yıllık başa baş enflasyon (TIPS) veya uzun vadeli enflasyon beklentisinden Fisher formülüyle arındırılmış gerçek reel getirisi."],
      en: ["10Y Long-Term Real Bond Yield (%)", "10Y sovereign yield deflated by 10Y breakeven inflation or long-term CPI expectations via exact Fisher formula — true duration real return."]
    },
    "reer_z10": {
      tr: ["BIS REER 10 Yıllık Z-Skoru (σ)", "Geniş kapsamlı BIS Reel Efektif Döviz Kurunun son 10 yıllık ortalamasından kaç standart sapma (σ) uzaklaştığını gösterir. 100 baz yılı yanılgısını kaldırır: negatif Z = tarihsel olarak ucuz kur, pozitif Z = görece değerli kur."],
      en: ["BIS REER 10-Year Z-Score (σ)", "Standard deviations from the country's 10-year BIS Broad REER mean — replacing the flawed '100 = fair' rule. Negative Z = historically cheap FX; positive Z = rich FX."]
    },
    "ikiz_denge": {
      tr: ["İkiz Denge: Bütçe + Cari (% GSYH)", "Genel devlet bütçe dengesi ile cari işlemler dengesinin toplamı. −%6 ve daha derin ikiz açıklar ülkenin hem kamu hem dış finansman açısından küresel sermaye akımlarına yüksek hassasiyetini gösterir."],
      en: ["Twin Balance: Fiscal + Current Account (% GDP)", "Sum of general government fiscal balance and current account. Deep twin deficits (≤ −6%) signal elevated external funding sensitivity."]
    },
    "makro_rejim": {
      tr: ["Makroekonomik Rejim (4 Kadran)", "OECD CLI büyüme seviyesi (100 eşiği) ile enflasyon-hedef farkından belirlenir: Goldilocks (dengeli büyüme), Reflasyon (ısınma), Dezenflasyon (yavaşlama/tahvil dostu), Stagflasyon (düşük büyüme + yüksek enflasyon)."],
      en: ["Macro Regime (4 Quadrants)", "Derived from OECD CLI (100 threshold) and inflation-vs-target gap: Goldilocks, Reflation, Disinflation Slowdown, or Stagflation."]
    },
    "strateji": {
      tr: ["Portföy Masası Strateji Etiketleri", "Ülkenin kur/tahvil fırsat ve risk profilini özetler: Carry (yüksek ex-ante reel faiz), Duration (cazip uzun vadeli reel tahvil), Defansif (güçlü bilanço/düşük risk), İzleme (yüksek ikiz açık veya siyasi risk)."],
      en: ["Portfolio Desk Strategy Tags", "Actionable positioning cues: Carry (high ex-ante real yield), Duration (attractive long-end real yield), Defensive (strong balance sheet), Watch (twin-deficit or event risk)."]
    },
    "efektif": {
      tr: ["Efektif Merkez Bankası Fonlama Faizi (%)", "Getiri eğrisinin sıfırıncı (gecelik/kısa) noktası olarak piyasadaki fiilî fonlama faizi."],
      en: ["Effective Policy Funding Rate (%)", "Live effective central bank market funding rate anchoring the front end of the yield curve."]
    },
    "y2": {
      tr: ["2 Yıllık Devlet Tahvili Getirisi (%)", "Önümüzdeki 24 aylık merkez bankası faiz patikası beklentisini en duyarlı şekilde fiyatlayan kısa-orta vade tahvil faizi."],
      en: ["2-Year Sovereign Bond Yield (%)", "Front-end benchmark yield most sensitive to 24-month central bank policy rate expectations."]
    },
    "y5": {
      tr: ["5 Yıllık Devlet Tahvili Getirisi (%)", "Orta vadeli büyüme, enflasyon ve politika faizi beklentilerinin birleştiği göbek (belly) vade getirisi."],
      en: ["5-Year Sovereign Bond Yield (%)", "Belly-of-the-curve sovereign benchmark balancing medium-term policy and inflation expectations."]
    },
    "y10": {
      tr: ["10 Yıllık Gösterge Tahvil Getirisi (%)", "Küresel sabit getiri piyasalarının ana uzun vadeli referans faizi; borçlanma maliyeti ve iskonto oranının temel çıpası."],
      en: ["10-Year Benchmark Bond Yield (%)", "Primary long-end sovereign benchmark anchoring borrowing costs and asset-valuation discount rates."]
    },
    "y30": {
      tr: ["30 Yıllık Ultra-Uzun Tahvil Getirisi (%)", "Uzun vadeli mali sürdürülebilirlik, vade primi (term premium) ve emeklilik fonu talebinin en hassas göstergesi."],
      en: ["30-Year Ultra-Long Bond Yield (%)", "Long-horizon yield reflecting fiscal sustainability, term premium, and pension-fund demand."]
    },
    "s2s10": {
      tr: ["2s10s Eğri Eğimi (10Y − 2Y, bp)", "10 yıllık ile 2 yıllık tahvil getirisi arasındaki fark (baz puan). Negatif değer (ters/inverted eğri) sıkı para politikası veya büyüme soğuması fiyatlamasını; dik pozitif eğri uzun vadeli vade primini gösterir."],
      en: ["2s10s Yield Curve Slope (10Y − 2Y, bps)", "10Y minus 2Y yield spread in basis points. Negative (inverted) signals tight policy or slowdown pricing; steep positive reflects term premium."]
    },
    "s10s30": {
      tr: ["10s30s Uzun Uç Eğimi (30Y − 10Y, bp)", "30 yıllık ile 10 yıllık tahvil arasındaki vade primi makası. Yüksek pozitif fark, uzun vadeli bütçe açığı ve tahvil arzı baskısını gösterir."],
      en: ["10s30s Long-End Slope (30Y − 10Y, bps)", "30Y minus 10Y yield spread measuring long-end term premium and fiscal supply pressure."]
    },
    "y2_ef": {
      tr: ["Piyasa Merkez Bankası Fiyatlaması (2Y − Efektif, bp)", "2 yıllık tahvil faizinin mevcut efektif fonlama faizinden farkı. Pozitif (+) = piyasa faiz artırımı fiyatlıyor; Negatif (−) = piyasa önümüzdeki 1–2 yılda faiz indirimi fiyatlıyor."],
      en: ["Market Policy Pricing (2Y − Effective, bps)", "2Y yield minus current effective policy rate. Positive (+) prices future hikes; negative (−) prices rate cuts."]
    },
    "y10_5ymed": {
      tr: ["10Y Tahvil 5 Yıllık Medyanı (%)", "Ülkenin 10 yıllık tahvil getirisinin son 5 yıldaki ortanca seviyesi. Güncel 10Y getiri bu seviyenin belirgin üstündeyse tahvil tarihsel olarak cazip (ucuz) fiyatlanıyor demektir."],
      en: ["10Y Yield 5-Year Median (%)", "5-year median of the country's 10Y yield — a clean anchor for gauging historical cheapness or richness."]
    },
    "y10_z10": {
      tr: ["10Y Tahvil 10 Yıllık Z-Skoru (σ)", "Güncel 10 yıllık tahvil faizinin son 10 yıllık dağılımındaki konumu. Yüksek pozitif Z (+1,5σ üstü) tahvilin kendi tarihine göre çok yüksek faiz (ucuz fiyat / alım fırsatı) sunduğunu gösterir."],
      en: ["10Y Yield 10-Year Z-Score (σ)", "Current 10Y yield's z-score vs its own 10-year distribution. High positive Z (>+1.5σ) signals historically cheap bonds / high yield."]
    },
    "y10_dilim": {
      tr: ["10Y Tarihsel Yüzdelik Dilim (%)", "Güncel 10Y faizinin son 10 yıldaki günlerin yüzde kaçından daha yüksek olduğunu gösterir (%95 = son 10 yılın en yüksek %5'lik faiz diliminde)."],
      en: ["10Y Historical Percentile (%)", "Share of days over the past 10 years with a lower 10Y yield (95% = top 5% highest yield decade-wide)."]
    },
    "y2_reel_ea": {
      tr: ["2Y Ex-Ante Reel Tahvil Getirisi (%)", "2 yıllık tahvil getirisinin 12 aylık beklenen TÜFE'den Fisher formülüyle arındırılmış reel getirisi."],
      en: ["2Y Ex-Ante Real Bond Yield (%)", "2Y yield deflated by 12-month expected CPI via exact Fisher formula."]
    },
    "y10_expost": {
      tr: ["10Y Ex-Post Reel Tahvil Getirisi (%)", "10 yıllık tahvil getirisinin son açıklanan gerçekleşmiş yıllık TÜFE enflasyonundan arındırılmış getirisi (geçmişe dönük karşılaştırma içindir)."],
      en: ["10Y Ex-Post Real Bond Yield (%)", "10Y yield deflated by latest realized YoY CPI (backward-looking reference alongside long-term expected real yield)."]
    },
    "piyasa_cds": {
      tr: ["Piyasa 5Y CDS Primi (bp)", "Küresel kredi piyasasında fiilen işlem gören 5 yıllık devlet CDS primi."],
      en: ["Market 5Y CDS Spread (bps)", "Live market-traded 5-year sovereign credit default swap spread."]
    },
    "model_adil": {
      tr: ["OLS Makro Model Adil CDS (bp)", "25 ülkelik yatay kesit regresyon modelinin (borç, cari denge, enflasyon, döviz borcu, rezerv para statüsü, bütçe dengesi; R²=0,885) makro temellere göre tahmin ettiği adil 5Y CDS seviyesi."],
      en: ["OLS Macro Fair-Value CDS (bps)", "Fair-value 5Y CDS predicted by our 25-sovereign cross-sectional OLS model (R²=0.885) from macro fundamentals."]
    },
    "cds_fark": {
      tr: ["CDS Model Farkı (Piyasa − Model, bp)", "Piyasa CDS'i ile makro adil değer arasındaki fark. Yeşil (+) = piyasa temellerden daha yüksek risk primi istiyor (primli/ucuz); Kırmızı (−) = piyasa temellerden daha sıkı (pahalı) fiyatlıyor."],
      en: ["CDS Mispricing (Market − Model, bps)", "Market CDS minus OLS fair value. Green (+) = trading cheap/wide vs fundamentals; Red (−) = trading rich/tight."]
    },
    "sinyal": {
      tr: ["Göreli Değer Sinyali", "Piyasa fiyatlaması ile model/kredi notu arasındaki farktan üretilen sabit getiri yön sinyali (Ucuz / Adil / Pahalı)."],
      en: ["Relative-Value Signal", "Fixed-income valuation cue derived from market vs model/rating gap (Cheap / Fair / Rich)."]
    },
    "cds_ima_not": {
      tr: ["CDS'in İma Ettiği Kredi Notu", "Ülkenin 5Y CDS priminin küresel kredi piyasasında hangi S&P kredi notu kademesine karşılık geldiği."],
      en: ["CDS-Implied Credit Rating", "Sovereign rating bucket implied by where the country's 5Y CDS currently trades in global credit markets."]
    },
    "kademe_farki": {
      tr: ["Kademe Farkı (Resmî Not − CDS İma Not)", "Pozitif kademe (+2, +3): CDS piyasası ülkeyi resmî kredi notundan daha riskli (ucuz/fırsat) fiyatlıyor. Negatif kademe (−2): piyasa resmî nottan daha iyimser (not artırımı fiyatlıyor veya pahalı)."],
      en: ["Rating Notch Gap (Official − CDS-Implied)", "Positive (+): CDS trades cheaper/wider than the official rating implies. Negative (−): market prices tighter/better than the official rating."]
    },
    "bis_reer": {
      tr: ["BIS Geniş Reel Efektif Döviz Kuru", "Ülke parasının ticaret ortaklarına göre enflasyondan arındırılmış reel değer endeksi (2020=100, BIS Ekim 2026). Tek başına 100 seviyesi değil, yanındaki 10Y Z-Skor ve 5Y medyan sapması yorumlanmalıdır."],
      en: ["BIS Broad Real Effective Exchange Rate", "Trade-weighted inflation-adjusted currency index (2020=100, BIS Oct 2026). Interpret via its 10Y Z-Score and 5Y median deviation rather than the 100 base."]
    },
    "med5_sap": {
      tr: ["5 Yıllık REER Medyanından Sapma (%)", "Güncel BIS REER seviyesinin kendi son 5 yıllık medyanına göre yüzde farkı. Negatif = son 5 yıla göre ucuz; Pozitif = son 5 yıla göre reel olarak değerlenmiş."],
      en: ["Deviation from 5Y REER Median (%)", "Percentage gap between current BIS REER and its own 5-year median."]
    },
    "ithalat": {
      tr: ["Rezerv / İthalat Karşılama (Ay)", "Brüt döviz ve altın rezervlerinin ülkenin kaç aylık mal ve hizmet ithalatını karşılayabildiği. IMF'nin temel yeterlilik çıpası en az 3 ay, konfor bölgesi 6 ay ve üzeridir."],
      en: ["FX Reserve Import Cover (Months)", "Months of goods & services imports covered by gross reserves (IMF adequacy floor ≥ 3 months; comfort ≥ 6 months)."]
    },
    "rez_kv": {
      tr: ["Rezerv / Kısa Vadeli Dış Borç (Guidotti–Greenspan)", "Brüt rezervlerin önümüzdeki 12 ayda vadesi dolacak (kalan vadeye göre) kısa vadeli dış borca oranı. %100 ve üzeri tam dış finansman kalkanı kabul edilir (rezerv para birimleri hariç)."],
      en: ["Reserves / Short-Term External Debt (Guidotti–Greenspan)", "Gross reserves divided by remaining-maturity 12M external debt. ≥100% is the classic crisis-resilience benchmark for non-reserve currencies."]
    },
    "ex_ante": {
      tr: ["12 Aylık Ex-Ante Reel Politika Faizi (%)", "Efektif fonlama faizinin önümüzdeki 12 aylık beklenen enflasyondan Fisher formülüyle arındırılmış gerçek reel getirisi. Kur carry kararlarında gerçekleşmiş enflasyondan çok daha önemlidir."],
      en: ["12-Month Ex-Ante Real Policy Rate (%)", "Effective funding rate deflated by 12-month forward inflation expectations (Fisher formula) — the core FX carry anchor."]
    },
    "durtu_25": {
      tr: ["2025 Mali Dürtüsü (CAPB₂₄ − CAPB₂₅, puan)", "2025'te devletin bütçe yoluyla ekonomiye sağladığı ilave talep itişi. Pozitif (+) = genişletici maliye politikası; Negatif (−) = sıkılaştırıcı/dezenflasyonist maliye."],
      en: ["2025 Fiscal Impulse (CAPB₂₄ − CAPB₂₅, pp)", "Net discretionary fiscal thrust added to demand in 2025. Positive (+) = fiscal expansion; negative (−) = fiscal tightening."]
    },
    "durtu_26": {
      tr: ["2026 Mali Dürtüsü (CAPB₂₅ − CAPB₂₆, puan)", "2026'da yapısal faiz dışı dengedeki değişim. Pozitif (+) = bütçe ekonomiyi ısıtıyor (tahvil için risk, büyüme destekli); Negatif (−) = mali sıkılaştırma (dezenflasyon ve tahvil için pozitif)."],
      en: ["2026 Fiscal Impulse (CAPB₂₅ − CAPB₂₆, pp)", "Change in structural primary balance in 2026. Positive (+) = fiscal stimulus; negative (−) = consolidation (bond-friendly disinflation)."]
    },
    "faiz_delta_26": {
      tr: ["2026 Yıl İçi Para Politikası Değişimi (puan)", "2025 yıl sonu politika faizine göre 2026'da efektif fonlama faizindeki toplam değişim. Artı (+) = sıkılaşma, eksi (−) = gevşeme."],
      en: ["2026 YTD Monetary Stance Shift (pp)", "Cumulative change in effective policy rate since end-2025. Positive (+) = tightening; negative (−) = easing."]
    },
    "imf_buy_rev": {
      tr: ["IMF 2026 Büyüme Tahmin Revizyonu (puan)", "IMF Nisan 2026 WEO ile Ekim 2026 WEO arasındaki 2026 büyüme tahmini değişimi. Piyasalar seviyeden çok tahmin yönüne (revizyon ivmesine) tepki verir."],
      en: ["IMF 2026 Growth Forecast Revision (pp)", "Change in IMF 2026 real GDP forecast from April 2026 WEO to October 2026 WEO."]
    },
    "imf_but_rev": {
      tr: ["IMF 2026 Bütçe Tahmin Revizyonu (puan)", "IMF Nisan 2026 ile Ekim 2026 Fiscal Monitor arasındaki bütçe dengesi revizyonu. Eksi (−) revizyon yıl içinde mali görünümün bozulduğunu gösterir."],
      en: ["IMF 2026 Fiscal Forecast Revision (pp)", "Change in IMF 2026 fiscal balance projection from April to October 2026 Fiscal Monitor."]
    },
    "net_enj": {
      tr: ["Net Enerji Ticaret Dengesi (% GSYH)", "Enerji ihracatı eksi enerji ithalatının GSYH'ye oranı (WB/IEA). Pozitif ülkeler (Suudi Arabistan, Rusya, Avustralya, Kanada) petrol yükselişinden kazanır; negatifler (Türkiye, Hindistan, G. Kore, Japonya) zorlanır."],
      en: ["Net Energy Trade Balance (% GDP)", "Energy exports minus imports as % of GDP (WB/IEA). Positive = net exporter (benefits from higher oil); negative = net importer."]
    },
    "cari_delta": {
      tr: ["Şokun Cari Dengeye Etkisi (% GSYH)", "Seçilen petrol fiyatı senaryosunun net enerji dengesi üzerinden ülkenin cari işlemler dengesine yıllık etkisi (puan)."],
      en: ["Shock Impact on Current Account (% GDP)", "Estimated annual current-account impact (pp) under the selected Brent oil scenario."]
    },
    "tufe_delta": {
      tr: ["Şokun TÜFE Enflasyonuna Etkisi (puan)", "Petrol ve DXY dolar endeksi şokunun enerji geçişkenliği ve kur geçişkenliği üzerinden yıllık enflasyona ilk tur etkisi."],
      en: ["Shock Impact on CPI Inflation (pp)", "First-round inflation impact (pp) from oil and DXY moves via energy and FX pass-through."]
    },
    "butce_delta": {
      tr: ["Şokun Bütçeye Etkisi (% GSYH)", "Enerji ihracat gelirleri veya akaryakıt/enerji sübvansiyon faturası üzerinden bütçe dengesine net etki."],
      en: ["Shock Impact on Fiscal Balance (% GDP)", "Net budget impact via commodity royalties or energy subsidy bills."]
    },
    "kur_borc_delta": {
      tr: ["DXY Şokunun Borç/GSYH'ye Etkisi (puan)", "Seçilen küresel dolar (DXY) şokunun ülkenin döviz borcu üzerinden kamu borç oranına mekanik etkisi."],
      en: ["DXY Shock Impact on Debt/GDP (pp)", "Mechanical debt/GDP impact from the selected DXY dollar shift via FX-denominated public debt."]
    },
    "net_etki": {
      tr: ["Bileşik Makro Şok Skoru (puan)", "Cari + bütçe kazancı eksi enflasyon ve borç baskısını özetleyen net senaryo puanı. Yeşil (+) = şoktan görece yararlanan, Kırmızı (−) = en kırılgan ekonomi."],
      en: ["Net Composite Shock Score (pp)", "Summary scenario score balancing external/fiscal windfalls against inflation and FX-debt drag."]
    },
    "kamu_24": {
      tr: ["Kamu Borcu — 2024-Q4 Eş Dönem (% GSYH)", "Farklı dönem karışıklığını önlemek için özel sektör verisiyle birebir aynı çeyreğe (2024 sonu) ait kamu borç oranı."],
      en: ["Public Debt — 2024-Q4 Same-Period (% GDP)", "General government debt strictly aligned to 2024-Q4 to match BIS private credit without period mixing."]
    },
    "hh_24": {
      tr: ["Hanehalkı Borcu — 2024-Q4 (BIS, % GSYH)", "Bireylerin konut (mortgage) ve tüketici kredilerinin GSYH'ye oranı. %90+ ülkelerde (Avustralya, Kanada, G. Kore) yüksek faiz tüketimi hızla frenler."],
      en: ["Household Debt — 2024-Q4 (BIS, % GDP)", "Mortgage and consumer credit relative to GDP. Elevated HH leverage (>90%) increases rate-hike sensitivity."]
    },
    "srk_24": {
      tr: ["Finans Dışı Şirket Borcu — 2024-Q4 (BIS, % GSYH)", "Reel sektör şirketlerinin banka kredisi ve tahvil borçlarının GSYH'ye oranı."],
      en: ["Non-Financial Corporate Debt — 2024-Q4 (BIS, % GDP)", "Total bank loans and debt securities of non-financial corporations as % of GDP."]
    },
    "toplam_24": {
      tr: ["Toplam Ekonomi Kaldıracı — 2024-Q4 (% GSYH)", "Kamu + Hanehalkı + Şirket borcunun aynı dönem (2024-Q4) toplamı. Türkiye (%71,8) G20'nin en düşük toplam kaldıraçlı ekonomisidir; Japonya (%395) en yükseğidir."],
      en: ["Total Economy Leverage — 2024-Q4 (% GDP)", "Same-period sum of Public + Household + Corporate debt (% GDP). Türkiye (71.8%) is G20's lowest-leveraged economy."]
    },
    "sahiplik": {
      tr: ["Kamu Borcu Yatırımcı Tabanı (%)", "Devlet tahvillerinin kimde tutulduğu: Merkez Bankası (MB), Yerli Bankalar (Bnk), Yerli Kurumsal/Emeklilik (Kur) ve Yabancı Yatırımcılar (Yab). Yüksek yerli taban satış dalgalarında kalkan sağlar."],
      en: ["Sovereign Debt Investor Base (%)", "Ownership split across Central Bank, Domestic Banks, Domestic Non-Banks, and Foreign holders — key gauge of stop-out risk."]
    },
    "yabanci_pay": {
      tr: ["Yabancı Tahvil Sahipliği (%)", "Devlet tahvili stokunda yerleşik olmayan yabancı yatırımcıların güncel payı."],
      en: ["Foreign Sovereign Ownership (%)", "Current share of marketable sovereign debt held by non-resident foreign investors."]
    },
    "yab_10y_med": {
      tr: ["Yabancı Payı 10 Yıllık Medyanı (%)", "Ülke tahvillerindeki yabancı sahipliğinin son 10 yıldaki ortanca seviyesi."],
      en: ["Foreign Ownership 10Y Median (%)", "10-year historical median of non-resident sovereign bond ownership."]
    },
    "yab_fark": {
      tr: ["Yabancı Pozisyon Farkı (Güncel − 10Y Medyan)", "Negatif fark (Yeşil) = yabancı yatırımcı tarihsel ortalamasının altında (düşük stop-out riski, giriş potansiyeli). Pozitif fark (Kırmızı) = kalabalık pozisyon (küresel satışta yüksek beta)."],
      en: ["Foreign Positioning Gap (Current − 10Y Median)", "Negative (Green) = under-owned vs history (low stop-out risk, inflow upside). Positive (Red) = crowded trade."]
    },
    "z10_pos": {
      tr: ["Yabancı Pozisyonlanma 10Y Z-Skoru (σ)", "Güncel yabancı sahipliğinin 10 yıllık dağılımdaki standart sapma konumu. −1,0σ altı 'Dipte (Giriş Fırsatı)', +0,8σ üstü 'Kalabalık' bölgesidir."],
      en: ["Foreign Positioning 10Y Z-Score (σ)", "Standardized 10-year positioning z-score: below −1.0σ signals under-owned; above +0.8σ signals crowded."]
    },
    "endeks_agirlik": {
      tr: ["Küresel Tahvil Endeksleri & Ağırlık", "Ülkenin FTSE WGBI, J.P. Morgan GBI-EM veya EMBI küresel pasif tahvil endekslerindeki durumu ve yaklaşık ağırlığı."],
      en: ["Global Bond Indices & Weight", "Inclusion status and approximate benchmark weight in FTSE WGBI, JPM GBI-EM, or EMBI."]
    },
    "wall_2027": {
      tr: ["2027 Anapara İtfası (Milyar USD)", "2027 yılı içinde vadesi dolup geri ödenmesi veya yenilenmesi gereken toplam kamu borcu anaparası."],
      en: ["2027 Principal Maturity ($B)", "Total sovereign debt principal falling due in 2027 requiring repayment or rollover."]
    },
    "wall_27_gsyh": {
      tr: ["2027 İtfa Duvarı (% GSYH)", "2027 yılında vadesi dolacak anapara itfasının GSYH'ye oranı — o yılki yenileme yoğunluğunu ülkeler arasında kıyaslar."],
      en: ["2027 Maturity Wall (% GDP)", "2027 maturing principal scaled by GDP to compare rollover intensity across sovereigns."]
    },
    "wall_3y_borc": {
      tr: ["3 Yıllık Borç Yenileme Oranı (2027–2029, %)", "Mevcut borç stokunun yüzde kaçının önümüzdeki 3 yıl içinde vadesinin dolacağını gösterir. Yüksek oran, faiz değişimlerinin hızla borç servisine geçeceği anlamına gelir."],
      en: ["3-Year Rollover Share (2027–2029, %)", "Percentage of total debt stock maturing over the next 3 years — measuring near-term refinancing wall."]
    },
    "net_arz": {
      tr: ["2027 Net Tahvil Arzı (% GSYH)", "Vadesi dolan itfaların üzerine bütçe açığını kapatmak için piyasaya çıkarılacak TAZE net tahvil arzı. Yüksek net arz uzun vadeli faizlere yukarı yönlü baskı yapar."],
      en: ["2027 Net Bond Supply (% GDP)", "Fresh net sovereign issuance above rollovers needed to finance the deficit — key driver of long-end term premiums."]
    },
    "kredibilite": {
      tr: ["Mali Kredibilite Skoru (0–100)", "Ülkenin 2025 ve 2026 bütçe hedeflerinden sapma geçmişine göre hesaplanan bütçe güvenilirliği puanı. 100'e yaklaştıkça hedeflere sadakat artar."],
      en: ["Fiscal Credibility Score (0–100)", "Track-record score derived from 2025–2026 budget target deviations; higher scores indicate stronger adherence to enacted targets."]
    },
    "25_sapma": {
      tr: ["2025 Bütçe Hedef Sapması (puan)", "2025 kesinleşen bütçe dengesi eksi 2025 başlangıç hedefi. Eksi (−) değer hedeften fazla açık verildiğini gösterir."],
      en: ["2025 Budget Target Deviation (pp)", "2025 actual fiscal balance minus original 2025 budget target."]
    },
    "olay_riski": {
      tr: ["Seçim & Siyasi Olay Riski", "Önümüzdeki 18 ay içindeki kritik seçim, koalisyon, borç tavanı veya mali kural revizyonu takvimine göre sınıflandırılmış piyasa oynaklık riski."],
      en: ["Election & Political Event Risk", "Market volatility risk tier based on upcoming 18-month elections, coalition dynamics, debt ceilings, or fiscal-rule catalysts."]
    },

    // --- Cycle / G4 / Method / Annual Table ---
    "g4_cb": {
      tr: ["Merkez Bankası Bilanço Büyüklüğü (Trilyon USD)", "İlgili merkez bankasının toplam aktif büyüklüğü (ABD Doları cinsinden). Küresel likidite döngüsünün (QE genişleme / QT daralma) ana bileşeni."],
      en: ["Central Bank Balance Sheet ($ Trillions)", "Total central bank assets converted to USD — core driver of global liquidity cycles (QE vs QT)."]
    },
    "yoy": {
      tr: ["Yıllık Değişim (YoY %)", "Bir önceki yılın aynı dönemine göre yüzde değişim."],
      en: ["Year-over-Year Change (YoY %)", "Percentage change versus the exact same period one year earlier."]
    },
    "donem": {
      tr: ["Veri Dönemi / Güncellik", "İlgili göstergenin kapsadığı en son kesinleşen veya açıklanan resmî gözlem tarihi."],
      en: ["Data Vintage / Period", "Latest official reporting period or market close covered by this series."]
    },
    "kaynak": {
      tr: ["Birincil Resmî Kaynak", "Verinin doğrudan alındığı uluslararası kurum (IMF, OECD, BIS), ulusal merkez bankası, hazine veya istatistik kurumu."],
      en: ["Primary Official Source", "Authoritative international agency, national central bank, treasury, or statistical office."]
    },
    "durum": {
      tr: ["Otomatik Tazelik & Gecikme Durumu", "Her kalemin resmî yayın takvimine göre güncel mi yoksa gecikmiş mi olduğunu (bugün > son güncelleme günü) otomatik denetler."],
      en: ["Automated Freshness & Lag Status", "Automatically verifies whether each series is current or overdue relative to its official release calendar."]
    }
  };

  function normKey(raw) {
    return String(raw || "")
      .replace(/[▲▼⇅]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase()
      .replace(/ı/g, "i").replace(/İ/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u")
      .replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c");
  }

  function resolveTip(th) {
    const skey = th.dataset.skey || "";
    const txt = normKey(th.textContent);
    const tblId = th.closest(".table-wrap")?.id || th.closest("table")?.id || th.closest("section.card")?.id || "";

    // 1. Exact data-skey disambiguation (highest precision)
    if (skey === "dev26") return TIPS.sapma;
    if (skey === "dev_med5" || skey === "dev") return TIPS.sapma_season;
    if (skey === "diff_bp") return tblId.includes("Pos") || tblId.includes("pos") ? TIPS.yab_fark : TIPS.cds_fark;
    if (skey === "diff") return TIPS.yab_fark;
    if (skey === "pos_z10") return TIPS.z10_pos;
    if (skey === "y10_z10") return TIPS.y10_z10;
    if (skey === "reer_z10") return TIPS.reer_z10;
    if (skey === "pm_score") return TIPS.pm_skor;
    if (skey === "imp26") return TIPS.durtu_26;
    if (skey === "imp25") return TIPS.durtu_25;
    if (skey === "wall_27_gdp") return TIPS.wall_27_gsyh;
    if (skey === "wall_27") return TIPS.wall_2027;
    if (skey === "wall_3y") return TIPS.wall_3y_borc;
    if (skey === "net_sup") return TIPS.net_arz;
    if (skey === "fx_pct") return TIPS.doviz_borc;
    if (skey === "notch_gap") return TIPS.kademe_farki;
    if (skey === "cred") return TIPS.kredibilite;
    if (skey === "score" && tblId.includes("Stress")) return TIPS.stres_duzeyi;

    // 2. Year columns in 2019–2027 annual dossier table
    if (/^20(19|2[0-5])$/.test(txt)) {
      return {
        tr: [`${txt} Kesin Gerçekleşme`, `${txt} yılına ait kesinleşmiş IMF WEO / Fiscal Monitor ve ulusal resmî yıl sonu verileri.`],
        en: [`${txt} Final Actuals`, `Final realized ${txt} annual outturns from IMF WEO / Fiscal Monitor and official national releases.`]
      };
    }
    if (txt === "2026t" || txt === "2026e") return TIPS["2026t"];
    if (txt === "2027b") return TIPS["2027b"];

    // 3. Normalized text matching (TR & EN)
    const map = [
      [/^(ulke|country|ulke & takvim|country & fy)/, "ulke"],
      [/^s&p \/ moody/, "sp_moodys_fitch"],
      [/^(s&p|resmi s&p|official s&p)$/, "sp"],
      [/^(gsyh|gdp)/, "gsyh_mr"],
      [/^(25 kesin|2025 kesin|25 act|2025 act)/, "25_kesin"],
      [/^(24 kesin|2024 kesin|24 act|2024 act)/, "24_kesin"],
      [/^(25 hedef|2025 hedef|25 plan|2025 plan)/, "25_hedef"],
      [/^(26 hedef|2026 hedef|26 plan|2026 plan)/, "26_hedef"],
      [/^(26 denge|26 bal|butce %|fiscal %|butce$)/, "26_denge"],
      [/^capb/, "capb"],
      [/^(sapma|dev|mevsim sapmasi|seasonal dev)/, tblId.includes("Seas") || tblId.includes("seas") ? "sapma_season" : "sapma"],
      [/^(brut borc|gross debt|borc$|debt$)/, "brut_borc"],
      [/^(net borc|net debt)/, "net_borc"],
      [/^gfn/, "gfn"],
      [/^(vergi|tax)/, "vergi"],
      [/^(savunma|defense)/, "savunma"],
      [/^(faiz \(ef|rate \(eff|politika faizi|policy rate)/, "faiz_ef"],
      [/^(efektif|effective|eff)/, "efektif"],
      [/^(buyume|growth)/, "buyume"],
      [/^(gerc\. hizi|exec pace|gerc\. \(%|exec \(%|fiili|actual %)/, "gerc_hizi"],
      [/^(duz|linear)/, "duz"],
      [/^(5y med|5y median)/, "5y_med"],
      [/^(ima 26|ima edilen|implied)/, "ima_26"],
      [/^(kilitli|rigid)/, "kilitli_pay"],
      [/^(uretken|productive)/, "uretken_pay"],
      [/^(sosyal|social)/, "sosyal"],
      [/^(altyapi|infra)/, "altyapi"],
      [/^(stres|stress)/, "stres_duzeyi"],
      [/^(ort\. vade|vade|avg mat|mat$)/, "ort_vade"],
      [/^(12a fiyat|12m rep)/, "12a_fiyatlama"],
      [/^(doviz borc|doviz %|fx debt|fx %)/, "doviz_borc"],
      [/^\+100bp/, "faiz_sok_100"],
      [/^(%20 kur|20% fx)/, "kur_sok_20"],
      [/^(gorunum|outlook)/, "gorunum"],
      [/^pm skor|^pm score/, "pm_skor"],
      [/^mali|^fiscal.*30/, "mali_30"],
      [/^dis\b|^ext.*25/, "dis_25"],
      [/^para\b|^mon.*25/, "para_25"],
      [/^buy\/oz|^grw\/prv/, "buy_oz_20"],
      [/^5y cds/, "cds_5y"],
      [/^piyasa cds|^mkt cds/, "piyasa_cds"],
      [/^model adil|^fair cds/, "model_adil"],
      [/^model fark|^fark \(bp\)|^gap \(bp\)/, "cds_fark"],
      [/^fark$|^gap$/, "yab_fark"],
      [/^cds-ima|^cds-imp/, "cds_ima_not"],
      [/^kademe farki|^notch gap/, "kademe_farki"],
      [/^(sinyal|signal|goreli deger|rel\. value)/, "sinyal"],
      [/^10y reel|^10y real \(lt|^10y lt real/, "10y_reel_uv"],
      [/^2y reel|^2y real/, "y2_reel_ea"],
      [/^10y ex-post/, "y10_expost"],
      [/^reer z10|^10y z-skor|^10y z-score/, "reer_z10"],
      [/^bis reer/, "bis_reer"],
      [/^5y med sap|^5y med dev/, "med5_sap"],
      [/^ikiz|^twin/, "ikiz_denge"],
      [/^makro rejim|^macro regime/, "makro_rejim"],
      [/^strateji|^strategy/, "strateji"],
      [/^2y$/, "y2"],
      [/^5y$/, "y5"],
      [/^10y(%| )?$|^10y %$/, "y10"],
      [/^30y$/, "y30"],
      [/^2s10s/, "s2s10"],
      [/^10s30s/, "s10s30"],
      [/^2y[−-]ef/, "y2_ef"],
      [/^10y 5ymed/, "y10_5ymed"],
      [/^10y z10/, "y10_z10"],
      [/^10y %?dilim|^10y %?ile/, "y10_dilim"],
      [/^ithalat|^imp\. cov/, "ithalat"],
      [/^rez \/ kv|^res \/ st/, "rez_kv"],
      [/^ex-ante/, "ex_ante"],
      [/^25 durtu|^25 imp/, "durtu_25"],
      [/^26 durtu|^26 imp/, "durtu_26"],
      [/^26 faiz|^26 rate/, "faiz_delta_26"],
      [/^imf buy rev|^imf grw rev/, "imf_buy_rev"],
      [/^imf but rev|^imf fis rev/, "imf_but_rev"],
      [/^net enj|^net eng/, "net_enj"],
      [/^cari δ|^cari Δ|^ca Δ|^ca δ/, "cari_delta"],
      [/^cari|^ca\b/, "ikiz_denge"],
      [/^tufe δ|^tufe Δ|^cpi Δ|^cpi δ/, "tufe_delta"],
      [/^butce δ|^butce Δ|^fis Δ|^fis δ/, "butce_delta"],
      [/^kur borc|^fx debt Δ/, "kur_borc_delta"],
      [/^net etki|^net impact/, "net_etki"],
      [/^kamu 24|^pub 24/, "kamu_24"],
      [/^hh 24/, "hh_24"],
      [/^srk 24|^corp 24/, "srk_24"],
      [/^toplam 24|^total 24/, "toplam_24"],
      [/^kamu borcu sah|^investor base/, "sahiplik"],
      [/^yabanci|^foreign/, "yabanci_pay"],
      [/^10y med$/, "yab_10y_med"],
      [/^z10$/, "z10_pos"],
      [/^endeks|^index/, "endeks_agirlik"],
      [/^2027 \$mr|^2027 \$b/, "wall_2027"],
      [/^27 %gsyh|^%27 gsyh|^27 %gdp/, "wall_27_gsyh"],
      [/^3y %borc|^%3y borc|^3y %debt|^3y yenileme|^3y roll/, "wall_3y_borc"],
      [/^net arz|^net sup/, "net_arz"],
      [/^kredibilite|^credib/, "kredibilite"],
      [/^25 sapma|^25 dev/, "25_sapma"],
      [/^26 sapma|^26 dev/, "sapma"],
      [/^olay riski|^event risk/, "olay_riski"],
      [/^(fed|ecb|boj|pboc) \(\$t\)/, "g4_cb"],
      [/^yoy/, "yoy"],
      [/^(veri donemi|donem|period|vintage)/, "donem"],
      [/^(birincil kaynak|kaynak|source)/, "kaynak"],
      [/^(durum|status)/, "durum"]
    ];

    for (const [re, key] of map) {
      if (re.test(txt)) return TIPS[key];
    }
    return null;
  }

  let tipEl = null;
  let activeTh = null;

  function ensureTipEl() {
    if (tipEl) return tipEl;
    tipEl = document.createElement("div");
    tipEl.id = "thTip";
    tipEl.className = "th-tip";
    tipEl.setAttribute("role", "tooltip");
    document.body.appendChild(tipEl);
    window.addEventListener("scroll", hide, { passive: true, capture: true });
    return tipEl;
  }

  function show(th, tipObj, lang) {
    const el = ensureTipEl();
    const pair = tipObj[lang] || tipObj.tr;
    if (!pair) return;
    const isSort = th.classList.contains("sortable") || th.hasAttribute("data-skey");
    const footTxt = isSort
      ? (lang === "tr" ? "↕ Sıralamak için sütun başlığına tıklayın" : "↕ Click column header to sort")
      : (lang === "tr" ? "G20 Kamu Hesabı · Birincil Kaynak Tanımı" : "G20 Public Finance · Primary Definition");
    el.innerHTML = `
      <div class="th-tip-title">${pair[0]}</div>
      <div class="th-tip-body">${pair[1]}</div>
      <div class="th-tip-foot">${footTxt}</div>
    `;
    el.classList.add("open");
    activeTh = th;

    // Position smartly below header (flip above if near bottom) and clamp horizontally inside viewport
    const r = th.getBoundingClientRect();
    const tr = el.getBoundingClientRect();
    let left = r.left + r.width / 2 - tr.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - tr.width - 12, left));
    let top = r.bottom + 8;
    if (top + tr.height > window.innerHeight - 12) {
      top = Math.max(12, r.top - tr.height - 8);
    }
    el.style.left = Math.round(left) + "px";
    el.style.top = Math.round(top) + "px";
  }

  function hide() {
    if (tipEl) tipEl.classList.remove("open");
    activeTh = null;
  }

  function attach(root, lang = "tr") {
    if (!root) return;
    root.querySelectorAll("table.g20-table thead th").forEach((th) => {
      if (th.dataset.thTipBound === lang) return;
      const tipObj = resolveTip(th);
      if (!tipObj) return;
      th.dataset.thTipBound = lang;
      th.classList.add("th-has-tip");
      // Remove raw native title so OS tooltip never collides with our crisp editorial card
      th.removeAttribute("title");
      th.addEventListener("pointerenter", () => show(th, tipObj, lang));
      th.addEventListener("pointerleave", () => { if (activeTh === th) hide(); });
      th.addEventListener("click", hide);
    });
  }

  window.G20ColTips = { attach, hide };
})();
