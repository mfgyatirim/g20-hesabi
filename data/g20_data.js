/* Otomatik üretilmiştir: scripts/fetch_g20_data.py */
window.G20_DATA = {
  "meta": {
    "version": "2027.01.01-v9",
    "updated_at": "2027-01-01",
    "updated_label_tr": "1 Ocak 2027",
    "updated_label_en": "January 01, 2027",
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
      },
      {
        "id": "BIS_TC",
        "name": "BIS Total Credit Statistics (WS_TC 2024-Q4) & World Government Bonds 5Y Sovereign CDS (Dec 2026)",
        "url": "https://data.bis.org/topics/TOTAL_CREDIT"
      },
      {
        "id": "CB",
        "name": "Merkez bankaları: BoJ, BoE, RBA, RBI, SARB, CBR, Bank of Korea, Banxico, Bank Indonesia, NBP, Riksbank (Fransa tahvili)",
        "url": "https://www.bis.org/cbanks.htm"
      },
      {
        "id": "MOF",
        "name": "Hazine ve tahvil piyasası kurumları: MoF Japan, ChinaBond, Tesouro Nacional",
        "url": "https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/index.htm"
      },
      {
        "id": "STAT",
        "name": "İstatistik kurumları: TÜİK, Eurostat, BLS, ONS, StatCan, IBGE, ABS, INDEC, NBS, e-Stat, Rosstat, BPS, KOSTAT",
        "url": "https://ec.europa.eu/eurostat"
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
        "note_tr": "AÇIKLANDI (15 Ara): İlk 11 ayda harcama 17,35 tr TL, gelir 15,17 tr TL, açık −2,18 tr TL (Kasım +143,7 mr TL fazla). Site güncellendi.",
        "note_en": "RELEASED (Dec 15): 11M outlays TRY 17.35T, rev 15.17T, deficit −2.18T (Nov +143.7B surplus). Live data updated.",
        "released": true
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
        "date": "2026-12-21",
        "code": "TUR",
        "inst": "TBMM / HMB",
        "type": "fiscal",
        "tr": "7600 s. 2027 Bütçe Kanunu Kabulü & Kasım 2026 Borç Stoku",
        "en": "Law 7600 FY2027 Budget Passage & Nov 2026 Debt Stock",
        "note_tr": "GERÇEKLEŞTİ (21 Ara): 2027 Bütçe Kanunu TBMM'de kabul edildi (27,31 tr gider, −%3,5 GSYH açık); HMB Kasım borç stoku 16,65 tr TL, döviz %49,9, vade 4,0 yıl.",
        "note_en": "COMPLETED (Dec 21): FY2027 Budget passed Parliament (TRY 27.31T outlays, −3.5% GDP deficit); HMB Nov debt stock TRY 16.65T, FX 49.9%, avg mat 4.0y.",
        "released": true
      },
      {
        "date": "2026-12-22",
        "code": "GBR",
        "inst": "UK ONS",
        "type": "fiscal",
        "tr": "Kasım 2026 Kamu Sektörü Net Borçlanması (PSNB)",
        "en": "Nov 2026 Public Sector Net Borrowing (PSNB)",
        "note_tr": "AÇIKLANDI (22 Ara · ONS Otomatik): Nis–Kas 2026 (8 Ay) net borçlanma −£117,1 mr (gelir £743,4 mr, harcama £860,5 mr). Site otomatik güncellendi.",
        "note_en": "RELEASED (Dec 22 · ONS Auto): Apr–Nov 2026 (8M) PSNB −£117.1B (receipts £743.4B, outlays £860.5B). Auto-synced live.",
        "released": true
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
        "note_tr": "9 Aralık'taki +25 bp (%4,00–4,25) FOMC artışı sonrası 2027'nin ilk toplantısı",
        "note_en": "First 2027 FOMC meeting following Dec 9 +25 bps hike to 4.00–4.25%"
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
    ],
    "scope_note_tr": "19 Egemen G20 Ülkesi + Avrupa Birliği (AB-27) ayrı izlenir. Afrika Birliği (AU) 2023’te G20 tam üyesi olmuş olup çoklu-ülke maliye istatistikleri IMF Fiscal Monitor’de standart konsolide edilmediğinden kapsam dışı not edilmiştir. AB satırında GSYH AB-27, bütçe ve borç oranları Euro Bölgesi kapsamındadır.",
    "scope_note_en": "19 Sovereign G20 Nations tracked separately from the European Union (EU-27). The African Union (AU, G20 member since 2023) is noted outside harmonized IMF Fiscal Monitor country series. In the EU row, GDP covers the EU-27 while budget and debt ratios cover the Euro Area.",
    "provenance": {
      "fiscal_imf": {
        "period_tr": "2019–2025 Kesin · 2026T/2027B Tahmin",
        "period_en": "2019–2025 Actual · 2026E/2027B Est.",
        "source": "IMF Fiscal Monitor & WEO (Eki 2026) · IMF SDMX 3.0 (GFS_BS · MFS · MCDREO)",
        "kind_tr": "Karma (Kesin + Tahmin)",
        "kind_en": "Mixed (Actual + Est.)",
        "freq_tr": "Yılda 2 kez",
        "freq_en": "Semi-annual",
        "url": "https://www.imf.org/external/datamapper/",
        "mode": "auto",
        "as_of": "2026-10",
        "max_age_days": 215
      },
      "ytd_treasury": {
        "period_tr": "TR (HMB Kas 2026), ABD (MTS), BK (ONS Kas 2026) otomatik · diğer 17 ekonomi ulusal hazine yayınında elle",
        "period_en": "TR (HMB Nov 2026), US (MTS), UK (ONS Nov 2026) automatic · other 17 economies updated on treasury release",
        "source": "20 Ulusal Hazine & Maliye Bakanlığı",
        "kind_tr": "Fiilî Gerçekleşme",
        "kind_en": "Actual Outturn",
        "freq_tr": "Aylık / Çeyreklik",
        "freq_en": "Monthly / Quarterly",
        "url": "https://www.hmb.gov.tr/",
        "mode": "mixed",
        "as_of": "2026-11",
        "max_age_days": 75
      },
      "policy_rates": {
        "period_tr": "2019–2025 BIS yıl sonu · güncel oran 17 ülkede merkez bankasından (30 Ara 2026 – 1 Oca 2027) · BIS'ten: Çin · elle: Suudi Arabistan, Arjantin",
        "period_en": "2019–2025 BIS year-end · current rate from the central bank in 17 countries (Dec 30, 2026 – Jan 1, 2027) · via BIS: China · by hand: Saudi Arabia, Argentina",
        "source": "BIS WS_CBPOL · Fed · ECB · TCMB · Ulusal MB",
        "kind_tr": "Resmî Karar",
        "kind_en": "Official Decision",
        "freq_tr": "Toplantı bazlı",
        "freq_en": "Per meeting",
        "url": "https://data.bis.org/",
        "mode": "mixed",
        "as_of": "2026-12-30",
        "max_age_days": 14
      },
      "cpi_latest": {
        "period_tr": "Eki 2026 – Kas 2026 · 17 ülke istatistik kurumundan otomatik · yayımlandığında elle, yoksa BIS'ten: Hindistan, Meksika, Suudi Arabistan",
        "period_en": "Oct 2026 – Nov 2026 · 17 countries automatic from the statistics office · by hand on release, otherwise from BIS: India, Mexico, Saudi Arabia",
        "source": "TÜİK · BLS · Eurostat · IBGE · NBS · Ulusal İstat.",
        "kind_tr": "Fiilî Gerçekleşme",
        "kind_en": "Actual Release",
        "freq_tr": "Aylık",
        "freq_en": "Monthly",
        "url": "https://data.tuik.gov.tr/",
        "mode": "mixed",
        "as_of": "2026-10",
        "max_age_days": 75
      },
      "reer_bis": {
        "period_tr": "Kasım 2026 (10 Yıllık Seri)",
        "period_en": "Nov 2026 (10Y Window)",
        "source": "BIS Broad REER (FRED RB..BIS · 2020=100)",
        "kind_tr": "Resmî Endeks + 10Y Z-Skor",
        "kind_en": "Official Index + 10Y Z-Score",
        "freq_tr": "Aylık",
        "freq_en": "Monthly",
        "url": "https://fred.stlouisfed.org/series/RBTRBIS",
        "mode": "auto",
        "as_of": "2026-11",
        "max_age_days": 60
      },
      "bis_total_credit": {
        "period_tr": "2024-Q4 (Eş Dönem: BIS Özel + IMF 2024 Kamu)",
        "period_en": "2024-Q4 (Same Period: BIS Private + IMF 2024 Public)",
        "source": "BIS Total Credit (WS_TC) + IMF Fiscal Monitor",
        "kind_tr": "Eş Dönemli Gerçekleşme",
        "kind_en": "Same-Period Actual",
        "freq_tr": "Çeyreklik",
        "freq_en": "Quarterly",
        "url": "https://data.bis.org/topics/TOTAL_CREDIT",
        "mode": "manual"
      },
      "yields_cds": {
        "period_tr": "14 ülke otomatik (17 Ara 2026 – 31 Ara 2026) · elle: İtalya, Meksika, Türkiye, Endonezya, Suudi Arabistan, Arjantin · tüm CDS'ler elle girilir",
        "period_en": "14 countries automatic (Dec 17, 2026 – Dec 31, 2026) · by hand: Italy, Mexico, Türkiye, Indonesia, Saudi Arabia, Argentina · all CDS entered by hand",
        "source": "Ulusal merkez bankaları ve hazineler (ülke tablosunda) · World Gov Bonds 5Y CDS",
        "kind_tr": "Piyasa Kapanışı",
        "kind_en": "Market Close",
        "freq_tr": "Günlük",
        "freq_en": "Daily",
        "url": "https://fred.stlouisfed.org/series/DGS10",
        "mode": "mixed",
        "as_of": "2026-12-17",
        "max_age_days": 14
      },
      "tur_hmb_tcmb": {
        "period_tr": "TCMB Rezerv: 4 Ara 2026 · HMB Borç: 31 Eki 2026",
        "period_en": "CBRT Reserves: Dec 4, 2026 · HMB Debt: Oct 31, 2026",
        "source": "TCMB Haftalık Rezerv · HMB Kamu Borç Yönetimi Raporu",
        "kind_tr": "Fiilî Gerçekleşme",
        "kind_en": "Actual Release",
        "freq_tr": "Haftalık / Aylık",
        "freq_en": "Weekly / Monthly",
        "url": "https://www.hmb.gov.tr/",
        "mode": "manual",
        "due": "2026-12-25"
      },
      "g4_liquidity": {
        "period_tr": "Fed 30 Ara 2026 · ECB 25 Ara 2026 · BoJ Kas 2026 · Brent 29 Ara 2026 · PBoC elle girilir",
        "period_en": "Fed Dec 30, 2026 · ECB Dec 25, 2026 · BoJ Nov 2026 · Brent Dec 29, 2026 · PBoC entered by hand",
        "source": "FRED WALCL · ECBASSETSW · JPNASSETS · DCOILBRENTEU · PBoC",
        "kind_tr": "Haftalık / Aylık Yayın",
        "kind_en": "Weekly / Monthly Release",
        "freq_tr": "Haftalık",
        "freq_en": "Weekly",
        "url": "https://fred.stlouisfed.org/series/WALCL",
        "mode": "mixed",
        "as_of": "2026-12-30",
        "max_age_days": 14
      },
      "maturity_wall": {
        "period_tr": "30 Kas 2026 (ABD MSPD, 465 CUSIP) · Ara 2026 (HMB/AFT/MEF/MoF/STN, elle girilir)",
        "period_en": "Nov 30, 2026 (US MSPD, 465 CUSIPs) · Dec 2026 (HMB/AFT/MEF/MoF/STN, entered by hand)",
        "source": "US Treasury Fiscal Data API · HMB · AFT · MEF · MoF · Tesouro · OECD 2026",
        "url": "https://fiscaldata.treasury.gov/datasets/monthly-statement-public-debt/",
        "kind_tr": "Resmî Takvim (6) + Profil Modeli (14)",
        "kind_en": "Official Schedule (6) + Profile Model (14)",
        "freq_tr": "Aylık / Çeyreklik",
        "freq_en": "Monthly / Quarterly",
        "mode": "mixed",
        "as_of": "2026-11-30",
        "max_age_days": 45
      },
      "budget_seasonality": {
        "period_tr": "TR 7 kalem (HMB Kas 2026) otomatik · diğer ülkeler ulusal hazine takviminde",
        "period_en": "TR 7 items (HMB Nov 2026) automatic · other economies on national treasury schedule",
        "source": "HMB Muhasebat (2021–2026) · Ulusal Hazineler · IMF FM",
        "url": "https://mfgyatirim.github.io/kamu-hesabi/butce-tahmini.html#kalibrasyon",
        "kind_tr": "Gerçekleşme + 5Y Medyan Hesap",
        "kind_en": "Actuals + 5Y Median Calc",
        "freq_tr": "Aylık",
        "freq_en": "Monthly",
        "mode": "mixed",
        "as_of": "2026-11",
        "max_age_days": 60
      },
      "fx_rates": {
        "source": "BIS WS_XRU (Yıllık/Aylık/Günlük) · ECB EXR · TCMB",
        "kind_tr": "Resmî Kur (Akım=Ort. / Stok=Spot)",
        "kind_en": "Official FX (Flow=Avg / Stock=Spot)",
        "url": "https://data.bis.org/topics/XRU",
        "mode": "auto",
        "as_of": "2026-12-04",
        "max_age_days": 14,
        "period_tr": "2019–2026 BIS dönem ort. · Spot: TCMB 22 Ara 2026, ECB 22 Ara 2026, BIS (RUB/ARS) 4 Ara 2026",
        "period_en": "2019–2026 BIS period avg · Spot: CBRT Dec 22, 2026, ECB Dec 22, 2026, BIS (RUB/ARS) Dec 4, 2026",
        "freq_tr": "Günlük",
        "freq_en": "Daily"
      }
    },
    "updated": "2027-01-01",
    "api_watermarks": {
      "usa_policy": "2026-12-31",
      "ecb_policy": "2026-12-23",
      "can_policy": "2026-12-30",
      "bra_policy": "2027-01-01",
      "usa_yields": "2026-12-30",
      "deu_yields": "2026-12-29",
      "can_yields": "2026-12-30",
      "usa_g4": "2026-12-30",
      "ecb_g4": "2026-12-25",
      "jpn_g4": "2026-11-01",
      "brent": "2026-12-29",
      "ecb_policy_checked": "2027-01-01",
      "imf_sdmx_supplements": "2027-01-01"
    },
    "feeds": {
      "SAU": {
        "policy": {
          "date": "2026-12-15",
          "manual": true,
          "exact": false,
          "due": "2027-01-29",
          "known": 4.75,
          "meeting": ""
        },
        "cpi": {
          "period": "2026-11",
          "due": "2027-01-19",
          "manual": true
        },
        "yields": {
          "hand": [
            "y2",
            "y5",
            "y10",
            "y30"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-09",
          "manual": true,
          "due": "2027-02-14"
        }
      },
      "PHL": {
        "cpi": {
          "src": "BIS",
          "period": "2026-10",
          "due": "2027-01-27"
        },
        "policy": {
          "src": "BIS",
          "date": "2026-12-11",
          "due": "2027-01-05",
          "known": 5.5
        },
        "yields": {
          "hand": [
            "y2",
            "y10"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        }
      },
      "EUN": {
        "yields": {
          "src": "ECB YC",
          "auto": {
            "y2": "2026-12-29",
            "y5": "2026-12-29",
            "y10": "2026-12-29",
            "y30": "2026-12-29"
          },
          "date": "2026-12-29",
          "due": "2027-01-08"
        },
        "policy": {
          "src": "ECB",
          "date": "2027-01-01",
          "due": "2027-01-11",
          "known": 2.75,
          "meeting": "2026-12-17"
        },
        "cpi": {
          "src": "Eurostat HICP",
          "period": "2026-11",
          "due": "2027-01-22"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-06",
          "manual": true,
          "due": "2027-01-23"
        }
      },
      "JPN": {
        "yields": {
          "src": "MoF Japan",
          "auto": {
            "y2": "2026-12-25",
            "y5": "2026-12-25",
            "y10": "2026-12-25",
            "y30": "2026-12-25"
          },
          "date": "2026-12-25",
          "due": "2027-01-04"
        },
        "policy": {
          "src": "BoJ",
          "date": "2027-01-01",
          "since": "2026-12-21",
          "due": "2027-01-11",
          "known": 1.5,
          "meeting": "2026-12-18"
        },
        "cpi": {
          "src": "e-Stat",
          "period": "2026-11",
          "due": "2027-01-26"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2027-01-31"
        }
      },
      "AUS": {
        "yields": {
          "src": "RBA",
          "auto": {
            "y2": "2026-12-23",
            "y5": "2026-12-23",
            "y10": "2026-12-23"
          },
          "date": "2026-12-23",
          "due": "2027-01-06",
          "hand": [
            "y30"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "policy": {
          "src": "RBA",
          "date": "2026-12-30",
          "due": "2027-01-13",
          "known": 4.85,
          "meeting": ""
        },
        "cpi": {
          "src": "ABS",
          "period": "2026-10",
          "due": "2027-01-02"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-06",
          "manual": true,
          "due": "2026-12-30"
        }
      },
      "KOR": {
        "yields": {
          "src": "Bank of Korea",
          "auto": {
            "y2": "2026-12-31",
            "y5": "2026-12-31",
            "y10": "2026-12-31",
            "y30": "2026-12-31"
          },
          "date": "2026-12-31",
          "due": "2027-01-10"
        },
        "policy": {
          "src": "Bank of Korea",
          "date": "2026-12-30",
          "due": "2027-01-09",
          "known": 3.25,
          "meeting": ""
        },
        "cpi": {
          "src": "KOSTAT",
          "period": "2026-11",
          "due": "2027-01-08"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2027-01-17"
        }
      },
      "CHN": {
        "yields": {
          "src": "ChinaBond",
          "auto": {
            "y2": "2026-12-31",
            "y5": "2026-12-31",
            "y10": "2026-12-31",
            "y30": "2026-12-31"
          },
          "date": "2026-12-31",
          "due": "2027-01-10"
        },
        "policy": {
          "src": "BIS",
          "date": "2026-12-15",
          "due": "2027-01-09",
          "known": 3,
          "meeting": ""
        },
        "cpi": {
          "src": "NBS",
          "period": "2026-11",
          "due": "2027-01-14"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2026-12-30"
        }
      },
      "RUS": {
        "yields": {
          "src": "CBR",
          "auto": {
            "y2": "2026-12-30",
            "y5": "2026-12-30",
            "y10": "2026-12-30",
            "y30": "2026-12-30"
          },
          "date": "2026-12-30",
          "due": "2027-01-09"
        },
        "policy": {
          "src": "CBR",
          "date": "2026-12-30",
          "due": "2027-01-09",
          "known": 14,
          "meeting": "2026-12-18"
        },
        "cpi": {
          "src": "Rosstat",
          "period": "2026-11",
          "due": "2027-01-18"
        },
        "ytd": {
          "period": "2026-11",
          "manual": true,
          "due": "2027-01-15"
        }
      },
      "IND": {
        "yields": {
          "src": "RBI",
          "auto": {
            "y5": "2026-12-30",
            "y10": "2026-12-30",
            "y30": "2026-12-30"
          },
          "date": "2026-12-30",
          "due": "2027-01-09",
          "hand": [
            "y2"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "policy": {
          "src": "RBI",
          "date": "2026-12-31",
          "due": "2027-01-10",
          "known": 6,
          "meeting": ""
        },
        "cpi": {
          "period": "2026-11",
          "due": "2027-01-17",
          "manual": true
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2027-01-02"
        }
      },
      "ZAF": {
        "yields": {
          "src": "SARB",
          "auto": {
            "y10": "2026-12-30"
          },
          "date": "2026-12-30",
          "due": "2027-01-09",
          "hand": [
            "y2",
            "y5",
            "y30"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "policy": {
          "src": "SARB",
          "date": "2026-12-31",
          "due": "2027-01-10",
          "known": 7.25,
          "meeting": ""
        },
        "cpi": {
          "period": "2026-11",
          "due": "2027-01-27",
          "src": "StatsSA"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2027-01-02"
        }
      },
      "GBR": {
        "yields": {
          "src": "Bank of England",
          "auto": {
            "y5": "2026-12-17",
            "y10": "2026-12-17",
            "y2": "2026-12-17",
            "y30": "2026-12-17"
          },
          "date": "2026-12-17",
          "due": "2026-12-27"
        },
        "policy": {
          "src": "Bank of England",
          "date": "2026-12-30",
          "due": "2027-01-09",
          "known": 4,
          "meeting": "2026-12-17"
        },
        "cpi": {
          "src": "ONS",
          "period": "2026-11",
          "due": "2027-01-25"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-11",
          "manual": false,
          "due": "2027-01-24",
          "src": "ONS"
        }
      },
      "BRA": {
        "yields": {
          "src": "Tesouro Nacional",
          "auto": {
            "y2": "2026-12-30",
            "y5": "2026-12-30",
            "y10": "2026-12-30"
          },
          "date": "2026-12-30",
          "due": "2027-01-09",
          "hand": [
            "y30"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "policy": {
          "src": "BCB",
          "date": "2027-01-01",
          "due": "2027-01-11",
          "known": 13.75,
          "meeting": ""
        },
        "cpi": {
          "src": "IBGE (IPCA)",
          "period": "2026-11",
          "due": "2027-01-15"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2027-01-01"
        }
      },
      "FRA": {
        "yields": {
          "src": "Riksbank",
          "auto": {
            "y10": "2026-12-30",
            "y5": "2026-12-30"
          },
          "date": "2026-12-30",
          "due": "2027-01-09",
          "hand": [
            "y2",
            "y30"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "policy": {
          "src": "ECB",
          "date": "2027-01-01",
          "due": "2027-01-11",
          "known": 2.75,
          "meeting": "2026-12-17"
        },
        "cpi": {
          "src": "Eurostat HICP",
          "period": "2026-11",
          "due": "2027-01-22"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2027-01-07"
        }
      },
      "USA": {
        "policy": {
          "src": "FRED",
          "date": "2026-12-31",
          "due": "2027-01-10",
          "known": 4.13,
          "meeting": ""
        },
        "cpi": {
          "src": "BLS",
          "period": "2026-11",
          "due": "2027-01-18"
        },
        "yields": {
          "src": "FRED",
          "auto": {
            "y2": "2026-12-30",
            "y5": "2026-12-30",
            "y10": "2026-12-30",
            "y30": "2026-12-30"
          },
          "date": "2026-12-30",
          "due": "2027-01-09"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-09",
          "manual": false,
          "due": "2027-01-15",
          "src": "U.S. Treasury MTS"
        }
      },
      "DEU": {
        "policy": {
          "src": "ECB",
          "date": "2027-01-01",
          "due": "2027-01-11",
          "known": 2.75,
          "meeting": "2026-12-17"
        },
        "cpi": {
          "src": "Eurostat HICP",
          "period": "2026-11",
          "due": "2027-01-22"
        },
        "yields": {
          "src": "ECB AAA",
          "auto": {
            "y2": "2026-12-29",
            "y5": "2026-12-29",
            "y10": "2026-12-29",
            "y30": "2026-12-29"
          },
          "date": "2026-12-29",
          "due": "2027-01-08"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-06",
          "manual": true,
          "due": "2027-03-01"
        }
      },
      "ITA": {
        "policy": {
          "src": "ECB",
          "date": "2027-01-01",
          "due": "2027-01-11",
          "known": 2.75,
          "meeting": "2026-12-17"
        },
        "cpi": {
          "src": "Eurostat HICP",
          "period": "2026-11",
          "due": "2027-01-22"
        },
        "yields": {
          "hand": [
            "y2",
            "y5",
            "y10",
            "y30"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2026-12-20"
        }
      },
      "CAN": {
        "policy": {
          "src": "Bank of Canada",
          "date": "2026-12-30",
          "due": "2027-01-09",
          "known": 2.75,
          "meeting": ""
        },
        "cpi": {
          "src": "StatCan",
          "period": "2026-11",
          "due": "2027-01-23"
        },
        "yields": {
          "src": "Bank of Canada",
          "auto": {
            "y2": "2026-12-30",
            "y5": "2026-12-30",
            "y10": "2026-12-30",
            "y30": "2026-12-30"
          },
          "date": "2026-12-30",
          "due": "2027-01-09"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-09",
          "manual": true,
          "due": "2027-01-01"
        }
      },
      "MEX": {
        "policy": {
          "src": "Banxico",
          "date": "2027-01-01",
          "due": "2027-01-11",
          "known": 6.25,
          "meeting": ""
        },
        "cpi": {
          "period": "2026-11",
          "due": "2027-01-12",
          "manual": true
        },
        "yields": {
          "hand": [
            "y2",
            "y5",
            "y10",
            "y30"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2027-01-02"
        }
      },
      "TUR": {
        "policy": {
          "src": "TCMB",
          "date": "2027-01-01",
          "since": "2026-10-23",
          "due": "2027-01-11",
          "known": 36,
          "meeting": ""
        },
        "cpi": {
          "src": "TÜİK",
          "period": "2026-11",
          "due": "2027-01-08"
        },
        "yields": {
          "hand": [
            "y2",
            "y5",
            "y10"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-11",
          "manual": false,
          "due": "2027-01-18",
          "src": "HMB"
        }
      },
      "IDN": {
        "policy": {
          "src": "Bank Indonesia",
          "date": "2027-01-01",
          "since": "2026-12-16",
          "due": "2027-01-11",
          "known": 6.25,
          "meeting": ""
        },
        "cpi": {
          "src": "BPS",
          "period": "2026-11",
          "due": "2027-01-08"
        },
        "yields": {
          "hand": [
            "y2",
            "y5",
            "y10",
            "y30"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-11",
          "manual": true,
          "due": "2027-02-01"
        }
      },
      "ARG": {
        "policy": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2027-01-29",
          "known": 29,
          "meeting": ""
        },
        "cpi": {
          "src": "INDEC",
          "period": "2026-11",
          "due": "2027-01-18"
        },
        "yields": {
          "hand": [
            "y2",
            "y5",
            "y10"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        },
        "ytd": {
          "period": "2026-10",
          "manual": true,
          "due": "2026-12-22"
        }
      },
      "POL": {
        "policy": {
          "src": "NBP",
          "date": "2027-01-01",
          "since": "2026-03-05",
          "due": "2027-01-11",
          "known": 3.75
        },
        "cpi": {
          "src": "BIS",
          "period": "2026-10",
          "due": "2027-01-27"
        },
        "yields": {
          "hand": [
            "y2",
            "y10"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        }
      },
      "HUN": {
        "policy": {
          "src": "BIS",
          "date": "2026-12-09",
          "due": "2027-01-03",
          "known": 5.5
        },
        "cpi": {
          "src": "BIS",
          "period": "2026-10",
          "due": "2027-01-27"
        },
        "yields": {
          "hand": [
            "y2",
            "y10"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        }
      },
      "ROU": {
        "policy": {
          "src": "BIS",
          "date": "2026-12-15",
          "due": "2027-01-09",
          "known": 6.5
        },
        "cpi": {
          "src": "BIS",
          "period": "2026-10",
          "due": "2027-01-27"
        },
        "yields": {
          "hand": [
            "y2",
            "y10"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        }
      },
      "COL": {
        "policy": {
          "src": "BIS",
          "date": "2026-12-14",
          "due": "2027-01-08",
          "known": 12.25
        },
        "cpi": {
          "src": "BIS",
          "period": "2026-10",
          "due": "2027-01-27"
        },
        "yields": {
          "hand": [
            "y2",
            "y10"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        }
      },
      "CHL": {
        "policy": {
          "src": "BIS",
          "date": "2026-12-15",
          "due": "2027-01-09",
          "known": 4.5
        },
        "cpi": {
          "src": "BIS",
          "period": "2026-10",
          "due": "2027-01-27"
        },
        "yields": {
          "hand": [
            "y2",
            "y10"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        }
      },
      "EGY": {
        "policy": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2027-01-29",
          "known": 21
        },
        "yields": {
          "hand": [
            "y2",
            "y10"
          ],
          "hand_date": "2026-12-15",
          "hand_exact": false,
          "hand_due": "2026-12-29"
        },
        "cpi": {
          "date": "2026-12-15",
          "exact": false,
          "due": "2027-01-29",
          "manual": true
        },
        "cds": {
          "manual": true,
          "date": "2026-12-15",
          "exact": false,
          "due": "2026-12-29"
        }
      }
    },
    "feed_holds": {},
    "manual_seen": {
      "USA.cds": {
        "v": 33,
        "d": "2026-12-15",
        "exact": false
      },
      "CHN.cds": {
        "v": 35,
        "d": "2026-12-15",
        "exact": false
      },
      "EUN.cds": {
        "v": 26,
        "d": "2026-12-15",
        "exact": false
      },
      "DEU.cds": {
        "v": 13,
        "d": "2026-12-15",
        "exact": false
      },
      "JPN.cds": {
        "v": 31,
        "d": "2026-12-15",
        "exact": false
      },
      "IND.y2": {
        "v": 6.7,
        "d": "2026-12-15",
        "exact": false
      },
      "IND.cds": {
        "v": 88,
        "d": "2026-12-15",
        "exact": false
      },
      "GBR.cds": {
        "v": 24,
        "d": "2026-12-15",
        "exact": false
      },
      "FRA.y2": {
        "v": 2.9,
        "d": "2026-12-15",
        "exact": false
      },
      "FRA.y30": {
        "v": 4.8,
        "d": "2026-12-15",
        "exact": false
      },
      "FRA.cds": {
        "v": 76,
        "d": "2026-12-15",
        "exact": false
      },
      "ITA.y2": {
        "v": 2.85,
        "d": "2026-12-15",
        "exact": false
      },
      "ITA.y5": {
        "v": 3.95,
        "d": "2026-12-15",
        "exact": false
      },
      "ITA.y10": {
        "v": 4.14,
        "d": "2026-12-15",
        "exact": false
      },
      "ITA.y30": {
        "v": 4.83,
        "d": "2026-12-15",
        "exact": false
      },
      "ITA.cds": {
        "v": 57,
        "d": "2026-12-15",
        "exact": false
      },
      "CAN.cds": {
        "v": 40,
        "d": "2026-12-15",
        "exact": false
      },
      "BRA.y30": {
        "v": 14.85,
        "d": "2026-12-15",
        "exact": false
      },
      "BRA.cds": {
        "v": 145,
        "d": "2026-12-15",
        "exact": false
      },
      "KOR.cds": {
        "v": 23,
        "d": "2026-12-15",
        "exact": false
      },
      "MEX.y2": {
        "v": 7.8,
        "d": "2026-12-15",
        "exact": false
      },
      "MEX.y5": {
        "v": 8.9,
        "d": "2026-12-15",
        "exact": false
      },
      "MEX.y10": {
        "v": 9.22,
        "d": "2026-12-15",
        "exact": false
      },
      "MEX.y30": {
        "v": 9.6,
        "d": "2026-12-15",
        "exact": false
      },
      "MEX.cds": {
        "v": 100,
        "d": "2026-12-15",
        "exact": false
      },
      "AUS.y30": {
        "v": 5,
        "d": "2026-12-15",
        "exact": false
      },
      "AUS.cds": {
        "v": 16,
        "d": "2026-12-15",
        "exact": false
      },
      "TUR.y2": {
        "v": 38.8,
        "d": "2026-12-15",
        "exact": false
      },
      "TUR.y5": {
        "v": 36.4,
        "d": "2026-12-15",
        "exact": false
      },
      "TUR.y10": {
        "v": 34.61,
        "d": "2026-12-15",
        "exact": false
      },
      "TUR.cds": {
        "v": 282,
        "d": "2026-12-15",
        "exact": false
      },
      "IDN.y2": {
        "v": 7.45,
        "d": "2026-12-15",
        "exact": false
      },
      "IDN.y5": {
        "v": 7.72,
        "d": "2026-12-15",
        "exact": false
      },
      "IDN.y10": {
        "v": 7.98,
        "d": "2026-12-15",
        "exact": false
      },
      "IDN.y30": {
        "v": 8.2,
        "d": "2026-12-15",
        "exact": false
      },
      "IDN.cds": {
        "v": 109,
        "d": "2026-12-15",
        "exact": false
      },
      "SAU.policy_rate": {
        "v": 4.75,
        "d": "2026-12-15",
        "exact": false
      },
      "SAU.y2": {
        "v": 4.65,
        "d": "2026-12-15",
        "exact": false
      },
      "SAU.y5": {
        "v": 5.05,
        "d": "2026-12-15",
        "exact": false
      },
      "SAU.y10": {
        "v": 5.35,
        "d": "2026-12-15",
        "exact": false
      },
      "SAU.y30": {
        "v": 5.95,
        "d": "2026-12-15",
        "exact": false
      },
      "SAU.cds": {
        "v": 74,
        "d": "2026-12-15",
        "exact": false
      },
      "ARG.policy_rate": {
        "v": 29,
        "d": "2026-12-15",
        "exact": false
      },
      "ARG.y2": {
        "v": 10.4,
        "d": "2026-12-15",
        "exact": false
      },
      "ARG.y5": {
        "v": 10.85,
        "d": "2026-12-15",
        "exact": false
      },
      "ARG.y10": {
        "v": 11.2,
        "d": "2026-12-15",
        "exact": false
      },
      "ARG.cds": {
        "v": 535,
        "d": "2026-12-15",
        "exact": false
      },
      "ZAF.y2": {
        "v": 7.9,
        "d": "2026-12-15",
        "exact": false
      },
      "ZAF.y5": {
        "v": 8.25,
        "d": "2026-12-15",
        "exact": false
      },
      "ZAF.y30": {
        "v": 9.85,
        "d": "2026-12-15",
        "exact": false
      },
      "ZAF.cds": {
        "v": 140,
        "d": "2026-12-15",
        "exact": false
      },
      "POL.y2": {
        "v": 5.2,
        "d": "2026-12-15",
        "exact": false
      },
      "POL.y10": {
        "v": 6.04,
        "d": "2026-12-15",
        "exact": false
      },
      "POL.cds": {
        "v": 151,
        "d": "2026-12-15",
        "exact": false
      },
      "HUN.y2": {
        "v": 5.1,
        "d": "2026-12-15",
        "exact": false
      },
      "HUN.y10": {
        "v": 5.31,
        "d": "2026-12-15",
        "exact": false
      },
      "HUN.cds": {
        "v": 86,
        "d": "2026-12-15",
        "exact": false
      },
      "ROU.y2": {
        "v": 6.4,
        "d": "2026-12-15",
        "exact": false
      },
      "ROU.y10": {
        "v": 7.16,
        "d": "2026-12-15",
        "exact": false
      },
      "COL.y2": {
        "v": 11.4,
        "d": "2026-12-15",
        "exact": false
      },
      "COL.y10": {
        "v": 13.19,
        "d": "2026-12-15",
        "exact": false
      },
      "COL.cds": {
        "v": 149,
        "d": "2026-12-15",
        "exact": false
      },
      "CHL.y2": {
        "v": 5.3,
        "d": "2026-12-15",
        "exact": false
      },
      "CHL.y10": {
        "v": 6.06,
        "d": "2026-12-15",
        "exact": false
      },
      "CHL.cds": {
        "v": 67,
        "d": "2026-12-15",
        "exact": false
      },
      "PHL.y2": {
        "v": 5.75,
        "d": "2026-12-15",
        "exact": false
      },
      "PHL.y10": {
        "v": 6.18,
        "d": "2026-12-15",
        "exact": false
      },
      "PHL.cds": {
        "v": 57,
        "d": "2026-12-15",
        "exact": false
      },
      "EGY.policy_rate": {
        "v": 21,
        "d": "2026-12-15",
        "exact": false
      },
      "EGY.y2": {
        "v": 22.8,
        "d": "2026-12-15",
        "exact": false
      },
      "EGY.y10": {
        "v": 21.4,
        "d": "2026-12-15",
        "exact": false
      },
      "EGY.cpi": {
        "v": 16.8,
        "d": "2026-12-15",
        "exact": false
      },
      "EGY.cds": {
        "v": 364,
        "d": "2026-12-15",
        "exact": false
      }
    },
    "audit": {
      "checks": 2122,
      "errors": 0,
      "warnings": 0
    },
    "source_failures": [
      "BIS enflasyon: HTTP 503",
      "BIS politika faizi: HTTP 503",
      "Bank of England eğrisi: Cannot read properties of undefined (reading '0')",
      "Politika faizi IND: Cannot read properties of null (reading '1')",
      "RBI: Cannot read properties of null (reading '3')",
      "Tesouro Nacional: fetch failed (UND_ERR_CONNECT_TIMEOUT)",
      "TÜFE AUS: HTTP 503",
      "TÜFE CHN: Cannot read properties of null (reading '3')"
    ]
  },
  "glossary": {
    "cli": {
      "title_tr": "OECD Bileşik Öncü Gösterge (CLI)",
      "title_en": "OECD Composite Leading Indicator (CLI)",
      "body_tr": "Ekonomik aktivitenin uzun vadeli trendine göre dönüm noktalarını 6–9 ay önceden yakalamak için tasarlanmış endekstir. 100 seviyesi uzun dönem trendi gösterir; >100 ve yükselen değerler genişlemeye, <100 ve düşen değerler daralmaya işaret eder. Kaynak: OECD Data Explorer.",
      "body_en": "Ekonomik aktivitenin uzun vadeli trendine göre dönüm noktalarını 6–9 ay önceden yakalamak için tasarlanmış endekstir. 100 seviyesi uzun dönem trendi gösterir; >100 ve yükselen değerler genişlemeye, <100 ve düşen değerler daralmaya işaret eder. Kaynak: OECD Data Explorer."
    },
    "pmi": {
      "title_tr": "İmalat PMI (Satın Alma Yöneticileri Endeksi)",
      "title_en": "Manufacturing PMI",
      "body_tr": "50,0 eşiği nötrdür; 50 üzeri imalat sanayisinde aylık genişlemeyi, 50 altı daralmayı gösterir. S&P Global ham serileri lisanslı olduğundan platformda açık erişimli ulusal anketler (ABD ISM, Çin NBS, Japonya/Euro Bölgesi vekilleri ve Suudi Arabistan petrol-dışı PMI) referans alınır.",
      "body_en": "50,0 eşiği nötrdür; 50 üzeri imalat sanayisinde aylık genişlemeyi, 50 altı daralmayı gösterir. S&P Global ham serileri lisanslı olduğundan platformda açık erişimli ulusal anketler (ABD ISM, Çin NBS, Japonya/Euro Bölgesi vekilleri ve Suudi Arabistan petrol-dışı PMI) referans alınır."
    },
    "spread": {
      "title_tr": "10Y – 2Y Getiri Eğrisi Makası (Spread · Hesap)",
      "title_en": "10Y – 2Y Yield Curve Spread (Derived)",
      "body_tr": "Formül: (10 Yıllık Devlet Tahvili Faizi − 2 Yıllık Tahvil Faizi) × 100 baz puan. Negatif (ters) eğri tarihsel olarak 6–18 ay içinde büyüme yavaşlaması veya resesyon riskine işaret eden öncü göstergedir.",
      "body_en": "Formül: (10 Yıllık Devlet Tahvili Faizi − 2 Yıllık Tahvil Faizi) × 100 baz puan. Negatif (ters) eğri tarihsel olarak 6–18 ay içinde büyüme yavaşlaması veya resesyon riskine işaret eden öncü göstergedir."
    },
    "real_rate": {
      "title_tr": "Ex-Post Reel Faiz — Efektif Fonlama & Gerçekleşen TÜFE (Hesap)",
      "title_en": "Ex-Post Real Rate — Effective Funding & Realized CPI (Derived)",
      "body_tr": "Tam Fisher Formülü: ((1 + Fiilî Efektif Fonlama Faizi) / (1 + Son Gerçekleşen Yıllık TÜFE) − 1) × 100. Manşet politika faizi yerine piyasadaki fiilî merkez bankası fonlama faizi (ör. Türkiye'de %36 manşet yerine %39 AOFM/gecelik üst bant; Çin'de %3 LPR yerine %1,50 7G ters repo) ve son açıklanan Kasım/Ekim 2026 TÜFE esas alınır.",
      "body_en": "Exact Fisher Formula: ((1 + Effective Funding Rate) / (1 + Latest Realized YoY CPI) − 1) × 100, using actual money-market funding (e.g. Türkiye 39.00% AOFM, China 1.50% 7D repo) and latest Nov/Oct 2026 YoY CPI."
    },
    "debt_gdp": {
      "title_tr": "Genel Devlet Brüt Borç Stoku / GSYH",
      "title_en": "General Government Gross Debt (% of GDP)",
      "body_tr": "Merkezi yönetim, yerel yönetimler ve sosyal güvenlik kurumlarının konsolide brüt borcunun nominal GSYH'ye oranıdır (IMF WEO / Maastricht tanımı). Stok verisidir; yıllık akım olan bütçe açığından farklı olarak birikimli yükü ölçer.",
      "body_en": "Merkezi yönetim, yerel yönetimler ve sosyal güvenlik kurumlarının konsolide brüt borcunun nominal GSYH'ye oranıdır (IMF WEO / Maastricht tanımı). Stok verisidir; yıllık akım olan bütçe açığından farklı olarak birikimli yükü ölçer."
    },
    "primary_bal": {
      "title_tr": "Faiz Dışı Denge (Primary Balance)",
      "title_en": "General Government Primary Balance",
      "body_tr": "Formül: Genel Devlet Bütçe Dengesi + Net Faiz Giderleri (% GSYH). Geçmiş borçların faiz yükü hariç tutulduğunda mevcut maliye politikasının borç stokunu azaltıp azaltmadığını gösterir.",
      "body_en": "Formül: Genel Devlet Bütçe Dengesi + Net Faiz Giderleri (% GSYH). Geçmiş borçların faiz yükü hariç tutulduğunda mevcut maliye politikasının borç stokunu azaltıp azaltmadığını gösterir."
    },
    "r_minus_g": {
      "title_tr": "Borç Dinamiği Denklemi (r − g)",
      "title_en": "Debt Dynamics Equation (r − g)",
      "body_tr": "Formül: b_t = ((1 + r) / (1 + g_nom)) · b_{t-1} − pb_t. Burada r efektif nominal borçlanma faizi, g_nom nominal GSYH büyümesi (reel büyüme + enflasyon), pb ise faiz dışı dengedir. r > g_nom ise borç/GSYH oranını sabit tutmak için faiz dışı fazla gerekir.",
      "body_en": "Formül: b_t = ((1 + r) / (1 + g_nom)) · b_{t-1} − pb_t. Burada r efektif nominal borçlanma faizi, g_nom nominal GSYH büyümesi (reel büyüme + enflasyon), pb ise faiz dışı dengedir. r > g_nom ise borç/GSYH oranını sabit tutmak için faiz dışı fazla gerekir."
    },
    "lead_score": {
      "title_tr": "Bileşik Öncü Nabız Skoru (Hesap)",
      "title_en": "Composite Leading Pulse Score (Derived)",
      "body_tr": "Formül: CLI sapması (%45 ağırlık), İmalat PMI 50 eşiği sapması (%35 ağırlık) ve Getiri Eğrisi / Sanayi Üretimi sinyali (%20 ağırlık) normalize edilerek −100 ile +100 arasında hesaplanır. Ülkelerin döngüsel ivmesini tek bakışta kıyaslamak için türetilmiştir.",
      "body_en": "Formül: CLI sapması (%45 ağırlık), İmalat PMI 50 eşiği sapması (%35 ağırlık) ve Getiri Eğrisi / Sanayi Üretimi sinyali (%20 ağırlık) normalize edilerek −100 ile +100 arasında hesaplanır. Ülkelerin döngüsel ivmesini tek bakışta kıyaslamak için türetilmiştir."
    },
    "cofog": {
      "title_tr": "Fonksiyonel Kamu Harcaması (COFOG / IMF GFS)",
      "title_en": "Functional Public Spending (COFOG / IMF GFS)",
      "body_tr": "Genel devlet harcamalarının 100 birimlik dağılımı: Sosyal Koruma, Sağlık, Eğitim, Savunma, Borç Faizi, Ekonomik İşler/Altyapı ve Genel Kamu Hizmetleri. Her kare toplam kamu harcamasının %1'ini temsil eder.",
      "body_en": "Genel devlet harcamalarının 100 birimlik dağılımı: Sosyal Koruma, Sağlık, Eğitim, Savunma, Borç Faizi, Ekonomik İşler/Altyapı ve Genel Kamu Hizmetleri. Her kare toplam kamu harcamasının %1'ini temsil eder."
    },
    "budget_dev": {
      "title_tr": "Bütçe Hedefi vs Gerçekleşme Sapması (puan)",
      "title_en": "Budget Target vs Actual Realization Deviation (pp)",
      "body_tr": "Formül: Gerçekleşen Bütçe Dengesi (% GSYH) − Başlangıç Bütçe Hedefi (% GSYH). Pozitif (+) değer bütçenin hedeften daha iyi kapandığını (daha az açık veya daha yüksek fazla), negatif (−) değer ise harcama aşımı veya gelir kaybı nedeniyle bütçe açığının planlanandan fazla büyüdüğünü (mali sapma) gösterir.",
      "body_en": "Formül: Gerçekleşen Bütçe Dengesi (% GSYH) − Başlangıç Bütçe Hedefi (% GSYH). Pozitif (+) değer bütçenin hedeften daha iyi kapandığını (daha az açık veya daha yüksek fazla), negatif (−) değer ise harcama aşımı veya gelir kaybı nedeniyle bütçe açığının planlanandan fazla büyüdüğünü (mali sapma) gösterir."
    },
    "ytd_exec": {
      "title_tr": "Yıl İçi (YTD) Fiilî Gerçekleşme Hızı (%)",
      "title_en": "Year-to-Date (YTD) Fiscal Execution Pace (%)",
      "body_tr": "Ulusal hazine ve maliye bakanlıklarının yıl içinde yayımladığı kesin aylık/çeyreklik tahsilat, harcama ve açık verilerinin yıllık bütçe hedefine oranıdır. Düz takvim referansıyla (ör. 11/12 ay = %91,7) karşılaştırılarak yıl sonu sapma riski önceden tespit edilir.",
      "body_en": "Ratio of official Treasury/MoF year-to-date fiscal receipts, outlays, and balances to the full-year budget allocation, benchmarked against linear calendar pace (e.g. 11/12 = 91.7%) and 5-year seasonality."
    },
    "sovereign_rating": {
      "title_tr": "Ülke Kredi Notu & Borç Kırılganlığı",
      "title_en": "Sovereign Credit Rating & Debt Vulnerability",
      "body_tr": "S&P, Moody's ve Fitch uzun vadeli yabancı para ülke kredi notları; ortalama borç vadesi (kısa vade = yüksek yenileme riski), yabancı yatırımcı payı ve döviz cinsi borç oranı (kur şoku hassasiyeti) ile birlikte değerlendirilir. BBB− / Baa3 ve üzeri 'Yatırım Yapılabilir' seviyedir.",
      "body_en": "S&P, Moody's ve Fitch uzun vadeli yabancı para ülke kredi notları; ortalama borç vadesi (kısa vade = yüksek yenileme riski), yabancı yatırımcı payı ve döviz cinsi borç oranı (kur şoku hassasiyeti) ile birlikte değerlendirilir. BBB− / Baa3 ve üzeri 'Yatırım Yapılabilir' seviyedir."
    },
    "interest_rev": {
      "title_tr": "Brüt Faiz Gideri / Toplam Kamu Geliri (%)",
      "title_en": "Gross Interest Paid / Total Public Revenue (%)",
      "body_tr": "IMF GFS / OECD genel devlet brüt faiz giderinin (Gross Interest Paid) toplam kamu gelirine oranıdır — soldaki Brüt Borç Stoku grafiğiyle birebir aynı brüt kapsamdadır. IMF Fiscal Monitor'daki 'Faiz Dışı Denge − Bütçe Dengesi' farkı net faizi (faiz gideri − faiz geliri) verdiği için Kanada (CPPIB/CDPQ), Japonya (GPIF) ve G. Kore (NPS) gibi dev fonlanmış kamu emeklilik varlığı olan ülkelerde net oran sıfıra yaklaşır; bu grafikte brüt faiz esas alınır, net faiz ise satır ipucunda ayrıca gösterilir.",
      "body_en": "General government gross interest paid (IMF GFS / OECD SNA) as a share of total public revenue — matched directly to the gross perimeter of the Gross Public Debt chart. Because IMF Fiscal Monitor net interest subtracts sovereign pension/asset interest income (driving Canada, Japan, and Korea near zero), this series uses gross interest paid and displays net interest in tooltips."
    },
    "r_minus_g_matrix": {
      "title_tr": "Borç Dinamiği: Stok Maliyeti (r_eff − g) vs Piyasa Faizi (r_10Y − g)",
      "title_en": "Debt Dynamics: Effective Stock Cost (r_eff − g) vs Market Yield (r_10Y − g)",
      "body_tr": "Borç/GSYH oranını sabitleyen faiz dışı denge (pb*) mevcut borç stokunun efektif faiz maliyeti (r_eff) ile nominal GSYH büyümesi (g_nom) farkından türetilir. Yeni borçlanmanın marjinal maliyeti olan 10Y piyasa faizi (r_10Y − g) ise gelecekte stok maliyetinin hangi yöne evrileceğini gösterir. İkisi artık tüm ekranlarda birbirinden açıkça ayrılmıştır.",
      "body_en": "Debt-stabilizing primary balance (pb*) is driven by the effective cost of existing debt (r_eff − g_nom), whereas marginal 10Y market yields (r_10Y − g_nom) signal where average funding costs will migrate over time."
    },
    "net_debt": {
      "title_tr": "Net Kamu Borcu vs Brüt Kamu Borcu (% GSYH)",
      "title_en": "Net Public Debt vs Gross Public Debt (% GDP)",
      "body_tr": "Brüt borç devletin tüm borç yükümlülüklerini ölçer; Net borç ise devletin elindeki nakit, mevduat ve finansal varlıklar düşüldükten sonra kalan net yüktür (IMF Fiscal Monitor). Örneğin Kanada'da brüt borç %115,6 iken emeklilik/finansal varlıklar düşülünce net borç yalnızca %9,3'e; Japonya'da %199,4'ten %127,0'ye, Güney Kore'de %47,3'ten %7,0'ye iner.",
      "body_en": "Brüt borç devletin tüm borç yükümlülüklerini ölçer; Net borç ise devletin elindeki nakit, mevduat ve finansal varlıklar düşüldükten sonra kalan net yüktür (IMF Fiscal Monitor). Örneğin Kanada'da brüt borç %115,6 iken emeklilik/finansal varlıklar düşülünce net borç yalnızca %9,3'e; Japonya'da %199,4'ten %127,0'ye, Güney Kore'de %47,3'ten %7,0'ye iner."
    },
    "capb": {
      "title_tr": "Yapısal Faiz Dışı Denge — CAPB (% Potansiyel GSYH)",
      "title_en": "Cyclically Adjusted Primary Balance — CAPB (% Potential GDP)",
      "body_tr": "Ekonomik daralma veya canlanmanın vergi gelirleri üzerindeki geçici döngüsel etkisini ve geçmiş faiz yükünü arındırarak hükümetin kalıcı (yapısal) maliye politikası duruşunu ölçer (IMF Fiscal Monitor). Derin negatif CAPB (ör. Çin −%6,7, ABD −%4,9, Almanya −%3,0) geçici değil yapısal harcama/vergi dengesizliğine işaret eder.",
      "body_en": "Ekonomik daralma veya canlanmanın vergi gelirleri üzerindeki geçici döngüsel etkisini ve geçmiş faiz yükünü arındırarak hükümetin kalıcı (yapısal) maliye politikası duruşunu ölçer (IMF Fiscal Monitor). Derin negatif CAPB (ör. Çin −%6,7, ABD −%4,9, Almanya −%3,0) geçici değil yapısal harcama/vergi dengesizliğine işaret eder."
    },
    "tax_gdp": {
      "title_tr": "Vergi Yükü / GSYH Oranı (OECD Revenue Statistics 2026)",
      "title_en": "Tax-to-GDP Ratio (OECD Revenue Statistics 2026)",
      "body_tr": "Sosyal güvenlik primleri dahil tüm vergi tahsilatının GSYH'ye oranıdır. Toplam kamu gelirinden (petrol, KİT temettüsü, harç vb. vergi dışı gelirler hariç tutularak) ayrılır. OECD 2026 ortalaması %34,2; Fransa %44,2 ile zirvede, Türkiye %24,5 (+1,2 puan artış), Endonezya %10,6.",
      "body_en": "Sosyal güvenlik primleri dahil tüm vergi tahsilatının GSYH'ye oranıdır. Toplam kamu gelirinden (petrol, KİT temettüsü, harç vb. vergi dışı gelirler hariç tutularak) ayrılır. OECD 2026 ortalaması %34,2; Fransa %44,2 ile zirvede, Türkiye %24,5 (+1,2 puan artış), Endonezya %10,6."
    },
    "gfn": {
      "title_tr": "Tahmini Brüt Finansman İhtiyacı — GFN (% GSYH · Borç/Vade Yaklaşımı)",
      "title_en": "Estimated Gross Financing Needs — GFN (% GDP · Debt/Maturity Proxy)",
      "body_tr": "Yaklaşık Formül: max(0, Bütçe Açığı) + (Brüt Borç / Ortalama Kalan Vade). Her ülkenin yıllık tam anapara itfa takvimi açık veri setlerinde standart olmadığından bu seri 'Tahmini GFN' olarak işaretlenmiştir. Türkiye için HMB Kasım 2026 raporu esas alınarak ortalama vade 4,0 yıl ve 12 ayda faizi yenilenecek borç oranı %67,7 olarak modele işlenmiştir.",
      "body_en": "Proxy Formula: max(0, Deficit) + (Gross Debt / Avg Maturity). Explicitly flagged as Estimated GFN where country-by-country multi-year redemption schedules are unavailable. Türkiye reflects HMB Nov 2026 actual 4.0y maturity & 67.7% 12M repricing exposure."
    },
    "fiscal_gap": {
      "title_tr": "Mali Uyum Boşluğu (pb − pb*, puan · Hesap)",
      "title_en": "Fiscal Adjustment Gap (pb − pb*, pp · Derived)",
      "body_tr": "Formül: Gerçekleşen Faiz Dışı Denge (pb) − Borcu Sabitleyen Faiz Dışı Denge (pb*). Negatif değer, borç/GSYH oranının tırmanmasını durdurmak için GSYH'nin o yüzdesi kadar kalıcı vergi artışı veya harcama kesintisi gerektiğini; pozitif değer ise borcun mevcut patikada kendiliğinden gerilediğini gösterir.",
      "body_en": "Formül: Gerçekleşen Faiz Dışı Denge (pb) − Borcu Sabitleyen Faiz Dışı Denge (pb*). Negatif değer, borç/GSYH oranının tırmanmasını durdurmak için GSYH'nin o yüzdesi kadar kalıcı vergi artışı veya harcama kesintisi gerektiğini; pozitif değer ise borcun mevcut patikada kendiliğinden gerilediğini gösterir."
    },
    "spending_quality": {
      "title_tr": "Harcama Kalitesi: Üretken vs Kilitli Bütçe Payı",
      "title_en": "Spending Quality: Productive vs Rigid Budget Share",
      "body_tr": "Kilitli harcama payı = Sosyal Koruma & Emeklilik + Borç Faizi (% toplam harcama); yaşlanan nüfus ve yüksek borç nedeniyle bütçede hareket alanını daraltır. Üretken harcama payı = Altyapı/Ekonomik İşler + Eğitim + Sağlık; uzun vadeli büyüme potansiyelini destekler.",
      "body_en": "Kilitli harcama payı = Sosyal Koruma & Emeklilik + Borç Faizi (% toplam harcama); yaşlanan nüfus ve yüksek borç nedeniyle bütçede hareket alanını daraltır. Üretken harcama payı = Altyapı/Ekonomik İşler + Eğitim + Sağlık; uzun vadeli büyüme potansiyelini destekler."
    },
    "defense_nato": {
      "title_tr": "Savunma Harcaması (% GSYH — NATO 2026 & SIPRI)",
      "title_en": "Defense Expenditure (% GDP — NATO 2026 & SIPRI)",
      "body_tr": "NATO üyesi G20 ülkeleri için 2026 NATO savunma harcaması verileri (ABD %3,17, Türkiye %2,85, Almanya %2,69, İngiltere %2,56, Fransa %2,22, İtalya %2,10, Kanada %1,95), NATO dışı üyeler için SIPRI 2025/26 askeri harcama serileri (Rusya %7,1, S. Arabistan %6,3, G. Kore %2,6, Hindistan %2,3, Çin %1,7) esas alınmıştır.",
      "body_en": "NATO üyesi G20 ülkeleri için 2026 NATO savunma harcaması verileri (ABD %3,17, Türkiye %2,85, Almanya %2,69, İngiltere %2,56, Fransa %2,22, İtalya %2,10, Kanada %1,95), NATO dışı üyeler için SIPRI 2025/26 askeri harcama serileri (Rusya %7,1, S. Arabistan %6,3, G. Kore %2,6, Hindistan %2,3, Çin %1,7) esas alınmıştır."
    },
    "rate_shock": {
      "title_tr": "+100 bp Faiz Şoku Hassasiyeti (3. Yıl Etkisi, % GSYH · Hesap)",
      "title_en": "+100 bps Yield Shock Sensitivity (Year-3 Impact, % GDP · Calc)",
      "body_tr": "Formül: Brüt Borç (% GSYH) × min(1, 3 / Ortalama Borç Vadesi) × %1. Tahvil faizleri kalıcı olarak 1 puan (100 bp) yükseldiğinde, 3 yıl içinde vadesi gelip yenilenen borç stoğu üzerinden yıllık faiz faturasının GSYH'ye oranla kaç puan artacağını gösterir. Kısa vadeli yüksek borçlu ülkeler (Brezilya, ABD, İtalya) faiz şokunu çok daha hızlı hisseder.",
      "body_en": "Formül: Brüt Borç (% GSYH) × min(1, 3 / Ortalama Borç Vadesi) × %1. Tahvil faizleri kalıcı olarak 1 puan (100 bp) yükseldiğinde, 3 yıl içinde vadesi gelip yenilenen borç stoğu üzerinden yıllık faiz faturasının GSYH'ye oranla kaç puan artacağını gösterir. Kısa vadeli yüksek borçlu ülkeler (Brezilya, ABD, İtalya) faiz şokunu çok daha hızlı hisseder."
    },
    "fx_shock": {
      "title_tr": "%20 Kur Şoku Borç Etkisi (GSYH Puanı · Hesap)",
      "title_en": "20% FX Depreciation Debt Impact (pp of GDP · Calc)",
      "body_tr": "Formül: Brüt Borç (% GSYH) × (Döviz Cinsi Borç Payı / 100) × %20. Yerel para birimi reel olarak %20 değer kaybettiğinde yalnızca döviz cinsi kamu borcunun yeniden değerlenmesiyle Borç/GSYH oranının anlık kaç puan sıçrayacağını ölçer. Kendi parasıyla borçlanan ABD, Japonya, Euro Bölgesi ve İngiltere'de bu etki 0,0 puandır.",
      "body_en": "Formül: Brüt Borç (% GSYH) × (Döviz Cinsi Borç Payı / 100) × %20. Yerel para birimi reel olarak %20 değer kaybettiğinde yalnızca döviz cinsi kamu borcunun yeniden değerlenmesiyle Borç/GSYH oranının anlık kaç puan sıçrayacağını ölçer. Kendi parasıyla borçlanan ABD, Japonya, Euro Bölgesi ve İngiltere'de bu etki 0,0 puandır."
    },
    "cds_5y": {
      "title_tr": "5 Yıllık Ülke CDS Primi (baz puan)",
      "title_en": "5-Year Sovereign CDS Spread (bps)",
      "body_tr": "Bir ülkenin döviz cinsi tahvillerini temerrüde karşı 5 yıl sigortalamanın yıllık maliyetidir. 100 baz puan = yıllık %1 sigorta primi. Kredi notundan farklı olarak piyasanın ülke riskini günlük ve anlık fiyatlamasını gösterir.",
      "body_en": "5-Year Sovereign Credit Default Swap (CDS) spread in basis points (bps). Measures the annual market insurance premium against sovereign default risk."
    },
    "real_10y": {
      "title_tr": "10 Yıllık Reel Tahvil Getirisi — Uzun Vadeli Beklentiye Göre (Fisher)",
      "title_en": "10-Year Real Bond Yield — Long-Term Expected CPI (Fisher)",
      "body_tr": "10 yıllık tahvilin reel getirisi geçmiş 12 aylık enflasyonla değil, uzun vadeli enflasyon beklentisi / başa baş enflasyonla (ör. ABD FRED T10YIE %2,09; Euro ECB SPF %2,10; Türkiye 5Y PKA/OVP %15,0) arındırılarak hesaplanır. Karşılaştırma amacıyla tabloda gerçekleşen TÜFE bazlı Ex-Post 10Y reel getiri de ayrı sütunda sunulur.",
      "body_en": "Computed via Exact Fisher using long-term inflation expectations / breakevens (e.g., US FRED T10YIE 2.09%, Euro ECB SPF 2.10%) rather than trailing 12M CPI. Trailing Ex-Post 10Y real yield is also reported separately."
    },
    "curve_pricing": {
      "title_tr": "Piyasa Merkez Bankası Fiyatlaması: (2Y − Efektif Fonlama, bp)",
      "title_en": "Market Central Bank Pricing: (2Y − Effective Funding, bps)",
      "body_tr": "Formül: (2Y Devlet Tahvili − Fiilî Efektif Fonlama Faizi) × 100 baz puan. Manşet yerine fiilî fonlama kullanıldığı için Türkiye (2Y %38,80 vs %39,00 AOFM = −20 bp) ve Çin (2Y %1,12 vs %1,50 7G repo = −38 bp) gibi faiz koridoru aktif ülkelerde piyasanın faiz indirim/artış fiyatlaması bozulmadan ölçülür.",
      "body_en": "Formula: (2Y Yield − Effective Funding Rate) × 100 bps. Anchoring on actual funding prevents corridor distortions in Türkiye (38.80% vs 39.00% AOFM = −20 bps) and China (1.12% vs 1.50% 7D repo = −38 bps)."
    },
    "twin_deficit": {
      "title_tr": "İkiz Denge / İkiz Açık (Bütçe + Cari Denge, % GSYH)",
      "title_en": "Twin Balance / Twin Deficit (Fiscal + Current Account, % GDP)",
      "body_tr": "Formül: Genel Devlet Bütçe Dengesi (% GSYH) + Cari İşlemler Dengesi (% GSYH). Hem bütçe hem cari açık veren ekonomiler (özellikle −%6 altı) küresel likidite sıkılaştığında kur ve tahvil satışına en duyarlı gruptur.",
      "body_en": "Sum of General Government Fiscal Balance (% GDP) and Current Account Balance (% GDP). Wide twin deficits (≤ −6% GDP) indicate simultaneous reliance on domestic and external financing."
    },
    "import_cover": {
      "title_tr": "Rezerv Yeterliliği (İthalat Karşılama & Kısa Vadeli Borç)",
      "title_en": "Reserve Adequacy (Import Cover & Short-Term Debt)",
      "body_tr": "Merkez bankası rezervlerinin kaç aylık mal ve hizmet ithalatını karşıladığı (Dünya Bankası WDI; ≥6 ay güvenli tampon) ve gelişmekte olan ülkelerde rezervlerin 1 yıl vadeli dış borca oranıdır (Guidotti-Greenspan kuralı: ≥%100). Rezerv para ihraç eden ülkeler (USD, EUR, JPY, GBP, CAD, AUD) ayrı belirtilir.",
      "body_en": "Gross international reserves measured in months of goods & services imports, alongside reserves-to-remaining-maturity short-term external debt (Guidotti-Greenspan benchmark ≥ 100%)."
    },
    "reer_carry": {
      "title_tr": "BIS REER 10 Yıllık Z-Skoru & Kur Carry",
      "title_en": "BIS REER 10-Year Z-Score & FX Carry",
      "body_tr": "BIS Geniş REER serisinde 100 seviyesi denge kuru değil yalnızca baz yılıdır (2020=100). Bu nedenle her ülkenin son Ekim 2026 REER seviyesi kendi 10 yıllık (Kas 2016–Eki 2026) ortalamasından kaç standart sapma ayrıştığına (Z-Skoru) ve 5 yıllık medyan sapmasına göre değerlendirilir. Negatif Z-Skoru tarihsel olarak ucuz, pozitif Z-Skoru tarihsel olarak değerli reel kuru gösterir.",
      "body_en": "In BIS Broad REER indices, 100 is merely the 2020 base year — not equilibrium fair value. Each currency's Oct 2026 REER is therefore evaluated by its 10-year Z-Score (standard deviations from its 10-year mean) and 5-year median deviation. Negative Z-Score = historically cheap real FX; positive = historically rich."
    },
    "total_econ_debt": {
      "title_tr": "Toplam Ekonomi Borçluluğu (BIS: Kamu + Hanehalkı + Şirket)",
      "title_en": "Total Economy Leverage (BIS: Public + Household + Corporate)",
      "body_tr": "Sadece kamu borcuna bakmak özel sektördeki gizli kaldıraç riskini saklayabilir. BIS Total Credit (2024-Q4) verisiyle hanehalkı ve finans dışı şirket borçları kamu borcuna eklenir. Örneğin Güney Kore ve Kanada’da düşük/orta kamu borcu arkasında yüksek özel borç bulunurken Türkiye toplam borçta (%71,8; 2024-Q4 eş dönem) G20’nin en düşük ekonomisidir.",
      "body_en": "Same-period 2024-Q4 Total Economy Leverage combining IMF 2024 Public Debt with BIS Total Credit (WS_TC 2024-Q4) household and non-financial corporate debt (% GDP). Türkiye (71.8%) has the lowest total economy leverage in the G20."
    },
    "macro_regime": {
      "title_tr": "Makro Rejim & Varlık Sınıfı Pusulası (4 Rejim)",
      "title_en": "Macro Regime & Asset Class Compass (4 Regimes)",
      "body_tr": "Ekonomileri OECD CLI büyüme ivmesi (100 = trend) ve Enflasyon − Hedef farkına (+1,2 puan eşiği) göre 4 kurumsal varlık tahsisi rejimine ayırır: Goldilocks (Hisse/Kredi), Reflasyon (Emtia/Kısa Vade), Dezenflasyonist Yavaşlama (Uzun Vade Tahvil/Duration) ve Stagflasyon Baskısı (Defansif/Nakit).",
      "body_en": "4-Quadrant Macro Regime mapping OECD CLI level (growth vs 100 trend) against CPI minus Central Bank target: Goldilocks, Reflation, Disinflationary Slowdown, and Stagflation Pressure."
    },
    "pm_score": {
      "title_tr": "Portföy Yöneticisi Bileşik Skoru (0–100, Şeffaf Hesap)",
      "title_en": "Portfolio Manager Composite Score (0–100, Transparent Calc)",
      "body_tr": "Dört temel kurumsal sütunun ağırlıklı ortalamasıdır: %30 Mali Sağlık & Kredibilite (Brüt borç, açık, GFN, bütçe sapması), %25 Dış Denge & Kredi Primi (İkiz denge, rezerv yeterliliği, 5Y CDS), %25 Parasal Çıpa & Reel Getiri (Enflasyon sapması, 10Y reel getiri, reel faiz) ve %20 Büyüme & Özel Sektör Borç Alanı (Büyüme, CLI/PMI, BIS özel borç).",
      "body_en": "4-Pillar Institutional Portfolio Manager Composite Score (/100): 30% Fiscal Health, 25% External & CDS Buffers, 25% Monetary & Real Yield Carry, and 20% Growth & Private Debt Room."
    },
    "fiscal_credibility": {
      "title_tr": "Mali Kredibilite & Seçim Riski Skoru (0–100)",
      "title_en": "Fiscal Credibility & Event Risk Score (0–100)",
      "body_tr": "2025 kesinleşen ve 2026 yıl içi (YTD) bütçe sapmalarının büyüklüğü, kurumsal mali kural uyumu ve 2026–2028 ulusal seçim takvimi birlikte değerlendirilerek hesaplanır. Yüksek skor bütçe hedeflerine tutarlı uyumu gösterir.",
      "body_en": "Fiscal credibility score (/100) derived from actual 2025/2026 budget discipline vs initial budget targets alongside upcoming national election event risk."
    },
    "y2026t": {
      "title_tr": "2026T (Tahmin / Patika) vs 2026 Fiilî YTD Gerçekleşmesi Nedir?",
      "title_en": "What Does 2026E (Estimate / Track) Mean vs Actual YTD?",
      "body_tr": "15 Aralık 2026 itibarıyla 2026 takvim yılı henüz kapanmadığından çoğu ülke için tam yıl kesin hesap çıkmamıştır. Bu nedenle 2026T, IMF Fiscal Monitor & WEO (Ekim 2026) tam yıl projeksiyonu ile ulusal hazinelerin yıl içi gerçekleşme patikasının (ör. Türkiye'de OVP −%3,1) birleşik yıl sonu tahminini gösterir. İstisna: Mali yılı Eylül'de biten ABD (FY26) ve Haziran'da biten Avustralya (FY25-26) fiilen KESİNLEŞMİŞTİR. Diğer 18 ülkenin şu ana kadar kesinleşen yıl içi tahsilat ve harcamaları (ör. Türkiye Oca–Eki 10 ay −2,32 tr TL) 'Bütçe & Gerçekleşme → YTD' kartlarında ayrıca gösterilir. 2027B ise 2027 bütçe teklifi / IMF 2027 hedefidir.",
      "body_en": "As of Dec 14, 2026, calendar-year 2026 has not yet closed for most countries. '2026E' reflects IMF Fiscal Monitor / WEO (Oct 2026) full-year projections cross-checked against national YTD Treasury tracks (exception: USA FY26 ended Sep 30 and Australia FY25-26 ended Jun 30 are already final actuals). Actual YTD local-currency collections & outlays are shown separately in the YTD Treasury cards. '2027B' denotes official 2027 budget proposals / IMF projections."
    },
    "rigid_share": {
      "title_tr": "Kilitli Bütçe Payı: Borç Faizi + Sosyal Koruma (%)",
      "title_en": "Rigid Spending Share: Debt Interest + Social Protection (%)",
      "body_tr": "Toplam kamu harcamaları içinde kısa vadede kesilmesi neredeyse imkânsız olan yasal emeklilik/sosyal transferler ile borç faizinin toplam payıdır (COFOG / IMF GFS). %50 üzeri bütçe manevra alanının daraldığına işaret eder.",
      "body_en": "Combined share of debt interest and social protection/pensions in total public spending (COFOG / IMF GFS). Above 50% signals narrow discretionary fiscal space."
    },
    "productive_share": {
      "title_tr": "Üretken Harcama Payı: Altyapı + Eğitim + Sağlık (%)",
      "title_en": "Productive Spending Share: Infrastructure + Education + Health (%)",
      "body_tr": "Toplam kamu harcamaları içinde ekonominin uzun vadeli büyüme potansiyelini ve beşerî sermayesini artıran altyapı/ekonomik işler, eğitim ve sağlık kalemlerinin toplam payıdır (COFOG / IMF GFS).",
      "body_en": "Combined share of infrastructure/economic affairs, education, and health in total public spending (COFOG / IMF GFS) — expenditures that expand long-run productive capacity."
    },
    "infra_gdp": {
      "title_tr": "Kamu Yatırımı & Ekonomik Altyapı (% GSYH)",
      "title_en": "Public Investment & Economic Affairs (% GDP)",
      "body_tr": "Ulaştırma, enerji, haberleşme ve ekonomik altyapıya ayrılan kamu harcamalarının GSYH'ye oranıdır (COFOG Ekonomik İşler sınıfı). Hindistan ve Çin'de yüksek kamu yatırımı büyümeyi destekler.",
      "body_en": "General government outlays on transport, energy, and economic infrastructure as % of GDP (COFOG Economic Affairs)."
    },
    "social_gdp": {
      "title_tr": "Sosyal Koruma & Emeklilik Harcaması (% GSYH)",
      "title_en": "Social Protection & Pensions Spending (% GDP)",
      "body_tr": "Yaşlılık aylıkları, emeklilik transferleri, işsizlik ve sosyal yardım harcamalarının GSYH'ye oranıdır (COFOG Sosyal Koruma). Yaşlanan Avrupa ekonomilerinde (Fransa, İtalya, Almanya) bütçenin en büyük kalemidir.",
      "body_en": "General government outlays on pensions, social insurance, and welfare transfers as % of GDP (COFOG Social Protection)."
    },
    "gdp_growth": {
      "title_tr": "Reel GSYH Büyümesi (%)",
      "title_en": "Real GDP Growth (%)",
      "body_tr": "Enflasyondan arındırılmış yıllık ekonomik büyüme oranıdır (IMF WEO Ekim 2026). 2019–2025 kesinleşen, 2026T yıl sonu tahmini, 2027B projeksiyondur.",
      "body_en": "Inflation-adjusted annual real GDP growth rate (IMF WEO Oct 2026). 2019–2025 actuals, 2026E estimate, 2027B projection."
    },
    "cpi": {
      "title_tr": "Yıllık Manşet TÜFE Enflasyonu (%)",
      "title_en": "Headline Annual CPI Inflation (%)",
      "body_tr": "Tüketici fiyat endeksindeki yıllık ortalama artış oranıdır (IMF WEO Ekim 2026). Reel faiz ve reel tahvil getirisi hesaplamalarında baz alınır.",
      "body_en": "Annual headline consumer price inflation (IMF WEO Oct 2026), used as the benchmark for ex-post real policy and bond yields."
    },
    "ca_gdp": {
      "title_tr": "Cari İşlemler Dengesi (% GSYH)",
      "title_en": "Current Account Balance (% GDP)",
      "body_tr": "Ülkenin dış ticaret (mal+hizmet) ve gelir/transfer dengesinin GSYH'ye oranıdır (IMF WEO Ekim 2026). Negatif değer cari açığı (dış finansman ihtiyacını), pozitif değer cari fazlayı gösterir.",
      "body_en": "External current account balance (goods, services, income & transfers) as % of GDP (IMF WEO Oct 2026)."
    },
    "real_rate_exante": {
      "title_tr": "Ex-Ante Reel Faiz — 12 Aylık Beklenen Enflasyon & Efektif Fonlama (Hesap)",
      "title_en": "Ex-Ante Real Rate — 12M Expected CPI & Effective Funding (Derived)",
      "body_tr": "Tam Fisher Formülü: ((1 + Fiilî Efektif Fonlama Faizi) / (1 + 12 Ay Sonrası Beklenen TÜFE) − 1) × 100. Portföy yöneticileri bugünden yarına sermaye bağlarken geçmiş (ex-post) enflasyona değil, önümüzdeki 12 aylık enflasyon beklentisine ve merkez bankasının piyasayı fiilen fonladığı faize bakar. Örnek: Türkiye'de manşet 1H repo %36,00 iken fiilî fonlama (AOFM/üst bant) %39,00 ve TCMB Ara 2026 PKA 12A beklentisi %24,11 olduğundan Ex-Ante reel faiz +%12,00'dir. Çin'de manşet 1Y LPR %3,00 iken fiilî PBoC 7G ters repo %1,50 alınır.",
      "body_en": "Exact Fisher Formula: ((1 + Effective Funding Rate) / (1 + 12M Expected CPI) − 1) × 100. Portfolio managers allocate capital on forward-looking inflation expectations (CBRT Survey, BCB Focus, ECB SPF, BCRA REM, IMF 2027) and actual money-market funding rates (e.g., Türkiye 39.00% AOFM vs 36.00% headline; China 1.50% 7D repo vs 3.00% LPR)."
    },
    "effective_funding": {
      "title_tr": "Manşet Politika Faizi vs Fiilî Efektif Fonlama (AOFM / O/N)",
      "title_en": "Headline Policy Rate vs Effective Funding Rate",
      "body_tr": "Bazı merkez bankaları likiditeyi manşet politika faizinden farklı bir banttan fonlar. Türkiye'de 1 haftalık repo %36,00 iken TCMB fiilî fonlamayı %39,00 (üst bant / AOFM) üzerinden yürütmektedir. Çin'de 1Y LPR %3,00 iken PBoC para piyasası çıpası %1,50 (7G ters repo), Suudi Arabistan'da repo %4,75 iken ters repo tabanı %4,25'tir. Gerçek sıkılık ve 2Y tahvil fiyatlaması efektif fonlama üzerinden ölçülür.",
      "body_en": "Central banks often fund money markets away from their headline policy rate (e.g. Türkiye 39.00% AOFM vs 36.00% 1W repo; China 1.50% 7D repo vs 3.00% LPR; Saudi 4.25% reverse repo vs 4.75% repo). Effective funding measures true monetary tightness."
    },
    "fiscal_impulse": {
      "title_tr": "Mali Dürtü (Fiscal Impulse = CAPB_{t−1} − CAPB_t)",
      "title_en": "Fiscal Impulse (CAPB_{t−1} − CAPB_t)",
      "body_tr": "Yapısal faiz dışı dengedeki yıllık değişimi ölçer. Pozitif (+) Mali Dürtü bütçenin bir önceki yıla göre ekonomiye net ek destek verdiğini (mali genişleme), negatif (−) Mali Dürtü ise mali sıkılaşmayı gösterir. 4 kadranlı Maliye–Para Politikası Matrisinde her ülkenin 2025 → 2026 hareket yönü oklarla izlenir.",
      "body_en": "Measures the annual change in the Cyclically Adjusted Primary Balance (CAPB). Positive (+) = fiscal expansion injecting demand; Negative (−) = fiscal tightening. Paired with annual policy-rate shifts in the 4-quadrant Policy Mix Trail Matrix."
    },
    "cds_fair_value": {
      "title_tr": "Ülke CDS Adil Değer Modeli (Çok Değişkenli OLS Regresyon)",
      "title_en": "Sovereign CDS Fair Value Model (Multivariate OLS Regression)",
      "body_tr": "25 yatırım yapılabilir/aktif CDS'li egemen ülke (19 G20 + 6 EM emsal) üzerinde ln(5Y CDS) değerini Kamu Borcu, Cari Denge, Enflasyon, Döviz Borç Payı, Rezerv Para statüsü ve Bütçe Dengesi ile açıklayan şeffaf doğrusal regresyon modelidir. Piyasa CDS > Model CDS (+) piyasanın temellere göre yüksek risk primi (ucuz) fiyatladığını, negatif (−) ise sıkı/pahalı fiyatlamayı gösterir. Temsili/istatistiksel değerleme aracıdır; yatırım tavsiyesi değildir.",
      "body_en": "Transparent OLS regression of ln(5Y CDS) across 25 active sovereigns (19 G20 + 6 EM peers) on Public Debt, Current Account, Inflation, FX Debt share, Reserve Currency status, and Fiscal Balance. Positive (Market − Model) flags cheap/wide risk premia; negative flags tight/rich pricing."
    },
    "em_peers": {
      "title_tr": "EM Emsal Ülkeler Gözlemevi (Türkiye + 7 EM + G20 EM)",
      "title_en": "EM Peer Monitor (Türkiye + 7 EM Peers + G20 EMs)",
      "body_tr": "G20 sınırının dışına çıkarak Türkiye'yi gerçek kurumsal emsalleriyle (Polonya, Macaristan, Romanya, Kolombiya, Şili, Filipinler, Mısır + Brezilya, Meksika, Güney Afrika, Endonezya, Hindistan, Arjantin) aynı IMF/BIS/CDS standardında kıyaslar.",
      "body_en": "Extends beyond G20 to benchmark Türkiye against institutional EM peers (Poland, Hungary, Romania, Colombia, Chile, Philippines, Egypt + G20 EMs) on harmonized IMF, FRED/BIS REER, and CDS metrics."
    },
    "yield_curve": {
      "title_tr": "Küresel Tahvil Eğrisi & 10Y Tarihsel Değerleme",
      "title_en": "Global Yield Curve & 10Y Historical Valuation",
      "body_tr": "Efektif Fonlama → 2Y → 5Y → 10Y → 30Y vadelerinde tam getiri eğrisini, 2s10s eğim farkını (bp) ve her ülkenin 10 yıllık faizinin son 10 yıllık kendi dağılımındaki Z-Skoru ile yüzdelik dilimini (%0–100) gösterir. 10Y Reel Getiri sütunu 10 yıllık başa baş enflasyon (ABD: FRED T10YIE %2,09) veya uzun vadeli enflasyon beklentisiyle arındırılır; gerçekleşen TÜFE bazlı Ex-Post 10Y getiri ayrıca gösterilir.",
      "body_en": "Tracks the full curve from Effective Funding through 2Y, 5Y, 10Y, and 30Y yields alongside 2s10s slope and each country's 10Y yield Z-Score & 10-year percentile. Long-term 10Y real yields deflate nominal 10Y by 10Y breakevens (US FRED T10YIE 2.09%) or long-term CPI expectations, cleanly separated from trailing ex-post 10Y real yields."
    },
    "investor_base": {
      "title_tr": "Kamu Borcu Yatırımcı Tabanı (Kim Tutuyor?)",
      "title_en": "Sovereign Debt Investor Base (Who Holds It?)",
      "body_tr": "Aynı borç/GSYH oranına sahip iki ülkenin kırılganlığı borcu kimin taşıdığına göre dramatik değişir: Japonya (%200 borç) neredeyse tamamen yerli yatırımcı ve BoJ tarafından tutulurken; yabancı payı yüksek veya yerli bankalara yoğunlaşmış borç profilleri küresel risk iştahı ve kur şoklarına çok daha duyarlıdır.",
      "body_en": "Identical debt/GDP ratios carry vastly different vulnerabilities depending on ownership: domestic captive & central bank holders (e.g., Japan) anchor rollover stability, whereas heavy foreign or local-bank concentration amplifies sovereign-bank nexus and FX shock risks."
    },
    "imf_revisions": {
      "title_tr": "IMF WEO Tahmin Revizyonları (Nisan → Ekim 2026)",
      "title_en": "IMF WEO Forecast Revisions (April → October 2026)",
      "body_tr": "Piyasalar çoğu zaman mutlak büyüme veya açık seviyesinden çok beklentilerin yönünü fiyatlar. Nisan 2026 WEO ile Ekim 2026 WEO arasındaki büyüme ve bütçe dengesi revizyonları (puan) makro ivme değişimini doğrudan yakalar.",
      "body_en": "Markets often trade the direction of consensus revisions more than levels. Comparing April 2026 vs October 2026 IMF WEO growth and fiscal balance projections isolates improving vs deteriorating macro momentum."
    },
    "g20_averages": {
      "title_tr": "19 Egemen G20 Ortalamaları: Eşit, GSYH Ağırlıklı & Medyan",
      "title_en": "19 Sovereign G20 Averages: Equal, GDP-Weighted & Median",
      "body_tr": "Avrupa Birliği (AB-27) çift sayımı önlemek için 19 egemen ülke ortalamalarından hariç tutulup kart alt bilgisinde ayrı gösterilir. Eşit ağırlıklı ortalama her ülkeye 1/19 ağırlık verir; GSYH ağırlıklı ortalama küresel ekonomik ağırlığı (ABD/Çin) yansıtır; Medyan ise Japonya veya Arjantin gibi uç değerlerin ortalamayı çekmesini engeller.",
      "body_en": "EU-27 is strictly excluded from 19-country sovereign averages to avoid double-counting (shown separately in footnotes). Equal-weighted treats each nation identically; GDP-weighted reflects global economic mass; Median resists extreme outliers like Japan or Argentina."
    },
    "cds_implied": {
      "title_tr": "CDS İma Edilen Not vs Resmî Kredi Notu (Göreli Değer)",
      "title_en": "CDS-Implied Rating vs Official Rating (Relative Value)",
      "body_tr": "Her ülkenin 5 yıllık CDS priminin piyasa ölçeğinde karşılık geldiği zımni kredi notu, S&P resmî notuyla karşılaştırılır. Pozitif kademe (+2, +3): Piyasa ülkeyi resmî notundan daha riskli (ucuz/primli) fiyatlıyor; Negatif kademe (−2): Piyasa resmî nottan daha iyimser (sıkı/pahalı) fiyatlıyor. Sabit getiride doğrudan göreli değer (relative value) sinyali verir.",
      "body_en": "Maps each country's 5Y CDS spread onto an equivalent sovereign credit rating and compares it against its official S&P rating. Positive notches (+) signal the market prices wider/cheaper credit than the official rating; negative notches (−) signal tight/rich pricing."
    },
    "g4_liquidity": {
      "title_tr": "Küresel Likidite & G4 Merkez Bankası Bilançosu (Fed+ECB+BoJ+PBoC)",
      "title_en": "Global Liquidity & G4 Central Bank Balance Sheets",
      "body_tr": "ABD (Fed), Euro Bölgesi (ECB), Japonya (BoJ) ve Çin (PBoC) merkez bankalarının dolar cinsi toplam bilanço büyüklüğü ($ trilyon) ve yıllık değişim hızı (QT/QE). Canlı FRED serilerinden (WALCL, ECBASSETSW, JPNASSETS) ve PBoC bilançosundan hesaplanır. Küresel tahvil, hisse ve EM sermaye akımlarını yönlendiren ana makro rüzgârdır.",
      "body_en": "Combined USD balance sheet ($ trillions) and YoY QT/QE impulse of the Fed, ECB, BoJ, and PBoC — computed from live FRED series (WALCL, ECBASSETSW, JPNASSETS) plus PBoC total assets. Acts as the primary macro tailwind or headwind for EM bonds, equities, and FX flows."
    },
    "macro_shocks": {
      "title_tr": "Petrol ($60/$85/$110) & Dolar (DXY ±%10) Şoku Etki Matrisi",
      "title_en": "Oil ($60/$85/$110) & USD (DXY ±10%) Shock Matrix",
      "body_tr": "Her G20 ekonomisinin WB/IEA net enerji ticaret dengesi (% GSYH), enflasyon geçişkenliği, enerji sübvansiyon/vergi yapısı ve döviz borç payı üzerinden canlı Brent ($101,4 baz) ve Dolar endeksi (DXY ±%10) senaryolarında hangi ülkelerin cari dengesi, enflasyonu ve bütçesinin güçleneceğini veya bozulacağını hesaplar.",
      "body_en": "Uses each G20 economy's WB/IEA net energy trade balance (% GDP), inflation pass-through, fiscal energy sensitivity, and FX debt share to simulate current account, CPI, and fiscal impacts under Oil ($60/$85/$110 vs live $101.4 Brent) and DXY (±10%) shocks."
    },
    "foreign_positioning": {
      "title_tr": "Yabancı Pozisyonlanma & Küresel Tahvil Endeksleri (WGBI / GBI-EM)",
      "title_en": "Foreign Bond Positioning & Global Index Flows (WGBI / GBI-EM)",
      "body_tr": "Ülke tahvillerindeki güncel yabancı sahiplik oranını son 10 yıllık kendi tarihsel medyanıyla karşılaştırır. Yabancı payının tarihsel dibinde olması (ör. Türkiye, Endonezya, Meksika) küresel satışlarda stop-out riskini azaltır ve giriş alanı yaratır; aşırı kalabalık yabancı sahipliği (ör. Fransa %52) riskten kaçış dönemlerinde yüksek beta üretir.",
      "body_en": "Compares current foreign sovereign bond ownership against each country's 10-year historical median alongside FTSE WGBI / JPM GBI-EM / EMBI index membership. Underowned markets carry lower stop-out risk and higher inflow optionality; crowded markets exhibit higher sell-off beta."
    },
    "maturity_wall_10y": {
      "title_tr": "10 Yıllık Ülke Borç İtfa Duvarı (2027–2036)",
      "title_en": "10-Year Sovereign Debt Maturity Wall (2027–2036)",
      "body_tr": "Her ülkenin önümüzdeki 10 yılda vadesi dolacak anapara itfalarını (yurtiçi + döviz), faiz ödemelerini, bütçe açığından doğan net tahvil arzını ve toplam brüt yeni borçlanma ihtiyacını gösterir. ABD (canlı 465 CUSIP MSPD API), Türkiye (HMB), Fransa (AFT), İtalya (MEF), Japonya (MoF) ve Brezilya (Tesouro) resmî hazine itfa takvimlerine; diğer 14 ekonomi OECD Sovereign Borrowing Outlook 2026 profil modeline dayanır.",
      "body_en": "Maps each sovereign's next 10 years of principal redemptions (domestic + FX), interest bills, net bond supply from fiscal deficits, and gross borrowing needs. USA (live 465-CUSIP MSPD API), Türkiye (HMB), France (AFT), Italy (MEF), Japan (MoF), and Brazil (Tesouro) use official Treasury schedules; the remaining 14 use calibrated OECD 2026 maturity profiles."
    },
    "budget_seasonality": {
      "title_tr": "5 Yıllık Bütçe Mevsimsellik Sapması (Düz Takvim Hızı Yerine)",
      "title_en": "5-Year Budget Seasonality Deviation (Beyond Linear Pace)",
      "body_tr": "Yıl içi bütçe harcamasını düz takvim hızıyla (ör. 11/12 = %91,7) kıyaslamak, Aralık ayında yatırım ve transferlerin sıçradığı Türkiye, Fransa veya Brezilya gibi ülkelerde yanıltıcıdır. Bu modül her ülkenin (ve Türkiye'de kalem kalem HMB Muhasebat'ın) güncel gerçekleşmesini 2021–2025 aynı dönem medyanıyla kıyaslayarak mevsimsellik ima edilen yıl sonu bütçe açığını üretir.",
      "body_en": "Comparing YTD spending to a naive linear pace (e.g., 11/12 = 91.7%) misleads wherever year-end capex and transfers spike (e.g., Türkiye, France, Brazil). This desk benchmarks actual YTD execution against each country's 2021–2025 same-period historical median to derive a seasonality-implied full-year fiscal balance."
    },
    "net_interest": {
      "title_tr": "Net Faiz Yükü (% GSYH, IMF)",
      "title_en": "Net Interest Burden (% GDP, IMF)",
      "body_tr": "IMF Fiscal Monitor muhasebe özdeşliğinden (Faiz Dışı Denge − Genel Bütçe Dengesi) elde edilen net faiz yüküdür (ödenen brüt faiz eksi devletin kamu varlıkları ve emeklilik fonlarından kazandığı faiz geliri). Kanada (CPPIB/CDPQ), Japonya (GPIF) ve G. Kore (NPS) gibi yüksek finansal varlığa sahip ülkelerde brüt faizden çok daha düşük veya negatif çıkabilir.",
      "body_en": "Net interest burden derived from the IMF Fiscal Monitor identity (Primary Balance − Overall Balance), equal to gross interest paid minus interest earned on public financial assets and pension funds (e.g., Canada CPPIB, Japan GPIF, Korea NPS)."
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
        "gdp_usd_b": 32642.37,
        "gdp_growth": 2.3,
        "cpi": 3.7,
        "core_cpi": 2.9,
        "unemp": 4.2,
        "policy_rate": 4.13,
        "y10": 5.06,
        "y2": 4.83,
        "fiscal_bal": -8.54,
        "primary_bal": -4.92,
        "rev_gdp": 29.7,
        "exp_gdp": 38.24,
        "debt_gdp": 126.79,
        "interest_rev": 14.5,
        "net_interest_rev": 12.1,
        "gross_interest_gdp": 4.3,
        "ca_gdp": -3.9,
        "reserves_b": 1385.4,
        "reer": 109.43,
        "cli": 100.8,
        "cli_mom": 0.2,
        "pmi": 52.4,
        "ind_prod": 1.9,
        "bci": 100.6,
        "cci": 99.4,
        "credit_gap": -1.8,
        "ppp_world_share": 14.55,
        "net_debt_gdp": 98.38,
        "capb_gdp": -4.88,
        "capb_2025": -4.38,
        "tax_gdp": 25.6,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 29.6,
        "r_eff": 2.86,
        "pb_star": -3.76,
        "fiscal_gap_pp": -1.18,
        "social_gdp": 11.1,
        "defense_gdp": 3.17,
        "infra_gdp": 3.1,
        "defense_src": "NATO 2026",
        "defense_usd_b": 1034.8,
        "edu_health_gdp": 13.4,
        "rigid_share_pct": 40,
        "productive_share_pct": 43,
        "cpi_period_tr": "BLS Kas 2026",
        "cpi_period_en": "BLS Nov 2026",
        "effective_rate": 4.14,
        "effective_rate_note_tr": "EFFR efektif (31 Ara FRED · Fed %4,00–4,25)",
        "effective_rate_note_en": "EFFR effective (Dec 31 FRED · Fed 4.00–4.25%)",
        "funding_spread_bp": 1,
        "cpi_exp_12m": 2.8,
        "cpi_exp_src_tr": "Fed / IMF 2027",
        "cpi_exp_src_en": "Fed / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBUSBIS",
        "reer_med5": 107.76,
        "reer_med10": 102.12,
        "reer_dev5_pct": 1.6,
        "reer_dev10_pct": 7.2,
        "reer_z10": 1.14,
        "reer_pct10": 88,
        "y5": 4.87,
        "y30": 5.47,
        "lt_cpi_exp": 2.2,
        "lt_cpi_src": "FRED T10YIE (11 Ara 26)",
        "g_nom": 6,
        "r_eff_minus_g": -3.14,
        "r_10y_minus_g": -0.9,
        "gfn_is_est": true,
        "capb_2024": -4.24,
        "r_eff_gross": 3.39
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
          "note_tr": "FY2026 (Eki 25–Eyl 26) federal açığı -$1.992,5 mr olarak kapandı (Kasım MTS revizesi -$1.988,3 mr; faiz gideri $1,06 tr). Yeni mali yıl FY2027 ilk 2 ayda (Eki–Kas 2026, resmî MTS) gelir $726,0 mr, harcama $1.312,7 mr, açık -$586,6 mr (Kasım tek ay -$182,6 mr).",
          "note_en": "FY2026 (Oct 25–Sep 26) federal deficit closed at -$1,992.5B (Nov MTS revision -$1,988.3B; net interest $1.06T). In the new FY2027 first 2 months (Oct–Nov 2026 official MTS), receipts reached $726.0B, outlays $1,312.7B, balance -$586.6B (Nov alone -$182.6B).",
          "primary_url": "https://www.fiscal.treasury.gov/reports-statements/mts/",
          "med5_pct": 100,
          "dev_vs_med5_pp": 8.4,
          "linear_bias_pp": 0,
          "implied_fy_bal_gdp": -8.5,
          "seasonality_note_tr": "FY2026 tamamlandı (Eki 25–Eyl 26); tam yıl kesinleşme %100 referansı.",
          "seasonality_note_en": "FY2026 complete (Oct 25–Sep 26); 100% final year benchmark.",
          "rev_local_b": 5403,
          "exp_local_b": 7396,
          "bal_local_b": -1992.5,
          "window": [
            "2025-10",
            "2026-09"
          ]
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
        "last_move_tr": "9 Ara 2026: FOMC +25 bp artışla %4,00–4,25 (EFFR %4,14)",
        "last_move_en": "Dec 9, 2026: FOMC +25 bps hike to 4.00–4.25% (EFFR 4.14%)"
      },
      "waffle": {
        "social": 29,
        "health": 22,
        "education": 13,
        "defense": 10,
        "interest": 11,
        "infra": 8,
        "other": 7
      },
      "series": {
        "gdp_usd_b": [
          21539.97,
          21375.28,
          23745.85,
          26059.72,
          27825.88,
          29381.03,
          30861.3,
          32642.37,
          34441.61
        ],
        "gdp_growth": [
          2.6,
          -2.1,
          6.3,
          2.4,
          2.9,
          3.0,
          2.3,
          2.3,
          2.3
        ],
        "cpi": [
          1.8,
          1.3,
          4.7,
          8.0,
          4.1,
          3.0,
          2.7,
          3.6,
          2.8
        ],
        "debt_gdp": [
          108.84,
          132.62,
          124.99,
          119.17,
          120.05,
          122.33,
          124.38,
          126.79,
          128.66
        ],
        "fiscal_bal": [
          -5.81,
          -14.13,
          -11.49,
          -3.75,
          -7.86,
          -7.82,
          -7.06,
          -8.54,
          -7.76
        ],
        "policy_rate": [
          1.63,
          0.13,
          0.13,
          4.38,
          5.38,
          4.38,
          3.63,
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
          30.01,
          30.61,
          31.74,
          33.07,
          29.61,
          29.79,
          30.5,
          29.7,
          29.95
        ],
        "exp_gdp": [
          35.82,
          44.74,
          43.23,
          36.82,
          37.47,
          37.61,
          37.56,
          38.24,
          37.71
        ],
        "primary_bal": [
          -3.53,
          -12.08,
          -9.22,
          -1.0,
          -4.85,
          -4.63,
          -3.88,
          -4.92,
          -3.96
        ],
        "interest_gdp": [
          2.28,
          2.05,
          2.27,
          2.75,
          3.01,
          3.19,
          3.18,
          3.62,
          3.8
        ],
        "gross_interest_gdp": [
          3.2,
          2.9,
          3,
          3.4,
          3.7,
          3.9,
          4.1,
          4.3,
          4.5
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
        "score": 63,
        "tier": "elevated",
        "repricing_12m_pct": 31
      },
      "pm": {
        "investable": true,
        "y10_ccy": "USD",
        "cds_5y_bp": 33,
        "spread_10y_bp": 0,
        "spread_ref": "Benchmark",
        "real_10y_yield": 2.8,
        "real_policy_rate": 0.42,
        "curve_2y_policy_bp": 69,
        "twin_bal_gdp": -12.4,
        "reserve_ccy": true,
        "import_cover_mo": 2.8,
        "res_st_debt_pct": null,
        "res_st_src": "Rezerv Para / Reserve Currency",
        "hh_debt_gdp": 69.2,
        "corp_debt_gdp": 73.8,
        "priv_debt_gdp": 143,
        "total_econ_debt_gdp": 265.3,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 1.7,
        "regime": "reflation",
        "regime_tr": "Reflasyon / Isınma",
        "regime_en": "Reflation / Overheating",
        "asset_bias_tr": "Kısa Vade, Reel Carry & Emtia",
        "asset_bias_en": "Short Duration, Carry & Commodities",
        "next_election_date": "2028-11-07",
        "next_election_tr": "Kas 2028 (Başkanlık & Kongre)",
        "next_election_en": "Nov 2028 (Presidential & Congress)",
        "election_risk_tier": "medium",
        "policy_risk_tr": "Kasım 2026 ara seçimleri sonrası bölünmüş Kongre; borç tavanı ve vergi indirimlerinin uzatılması 2027 bütçe müzakerelerinde temel oynaklık kaynağı.",
        "policy_risk_en": "Post-Nov 2026 midterms legislative gridlock; debt ceiling and tax-cut extensions remain core FY2027 fiscal volatility catalysts.",
        "credibility_score": 42,
        "fiscal_sub": 20,
        "external_sub": 52,
        "monetary_sub": 77,
        "growth_priv_sub": 48,
        "pm_score": 48,
        "tags": [
          "watch"
        ],
        "real_expost_eff": 0.42,
        "real_exante_eff": 1.3,
        "real_expost_headline": 0.41,
        "real_exante_headline": 1.29,
        "real_10y_exante": 2.2,
        "curve": {
          "eff": 4.14,
          "y2": 4.83,
          "y5": 4.87,
          "y10": 5.06,
          "y30": 5.47,
          "s2s10_bp": 23,
          "s10s30_bp": 41,
          "y10_med5": 4.18,
          "y10_z10": 1.55,
          "y10_pct10": 98,
          "y10_hist_src": "FRED DGS10",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 122.3,
        "real_2y_exante": 1.97,
        "real_10y_expost": 1.31,
        "real_10y_lt": 2.8,
        "fiscal_impulse_2025": 0.14,
        "fiscal_impulse_2026": 0.5,
        "mon_chg_2025": -0.75,
        "mon_chg_2026": 0.51,
        "investor_base": {
          "cb": 14,
          "dom_bank": 11,
          "dom_nonbank": 45,
          "foreign": 30
        },
        "imf_rev": {
          "gr_apr": 2.1,
          "gr_oct": 2.3,
          "fb_apr": -7.6,
          "fb_oct": -8.5,
          "gr_chg": 0.2,
          "fb_chg": -0.9
        },
        "model_cds_bp": 43,
        "cds_diff_bp": -10,
        "cds_signal": "fair",
        "cds_implied_rating": "AA",
        "cds_implied_score": 19,
        "rating_notch_gap": 1,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": 0.4,
          "ca_per_20oil_pp": 0.08,
          "cpi_per_20oil_pp": 0.55,
          "fisc_per_20oil_pp": 0.05,
          "debt_per_10dxy_pp": 0,
          "role_tr": "Enerji Bağımsız / Net İhr.",
          "role_en": "Energy Independent"
        },
        "positioning": {
          "foreign_cur_pct": 30,
          "foreign_med10_pct": 31,
          "foreign_min10_pct": 27,
          "foreign_max10_pct": 36,
          "diff_vs_med10_pp": -1,
          "pos_z10": -0.45,
          "crowd_key": "balanced",
          "crowd_tr": "Dengeli Pozisyon",
          "crowd_en": "Balanced",
          "index_membership": "WGBI %42,5 · Global Agg",
          "index_tier": "DM Core"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 41390.1,
        "wall_2027_b": 8298.4,
        "wall_2027_gdp_pct": 25.4,
        "wall_3y_b": 14985,
        "wall_3y_debt_pct": 36.2,
        "wall_10y_b": 23458.5,
        "net_supply_2027_b": 2546.1,
        "net_supply_2027_gdp_pct": 7.8,
        "gross_borr_2027_b": 10844.5,
        "gross_borr_2027_gdp_pct": 33.2,
        "fx_redemption_2027_b": 0,
        "fx_share_pct": 0,
        "dom_fin_share_pct": 70.2,
        "ext_fin_share_pct": 29.8,
        "source_type": "official_schedule",
        "source_tr": "U.S. Treasury MSPD Tablo 3 Canlı API (30 Kas 2026 · 465 CUSIP)",
        "source_en": "U.S. Treasury MSPD Table 3 Live API (Nov 30, 2026 · 465 CUSIPs)",
        "note_tr": "465 piyasa tahvili/bonosunun gerçek CUSIP vade dağılımı ($32,49 tr stok). 2027'deki $8,30 tr duvarın büyük kısmı 1 yıldan kısa T-Bill çevrimlerinden oluşur; 2028–2030 kuponlu tahvil itfası $8,75 tr'dir.",
        "note_en": "Exact CUSIP-by-CUSIP maturity schedule across 465 marketable Treasury securities ($32.49T stock). 2027's $8.30T wall reflects heavy T-Bill rollovers; 2028–2030 coupon notes/bonds total $8.75T.",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 8298.4,
            "principal_fx_b": 0,
            "principal_b": 8298.4,
            "interest_b": 1240.4,
            "net_supply_b": 2546.1,
            "gross_borrowing_b": 10844.5
          },
          {
            "year": 2028,
            "principal_dom_b": 3951.2,
            "principal_fx_b": 0,
            "principal_b": 3951.2,
            "interest_b": 1275.1,
            "net_supply_b": 2586.7,
            "gross_borrowing_b": 6537.9
          },
          {
            "year": 2029,
            "principal_dom_b": 2735.4,
            "principal_fx_b": 0,
            "principal_b": 2735.4,
            "interest_b": 1310.8,
            "net_supply_b": 2627.9,
            "gross_borrowing_b": 5363.3
          },
          {
            "year": 2030,
            "principal_dom_b": 2058.8,
            "principal_fx_b": 0,
            "principal_b": 2058.8,
            "interest_b": 1347.5,
            "net_supply_b": 2669.9,
            "gross_borrowing_b": 4728.7
          },
          {
            "year": 2031,
            "principal_dom_b": 2182.2,
            "principal_fx_b": 0,
            "principal_b": 2182.2,
            "interest_b": 1385.3,
            "net_supply_b": 2712.4,
            "gross_borrowing_b": 4894.6
          },
          {
            "year": 2032,
            "principal_dom_b": 1201,
            "principal_fx_b": 0,
            "principal_b": 1201,
            "interest_b": 1424.1,
            "net_supply_b": 2755.7,
            "gross_borrowing_b": 3956.7
          },
          {
            "year": 2033,
            "principal_dom_b": 1108.6,
            "principal_fx_b": 0,
            "principal_b": 1108.6,
            "interest_b": 1463.9,
            "net_supply_b": 2799.7,
            "gross_borrowing_b": 3908.3
          },
          {
            "year": 2034,
            "principal_dom_b": 635.5,
            "principal_fx_b": 0,
            "principal_b": 635.5,
            "interest_b": 1504.9,
            "net_supply_b": 2844.3,
            "gross_borrowing_b": 3479.8
          },
          {
            "year": 2035,
            "principal_dom_b": 676.4,
            "principal_fx_b": 0,
            "principal_b": 676.4,
            "interest_b": 1547.1,
            "net_supply_b": 2889.7,
            "gross_borrowing_b": 3566.1
          },
          {
            "year": 2036,
            "principal_dom_b": 611,
            "principal_fx_b": 0,
            "principal_b": 611,
            "interest_b": 1590.4,
            "net_supply_b": 2935.8,
            "gross_borrowing_b": 3546.8
          }
        ]
      },
      "fx": {
        "code": "USD",
        "symbol": "$",
        "annual_avg": {
          "2019": 1,
          "2020": 1,
          "2021": 1,
          "2022": 1,
          "2023": 1,
          "2024": 1,
          "2025": 1,
          "2026": 1,
          "2027": 1
        },
        "ytd_avg": 1,
        "ytd_window": "2025-10..2026-09",
        "spot": 1,
        "spot_date": "2026-12-22",
        "spot_source": "Baz Para Birimi"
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
        "gdp_usd_b": 21546.4,
        "gdp_growth": 4.5,
        "cpi": 0.6,
        "core_cpi": 1.1,
        "unemp": 5.1,
        "policy_rate": 3,
        "y10": 1.56,
        "y2": 1.1,
        "fiscal_bal": -8.04,
        "primary_bal": -6.94,
        "rev_gdp": 24.33,
        "exp_gdp": 32.37,
        "debt_gdp": 104.37,
        "interest_rev": 6.6,
        "net_interest_rev": 4.5,
        "gross_interest_gdp": 1.6,
        "ca_gdp": 4,
        "reserves_b": 3748.7,
        "reer": 93.71,
        "cli": 100.1,
        "cli_mom": 0.1,
        "pmi": 50.4,
        "ind_prod": 5.2,
        "bci": 99.8,
        "cci": 96.2,
        "credit_gap": 4.2,
        "ppp_world_share": 19.87,
        "net_debt_gdp": 100.35,
        "capb_gdp": -6.7,
        "capb_2025": -6.58,
        "tax_gdp": 19.2,
        "tax_src": "IMF GFS / China MoF",
        "gfn_gdp": 23.4,
        "r_eff": 1.05,
        "pb_star": -4.4,
        "fiscal_gap_pp": -2.57,
        "social_gdp": 6.8,
        "defense_gdp": 1.7,
        "infra_gdp": 8.1,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 366.3,
        "edu_health_gdp": 8.1,
        "rigid_share_pct": 26,
        "productive_share_pct": 50,
        "cpi_period_tr": "NBS Kas 2026",
        "cpi_period_en": "NBS Nov 2026",
        "effective_rate": 1.5,
        "effective_rate_note_tr": "PBoC 7G Ters Repo (1Y LPR %3,00)",
        "effective_rate_note_en": "PBoC 7D Reverse Repo (1Y LPR 3.00%)",
        "funding_spread_bp": -150,
        "cpi_exp_12m": 1.4,
        "cpi_exp_src_tr": "IMF WEO 2027",
        "cpi_exp_src_en": "IMF WEO 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBCNBIS",
        "reer_med5": 92.56,
        "reer_med10": 97.49,
        "reer_dev5_pct": 1.2,
        "reer_dev10_pct": -3.9,
        "reer_z10": -0.64,
        "reer_pct10": 34,
        "y5": 1.26,
        "y30": 1.91,
        "lt_cpi_exp": 1.6,
        "lt_cpi_src": "IMF 5Y Ort.",
        "g_nom": 5.5,
        "r_eff_minus_g": -4.45,
        "r_10y_minus_g": -3.9,
        "gfn_is_est": true,
        "capb_2024": -5.77,
        "r_eff_gross": 1.53,
        "net_debt_basis": "imf_cash_net",
        "net_debt_assets_gdp": 4.02,
        "net_debt_period": "2025-10",
        "net_debt_src": "IMF MFS_NSRF (PBOC) / WEO",
        "net_debt_note_tr": "Nakit-net kamu borcu: IMF FM brüt borç (%104,4) eksi PBoC kamu mali mevduatları (IMF MFS_NSRF 2025-10: %4,02 GSYH).",
        "net_debt_note_en": "Cash-net public debt: IMF FM gross debt (104.4%) minus PBoC government fiscal deposits (IMF MFS_NSRF 2025-10: 4.02% GDP)."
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
          "local_tr": "Resmî merkez+yerel hedef ~%4,0; IMF geniş kapsam (LGFV dahil) −%7,9",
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
          "note_tr": "Genel kamu bütçe geliri ilk 10 ayda %4,9 artışla 19,57 tr CNY (vergi +%6,0), gider %1,0 artışla 22,80 tr CNY oldu. Yerel özel tahviller ve LGFV dahil IMF geniş açığı −%8,0 bandında.",
          "note_en": "10M general public revenue rose 4.9% YoY to CNY 19.57T (tax +6.0%), outlays +1.0% to CNY 22.80T. Including special bonds and LGFVs, IMF augmented deficit tracks near -8.0% of GDP.",
          "primary_url": "https://www.mof.gov.cn/en/",
          "med5_pct": 80.6,
          "dev_vs_med5_pp": -1.2,
          "linear_bias_pp": -2.7,
          "implied_fy_bal_gdp": -7.67,
          "seasonality_note_tr": "Çin'de 10A harcamalar Aralık yerel tahvil/yatırım hızlanması nedeniyle %80,6 medyanda kalır.",
          "seasonality_note_en": "China 10M outlays average 80.6% due to December local bond & capex push.",
          "rev_local_b": 19570,
          "exp_local_b": 22800,
          "bal_local_b": -3230,
          "window": [
            "2026-01",
            "2026-10"
          ]
        },
        "y2025_dev_pp": -0.7,
        "y2026_dev_pp": -0.4,
        "scope_note_tr": "Resmî NPC Merkezi Bütçe Hedefi: −%4,0 · IMF Genişletilmiş Genel Devlet (LGFV dahil): −%8,0",
        "scope_note_en": "Official NPC On-Budget Target: −4.0% · IMF Augmented Gen. Govt (incl. LGFV): −8.0%",
        "official_npc_target": -4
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
        "last_move_tr": "1Y LPR %3,00 sabit (7G ters repo %1,50)",
        "last_move_en": "1Y LPR held at 3.00% (7D repo 1.50%)"
      },
      "waffle": {
        "social": 21,
        "health": 10,
        "education": 15,
        "defense": 7,
        "interest": 5,
        "infra": 25,
        "other": 17
      },
      "series": {
        "gdp_usd_b": [
          14581.03,
          15003.3,
          18194.58,
          18346.88,
          18367.06,
          18928.99,
          19626.19,
          21546.4,
          22939.13
        ],
        "gdp_growth": [
          6.1,
          2.3,
          8.6,
          3.1,
          5.4,
          5.0,
          5.0,
          4.5,
          4.0
        ],
        "cpi": [
          2.9,
          2.5,
          0.9,
          2.0,
          0.2,
          0.2,
          0.0,
          1.0,
          1.4
        ],
        "debt_gdp": [
          59.88,
          70.61,
          72.08,
          77.25,
          84.08,
          90.51,
          98.61,
          104.37,
          109.12
        ],
        "fiscal_bal": [
          -6.01,
          -9.63,
          -5.9,
          -7.32,
          -6.71,
          -7.24,
          -7.87,
          -8.04,
          -8.35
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
          4.0,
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
          27.63,
          25.46,
          25.99,
          25.31,
          26.03,
          25.72,
          25.01,
          24.33,
          24.52
        ],
        "exp_gdp": [
          33.64,
          35.09,
          31.89,
          32.63,
          32.73,
          32.97,
          32.88,
          32.37,
          32.87
        ],
        "primary_bal": [
          -5.17,
          -8.68,
          -5.01,
          -6.4,
          -5.79,
          -6.29,
          -6.91,
          -6.94,
          -7.12
        ],
        "interest_gdp": [
          0.84,
          0.95,
          0.89,
          0.92,
          0.92,
          0.95,
          0.96,
          1.1,
          1.23
        ],
        "gross_interest_gdp": [
          1,
          1.1,
          1.1,
          1.2,
          1.3,
          1.4,
          1.5,
          1.6,
          1.7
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
        "score": 54,
        "tier": "elevated",
        "repricing_12m_pct": 18
      },
      "pm": {
        "investable": true,
        "y10_ccy": "CNY",
        "cds_5y_bp": 35,
        "spread_10y_bp": -350,
        "spread_ref": "UST",
        "real_10y_yield": -0.04,
        "real_policy_rate": 0.89,
        "curve_2y_policy_bp": -40,
        "twin_bal_gdp": -4.0,
        "reserve_ccy": false,
        "import_cover_mo": 11.9,
        "res_st_debt_pct": 265,
        "res_st_src": "World Bank WDI (2024)",
        "hh_debt_gdp": 60,
        "corp_debt_gdp": 138.1,
        "priv_debt_gdp": 198.1,
        "total_econ_debt_gdp": 288.6,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": -2.4,
        "regime": "goldilocks",
        "regime_tr": "Goldilocks (Dengeli Genişleme)",
        "regime_en": "Goldilocks (Balanced Growth)",
        "asset_bias_tr": "Hisse & Kurumsal Kredi",
        "asset_bias_en": "Equities & Corp. Credit",
        "next_election_date": "2027-10-01",
        "next_election_tr": "Eki 2027 (21. ÇKP Kongresi)",
        "next_election_en": "Oct 2027 (21st CPC Congress)",
        "election_risk_tier": "low",
        "policy_risk_tr": "Mart 2027 Ulusal Halk Kongresi (NPC) mali genişleme kotası ve LGFV borç takası hızı; tarife şoklarına karşı iç talep teşviki izleniyor.",
        "policy_risk_en": "Mar 2027 NPC fiscal quota & LGFV debt-swap pace; domestic stimulus calibration against tariff headwinds.",
        "credibility_score": 66,
        "fiscal_sub": 37,
        "external_sub": 66,
        "monetary_sub": 65,
        "growth_priv_sub": 45,
        "pm_score": 53,
        "tags": [
          "defensive"
        ],
        "real_expost_eff": 0.89,
        "real_exante_eff": 0.1,
        "real_expost_headline": 2.39,
        "real_exante_headline": 1.58,
        "real_10y_exante": 0.16,
        "curve": {
          "eff": 1.5,
          "y2": 1.1,
          "y5": 1.26,
          "y10": 1.56,
          "y30": 1.91,
          "s2s10_bp": 46,
          "s10s30_bp": 35,
          "y10_med5": 2.55,
          "y10_z10": -2.19,
          "y10_pct10": 2,
          "y10_hist_src": "Ulusal Hazine / 10Y Referans",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Dengeli Vade Primi",
          "term_prem_signal_en": "Balanced Term Premium"
        },
        "pub_debt_2024": 90.5,
        "real_2y_exante": -0.3,
        "real_10y_expost": 0.95,
        "real_10y_lt": -0.04,
        "fiscal_impulse_2025": 0.81,
        "fiscal_impulse_2026": 0.12,
        "mon_chg_2025": -0.1,
        "mon_chg_2026": -1.5,
        "investor_base": {
          "cb": 6,
          "dom_bank": 64,
          "dom_nonbank": 23,
          "foreign": 7
        },
        "imf_rev": {
          "gr_apr": 4.5,
          "gr_oct": 4.8,
          "fb_apr": -7.5,
          "fb_oct": -8,
          "gr_chg": 0.3,
          "fb_chg": -0.5
        },
        "model_cds_bp": 42,
        "cds_diff_bp": -7,
        "cds_signal": "fair",
        "cds_implied_rating": "AA",
        "cds_implied_score": 19,
        "rating_notch_gap": -2,
        "rating_rv_signal": "rich",
        "macro_shocks": {
          "energy_net_gdp": -1.9,
          "ca_per_20oil_pp": -0.38,
          "cpi_per_20oil_pp": 0.4,
          "fisc_per_20oil_pp": -0.1,
          "debt_per_10dxy_pp": 0.13,
          "role_tr": "Dünyanın En Büyük İthalatçısı",
          "role_en": "Largest Oil Importer"
        },
        "positioning": {
          "foreign_cur_pct": 7,
          "foreign_med10_pct": 7.5,
          "foreign_min10_pct": 3.5,
          "foreign_max10_pct": 11.2,
          "diff_vs_med10_pp": -0.5,
          "pos_z10": -0.25,
          "crowd_key": "balanced",
          "crowd_tr": "Dengeli Pozisyon",
          "crowd_en": "Balanced",
          "index_membership": "WGBI %10,2 · GBI-EM %10,0",
          "index_tier": "DM+EM Dual"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 22494,
        "wall_2027_b": 3982.4,
        "wall_2027_gdp_pct": 18.5,
        "wall_3y_b": 9713.1,
        "wall_3y_debt_pct": 43.2,
        "wall_10y_b": 21144.4,
        "net_supply_2027_b": 1788.3,
        "net_supply_2027_gdp_pct": 8.3,
        "gross_borr_2027_b": 5770.7,
        "gross_borr_2027_gdp_pct": 26.8,
        "fx_redemption_2027_b": 47.8,
        "fx_share_pct": 1.2,
        "dom_fin_share_pct": 93.6,
        "ext_fin_share_pct": 6.4,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 6,8 yıl vade, %44 3 yıllık yenileme oranı ve %1,2 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 6.8-yr avg maturity, 44% 3-yr rollover share, and 1.2% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 3934.6,
            "principal_fx_b": 47.8,
            "principal_b": 3982.4,
            "interest_b": 258.6,
            "net_supply_b": 1788.3,
            "gross_borrowing_b": 5770.7
          },
          {
            "year": 2028,
            "principal_dom_b": 3057.5,
            "principal_fx_b": 37.1,
            "principal_b": 3094.6,
            "interest_b": 265.8,
            "net_supply_b": 1816.8,
            "gross_borrowing_b": 4911.4
          },
          {
            "year": 2029,
            "principal_dom_b": 2604.5,
            "principal_fx_b": 31.6,
            "principal_b": 2636.1,
            "interest_b": 273.3,
            "net_supply_b": 1845.8,
            "gross_borrowing_b": 4481.9
          },
          {
            "year": 2030,
            "principal_dom_b": 2292,
            "principal_fx_b": 27.8,
            "principal_b": 2319.8,
            "interest_b": 280.9,
            "net_supply_b": 1875.3,
            "gross_borrowing_b": 4195.1
          },
          {
            "year": 2031,
            "principal_dom_b": 2016.9,
            "principal_fx_b": 24.5,
            "principal_b": 2041.4,
            "interest_b": 288.8,
            "net_supply_b": 1905.2,
            "gross_borrowing_b": 3946.6
          },
          {
            "year": 2032,
            "principal_dom_b": 1774.9,
            "principal_fx_b": 21.6,
            "principal_b": 1796.5,
            "interest_b": 296.9,
            "net_supply_b": 1935.6,
            "gross_borrowing_b": 3732.1
          },
          {
            "year": 2033,
            "principal_dom_b": 1561.9,
            "principal_fx_b": 19,
            "principal_b": 1580.9,
            "interest_b": 305.2,
            "net_supply_b": 1966.4,
            "gross_borrowing_b": 3547.3
          },
          {
            "year": 2034,
            "principal_dom_b": 1374.5,
            "principal_fx_b": 16.7,
            "principal_b": 1391.2,
            "interest_b": 313.7,
            "net_supply_b": 1997.8,
            "gross_borrowing_b": 3389
          },
          {
            "year": 2035,
            "principal_dom_b": 1209.5,
            "principal_fx_b": 14.7,
            "principal_b": 1224.2,
            "interest_b": 322.5,
            "net_supply_b": 2029.7,
            "gross_borrowing_b": 3253.9
          },
          {
            "year": 2036,
            "principal_dom_b": 1064.4,
            "principal_fx_b": 12.9,
            "principal_b": 1077.3,
            "interest_b": 331.6,
            "net_supply_b": 2062,
            "gross_borrowing_b": 3139.3
          }
        ]
      },
      "fx": {
        "code": "CNY",
        "symbol": "¥",
        "annual_avg": {
          "2019": 6.9114,
          "2020": 6.9003,
          "2021": 6.4491,
          "2022": 6.7347,
          "2023": 7.0846,
          "2024": 7.1956,
          "2025": 7.1874,
          "2026": 6.7959,
          "2027": 6.7065
        },
        "ytd_avg": 6.8088,
        "ytd_window": "2026-01..2026-10",
        "spot": 6.7065,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
      "pop_m": 452,
      "latest": {
        "gdp_usd_b": 22806.15,
        "gdp_growth": 1.1,
        "cpi": 3.7,
        "core_cpi": 2.5,
        "unemp": 6.3,
        "policy_rate": 2.75,
        "y10": 3.95,
        "y2": 3.19,
        "fiscal_bal": -3.59,
        "primary_bal": -1.77,
        "rev_gdp": 46.81,
        "exp_gdp": 50.41,
        "debt_gdp": 88.03,
        "interest_rev": 4.7,
        "net_interest_rev": 3.8,
        "gross_interest_gdp": 2.2,
        "ca_gdp": 1.2,
        "reserves_b": 1485,
        "reer": 100.6,
        "cli": 100.5,
        "cli_mom": 0.4,
        "pmi": 52.6,
        "ind_prod": 2.1,
        "bci": 100.4,
        "cci": 99.2,
        "credit_gap": -3.1,
        "ppp_world_share": 13.79,
        "net_debt_gdp": 75.1,
        "capb_gdp": -1.67,
        "capb_2025": -1.27,
        "tax_gdp": 40.6,
        "tax_src": "Eurostat / OECD 2026",
        "gfn_gdp": 14.3,
        "r_eff": 2.07,
        "pb_star": -1.8,
        "fiscal_gap_pp": 0.01,
        "social_gdp": 19.7,
        "defense_gdp": 2.15,
        "infra_gdp": 5.5,
        "defense_src": "EDA / NATO Europe 2026",
        "defense_usd_b": 490.3,
        "edu_health_gdp": 12.6,
        "rigid_share_pct": 43,
        "productive_share_pct": 36,
        "cpi_period_tr": "Eurostat Kas 2026",
        "cpi_period_en": "Eurostat Nov 2026",
        "effective_rate": 2.75,
        "effective_rate_note_tr": "ECB Mevduat DFR (MRO %2,90)",
        "effective_rate_note_en": "ECB Deposit DFR (MRO 2.90%)",
        "funding_spread_bp": 0,
        "cpi_exp_12m": 2.6,
        "cpi_exp_src_tr": "ECB Ara 2026 SPF",
        "cpi_exp_src_en": "ECB Dec 2026 SPF",
        "reer_date": "2026-11-01",
        "reer_sid": "RBXMBIS",
        "reer_med5": 101.42,
        "reer_med10": 100.7,
        "reer_dev5_pct": -0.8,
        "reer_dev10_pct": -0.1,
        "reer_z10": 0.13,
        "reer_pct10": 48,
        "y5": 3.45,
        "y30": 4.51,
        "lt_cpi_exp": 2.1,
        "lt_cpi_src": "ECB SPF 5Y",
        "g_nom": 4.2,
        "r_eff_minus_g": -2.13,
        "r_10y_minus_g": -0.2,
        "gfn_is_est": true,
        "capb_2024": -1.4,
        "r_eff_gross": 2.5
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
          "local_tr": "Eurostat 2025 kesin: AB-27 açık −%3,1 (borç %81,5); Euro Bölgesi açık −%3,0 (borç %87,7)",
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
          "primary_url": "https://ec.europa.eu/eurostat/web/government-finance-statistics",
          "med5_pct": 49.2,
          "dev_vs_med5_pp": 3.2,
          "linear_bias_pp": -0.8,
          "implied_fy_bal_gdp": -3.41,
          "seasonality_note_tr": "AB genel devlette ilk yarı harcaması son çeyrek AB fon çekimleri öncesi %49,2 medyandadır.",
          "seasonality_note_en": "EU general govt H1 execution averages 49.2% ahead of Q4 cohesion disbursements.",
          "rev_local_b": 4280,
          "exp_local_b": 4590,
          "bal_local_b": -312,
          "window": [
            "2026-01",
            "2026-06"
          ]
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
        "last_move_tr": "17 Ara 2026: +25 bp → %2,75",
        "last_move_en": "Dec 17, 2026: +25 bps → 2.75%"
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
          15833.06,
          15523.47,
          17541.96,
          17061.47,
          18703.7,
          19592.3,
          21297.82,
          22806.15,
          23693.29
        ],
        "gdp_growth": [
          1.7,
          -6.0,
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
          83.14,
          95.92,
          93.2,
          88.74,
          86.32,
          86.27,
          87.34,
          88.03,
          88.46
        ],
        "fiscal_bal": [
          -0.54,
          -6.98,
          -5.09,
          -3.35,
          -3.44,
          -3.04,
          -3.0,
          -3.59,
          -3.62
        ],
        "policy_rate": [
          0,
          0,
          0,
          2.5,
          4.5,
          3,
          2,
          2.75,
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
          46.32,
          46.38,
          46.73,
          46.37,
          45.72,
          46.19,
          46.75,
          46.81,
          46.77
        ],
        "exp_gdp": [
          46.87,
          53.37,
          51.81,
          49.72,
          49.16,
          49.23,
          49.75,
          50.41,
          50.39
        ],
        "primary_bal": [
          0.92,
          -5.64,
          -3.78,
          -1.84,
          -2.03,
          -1.51,
          -1.4,
          -1.77,
          -1.65
        ],
        "interest_gdp": [
          1.46,
          1.34,
          1.31,
          1.51,
          1.41,
          1.53,
          1.6,
          1.82,
          1.97
        ],
        "gross_interest_gdp": [
          1.7,
          1.6,
          1.5,
          1.8,
          1.8,
          1.9,
          2,
          2.2,
          2.4
        ]
      },
      "notes": {
        "tr": "Nominal GSYH ve nüfus AB-27 toplamıdır (IMF WEO, Dünya Bankası). Bütçe, borç, gelir ve gider oranları, politika faizi ve öncü göstergeler Euro Bölgesi'dir; IMF DataMapper'daki Fiscal Monitor serilerinde AB-27 toplamı bulunmuyor. Tutar görünümünde Euro Bölgesi oranı AB-27 GSYH'sine uygulandığı için sonuç yaklaşıktır. Savunma harcamaları mali kuralları zorluyor.",
        "en": "Nominal GDP and population are EU-27 totals (IMF WEO, World Bank). Budget, debt, revenue and spending ratios, the policy rate and leading indicators are Euro Area; the Fiscal Monitor series on IMF DataMapper carry no EU-27 aggregate. Amount views apply the Euro Area ratio to EU-27 GDP and are therefore approximate. Rising defense spending stretches EU fiscal rules."
      },
      "stress": {
        "rollover_3y_pct": 37,
        "rate_shock_100bp_3y": 0.33,
        "fx_shock_20pct": 0,
        "score": 34,
        "tier": "moderate",
        "repricing_12m_pct": 16
      },
      "pm": {
        "investable": true,
        "y10_ccy": "EUR",
        "cds_5y_bp": 26,
        "spread_10y_bp": 61,
        "spread_ref": "Bund",
        "real_10y_yield": 1.81,
        "real_policy_rate": -0.92,
        "curve_2y_policy_bp": 44,
        "twin_bal_gdp": -2.4,
        "reserve_ccy": true,
        "import_cover_mo": 4.1,
        "res_st_debt_pct": null,
        "res_st_src": "Rezerv Para / Reserve Currency",
        "hh_debt_gdp": 51.5,
        "corp_debt_gdp": 105.5,
        "priv_debt_gdp": 157,
        "total_econ_debt_gdp": 243.3,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 1.7,
        "regime": "reflation",
        "regime_tr": "Reflasyon / Isınma",
        "regime_en": "Reflation / Overheating",
        "asset_bias_tr": "Kısa Vade, Reel Carry & Emtia",
        "asset_bias_en": "Short Duration, Carry & Commodities",
        "next_election_date": "2029-06-01",
        "next_election_tr": "Haz 2029 (AP Seçimleri · 2027 MFF)",
        "next_election_en": "Jun 2029 (EU Parliament · 2027 MFF)",
        "election_risk_tier": "medium",
        "policy_risk_tr": "2027’de AB Çok Yıllı Mali Çerçeve (MFF) ve savunma ortak borçlanma tartışmaları; Fransa ve İtalya EDP uyum süreçleri getiri makaslarını (spread) yönlendiriyor.",
        "policy_risk_en": "2027 Multi-Annual Financial Framework (MFF) & joint defense funding negotiations; France/Italy EDP compliance drives peripheral spreads.",
        "credibility_score": 82,
        "fiscal_sub": 62,
        "external_sub": 75,
        "monetary_sub": 68,
        "growth_priv_sub": 36,
        "pm_score": 62,
        "tags": [
          "defensive"
        ],
        "real_expost_eff": -0.92,
        "real_exante_eff": 0.15,
        "real_expost_headline": -0.92,
        "real_exante_headline": 0.15,
        "real_10y_exante": 1.32,
        "curve": {
          "eff": 2.75,
          "y2": 3.19,
          "y5": 3.45,
          "y10": 3.95,
          "y30": 4.51,
          "s2s10_bp": 76,
          "s10s30_bp": 56,
          "y10_med5": 3,
          "y10_z10": 1.47,
          "y10_pct10": 92,
          "y10_hist_src": "FRED IRLTLT01EZM156N",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Dengeli Vade Primi",
          "term_prem_signal_en": "Balanced Term Premium"
        },
        "pub_debt_2024": 86.3,
        "real_2y_exante": 0.58,
        "real_10y_expost": 0.24,
        "real_10y_lt": 1.81,
        "fiscal_impulse_2025": -0.13,
        "fiscal_impulse_2026": 0.4,
        "mon_chg_2025": -1,
        "mon_chg_2026": 0.75,
        "investor_base": {
          "cb": 23,
          "dom_bank": 19,
          "dom_nonbank": 34,
          "foreign": 24
        },
        "imf_rev": {
          "gr_apr": 1.3,
          "gr_oct": 1.1,
          "fb_apr": -3.2,
          "fb_oct": -3.6,
          "gr_chg": -0.2,
          "fb_chg": -0.4
        },
        "model_cds_bp": 24,
        "cds_diff_bp": 2,
        "cds_signal": "fair",
        "cds_implied_rating": "AA+",
        "cds_implied_score": 20,
        "rating_notch_gap": 1,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": -2.2,
          "ca_per_20oil_pp": -0.44,
          "cpi_per_20oil_pp": 0.65,
          "fisc_per_20oil_pp": -0.18,
          "debt_per_10dxy_pp": 0,
          "role_tr": "Net Enerji İthalatçısı",
          "role_en": "Net Energy Importer"
        },
        "positioning": {
          "foreign_cur_pct": 24,
          "foreign_med10_pct": 42,
          "foreign_min10_pct": 37,
          "foreign_max10_pct": 47,
          "diff_vs_med10_pp": -18,
          "pos_z10": 0,
          "crowd_key": "balanced",
          "crowd_tr": "Dengeli Pozisyon",
          "crowd_en": "Balanced",
          "index_membership": "WGBI %26,8 · Euro Agg",
          "index_tier": "DM Core"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 20069.3,
        "wall_2027_b": 3044.5,
        "wall_2027_gdp_pct": 13.3,
        "wall_3y_b": 7425.6,
        "wall_3y_debt_pct": 37,
        "wall_10y_b": 16164.8,
        "net_supply_2027_b": 821,
        "net_supply_2027_gdp_pct": 3.6,
        "gross_borr_2027_b": 3865.5,
        "gross_borr_2027_gdp_pct": 16.9,
        "fx_redemption_2027_b": 0,
        "fx_share_pct": 0,
        "dom_fin_share_pct": 62,
        "ext_fin_share_pct": 38,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 8,2 yıl vade, %37 3 yıllık yenileme oranı ve %0 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 8.2-yr avg maturity, 37% 3-yr rollover share, and 0% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 3044.5,
            "principal_fx_b": 0,
            "principal_b": 3044.5,
            "interest_b": 456.1,
            "net_supply_b": 821,
            "gross_borrowing_b": 3865.5
          },
          {
            "year": 2028,
            "principal_dom_b": 2365.8,
            "principal_fx_b": 0,
            "principal_b": 2365.8,
            "interest_b": 468.9,
            "net_supply_b": 834.1,
            "gross_borrowing_b": 3199.9
          },
          {
            "year": 2029,
            "principal_dom_b": 2015.3,
            "principal_fx_b": 0,
            "principal_b": 2015.3,
            "interest_b": 482,
            "net_supply_b": 847.4,
            "gross_borrowing_b": 2862.7
          },
          {
            "year": 2030,
            "principal_dom_b": 1773.5,
            "principal_fx_b": 0,
            "principal_b": 1773.5,
            "interest_b": 495.5,
            "net_supply_b": 860.9,
            "gross_borrowing_b": 2634.4
          },
          {
            "year": 2031,
            "principal_dom_b": 1560.7,
            "principal_fx_b": 0,
            "principal_b": 1560.7,
            "interest_b": 509.4,
            "net_supply_b": 874.7,
            "gross_borrowing_b": 2435.4
          },
          {
            "year": 2032,
            "principal_dom_b": 1373.4,
            "principal_fx_b": 0,
            "principal_b": 1373.4,
            "interest_b": 523.6,
            "net_supply_b": 888.6,
            "gross_borrowing_b": 2262
          },
          {
            "year": 2033,
            "principal_dom_b": 1208.6,
            "principal_fx_b": 0,
            "principal_b": 1208.6,
            "interest_b": 538.3,
            "net_supply_b": 902.8,
            "gross_borrowing_b": 2111.4
          },
          {
            "year": 2034,
            "principal_dom_b": 1063.5,
            "principal_fx_b": 0,
            "principal_b": 1063.5,
            "interest_b": 553.4,
            "net_supply_b": 917.2,
            "gross_borrowing_b": 1980.7
          },
          {
            "year": 2035,
            "principal_dom_b": 935.9,
            "principal_fx_b": 0,
            "principal_b": 935.9,
            "interest_b": 568.9,
            "net_supply_b": 931.8,
            "gross_borrowing_b": 1867.7
          },
          {
            "year": 2036,
            "principal_dom_b": 823.6,
            "principal_fx_b": 0,
            "principal_b": 823.6,
            "interest_b": 584.8,
            "net_supply_b": 946.7,
            "gross_borrowing_b": 1770.3
          }
        ]
      },
      "fx": {
        "code": "EUR",
        "symbol": "€",
        "annual_avg": {
          "2019": 0.8934,
          "2020": 0.8768,
          "2021": 0.846,
          "2022": 0.9518,
          "2023": 0.9251,
          "2024": 0.9241,
          "2025": 0.8867,
          "2026": 0.8678,
          "2027": 0.9355
        },
        "ytd_avg": 0.857,
        "ytd_window": "2026-01..2026-06",
        "spot": 0.9355,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 5471.3,
        "gdp_growth": 1.3,
        "cpi": 2.7,
        "core_cpi": 2.4,
        "unemp": 4,
        "policy_rate": 2.75,
        "y10": 3.34,
        "y2": 3.03,
        "fiscal_bal": -4.3,
        "primary_bal": -3.37,
        "rev_gdp": 46.9,
        "exp_gdp": 51.21,
        "debt_gdp": 64.56,
        "interest_rev": 2.6,
        "net_interest_rev": 1.9,
        "gross_interest_gdp": 1.2,
        "ca_gdp": 4.5,
        "reserves_b": 572.2,
        "reer": 98.06,
        "cli": 100.7,
        "cli_mom": 0.6,
        "pmi": 53.6,
        "ind_prod": 2.8,
        "bci": 100.8,
        "cci": 99,
        "credit_gap": -4,
        "ppp_world_share": 2.92,
        "net_debt_gdp": 49.62,
        "capb_gdp": -3.03,
        "capb_2025": -1.39,
        "tax_gdp": 39.4,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 12.9,
        "r_eff": 1.44,
        "pb_star": -1.59,
        "fiscal_gap_pp": -1.81,
        "social_gdp": 21,
        "defense_gdp": 2.69,
        "infra_gdp": 5.6,
        "defense_src": "NATO 2026",
        "defense_usd_b": 147.2,
        "edu_health_gdp": 12.8,
        "rigid_share_pct": 43,
        "productive_share_pct": 36,
        "cpi_period_tr": "Destatis Kas 2026",
        "cpi_period_en": "Destatis Nov 2026",
        "effective_rate": 2.75,
        "effective_rate_note_tr": "ECB Mevduat (DFR)",
        "effective_rate_note_en": "ECB Deposit (DFR)",
        "funding_spread_bp": 0,
        "cpi_exp_12m": 2.8,
        "cpi_exp_src_tr": "Bundesbank / IMF",
        "cpi_exp_src_en": "Bundesbank / IMF",
        "reer_date": "2026-11-01",
        "reer_sid": "RBDEBIS",
        "reer_med5": 99.44,
        "reer_med10": 99.75,
        "reer_dev5_pct": -1.4,
        "reer_dev10_pct": -1.7,
        "reer_z10": -1.1,
        "reer_pct10": 19,
        "y5": 3.06,
        "y30": 3.73,
        "lt_cpi_exp": 2.1,
        "lt_cpi_src": "ECB SPF 5Y",
        "g_nom": 4,
        "r_eff_minus_g": -2.56,
        "r_10y_minus_g": -0.7,
        "gfn_is_est": true,
        "capb_2024": -1.3,
        "r_eff_gross": 1.86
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
          "local_tr": "Destatis 2025 kesin: Genel devlet açığı -€119,1 mr (−%2,7 GSYH); Federal Bund -€79,6 mr",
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
          "note_tr": "H1 2026 genel devlet açığı €71,3 mr (−%3,1 GSYH) ile Maastricht eşiğini aştı. Artan savunma, altyapı ve sosyal güvenlik giderleri yıl sonu açığını −%3,8'e çekiyor.",
          "note_en": "H1 2026 general government deficit reached €71.3B (-3.1% GDP), breaching Maastricht mid-year as defense, infrastructure, and social security outlays lift the 2026 track to -3.8%.",
          "primary_url": "https://www.destatis.de/EN/Themes/Government/Public-Finance/_node.html",
          "med5_pct": 47.5,
          "dev_vs_med5_pp": 7.3,
          "linear_bias_pp": -2.5,
          "implied_fy_bal_gdp": -3.9,
          "seasonality_note_tr": "Almanya'da H1 harcama medyanı %47,5; %54,8 gerçekleşme savunma/altyapı fon hızlanmasını gösterir.",
          "seasonality_note_en": "Germany H1 median is 47.5%; 54.8% actual pace confirms defense/infra fund ramp-up.",
          "rev_local_b": 1041,
          "exp_local_b": 1112,
          "bal_local_b": -71.3,
          "window": [
            "2026-01",
            "2026-06"
          ]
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
        "last_move_tr": "17 Ara 2026: +25 bp → %2,75",
        "last_move_en": "Dec 17, 2026: +25 bps → 2.75%"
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
          3983.12,
          3969.0,
          4394.54,
          4226.71,
          4602.05,
          4746.91,
          5115.59,
          5471.3,
          5661.3
        ],
        "gdp_growth": [
          1.1,
          -4.0,
          4.0,
          1.9,
          -1.0,
          0.0,
          0.2,
          1.3,
          1.1
        ],
        "cpi": [
          1.4,
          0.4,
          3.2,
          8.7,
          6.0,
          2.5,
          2.3,
          2.7,
          3.1
        ],
        "debt_gdp": [
          58.35,
          67.51,
          67.37,
          64.06,
          61.82,
          61.41,
          62.66,
          64.56,
          66.95
        ],
        "fiscal_bal": [
          1.32,
          -4.35,
          -3.17,
          -1.85,
          -2.23,
          -2.72,
          -2.92,
          -4.3,
          -4.65
        ],
        "policy_rate": [
          0,
          0,
          0,
          2.5,
          4.5,
          3,
          2,
          2.75,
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
          46.59,
          46.37,
          47.11,
          46.48,
          45.47,
          46.24,
          47.2,
          46.9,
          47.0
        ],
        "exp_gdp": [
          45.27,
          50.72,
          50.28,
          48.33,
          47.71,
          48.95,
          50.11,
          51.21,
          51.64
        ],
        "primary_bal": [
          1.91,
          -3.89,
          -2.71,
          -1.29,
          -1.59,
          -1.92,
          -2.06,
          -3.37,
          -3.57
        ],
        "interest_gdp": [
          0.59,
          0.46,
          0.46,
          0.56,
          0.64,
          0.8,
          0.86,
          0.93,
          1.08
        ],
        "gross_interest_gdp": [
          0.8,
          0.7,
          0.6,
          0.7,
          0.9,
          1,
          1.1,
          1.2,
          1.3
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
        "score": 29,
        "tier": "moderate",
        "repricing_12m_pct": 16
      },
      "pm": {
        "investable": true,
        "y10_ccy": "EUR",
        "cds_5y_bp": 13,
        "spread_10y_bp": 0,
        "spread_ref": "Benchmark",
        "real_10y_yield": 1.21,
        "real_policy_rate": 0.05,
        "curve_2y_policy_bp": 28,
        "twin_bal_gdp": 0.2,
        "reserve_ccy": true,
        "import_cover_mo": 3.1,
        "res_st_debt_pct": null,
        "res_st_src": "Rezerv Para / Reserve Currency",
        "hh_debt_gdp": 49.9,
        "corp_debt_gdp": 89.4,
        "priv_debt_gdp": 139.3,
        "total_econ_debt_gdp": 200.7,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 0.7,
        "regime": "goldilocks",
        "regime_tr": "Goldilocks (Dengeli Genişleme)",
        "regime_en": "Goldilocks (Balanced Growth)",
        "asset_bias_tr": "Hisse & Kurumsal Kredi",
        "asset_bias_en": "Equities & Corp. Credit",
        "next_election_date": "2029-03-01",
        "next_election_tr": "2029 (Federal Meclis — 2025 yapıldı)",
        "next_election_en": "2029 (Bundestag — held 2025)",
        "election_risk_tier": "low",
        "policy_risk_tr": "2025 erken seçimi sonrası Borç Freni (Schuldenbremse) esnetilmesi ve 500 mr € altyapı/savunma fonunun icrası Bund ihraç hacmini artırıyor.",
        "policy_risk_en": "Post-2025 coalition debt-brake reform & €500B infrastructure/defense package execution expands Bund net issuance.",
        "credibility_score": 67,
        "fiscal_sub": 64,
        "external_sub": 86,
        "monetary_sub": 71,
        "growth_priv_sub": 43,
        "pm_score": 67,
        "tags": [
          "defensive"
        ],
        "real_expost_eff": 0.05,
        "real_exante_eff": -0.05,
        "real_expost_headline": 0.05,
        "real_exante_headline": -0.05,
        "real_10y_exante": 0.53,
        "curve": {
          "eff": 2.75,
          "y2": 3.03,
          "y5": 3.06,
          "y10": 3.34,
          "y30": 3.73,
          "s2s10_bp": 31,
          "s10s30_bp": 39,
          "y10_med5": 2.45,
          "y10_z10": 1.54,
          "y10_pct10": 99,
          "y10_hist_src": "FRED IRLTLT01DEM156N",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 61.4,
        "real_2y_exante": 0.22,
        "real_10y_expost": 0.62,
        "real_10y_lt": 1.21,
        "fiscal_impulse_2025": 0.09,
        "fiscal_impulse_2026": 1.64,
        "mon_chg_2025": -1,
        "mon_chg_2026": 0.75,
        "investor_base": {
          "cb": 25,
          "dom_bank": 15,
          "dom_nonbank": 16,
          "foreign": 44
        },
        "imf_rev": {
          "gr_apr": 0.9,
          "gr_oct": 0.6,
          "fb_apr": -3.3,
          "fb_oct": -4.3,
          "gr_chg": -0.3,
          "fb_chg": -1
        },
        "model_cds_bp": 15,
        "cds_diff_bp": -2,
        "cds_signal": "fair",
        "cds_implied_rating": "AAA",
        "cds_implied_score": 21,
        "rating_notch_gap": 0,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": -2.1,
          "ca_per_20oil_pp": -0.42,
          "cpi_per_20oil_pp": 0.65,
          "fisc_per_20oil_pp": -0.18,
          "debt_per_10dxy_pp": 0,
          "role_tr": "Sanayi Enerji İthalatçısı",
          "role_en": "Industrial Importer"
        },
        "positioning": {
          "foreign_cur_pct": 44,
          "foreign_med10_pct": 48,
          "foreign_min10_pct": 41,
          "foreign_max10_pct": 55,
          "diff_vs_med10_pp": -4,
          "pos_z10": -0.7,
          "crowd_key": "underowned",
          "crowd_tr": "Tarihsel Dipte (Giriş Alanı)",
          "crowd_en": "Underowned (Inflow Room)",
          "index_membership": "WGBI %5,4 · Bund Benchmark",
          "index_tier": "DM Safe Haven"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 3534.3,
        "wall_2027_b": 579.6,
        "wall_2027_gdp_pct": 10.6,
        "wall_3y_b": 1413.7,
        "wall_3y_debt_pct": 40,
        "wall_10y_b": 3077.5,
        "net_supply_2027_b": 257.1,
        "net_supply_2027_gdp_pct": 4.7,
        "gross_borr_2027_b": 836.7,
        "gross_borr_2027_gdp_pct": 15.3,
        "fx_redemption_2027_b": 0,
        "fx_share_pct": 0,
        "dom_fin_share_pct": 55.8,
        "ext_fin_share_pct": 44.2,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 7,5 yıl vade, %40 3 yıllık yenileme oranı ve %0 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 7.5-yr avg maturity, 40% 3-yr rollover share, and 0% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 579.6,
            "principal_fx_b": 0,
            "principal_b": 579.6,
            "interest_b": 60.2,
            "net_supply_b": 257.1,
            "gross_borrowing_b": 836.7
          },
          {
            "year": 2028,
            "principal_dom_b": 450.4,
            "principal_fx_b": 0,
            "principal_b": 450.4,
            "interest_b": 61.9,
            "net_supply_b": 261.2,
            "gross_borrowing_b": 711.6
          },
          {
            "year": 2029,
            "principal_dom_b": 383.7,
            "principal_fx_b": 0,
            "principal_b": 383.7,
            "interest_b": 63.6,
            "net_supply_b": 265.4,
            "gross_borrowing_b": 649.1
          },
          {
            "year": 2030,
            "principal_dom_b": 337.6,
            "principal_fx_b": 0,
            "principal_b": 337.6,
            "interest_b": 65.4,
            "net_supply_b": 269.6,
            "gross_borrowing_b": 607.2
          },
          {
            "year": 2031,
            "principal_dom_b": 297.1,
            "principal_fx_b": 0,
            "principal_b": 297.1,
            "interest_b": 67.2,
            "net_supply_b": 273.9,
            "gross_borrowing_b": 571
          },
          {
            "year": 2032,
            "principal_dom_b": 261.5,
            "principal_fx_b": 0,
            "principal_b": 261.5,
            "interest_b": 69.1,
            "net_supply_b": 278.3,
            "gross_borrowing_b": 539.8
          },
          {
            "year": 2033,
            "principal_dom_b": 230.1,
            "principal_fx_b": 0,
            "principal_b": 230.1,
            "interest_b": 71,
            "net_supply_b": 282.7,
            "gross_borrowing_b": 512.8
          },
          {
            "year": 2034,
            "principal_dom_b": 202.5,
            "principal_fx_b": 0,
            "principal_b": 202.5,
            "interest_b": 73,
            "net_supply_b": 287.3,
            "gross_borrowing_b": 489.8
          },
          {
            "year": 2035,
            "principal_dom_b": 178.2,
            "principal_fx_b": 0,
            "principal_b": 178.2,
            "interest_b": 75.1,
            "net_supply_b": 291.8,
            "gross_borrowing_b": 470
          },
          {
            "year": 2036,
            "principal_dom_b": 156.8,
            "principal_fx_b": 0,
            "principal_b": 156.8,
            "interest_b": 77.2,
            "net_supply_b": 296.5,
            "gross_borrowing_b": 453.3
          }
        ]
      },
      "fx": {
        "code": "EUR",
        "symbol": "€",
        "annual_avg": {
          "2019": 0.8934,
          "2020": 0.8768,
          "2021": 0.846,
          "2022": 0.9518,
          "2023": 0.9251,
          "2024": 0.9241,
          "2025": 0.8867,
          "2026": 0.8678,
          "2027": 0.9355
        },
        "ytd_avg": 0.857,
        "ytd_window": "2026-01..2026-06",
        "spot": 0.9355,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 4341.99,
        "gdp_growth": 0.7,
        "cpi": 2.7,
        "core_cpi": 2.2,
        "unemp": 2.5,
        "policy_rate": 1.5,
        "y10": 2.77,
        "y2": 1.89,
        "fiscal_bal": -1.44,
        "primary_bal": -1.17,
        "rev_gdp": 36,
        "exp_gdp": 37.45,
        "debt_gdp": 199.37,
        "interest_rev": 4.4,
        "net_interest_rev": 0.6,
        "gross_interest_gdp": 1.6,
        "ca_gdp": 4.6,
        "reserves_b": 1371.4,
        "reer": 67.18,
        "cli": 100.9,
        "cli_mom": 0.5,
        "pmi": 53.4,
        "ind_prod": 3.1,
        "bci": 101.1,
        "cci": 100.2,
        "credit_gap": 1.5,
        "ppp_world_share": 3.27,
        "net_debt_gdp": 126.95,
        "capb_gdp": -1.3,
        "capb_2025": -0.67,
        "tax_gdp": 33.2,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 23.1,
        "r_eff": 0.14,
        "pb_star": -4.97,
        "fiscal_gap_pp": 3.27,
        "social_gdp": 15.8,
        "defense_gdp": 1.5,
        "infra_gdp": 4.1,
        "defense_src": "SIPRI / MoD 2026",
        "defense_usd_b": 65.1,
        "edu_health_gdp": 10.1,
        "rigid_share_pct": 46,
        "productive_share_pct": 38,
        "cpi_period_tr": "MIC Kas 2026",
        "cpi_period_en": "MIC Nov 2026",
        "effective_rate": 1.48,
        "effective_rate_note_tr": "TONA gecelik efektif",
        "effective_rate_note_en": "TONA overnight effective",
        "funding_spread_bp": -2,
        "cpi_exp_12m": 2.4,
        "cpi_exp_src_tr": "BoJ / IMF 2027",
        "cpi_exp_src_en": "BoJ / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBJPBIS",
        "reer_med5": 73.19,
        "reer_med10": 87.64,
        "reer_dev5_pct": -8.2,
        "reer_dev10_pct": -23.3,
        "reer_z10": -1.43,
        "reer_pct10": 8,
        "y5": 2.16,
        "y30": 4.03,
        "lt_cpi_exp": 2,
        "lt_cpi_src": "BoJ / IMF 5Y",
        "g_nom": 2.7,
        "r_eff_minus_g": -2.56,
        "r_10y_minus_g": 0.1,
        "gfn_is_est": true,
        "capb_2024": -1.53,
        "r_eff_gross": 0.8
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
          "primary_url": "https://www.mof.go.jp/english/policy/budget/index.html",
          "med5_pct": 54.8,
          "dev_vs_med5_pp": 1.5,
          "linear_bias_pp": -3.5,
          "implied_fy_bal_gdp": -1.76,
          "seasonality_note_tr": "Japonya'da Nis–Eki (7A) medyanı %54,8 (ek bütçe harcamaları Q4'e yığılır).",
          "seasonality_note_en": "Japan Apr–Oct (7M) median is 54.8% as supplementary budgets back-load Q4.",
          "rev_local_b": 45800,
          "exp_local_b": 68900,
          "bal_local_b": -23100,
          "window": [
            "2026-04",
            "2026-10"
          ]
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
        "last_move_tr": "18 Ara 2026: +25 bp → %1,50",
        "last_move_en": "Dec 18, 2026: +25 bps → 1.50%"
      },
      "waffle": {
        "social": 42,
        "health": 19,
        "education": 8,
        "defense": 3,
        "interest": 4,
        "infra": 11,
        "other": 13
      },
      "series": {
        "gdp_usd_b": [
          5245.76,
          5189.2,
          5227.02,
          4444.94,
          4389.31,
          4207.63,
          4453.09,
          4341.99,
          4467.61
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
          0.0,
          -0.2,
          2.5,
          3.3,
          2.7,
          3.2,
          2.0,
          2.6
        ],
        "debt_gdp": [
          206.33,
          228.77,
          222.64,
          227.99,
          220.08,
          213.59,
          204.78,
          199.37,
          196.37
        ],
        "fiscal_bal": [
          -3.05,
          -9.04,
          -6.32,
          -4.21,
          -2.38,
          -1.66,
          -0.71,
          -1.44,
          -2.12
        ],
        "policy_rate": [
          -0.1,
          -0.1,
          -0.1,
          -0.1,
          -0.1,
          0.25,
          0.75,
          1.5,
          1.5
        ],
        "ca_gdp": [
          3.4,
          2.9,
          3.8,
          2.0,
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
          33.38,
          34.53,
          35.02,
          36.01,
          35.34,
          35.49,
          36.25,
          36.0,
          36.0
        ],
        "exp_gdp": [
          36.42,
          43.56,
          41.34,
          40.22,
          37.73,
          37.15,
          36.96,
          37.45,
          38.12
        ],
        "primary_bal": [
          -2.38,
          -8.42,
          -5.74,
          -3.81,
          -2.16,
          -1.54,
          -0.51,
          -1.17,
          -1.46
        ],
        "interest_gdp": [
          0.67,
          0.62,
          0.58,
          0.4,
          0.22,
          0.12,
          0.2,
          0.27,
          0.66
        ],
        "gross_interest_gdp": [
          1.5,
          1.4,
          1.3,
          1.2,
          1.2,
          1.3,
          1.4,
          1.6,
          1.9
        ]
      },
      "notes": {
        "tr": "Nominal GSYH enflasyonu borç/GSYH oranını %200'ün altına indirdi. BoJ'un normalleşmesiyle 10Y JGB faizinin %2,64'e yükselmesi uzun vadeli borç servis hassasiyetini artırıyor; yarı iletken ekipman döngüsü PMI'ı destekliyor.",
        "en": "Nominal GDP growth helped lower debt below 200% of GDP. BoJ normalization pushed 10Y JGB yields to 2.64%, raising sensitivity to refinancing costs, while semiconductor capex boosts PMI."
      },
      "stress": {
        "rollover_3y_pct": 33,
        "rate_shock_100bp_3y": 0.66,
        "fx_shock_20pct": 0,
        "score": 65,
        "tier": "high",
        "repricing_12m_pct": 15
      },
      "pm": {
        "investable": true,
        "y10_ccy": "JPY",
        "cds_5y_bp": 31,
        "spread_10y_bp": -229,
        "spread_ref": "UST",
        "real_10y_yield": 0.75,
        "real_policy_rate": -1.19,
        "curve_2y_policy_bp": 41,
        "twin_bal_gdp": 3.2,
        "reserve_ccy": true,
        "import_cover_mo": 14,
        "res_st_debt_pct": null,
        "res_st_src": "Rezerv Para / Reserve Currency",
        "hh_debt_gdp": 65.1,
        "corp_debt_gdp": 116.3,
        "priv_debt_gdp": 181.4,
        "total_econ_debt_gdp": 395,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 0.7,
        "regime": "goldilocks",
        "regime_tr": "Goldilocks (Dengeli Genişleme)",
        "regime_en": "Goldilocks (Balanced Growth)",
        "asset_bias_tr": "Hisse & Kurumsal Kredi",
        "asset_bias_en": "Equities & Corp. Credit",
        "next_election_date": "2028-07-01",
        "next_election_tr": "Tem 2028 (Üst Meclis · Ek Bütçeler)",
        "next_election_en": "Jul 2028 (Upper House · Supp. Budgets)",
        "election_risk_tier": "medium",
        "policy_risk_tr": "BoJ faiz normalleşmesi (%1,25→%1,50) ile yükselen JGB getirilerinin bütçe faiz yüküne geçişi ve azınlık koalisyonunun ek bütçe tavizleri izleniyor.",
        "policy_risk_en": "BoJ policy normalization (1.25%→1.50%) lifting JGB funding costs alongside minority-coalition supplementary budget pressures.",
        "credibility_score": 97,
        "fiscal_sub": 46,
        "external_sub": 90,
        "monetary_sub": 68,
        "growth_priv_sub": 32,
        "pm_score": 60,
        "tags": [
          "defensive"
        ],
        "real_expost_eff": -1.19,
        "real_exante_eff": -0.9,
        "real_expost_headline": -1.17,
        "real_exante_headline": -0.88,
        "real_10y_exante": 0.36,
        "curve": {
          "eff": 1.48,
          "y2": 1.89,
          "y5": 2.16,
          "y10": 2.77,
          "y30": 4.03,
          "s2s10_bp": 88,
          "s10s30_bp": 126,
          "y10_med5": 0.89,
          "y10_z10": 2.47,
          "y10_pct10": 98,
          "y10_hist_src": "FRED IRLTLT01JPM156N",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 213.6,
        "real_2y_exante": -0.5,
        "real_10y_expost": 0.07,
        "real_10y_lt": 0.75,
        "fiscal_impulse_2025": -0.86,
        "fiscal_impulse_2026": 0.63,
        "mon_chg_2025": 0.5,
        "mon_chg_2026": 0.73,
        "investor_base": {
          "cb": 48,
          "dom_bank": 16,
          "dom_nonbank": 29,
          "foreign": 7
        },
        "imf_rev": {
          "gr_apr": 1,
          "gr_oct": 0.8,
          "fb_apr": -1.8,
          "fb_oct": -1.4,
          "gr_chg": -0.2,
          "fb_chg": 0.4
        },
        "model_cds_bp": 44,
        "cds_diff_bp": -13,
        "cds_signal": "fair",
        "cds_implied_rating": "AA",
        "cds_implied_score": 19,
        "rating_notch_gap": -2,
        "rating_rv_signal": "rich",
        "macro_shocks": {
          "energy_net_gdp": -3.6,
          "ca_per_20oil_pp": -0.72,
          "cpi_per_20oil_pp": 0.6,
          "fisc_per_20oil_pp": -0.35,
          "debt_per_10dxy_pp": 0,
          "role_tr": "Ağır Enerji İthalatçısı",
          "role_en": "Heavy Energy Importer"
        },
        "positioning": {
          "foreign_cur_pct": 7,
          "foreign_med10_pct": 6.5,
          "foreign_min10_pct": 4.5,
          "foreign_max10_pct": 8.5,
          "diff_vs_med10_pp": 0.5,
          "pos_z10": 0.35,
          "crowd_key": "balanced",
          "crowd_tr": "Dengeli Pozisyon",
          "crowd_en": "Balanced",
          "index_membership": "WGBI %10,4 · Global Agg",
          "index_tier": "DM Domestic"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 8657.9,
        "wall_2027_b": 945,
        "wall_2027_gdp_pct": 21.8,
        "wall_3y_b": 2250,
        "wall_3y_debt_pct": 26,
        "wall_10y_b": 5615,
        "net_supply_2027_b": 91.2,
        "net_supply_2027_gdp_pct": 2.1,
        "gross_borr_2027_b": 1036.2,
        "gross_borr_2027_gdp_pct": 23.9,
        "fx_redemption_2027_b": 0,
        "fx_share_pct": 0,
        "dom_fin_share_pct": 87.9,
        "ext_fin_share_pct": 12.1,
        "source_type": "official_schedule",
        "source_tr": "Japonya Maliye Bakanlığı (MoF) JGB & Hazine Bonosu İtfa Profili",
        "source_en": "Japan Ministry of Finance (MoF) JGB & T-Bill Redemption Profile",
        "note_tr": "MoF \"60 yıllık itfa kuralı\" kapsamında yıllık ¥100–150 trilyon arası JGB/T-Bill çevrimi yapıyor; %87,9 yerli & BoJ sahipliği sayesinde büyük hacim tamamen yen içi finansmanla karşılanıyor.",
        "note_en": "Under MoF's 60-year redemption rule, annual JGB/T-Bill rollovers span ¥100–150T; 87.9% domestic & BoJ ownership absorbs supply internally, though BoJ QT increases private absorption needs.",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 945,
            "principal_fx_b": 0,
            "principal_b": 945,
            "interest_b": 26.1,
            "net_supply_b": 91.2,
            "gross_borrowing_b": 1036.2
          },
          {
            "year": 2028,
            "principal_dom_b": 685,
            "principal_fx_b": 0,
            "principal_b": 685,
            "interest_b": 26.8,
            "net_supply_b": 92.6,
            "gross_borrowing_b": 777.6
          },
          {
            "year": 2029,
            "principal_dom_b": 620,
            "principal_fx_b": 0,
            "principal_b": 620,
            "interest_b": 27.6,
            "net_supply_b": 94.1,
            "gross_borrowing_b": 714.1
          },
          {
            "year": 2030,
            "principal_dom_b": 580,
            "principal_fx_b": 0,
            "principal_b": 580,
            "interest_b": 28.4,
            "net_supply_b": 95.6,
            "gross_borrowing_b": 675.6
          },
          {
            "year": 2031,
            "principal_dom_b": 545,
            "principal_fx_b": 0,
            "principal_b": 545,
            "interest_b": 29.1,
            "net_supply_b": 97.1,
            "gross_borrowing_b": 642.1
          },
          {
            "year": 2032,
            "principal_dom_b": 510,
            "principal_fx_b": 0,
            "principal_b": 510,
            "interest_b": 30,
            "net_supply_b": 98.7,
            "gross_borrowing_b": 608.7
          },
          {
            "year": 2033,
            "principal_dom_b": 480,
            "principal_fx_b": 0,
            "principal_b": 480,
            "interest_b": 30.8,
            "net_supply_b": 100.3,
            "gross_borrowing_b": 580.3
          },
          {
            "year": 2034,
            "principal_dom_b": 445,
            "principal_fx_b": 0,
            "principal_b": 445,
            "interest_b": 31.7,
            "net_supply_b": 101.9,
            "gross_borrowing_b": 546.9
          },
          {
            "year": 2035,
            "principal_dom_b": 415,
            "principal_fx_b": 0,
            "principal_b": 415,
            "interest_b": 32.6,
            "net_supply_b": 103.5,
            "gross_borrowing_b": 518.5
          },
          {
            "year": 2036,
            "principal_dom_b": 390,
            "principal_fx_b": 0,
            "principal_b": 390,
            "interest_b": 33.5,
            "net_supply_b": 105.1,
            "gross_borrowing_b": 495.1
          }
        ]
      },
      "fx": {
        "code": "JPY",
        "symbol": "¥",
        "annual_avg": {
          "2019": 108.9774,
          "2020": 106.7413,
          "2021": 109.8701,
          "2022": 131.5502,
          "2023": 140.5884,
          "2024": 151.431,
          "2025": 149.6554,
          "2026": 158.4736,
          "2027": 161.6838
        },
        "ytd_avg": 159.0938,
        "ytd_window": "2026-04..2026-10",
        "spot": 161.6838,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 4060.21,
        "gdp_growth": 7,
        "cpi": 6.17,
        "core_cpi": 3.8,
        "unemp": 5,
        "policy_rate": 6,
        "y10": 7.27,
        "y2": 6.7,
        "fiscal_bal": -7.51,
        "primary_bal": -2.17,
        "rev_gdp": 20.99,
        "exp_gdp": 28.5,
        "debt_gdp": 83.08,
        "interest_rev": 25.2,
        "net_interest_rev": 25.2,
        "gross_interest_gdp": 5.3,
        "ca_gdp": -1.5,
        "reserves_b": 700.1,
        "reer": 93.76,
        "cli": 101.6,
        "cli_mom": 0.4,
        "pmi": 56.2,
        "ind_prod": 6.1,
        "bci": 102,
        "cci": 101.4,
        "credit_gap": 2.1,
        "ppp_world_share": 8.56,
        "net_debt_gdp": 81.79,
        "capb_gdp": -2.08,
        "capb_2025": -2.83,
        "tax_gdp": 17.8,
        "tax_src": "IMF GFS / India MoF (Centre+States)",
        "gfn_gdp": 14.4,
        "r_eff": 6.43,
        "pb_star": -4.41,
        "fiscal_gap_pp": 2.32,
        "social_gdp": 4,
        "defense_gdp": 2.3,
        "infra_gdp": 6,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 93.4,
        "edu_health_gdp": 6.6,
        "rigid_share_pct": 33,
        "productive_share_pct": 44,
        "cpi_period_tr": "MoSPI Kas 2026",
        "cpi_period_en": "MoSPI Nov 2026",
        "effective_rate": 5.95,
        "effective_rate_note_tr": "RBI WACR efektif",
        "effective_rate_note_en": "RBI WACR effective",
        "funding_spread_bp": -5,
        "cpi_exp_12m": 4.4,
        "cpi_exp_src_tr": "RBI / IMF 2027",
        "cpi_exp_src_en": "RBI / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBINBIS",
        "reer_med5": 100.68,
        "reer_med10": 100.09,
        "reer_dev5_pct": -6.9,
        "reer_dev10_pct": -6.3,
        "reer_z10": -1.54,
        "reer_pct10": 10,
        "y5": 7.14,
        "y30": 7.72,
        "lt_cpi_exp": 4.2,
        "lt_cpi_src": "RBI / IMF 5Y",
        "g_nom": 12.4,
        "r_eff_minus_g": -5.97,
        "r_10y_minus_g": -5.1,
        "gfn_is_est": true,
        "capb_2024": -2.59,
        "r_eff_gross": 6.38,
        "net_debt_basis": "imf_cash_net",
        "net_debt_assets_gdp": 1.29,
        "net_debt_period": "2026-10",
        "net_debt_src": "IMF MFS_DC / WEO",
        "net_debt_note_tr": "Nakit-net kamu borcu: IMF FM brüt borç (%83,1) eksi merkez bankası ve mevduat bankalarındaki kamu mevduatları (IMF MFS_DC 2026-10: %1,29 GSYH).",
        "net_debt_note_en": "Cash-net public debt: IMF FM gross debt (83.1%) minus central government deposits in depository corporations (IMF MFS_DC 2026-10: 1.29% GDP)."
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
          "local_tr": "Merkezi Bütçe FY25-26: −%4,4 GSYH (₹15,59 lakh cr); eyaletler dahil konsolide −%7,5",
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
          "note_tr": "FY26-27 merkezi bütçe açığı hedefi %4,3 (₹16,96 lakh cr). İlk 7 ayda açık ₹9,54 lakh cr ile yıllık hedefin %56,3'ünde (geçen yıl %52,6). Eyaletler dahil IMF konsolide açığı −%7,5.",
          "note_en": "FY26-27 Union deficit target is 4.3% (₹16.96 lakh cr). Apr–Oct deficit reached ₹9.54 lakh cr (56.3% of full-year target vs 52.6% a year ago). Combined central+state deficit sits near -7.5%.",
          "primary_url": "https://cga.nic.in/",
          "med5_pct": 55.4,
          "dev_vs_med5_pp": 0.9,
          "linear_bias_pp": -2.9,
          "implied_fy_bal_gdp": -7.45,
          "seasonality_note_tr": "Hindistan CGA 7A (Nis–Eki) harcama medyanı %55,4; %56,3 gerçekleşme disiplinle uyumlu.",
          "seasonality_note_en": "India CGA 7M (Apr–Oct) median is 55.4%; 56.3% pace stays tightly on target.",
          "rev_local_b": 19980,
          "exp_local_b": 29520,
          "bal_local_b": -9540,
          "window": [
            "2026-04",
            "2026-10"
          ]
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
        "last_move_tr": "Ara 2026: RBI politika faizi %6,00",
        "last_move_en": "Dec 2026: RBI repo rate at 6.00%"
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
          2780.89,
          2616.78,
          3090.88,
          3257.33,
          3511.7,
          3759.77,
          3908.96,
          4060.21,
          4521.2
        ],
        "gdp_growth": [
          3.9,
          -5.8,
          9.7,
          7.6,
          7.3,
          7.2,
          7.8,
          7.0,
          7.0
        ],
        "cpi": [
          4.8,
          6.2,
          5.5,
          6.6,
          5.4,
          4.6,
          2.0,
          5.0,
          4.4
        ],
        "debt_gdp": [
          76.54,
          90.39,
          85.54,
          84.41,
          84.75,
          84.81,
          84.26,
          83.08,
          81.27
        ],
        "fiscal_bal": [
          -7.85,
          -13.15,
          -9.68,
          -9.21,
          -8.35,
          -7.87,
          -7.37,
          -7.51,
          -7.25
        ],
        "policy_rate": [
          5.15,
          4,
          4,
          6.25,
          6.5,
          6.5,
          5.25,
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
          19.53,
          18.56,
          20.94,
          20.68,
          21.26,
          21.4,
          20.87,
          20.99,
          21.15
        ],
        "exp_gdp": [
          27.37,
          31.71,
          30.62,
          29.89,
          29.61,
          29.28,
          28.23,
          28.5,
          28.39
        ],
        "primary_bal": [
          -3.06,
          -7.42,
          -4.37,
          -3.99,
          -3.06,
          -2.98,
          -2.24,
          -2.17,
          -1.83
        ],
        "interest_gdp": [
          4.79,
          5.73,
          5.31,
          5.22,
          5.29,
          4.89,
          5.13,
          5.34,
          5.42
        ],
        "gross_interest_gdp": [
          4.8,
          5.8,
          5.4,
          5.3,
          5.3,
          5.1,
          5.2,
          5.3,
          5.5
        ]
      },
      "notes": {
        "tr": "G20'nin en hızlı büyüyen büyük ekonomisi (PMI 56,2; CLI 101,6). Ancak merkezi + eyalet konsolide açığı (−%7,5) ve kamu gelirlerinin %26'sını aşan faiz ödemeleri mali alanı kısıtlıyor.",
        "en": "Fastest-growing major G20 economy (PMI 56.2, CLI 101.6), yet combined central+state deficits (-7.5%) and interest absorbing over 26% of public revenue constrain fiscal headroom."
      },
      "stress": {
        "rollover_3y_pct": 25,
        "rate_shock_100bp_3y": 0.21,
        "fx_shock_20pct": 0.75,
        "score": 32,
        "tier": "moderate",
        "repricing_12m_pct": 14
      },
      "pm": {
        "investable": true,
        "y10_ccy": "INR",
        "cds_5y_bp": 88,
        "spread_10y_bp": 221,
        "spread_ref": "UST",
        "real_10y_yield": 2.95,
        "real_policy_rate": -0.21,
        "curve_2y_policy_bp": 75,
        "twin_bal_gdp": -9.0,
        "reserve_ccy": false,
        "import_cover_mo": 7.9,
        "res_st_debt_pct": 461,
        "res_st_src": "World Bank WDI (2024)",
        "hh_debt_gdp": 41.9,
        "corp_debt_gdp": 51.1,
        "priv_debt_gdp": 93,
        "total_econ_debt_gdp": 177.8,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 2.17,
        "regime": "reflation",
        "regime_tr": "Reflasyon / Isınma",
        "regime_en": "Reflation / Overheating",
        "asset_bias_tr": "Kısa Vade, Reel Carry & Emtia",
        "asset_bias_en": "Short Duration, Carry & Commodities",
        "next_election_date": "2029-05-01",
        "next_election_tr": "May 2029 (Lok Sabha — 2024 yapıldı)",
        "next_election_en": "May 2029 (Lok Sabha — held 2024)",
        "election_risk_tier": "low",
        "policy_risk_tr": "1 Şub 2027 Union Budget açıklaması kilit dönemeç; %4,3 açık hedefine sadakat ve küresel tahvil endeks girişleri fonlama maliyetini dengeliyor.",
        "policy_risk_en": "Feb 1, 2027 Union Budget is the key policy catalyst; 4.3% deficit discipline & global bond index inflows anchor yields.",
        "credibility_score": 73,
        "fiscal_sub": 52,
        "external_sub": 48,
        "monetary_sub": 76,
        "growth_priv_sub": 89,
        "pm_score": 64,
        "tags": [
          "watch"
        ],
        "real_expost_eff": -0.21,
        "real_exante_eff": 1.48,
        "real_expost_headline": -0.16,
        "real_exante_headline": 1.53,
        "real_10y_exante": 2.75,
        "curve": {
          "eff": 5.95,
          "y2": 6.7,
          "y5": 7.14,
          "y10": 7.27,
          "y30": 7.72,
          "s2s10_bp": 57,
          "s10s30_bp": 45,
          "y10_med5": 7.02,
          "y10_z10": 0.66,
          "y10_pct10": 85,
          "y10_hist_src": "FRED INDIRLTLT01STM",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Dengeli Vade Primi",
          "term_prem_signal_en": "Balanced Term Premium"
        },
        "pub_debt_2024": 84.8,
        "real_2y_exante": 2.2,
        "real_10y_expost": 1.04,
        "real_10y_lt": 2.95,
        "fiscal_impulse_2025": 0.24,
        "fiscal_impulse_2026": -0.75,
        "mon_chg_2025": -1.25,
        "mon_chg_2026": 0.7,
        "investor_base": {
          "cb": 13,
          "dom_bank": 38,
          "dom_nonbank": 46,
          "foreign": 3
        },
        "imf_rev": {
          "gr_apr": 6.5,
          "gr_oct": 6.7,
          "fb_apr": -7.3,
          "fb_oct": -7.5,
          "gr_chg": 0.2,
          "fb_chg": -0.2
        },
        "model_cds_bp": 119,
        "cds_diff_bp": -31,
        "cds_signal": "rich",
        "cds_implied_rating": "A−",
        "cds_implied_score": 15,
        "rating_notch_gap": -2,
        "rating_rv_signal": "rich",
        "macro_shocks": {
          "energy_net_gdp": -3.8,
          "ca_per_20oil_pp": -0.76,
          "cpi_per_20oil_pp": 0.75,
          "fisc_per_20oil_pp": -0.4,
          "debt_per_10dxy_pp": 0.38,
          "role_tr": "%85 Ham Petrol İthalatçısı",
          "role_en": "85% Crude Oil Importer"
        },
        "positioning": {
          "foreign_cur_pct": 3,
          "foreign_med10_pct": 2.2,
          "foreign_min10_pct": 1.5,
          "foreign_max10_pct": 4.8,
          "diff_vs_med10_pp": 0.8,
          "pos_z10": 1.15,
          "crowd_key": "crowded",
          "crowd_tr": "Kalabalık (Yüksek Beta)",
          "crowd_en": "Crowded (High Beta)",
          "index_membership": "GBI-EM %10,0 (Dahil 2024–25) · WGBI İzleme",
          "index_tier": "EM Inflow"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 3373.9,
        "wall_2027_b": 303.7,
        "wall_2027_gdp_pct": 7.5,
        "wall_3y_b": 843.5,
        "wall_3y_debt_pct": 25,
        "wall_10y_b": 2106.3,
        "net_supply_2027_b": 296.4,
        "net_supply_2027_gdp_pct": 7.3,
        "gross_borr_2027_b": 600.1,
        "gross_borr_2027_gdp_pct": 14.8,
        "fx_redemption_2027_b": 13.7,
        "fx_share_pct": 4.5,
        "dom_fin_share_pct": 95.5,
        "ext_fin_share_pct": 4.5,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 12,1 yıl vade, %25 3 yıllık yenileme oranı ve %4,5 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 12.1-yr avg maturity, 25% 3-yr rollover share, and 4.5% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 290,
            "principal_fx_b": 13.7,
            "principal_b": 303.7,
            "interest_b": 223.3,
            "net_supply_b": 296.4,
            "gross_borrowing_b": 600.1
          },
          {
            "year": 2028,
            "principal_dom_b": 278.4,
            "principal_fx_b": 13.1,
            "principal_b": 291.5,
            "interest_b": 229.6,
            "net_supply_b": 301.1,
            "gross_borrowing_b": 592.6
          },
          {
            "year": 2029,
            "principal_dom_b": 237.1,
            "principal_fx_b": 11.2,
            "principal_b": 248.3,
            "interest_b": 236,
            "net_supply_b": 305.9,
            "gross_borrowing_b": 554.2
          },
          {
            "year": 2030,
            "principal_dom_b": 218.2,
            "principal_fx_b": 10.3,
            "principal_b": 228.5,
            "interest_b": 242.6,
            "net_supply_b": 310.8,
            "gross_borrowing_b": 539.3
          },
          {
            "year": 2031,
            "principal_dom_b": 200.7,
            "principal_fx_b": 9.5,
            "principal_b": 210.2,
            "interest_b": 249.4,
            "net_supply_b": 315.7,
            "gross_borrowing_b": 525.9
          },
          {
            "year": 2032,
            "principal_dom_b": 184.7,
            "principal_fx_b": 8.7,
            "principal_b": 193.4,
            "interest_b": 256.4,
            "net_supply_b": 320.8,
            "gross_borrowing_b": 514.2
          },
          {
            "year": 2033,
            "principal_dom_b": 169.9,
            "principal_fx_b": 8,
            "principal_b": 177.9,
            "interest_b": 263.5,
            "net_supply_b": 325.9,
            "gross_borrowing_b": 503.8
          },
          {
            "year": 2034,
            "principal_dom_b": 156.3,
            "principal_fx_b": 7.4,
            "principal_b": 163.7,
            "interest_b": 270.9,
            "net_supply_b": 331.1,
            "gross_borrowing_b": 494.8
          },
          {
            "year": 2035,
            "principal_dom_b": 143.8,
            "principal_fx_b": 6.8,
            "principal_b": 150.6,
            "interest_b": 278.5,
            "net_supply_b": 336.4,
            "gross_borrowing_b": 487
          },
          {
            "year": 2036,
            "principal_dom_b": 132.3,
            "principal_fx_b": 6.2,
            "principal_b": 138.5,
            "interest_b": 286.3,
            "net_supply_b": 341.7,
            "gross_borrowing_b": 480.2
          }
        ]
      },
      "fx": {
        "code": "INR",
        "symbol": "₹",
        "annual_avg": {
          "2019": 70.4273,
          "2020": 74.1083,
          "2021": 73.9449,
          "2022": 78.6276,
          "2023": 82.5919,
          "2024": 83.6679,
          "2025": 87.1661,
          "2026": 94.0354,
          "2027": 92.7947
        },
        "ytd_avg": 95.1842,
        "ytd_window": "2026-04..2026-10",
        "spot": 92.7947,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 4268.45,
        "gdp_growth": 1.3,
        "cpi": 3.6,
        "core_cpi": 3.1,
        "unemp": 5.3,
        "policy_rate": 4,
        "y10": 5,
        "y2": 4.48,
        "fiscal_bal": -3.77,
        "primary_bal": -1.15,
        "rev_gdp": 39.68,
        "exp_gdp": 43.46,
        "debt_gdp": 101.98,
        "interest_rev": 8.1,
        "net_interest_rev": 6.8,
        "gross_interest_gdp": 3.2,
        "ca_gdp": -3.3,
        "reserves_b": 214.4,
        "reer": 113.35,
        "cli": 100.3,
        "cli_mom": 0.2,
        "pmi": 51.1,
        "ind_prod": 1.3,
        "bci": 100.1,
        "cci": 99.6,
        "credit_gap": -5.2,
        "ppp_world_share": 2.13,
        "net_debt_gdp": 93.37,
        "capb_gdp": -1,
        "capb_2025": -2.51,
        "tax_gdp": 34.6,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 11,
        "r_eff": 2.57,
        "pb_star": -1.98,
        "fiscal_gap_pp": 0.81,
        "social_gdp": 15.2,
        "defense_gdp": 2.56,
        "infra_gdp": 3.9,
        "defense_src": "NATO 2026",
        "defense_usd_b": 109.3,
        "edu_health_gdp": 13.5,
        "rigid_share_pct": 42,
        "productive_share_pct": 40,
        "cpi_period_tr": "ONS Kas 2026",
        "cpi_period_en": "ONS Nov 2026",
        "effective_rate": 3.99,
        "effective_rate_note_tr": "SONIA efektif",
        "effective_rate_note_en": "SONIA effective",
        "funding_spread_bp": -1,
        "cpi_exp_12m": 2.8,
        "cpi_exp_src_tr": "BoE / IMF 2027",
        "cpi_exp_src_en": "BoE / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBGBBIS",
        "reer_med5": 109.84,
        "reer_med10": 103.28,
        "reer_dev5_pct": 3.2,
        "reer_dev10_pct": 9.8,
        "reer_z10": 1.7,
        "reer_pct10": 98,
        "y5": 4.64,
        "y30": 5.47,
        "lt_cpi_exp": 2.3,
        "lt_cpi_src": "BoE / IMF 5Y",
        "g_nom": 4.6,
        "r_eff_minus_g": -2.03,
        "r_10y_minus_g": 0.4,
        "gfn_is_est": true,
        "capb_2024": -3.87,
        "r_eff_gross": 3.14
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
          "period_tr": "Nis 26–Kas 2026 (ONS 8 Ay)",
          "period_en": "Apr 26–Nov 2026 (ONS 8M)",
          "rev_local": "£816 mr",
          "exp_local": "£933 mr",
          "bal_local": "-£117,1 mr",
          "exec_pct": 67.5,
          "pace_ref_pct": 66.7,
          "source_tr": "Birleşik Krallık ONS & OBR",
          "source_en": "UK ONS & Office for Budget Responsibility",
          "note_tr": "Nisan–Kasım kamu kesimi net borçlanması -£117,1 mr (gelir £815,7 mr, harcama £932,9 mr; yalnız Kasım -£8,7 mr — ONS PUSF).",
          "note_en": "Apr–Nov public sector net borrowing reached -£117.1B (receipts £815.7B, TME £932.9B; Nov alone -£8.7B — ONS PUSF).",
          "primary_url": "https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance",
          "med5_pct": 65.6,
          "dev_vs_med5_pp": 1.9,
          "linear_bias_pp": -1.1,
          "implied_fy_bal_gdp": -5.61,
          "seasonality_note_tr": "İngiltere ONS 5Y 8A (TME) medyanı %65,6; Ocak öz-beyan vergi zirvesi açığı son çeyrekte daraltır.",
          "seasonality_note_en": "UK ONS 5Y 8M TME median is 65.6%; January self-assessment tax surge narrows Q4 borrowing.",
          "rev_local_b": 815.7,
          "exp_local_b": 932.9,
          "bal_local_b": -117.1,
          "window": [
            "2026-04",
            "2026-11"
          ]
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
        "last_move_tr": "17 Ara 2026: %4,00 sabit",
        "last_move_en": "Dec 17, 2026: held at 4.00%"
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
          2890.77,
          2734.94,
          3209.35,
          3204.98,
          3439.83,
          3713.62,
          4012.22,
          4268.45,
          4488.95
        ],
        "gdp_growth": [
          1.4,
          -10.0,
          8.5,
          5.0,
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
          84.54,
          104.44,
          102.99,
          97.12,
          98.33,
          99.38,
          102.06,
          101.98,
          102.5
        ],
        "fiscal_bal": [
          -2.37,
          -12.87,
          -7.5,
          -4.58,
          -6.02,
          -6.0,
          -5.27,
          -3.77,
          -3.04
        ],
        "policy_rate": [
          0.75,
          0.1,
          0.25,
          3.5,
          5.25,
          4.75,
          3.75,
          4,
          3.75
        ],
        "ca_gdp": [
          -2.3,
          -2.8,
          -0.8,
          -2.0,
          -2.5,
          -2.9,
          -3.0,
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
          35.78,
          36.27,
          37.2,
          38.5,
          37.95,
          37.44,
          38.19,
          39.68,
          40.65
        ],
        "exp_gdp": [
          38.15,
          49.14,
          44.71,
          43.08,
          43.97,
          43.44,
          43.46,
          43.46,
          43.69
        ],
        "primary_bal": [
          -0.95,
          -11.75,
          -5.41,
          -1.04,
          -3.67,
          -3.98,
          -2.67,
          -1.15,
          -0.33
        ],
        "interest_gdp": [
          1.42,
          1.12,
          2.09,
          3.54,
          2.35,
          2.02,
          2.6,
          2.62,
          2.71
        ],
        "gross_interest_gdp": [
          2.1,
          1.9,
          2.8,
          4.2,
          3.2,
          2.9,
          3.1,
          3.2,
          3.3
        ]
      },
      "notes": {
        "tr": "Hizmet enflasyonundaki katılık BoE'yi %4,00 politika faizinde tutarken 10Y Gilt faizi %5,18 ile bütçe faiz yükünü artırıyor; borç/GSYH %102 bandında dengeleniyor.",
        "en": "Sticky services inflation keeps BoE at 4.00% and 10Y Gilt yields around 5.18%, elevating debt-service costs as gross debt hovers near 102% of GDP."
      },
      "stress": {
        "rollover_3y_pct": 26,
        "rate_shock_100bp_3y": 0.27,
        "fx_shock_20pct": 0,
        "score": 27,
        "tier": "low",
        "repricing_12m_pct": 26
      },
      "pm": {
        "investable": true,
        "y10_ccy": "GBP",
        "cds_5y_bp": 24,
        "spread_10y_bp": 166,
        "spread_ref": "Bund",
        "real_10y_yield": 2.64,
        "real_policy_rate": 0.38,
        "curve_2y_policy_bp": 49,
        "twin_bal_gdp": -7.1,
        "reserve_ccy": true,
        "import_cover_mo": 1.4,
        "res_st_debt_pct": null,
        "res_st_src": "Rezerv Para / Reserve Currency",
        "hh_debt_gdp": 76.3,
        "corp_debt_gdp": 61.2,
        "priv_debt_gdp": 137.5,
        "total_econ_debt_gdp": 236.9,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 1.6,
        "regime": "reflation",
        "regime_tr": "Reflasyon / Isınma",
        "regime_en": "Reflation / Overheating",
        "asset_bias_tr": "Kısa Vade, Reel Carry & Emtia",
        "asset_bias_en": "Short Duration, Carry & Commodities",
        "next_election_date": "2029-08-01",
        "next_election_tr": "2029 (Genel Seçim — 2024 yapıldı)",
        "next_election_en": "2029 (General Election — held 2024)",
        "election_risk_tier": "low",
        "policy_risk_tr": "Siyasi takvim uzun (2029), ancak dar OBR mali hareket alanı nedeniyle Gilt piyasası vergi/harcama revizyonlarına son derece duyarlı.",
        "policy_risk_en": "Long electoral runway to 2029, but razor-thin OBR fiscal headroom leaves Gilts highly sensitive to borrowing revisions.",
        "credibility_score": 71,
        "fiscal_sub": 59,
        "external_sub": 65,
        "monetary_sub": 76,
        "growth_priv_sub": 38,
        "pm_score": 61,
        "tags": [
          "watch"
        ],
        "real_expost_eff": 0.38,
        "real_exante_eff": 1.16,
        "real_expost_headline": 0.39,
        "real_exante_headline": 1.17,
        "real_10y_exante": 2.14,
        "curve": {
          "eff": 3.99,
          "y2": 4.48,
          "y5": 4.64,
          "y10": 5,
          "y30": 5.47,
          "s2s10_bp": 52,
          "s10s30_bp": 47,
          "y10_med5": 4.27,
          "y10_z10": 1.52,
          "y10_pct10": 100,
          "y10_hist_src": "FRED IRLTLT01GBM156N",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 99.4,
        "real_2y_exante": 1.63,
        "real_10y_expost": 1.35,
        "real_10y_lt": 2.64,
        "fiscal_impulse_2025": -1.36,
        "fiscal_impulse_2026": -1.51,
        "mon_chg_2025": -1,
        "mon_chg_2026": 0.24,
        "investor_base": {
          "cb": 24,
          "dom_bank": 11,
          "dom_nonbank": 35,
          "foreign": 30
        },
        "imf_rev": {
          "gr_apr": 1.4,
          "gr_oct": 1.2,
          "fb_apr": -3.6,
          "fb_oct": -3.8,
          "gr_chg": -0.2,
          "fb_chg": -0.2
        },
        "model_cds_bp": 33,
        "cds_diff_bp": -9,
        "cds_signal": "fair",
        "cds_implied_rating": "AA+",
        "cds_implied_score": 20,
        "rating_notch_gap": -1,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": -1.2,
          "ca_per_20oil_pp": -0.24,
          "cpi_per_20oil_pp": 0.65,
          "fisc_per_20oil_pp": -0.1,
          "debt_per_10dxy_pp": 0,
          "role_tr": "Net Enerji İthalatçısı",
          "role_en": "Net Energy Importer"
        },
        "positioning": {
          "foreign_cur_pct": 30,
          "foreign_med10_pct": 27.5,
          "foreign_min10_pct": 24,
          "foreign_max10_pct": 32,
          "diff_vs_med10_pp": 2.5,
          "pos_z10": 0.85,
          "crowd_key": "crowded",
          "crowd_tr": "Kalabalık (Yüksek Beta)",
          "crowd_en": "Crowded (High Beta)",
          "index_membership": "WGBI %4,8 · Gilt Benchmark",
          "index_tier": "DM Core"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 4353.4,
        "wall_2027_b": 407.5,
        "wall_2027_gdp_pct": 9.5,
        "wall_3y_b": 1131.9,
        "wall_3y_debt_pct": 26,
        "wall_10y_b": 2826.3,
        "net_supply_2027_b": 128,
        "net_supply_2027_gdp_pct": 3,
        "gross_borr_2027_b": 535.5,
        "gross_borr_2027_gdp_pct": 12.5,
        "fx_redemption_2027_b": 0,
        "fx_share_pct": 0,
        "dom_fin_share_pct": 68.6,
        "ext_fin_share_pct": 31.4,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 14,1 yıl vade, %26 3 yıllık yenileme oranı ve %0 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 14.1-yr avg maturity, 26% 3-yr rollover share, and 0% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 407.5,
            "principal_fx_b": 0,
            "principal_b": 407.5,
            "interest_b": 115.2,
            "net_supply_b": 128,
            "gross_borrowing_b": 535.5
          },
          {
            "year": 2028,
            "principal_dom_b": 391.2,
            "principal_fx_b": 0,
            "principal_b": 391.2,
            "interest_b": 118.4,
            "net_supply_b": 130.1,
            "gross_borrowing_b": 521.3
          },
          {
            "year": 2029,
            "principal_dom_b": 333.2,
            "principal_fx_b": 0,
            "principal_b": 333.2,
            "interest_b": 121.7,
            "net_supply_b": 132.2,
            "gross_borrowing_b": 465.4
          },
          {
            "year": 2030,
            "principal_dom_b": 306.6,
            "principal_fx_b": 0,
            "principal_b": 306.6,
            "interest_b": 125.2,
            "net_supply_b": 134.3,
            "gross_borrowing_b": 440.9
          },
          {
            "year": 2031,
            "principal_dom_b": 282,
            "principal_fx_b": 0,
            "principal_b": 282,
            "interest_b": 128.7,
            "net_supply_b": 136.4,
            "gross_borrowing_b": 418.4
          },
          {
            "year": 2032,
            "principal_dom_b": 259.5,
            "principal_fx_b": 0,
            "principal_b": 259.5,
            "interest_b": 132.3,
            "net_supply_b": 138.6,
            "gross_borrowing_b": 398.1
          },
          {
            "year": 2033,
            "principal_dom_b": 238.7,
            "principal_fx_b": 0,
            "principal_b": 238.7,
            "interest_b": 136,
            "net_supply_b": 140.8,
            "gross_borrowing_b": 379.5
          },
          {
            "year": 2034,
            "principal_dom_b": 219.6,
            "principal_fx_b": 0,
            "principal_b": 219.6,
            "interest_b": 139.8,
            "net_supply_b": 143,
            "gross_borrowing_b": 362.6
          },
          {
            "year": 2035,
            "principal_dom_b": 202.1,
            "principal_fx_b": 0,
            "principal_b": 202.1,
            "interest_b": 143.7,
            "net_supply_b": 145.3,
            "gross_borrowing_b": 347.4
          },
          {
            "year": 2036,
            "principal_dom_b": 185.9,
            "principal_fx_b": 0,
            "principal_b": 185.9,
            "interest_b": 147.7,
            "net_supply_b": 147.6,
            "gross_borrowing_b": 333.5
          }
        ]
      },
      "fx": {
        "code": "GBP",
        "symbol": "£",
        "annual_avg": {
          "2019": 0.7842,
          "2020": 0.7796,
          "2021": 0.727,
          "2022": 0.8121,
          "2023": 0.8046,
          "2024": 0.7823,
          "2025": 0.7592,
          "2026": 0.7453,
          "2027": 0.7821
        },
        "ytd_avg": 0.7467,
        "ytd_window": "2026-04..2026-11",
        "spot": 0.7821,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
      "pop_m": 69,
      "latest": {
        "gdp_usd_b": 3554.16,
        "gdp_growth": 0.4,
        "cpi": 3.1,
        "core_cpi": 2.3,
        "unemp": 8.4,
        "policy_rate": 2.75,
        "y10": 4.73,
        "y2": 2.9,
        "fiscal_bal": -5.35,
        "primary_bal": -2.9,
        "rev_gdp": 52.36,
        "exp_gdp": 57.71,
        "debt_gdp": 118.46,
        "interest_rev": 5.2,
        "net_interest_rev": 4.6,
        "gross_interest_gdp": 2.7,
        "ca_gdp": -0.7,
        "reserves_b": 428.2,
        "reer": 93.47,
        "cli": 99.6,
        "cli_mom": -0.1,
        "pmi": 50.2,
        "ind_prod": 0.5,
        "bci": 99.2,
        "cci": 98.1,
        "credit_gap": -1.4,
        "ppp_world_share": 2.12,
        "net_debt_gdp": 111.28,
        "capb_gdp": -2.54,
        "capb_2025": -2.89,
        "tax_gdp": 44.2,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 19.2,
        "r_eff": 2.07,
        "pb_star": -0.84,
        "fiscal_gap_pp": -2.07,
        "social_gdp": 24.2,
        "defense_gdp": 2.22,
        "infra_gdp": 5.8,
        "defense_src": "NATO 2026",
        "defense_usd_b": 78.9,
        "edu_health_gdp": 15,
        "rigid_share_pct": 47,
        "productive_share_pct": 36,
        "cpi_period_tr": "INSEE/Eurostat Kas 2026",
        "cpi_period_en": "INSEE/Eurostat Nov 2026",
        "effective_rate": 2.75,
        "effective_rate_note_tr": "ECB Mevduat (DFR)",
        "effective_rate_note_en": "ECB Deposit (DFR)",
        "funding_spread_bp": 0,
        "cpi_exp_12m": 2.2,
        "cpi_exp_src_tr": "IMF WEO 2027",
        "cpi_exp_src_en": "IMF WEO 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBFRBIS",
        "reer_med5": 95.76,
        "reer_med10": 97.52,
        "reer_dev5_pct": -2.4,
        "reer_dev10_pct": -4.2,
        "reer_z10": -1.87,
        "reer_pct10": 1,
        "y5": 4.02,
        "y30": 4.8,
        "lt_cpi_exp": 2.05,
        "lt_cpi_src": "ECB SPF 5Y",
        "g_nom": 2.8,
        "r_eff_minus_g": -0.73,
        "r_10y_minus_g": 1.9,
        "gfn_is_est": true,
        "capb_2024": -3.76,
        "r_eff_gross": 2.28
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
          "local_tr": "Eurostat/INSEE 2025: Açık −%5,1–5,4 bandında, borç %115,7 (2024'te −%5,8)",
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
          "note_tr": "Parlamento parçalanması ilk −%4,7 hedefinin −%5,4–5,5'e revize edilmesine yol açtı. GSYH'nin %57'lik harcaması G20 rekoru; 3 kredi kuruluşu da görünümü Negatif tutuyor.",
          "note_en": "Parliamentary deadlock forced revision from an initial -4.7% goal to -5.4–5.5%. Spending at 57% of GDP leads the G20; all three rating agencies hold Negative outlooks.",
          "primary_url": "https://www.insee.fr/en/statistiques",
          "med5_pct": 81.8,
          "dev_vs_med5_pp": 9.4,
          "linear_bias_pp": -1.5,
          "implied_fy_bal_gdp": -5.26,
          "seasonality_note_tr": "Fransa 10A merkezi bütçe medyanı %81,8; %91,2 fiilî hız +9,4 puan harcama aşımı sinyali veriyor.",
          "seasonality_note_en": "France 10M central state median is 81.8%; 91.2% actual pace flags +9.4pp overrun.",
          "rev_local_b": 289,
          "exp_local_b": 445,
          "bal_local_b": -156,
          "window": [
            "2026-01",
            "2026-10"
          ]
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
        "last_move_tr": "17 Ara 2026: +25 bp → %2,75",
        "last_move_en": "Dec 17, 2026: +25 bps → 2.75%"
      },
      "waffle": {
        "social": 42,
        "health": 16,
        "education": 10,
        "defense": 4,
        "interest": 5,
        "infra": 10,
        "other": 13
      },
      "series": {
        "gdp_usd_b": [
          2723.09,
          2645.81,
          2968.41,
          2796.99,
          3065.01,
          3177.84,
          3382.59,
          3554.16,
          3649.0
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
          98.16,
          114.91,
          112.79,
          111.37,
          109.51,
          112.57,
          115.53,
          118.46,
          120.42
        ],
        "fiscal_bal": [
          -2.39,
          -8.93,
          -6.58,
          -4.74,
          -5.43,
          -5.76,
          -5.06,
          -5.35,
          -5.22
        ],
        "policy_rate": [
          0,
          0,
          0,
          2.5,
          4.5,
          3,
          2,
          2.75,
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
          52.95,
          52.77,
          52.88,
          53.69,
          51.33,
          51.19,
          52.17,
          52.36,
          52.49
        ],
        "exp_gdp": [
          55.34,
          61.7,
          59.46,
          58.43,
          56.76,
          56.95,
          57.23,
          57.71,
          57.71
        ],
        "primary_bal": [
          -0.92,
          -7.66,
          -5.22,
          -2.86,
          -3.73,
          -3.89,
          -2.99,
          -2.9,
          -2.48
        ],
        "interest_gdp": [
          1.47,
          1.27,
          1.36,
          1.88,
          1.7,
          1.87,
          2.07,
          2.45,
          2.74
        ],
        "gross_interest_gdp": [
          1.6,
          1.4,
          1.5,
          1.9,
          1.9,
          2.1,
          2.4,
          2.7,
          3
        ]
      },
      "notes": {
        "tr": "GSYH'nin %57'sine ulaşan kamu harcama oranı G20'nin en yükseği. %5,4'lük açık ve siyasi bütçe belirsizliği OAT–Bund 10Y makasını 130 baz puana açmış durumda.",
        "en": "Public spending at 57% of GDP is the highest in the G20. Persistent 5.4% deficits and fiscal fragmentation widened the 10Y OAT–Bund spread to 130 bps."
      },
      "stress": {
        "rollover_3y_pct": 35,
        "rate_shock_100bp_3y": 0.41,
        "fx_shock_20pct": 0,
        "score": 44,
        "tier": "moderate",
        "repricing_12m_pct": 17
      },
      "pm": {
        "investable": true,
        "y10_ccy": "EUR",
        "cds_5y_bp": 76,
        "spread_10y_bp": 139,
        "spread_ref": "Bund",
        "real_10y_yield": 2.63,
        "real_policy_rate": -0.34,
        "curve_2y_policy_bp": 15,
        "twin_bal_gdp": -6.0,
        "reserve_ccy": true,
        "import_cover_mo": 3.4,
        "res_st_debt_pct": null,
        "res_st_src": "Rezerv Para / Reserve Currency",
        "hh_debt_gdp": 60.5,
        "corp_debt_gdp": 155,
        "priv_debt_gdp": 215.5,
        "total_econ_debt_gdp": 328.1,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 1.1,
        "regime": "disinfl_slowdown",
        "regime_tr": "Dezenflasyonist Yavaşlama",
        "regime_en": "Disinflationary Slowdown",
        "asset_bias_tr": "Uzun Vade Tahvil (Duration)",
        "asset_bias_en": "Long-Duration Sovereign Bonds",
        "next_election_date": "2027-04-18",
        "next_election_tr": "18 Nis / 2 May 2027 (Cumhurbaşkanlığı)",
        "next_election_en": "Apr 18 / May 2, 2027 (Presidential)",
        "election_risk_tier": "high",
        "policy_risk_tr": "G20’nin en yakın yüksek etkili siyasi riski: Nisan 2027 Cumhurbaşkanlığı seçimleri ve parçalı Meclis nedeniyle OAT–Bund getiri makası ve 5Y CDS yüksek seyrediyor.",
        "policy_risk_en": "Nearest high-impact G20 political catalyst: Apr 2027 Presidential election & hung parliament sustain elevated OAT–Bund spreads.",
        "credibility_score": 80,
        "fiscal_sub": 46,
        "external_sub": 59,
        "monetary_sub": 74,
        "growth_priv_sub": 13,
        "pm_score": 50,
        "tags": [
          "duration",
          "watch"
        ],
        "real_expost_eff": -0.34,
        "real_exante_eff": 0.54,
        "real_expost_headline": -0.34,
        "real_exante_headline": 0.54,
        "real_10y_exante": 2.48,
        "curve": {
          "eff": 2.75,
          "y2": 2.9,
          "y5": 4.02,
          "y10": 4.73,
          "y30": 4.8,
          "s2s10_bp": 183,
          "s10s30_bp": 7,
          "y10_med5": 3.04,
          "y10_z10": 1.91,
          "y10_pct10": 100,
          "y10_hist_src": "FRED IRLTLT01FRM156N",
          "curve_regime": "steep",
          "curve_regime_tr": "Dik Eğri (Yüksek Vade Primi)",
          "curve_regime_en": "Steep Curve (High Term Prem.)",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 112.6,
        "real_2y_exante": 0.68,
        "real_10y_expost": 1.58,
        "real_10y_lt": 2.63,
        "fiscal_impulse_2025": -0.87,
        "fiscal_impulse_2026": -0.35,
        "mon_chg_2025": -1,
        "mon_chg_2026": 0.75,
        "investor_base": {
          "cb": 20,
          "dom_bank": 11,
          "dom_nonbank": 17,
          "foreign": 52
        },
        "imf_rev": {
          "gr_apr": 1,
          "gr_oct": 0.8,
          "fb_apr": -4.9,
          "fb_oct": -5.3,
          "gr_chg": -0.2,
          "fb_chg": -0.4
        },
        "model_cds_bp": 32,
        "cds_diff_bp": 44,
        "cds_signal": "cheap",
        "cds_implied_rating": "A−",
        "cds_implied_score": 15,
        "rating_notch_gap": 2,
        "rating_rv_signal": "cheap",
        "macro_shocks": {
          "energy_net_gdp": -1.8,
          "ca_per_20oil_pp": -0.36,
          "cpi_per_20oil_pp": 0.55,
          "fisc_per_20oil_pp": -0.15,
          "debt_per_10dxy_pp": 0,
          "role_tr": "Nükleer + Petrol İthalatçısı",
          "role_en": "Nuclear + Oil Importer"
        },
        "positioning": {
          "foreign_cur_pct": 52,
          "foreign_med10_pct": 49,
          "foreign_min10_pct": 45,
          "foreign_max10_pct": 55,
          "diff_vs_med10_pp": 3,
          "pos_z10": 1.1,
          "crowd_key": "crowded",
          "crowd_tr": "Kalabalık (Yüksek Beta)",
          "crowd_en": "Crowded (High Beta)",
          "index_membership": "WGBI %7,6 · OAT (Yüksek Beta)",
          "index_tier": "DM Crowded"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 4211.5,
        "wall_2027_b": 349.1,
        "wall_2027_gdp_pct": 9.8,
        "wall_3y_b": 931.3,
        "wall_3y_debt_pct": 22.1,
        "wall_10y_b": 2274.6,
        "net_supply_2027_b": 184.8,
        "net_supply_2027_gdp_pct": 5.2,
        "gross_borr_2027_b": 533.9,
        "gross_borr_2027_gdp_pct": 15,
        "fx_redemption_2027_b": 0,
        "fx_share_pct": 0,
        "dom_fin_share_pct": 47.2,
        "ext_fin_share_pct": 52.8,
        "source_type": "official_schedule",
        "source_tr": "Agence France Trésor (AFT) OAT/BTF İtfa Takvimi (Ara 2026)",
        "source_en": "Agence France Trésor (AFT) OAT/BTF Redemption Schedule (Dec 2026)",
        "note_tr": "AFT orta-uzun vadeli OAT itfaları 2027'de €202 mr (+BTF çevrimi), 2028'de €247 mr ve 2029'da €290 mr ile zirve yapıyor. %52,8 yabancı payı nedeniyle yüksek net tahvil arzı OAT–Bund makasında ana risktir.",
        "note_en": "AFT medium/long-term OAT redemptions climb from €202B (+BTFs) in 2027 to €247B in 2028 and €290B in 2029. With 52.8% foreign ownership, heavy net OAT supply is the key OAT–Bund spread risk.",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 349.1,
            "principal_fx_b": 0,
            "principal_b": 349.1,
            "interest_b": 96,
            "net_supply_b": 184.8,
            "gross_borrowing_b": 533.9
          },
          {
            "year": 2028,
            "principal_dom_b": 267.8,
            "principal_fx_b": 0,
            "principal_b": 267.8,
            "interest_b": 98.7,
            "net_supply_b": 187.8,
            "gross_borrowing_b": 455.6
          },
          {
            "year": 2029,
            "principal_dom_b": 314.4,
            "principal_fx_b": 0,
            "principal_b": 314.4,
            "interest_b": 101.5,
            "net_supply_b": 190.8,
            "gross_borrowing_b": 505.2
          },
          {
            "year": 2030,
            "principal_dom_b": 233.1,
            "principal_fx_b": 0,
            "principal_b": 233.1,
            "interest_b": 104.3,
            "net_supply_b": 193.8,
            "gross_borrowing_b": 426.9
          },
          {
            "year": 2031,
            "principal_dom_b": 218.5,
            "principal_fx_b": 0,
            "principal_b": 218.5,
            "interest_b": 107.2,
            "net_supply_b": 196.9,
            "gross_borrowing_b": 415.4
          },
          {
            "year": 2032,
            "principal_dom_b": 204.2,
            "principal_fx_b": 0,
            "principal_b": 204.2,
            "interest_b": 110.2,
            "net_supply_b": 200,
            "gross_borrowing_b": 404.2
          },
          {
            "year": 2033,
            "principal_dom_b": 191.8,
            "principal_fx_b": 0,
            "principal_b": 191.8,
            "interest_b": 113.3,
            "net_supply_b": 203.2,
            "gross_borrowing_b": 395
          },
          {
            "year": 2034,
            "principal_dom_b": 178.4,
            "principal_fx_b": 0,
            "principal_b": 178.4,
            "interest_b": 116.5,
            "net_supply_b": 206.5,
            "gross_borrowing_b": 384.9
          },
          {
            "year": 2035,
            "principal_dom_b": 165,
            "principal_fx_b": 0,
            "principal_b": 165,
            "interest_b": 119.7,
            "net_supply_b": 209.7,
            "gross_borrowing_b": 374.7
          },
          {
            "year": 2036,
            "principal_dom_b": 152.3,
            "principal_fx_b": 0,
            "principal_b": 152.3,
            "interest_b": 123.1,
            "net_supply_b": 213.1,
            "gross_borrowing_b": 365.4
          }
        ]
      },
      "fx": {
        "code": "EUR",
        "symbol": "€",
        "annual_avg": {
          "2019": 0.8934,
          "2020": 0.8768,
          "2021": 0.846,
          "2022": 0.9518,
          "2023": 0.9251,
          "2024": 0.9241,
          "2025": 0.8867,
          "2026": 0.8678,
          "2027": 0.9355
        },
        "ytd_avg": 0.8642,
        "ytd_window": "2026-01..2026-10",
        "spot": 0.9355,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 2701.74,
        "gdp_growth": 0.8,
        "cpi": 5.6,
        "core_cpi": 2.2,
        "unemp": 5.6,
        "policy_rate": 2.75,
        "y10": 4.14,
        "y2": 2.85,
        "fiscal_bal": -2.91,
        "primary_bal": 1,
        "rev_gdp": 47.81,
        "exp_gdp": 50.71,
        "debt_gdp": 137.87,
        "interest_rev": 8.8,
        "net_interest_rev": 8.2,
        "gross_interest_gdp": 4.2,
        "ca_gdp": 0.7,
        "reserves_b": 434,
        "reer": 99.31,
        "cli": 100.2,
        "cli_mom": 0.2,
        "pmi": 51.4,
        "ind_prod": 1.2,
        "bci": 100.1,
        "cci": 99.7,
        "credit_gap": -6.1,
        "ppp_world_share": 1.74,
        "net_debt_gdp": 128.47,
        "capb_gdp": 0.97,
        "capb_2025": 0.54,
        "tax_gdp": 43.1,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 22.6,
        "r_eff": 2.84,
        "pb_star": -1.67,
        "fiscal_gap_pp": 2.67,
        "social_gdp": 21.8,
        "defense_gdp": 2.1,
        "infra_gdp": 5.1,
        "defense_src": "NATO 2026",
        "defense_usd_b": 56.7,
        "edu_health_gdp": 11.2,
        "rigid_share_pct": 51,
        "productive_share_pct": 32,
        "cpi_period_tr": "ISTAT/Eurostat Kas 2026",
        "cpi_period_en": "ISTAT/Eurostat Nov 2026",
        "effective_rate": 2.75,
        "effective_rate_note_tr": "ECB Mevduat (DFR)",
        "effective_rate_note_en": "ECB Deposit (DFR)",
        "funding_spread_bp": 0,
        "cpi_exp_12m": 2.8,
        "cpi_exp_src_tr": "IMF WEO 2027",
        "cpi_exp_src_en": "IMF WEO 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBITBIS",
        "reer_med5": 99.36,
        "reer_med10": 99.77,
        "reer_dev5_pct": -0.1,
        "reer_dev10_pct": -0.5,
        "reer_z10": -0.48,
        "reer_pct10": 29,
        "y5": 3.95,
        "y30": 4.83,
        "lt_cpi_exp": 2.1,
        "lt_cpi_src": "ECB SPF 5Y",
        "g_nom": 4.1,
        "r_eff_minus_g": -1.26,
        "r_10y_minus_g": 0,
        "gfn_is_est": true,
        "capb_2024": 0.16,
        "r_eff_gross": 3.05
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
          "local_tr": "ISTAT 2025 kesin: Superbonus revizyonuyla −%3,1 GSYH (hedef %3,0'ın 0,1p üstü); borç %136,7",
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
          "note_tr": "2025'te −%3,1 ile EDP eşiğini kıl payı kaçıran İtalya, +%1,1 faiz dışı fazla disipliniyle 2026'da −%2,9'a inerek EDP'den çıkış yolunda; 10Y BTP Fransa OAT'ının altına geriledi.",
          "note_en": "After narrowly missing 3.0% in 2025 (-3.1%), Italy's +1.1% primary surplus brings 2026 to -2.9% toward an EDP exit; 10Y BTP yields now trade below French OATs.",
          "primary_url": "https://www.istat.it/en/economy/",
          "med5_pct": 80.2,
          "dev_vs_med5_pp": 1.9,
          "linear_bias_pp": -3.1,
          "implied_fy_bal_gdp": -2.88,
          "seasonality_note_tr": "İtalya MEF 10A nakit medyanı %80,2; %82,1 fiilî hız kontrol altında ılımlı sapma gösteriyor.",
          "seasonality_note_en": "Italy MEF 10M cash median is 80.2%; 82.1% actual pace shows contained execution.",
          "rev_local_b": 521,
          "exp_local_b": 586,
          "bal_local_b": -65,
          "window": [
            "2026-01",
            "2026-10"
          ]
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
        "last_move_tr": "17 Ara 2026: +25 bp → %2,75",
        "last_move_en": "Dec 17, 2026: +25 bps → 2.75%"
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
          2019.83,
          1905.96,
          2180.66,
          2105.72,
          2317.55,
          2382.72,
          2550.11,
          2701.74,
          2772.41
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
          2.0,
          8.7,
          5.9,
          1.1,
          1.6,
          3.3,
          2.8
        ],
        "debt_gdp": [
          133.9,
          154.38,
          145.82,
          138.36,
          133.94,
          134.74,
          137.1,
          137.87,
          137.62
        ],
        "fiscal_bal": [
          -1.45,
          -9.38,
          -8.88,
          -8.1,
          -7.13,
          -3.35,
          -3.07,
          -2.91,
          -2.81
        ],
        "policy_rate": [
          0,
          0,
          0,
          2.5,
          4.5,
          3,
          2,
          2.75,
          2.5
        ],
        "ca_gdp": [
          3.2,
          3.8,
          2.0,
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
          46.97,
          47.4,
          47.16,
          46.83,
          46.49,
          47.05,
          48.09,
          47.81,
          47.85
        ],
        "exp_gdp": [
          48.42,
          56.78,
          56.04,
          54.93,
          53.63,
          50.4,
          51.16,
          50.71,
          50.66
        ],
        "primary_bal": [
          1.74,
          -6.1,
          -5.59,
          -4.17,
          -3.74,
          0.26,
          0.54,
          1.0,
          1.2
        ],
        "interest_gdp": [
          3.19,
          3.28,
          3.29,
          3.93,
          3.39,
          3.61,
          3.61,
          3.91,
          4.01
        ],
        "gross_interest_gdp": [
          3.4,
          3.5,
          3.6,
          4.2,
          3.8,
          4,
          4,
          4.2,
          4.3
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
        "score": 60,
        "tier": "elevated",
        "repricing_12m_pct": 21
      },
      "pm": {
        "investable": true,
        "y10_ccy": "EUR",
        "cds_5y_bp": 57,
        "spread_10y_bp": 80,
        "spread_ref": "Bund",
        "real_10y_yield": 2,
        "real_policy_rate": -2.7,
        "curve_2y_policy_bp": 10,
        "twin_bal_gdp": -2.2,
        "reserve_ccy": true,
        "import_cover_mo": 5.7,
        "res_st_debt_pct": null,
        "res_st_src": "Rezerv Para / Reserve Currency",
        "hh_debt_gdp": 36.1,
        "corp_debt_gdp": 58.2,
        "priv_debt_gdp": 94.3,
        "total_econ_debt_gdp": 229,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 3.6,
        "regime": "reflation",
        "regime_tr": "Reflasyon / Isınma",
        "regime_en": "Reflation / Overheating",
        "asset_bias_tr": "Kısa Vade, Reel Carry & Emtia",
        "asset_bias_en": "Short Duration, Carry & Commodities",
        "next_election_date": "2027-10-01",
        "next_election_tr": "Sonbahar 2027 (Parlamento Seçimi)",
        "next_election_en": "Autumn 2027 (General Election)",
        "election_risk_tier": "medium",
        "policy_risk_tr": "AB EDP sürecinde %3 altı açık patikasına uyum BTP–Bund getiri makasını daralttı; 2027 sonundaki genel seçim öncesi bütçe disiplininin korunması kritik.",
        "policy_risk_en": "Adherence to sub-3% EU EDP path compressed BTP spreads; maintaining fiscal discipline into late-2027 general elections is key.",
        "credibility_score": 84,
        "fiscal_sub": 46,
        "external_sub": 70,
        "monetary_sub": 63,
        "growth_priv_sub": 42,
        "pm_score": 55,
        "tags": [],
        "real_expost_eff": -2.7,
        "real_exante_eff": -0.05,
        "real_expost_headline": -2.7,
        "real_exante_headline": -0.05,
        "real_10y_exante": 1.3,
        "curve": {
          "eff": 2.75,
          "y2": 2.85,
          "y5": 3.95,
          "y10": 4.14,
          "y30": 4.83,
          "s2s10_bp": 129,
          "s10s30_bp": 69,
          "y10_med5": 3.73,
          "y10_z10": 1.18,
          "y10_pct10": 99,
          "y10_hist_src": "FRED IRLTLT01ITM156N",
          "curve_regime": "steep",
          "curve_regime_tr": "Dik Eğri (Yüksek Vade Primi)",
          "curve_regime_en": "Steep Curve (High Term Prem.)",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 134.7,
        "real_2y_exante": 0.05,
        "real_10y_expost": -1.38,
        "real_10y_lt": 2,
        "fiscal_impulse_2025": -0.38,
        "fiscal_impulse_2026": -0.43,
        "mon_chg_2025": -1,
        "mon_chg_2026": 0.75,
        "investor_base": {
          "cb": 24,
          "dom_bank": 25,
          "dom_nonbank": 23,
          "foreign": 28
        },
        "imf_rev": {
          "gr_apr": 0.7,
          "gr_oct": 0.6,
          "fb_apr": -3,
          "fb_oct": -2.9,
          "gr_chg": -0.1,
          "fb_chg": 0.1
        },
        "model_cds_bp": 48,
        "cds_diff_bp": 9,
        "cds_signal": "fair",
        "cds_implied_rating": "A+",
        "cds_implied_score": 17,
        "rating_notch_gap": -3,
        "rating_rv_signal": "rich",
        "macro_shocks": {
          "energy_net_gdp": -2.4,
          "ca_per_20oil_pp": -0.48,
          "cpi_per_20oil_pp": 0.7,
          "fisc_per_20oil_pp": -0.22,
          "debt_per_10dxy_pp": 0,
          "role_tr": "Yüksek Gaz/Petrol İth.",
          "role_en": "High Gas/Oil Importer"
        },
        "positioning": {
          "foreign_cur_pct": 28,
          "foreign_med10_pct": 31,
          "foreign_min10_pct": 26,
          "foreign_max10_pct": 36,
          "diff_vs_med10_pp": -3,
          "pos_z10": -0.65,
          "crowd_key": "balanced",
          "crowd_tr": "Dengeli Pozisyon",
          "crowd_en": "Balanced",
          "index_membership": "WGBI %7,1 · BTP (Yerli BTP Valore)",
          "index_tier": "DM Retail Shift"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 3726.1,
        "wall_2027_b": 384.2,
        "wall_2027_gdp_pct": 14.2,
        "wall_3y_b": 903.5,
        "wall_3y_debt_pct": 24.2,
        "wall_10y_b": 2090.1,
        "net_supply_2027_b": 75.7,
        "net_supply_2027_gdp_pct": 2.8,
        "gross_borr_2027_b": 459.9,
        "gross_borr_2027_gdp_pct": 17,
        "fx_redemption_2027_b": 0,
        "fx_share_pct": 0,
        "dom_fin_share_pct": 71.5,
        "ext_fin_share_pct": 28.5,
        "source_type": "official_schedule",
        "source_tr": "İtalya MEF Dipartimento del Tesoro BTP/BOT İtfa Takvimi (Ara 2026)",
        "source_en": "Italy MEF Dipartimento del Tesoro BTP/BOT Maturity Schedule (Dec 2026)",
        "note_tr": "MEF verisine göre 2027'de €239,4 mr orta-uzun vadeli BTP (+BOT çevrimi), 2028'de €268,1 mr ve 2029'da €211 mr itfa bulunuyor; ancak güçlü yerli bireysel (BTP Valore) taban ve faiz dışı fazla yeniden finansman riskini dengeliyor.",
        "note_en": "MEF schedules €239.4B M/LT BTPs (+BOTs) in 2027, €268.1B in 2028, and €211B in 2029; strong domestic retail (BTP Valore) demand and a primary surplus anchor rollover risk.",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 384.2,
            "principal_fx_b": 0,
            "principal_b": 384.2,
            "interest_b": 108.1,
            "net_supply_b": 75.7,
            "gross_borrowing_b": 459.9
          },
          {
            "year": 2028,
            "principal_dom_b": 290.6,
            "principal_fx_b": 0,
            "principal_b": 290.6,
            "interest_b": 111.1,
            "net_supply_b": 76.9,
            "gross_borrowing_b": 367.5
          },
          {
            "year": 2029,
            "principal_dom_b": 228.7,
            "principal_fx_b": 0,
            "principal_b": 228.7,
            "interest_b": 114.2,
            "net_supply_b": 78.1,
            "gross_borrowing_b": 306.8
          },
          {
            "year": 2030,
            "principal_dom_b": 213.6,
            "principal_fx_b": 0,
            "principal_b": 213.6,
            "interest_b": 117.4,
            "net_supply_b": 79.3,
            "gross_borrowing_b": 292.9
          },
          {
            "year": 2031,
            "principal_dom_b": 198.4,
            "principal_fx_b": 0,
            "principal_b": 198.4,
            "interest_b": 120.7,
            "net_supply_b": 80.6,
            "gross_borrowing_b": 279
          },
          {
            "year": 2032,
            "principal_dom_b": 182.1,
            "principal_fx_b": 0,
            "principal_b": 182.1,
            "interest_b": 124.1,
            "net_supply_b": 81.9,
            "gross_borrowing_b": 264
          },
          {
            "year": 2033,
            "principal_dom_b": 168.9,
            "principal_fx_b": 0,
            "principal_b": 168.9,
            "interest_b": 127.6,
            "net_supply_b": 83.2,
            "gross_borrowing_b": 252.1
          },
          {
            "year": 2034,
            "principal_dom_b": 154.2,
            "principal_fx_b": 0,
            "principal_b": 154.2,
            "interest_b": 131.2,
            "net_supply_b": 84.5,
            "gross_borrowing_b": 238.7
          },
          {
            "year": 2035,
            "principal_dom_b": 141,
            "principal_fx_b": 0,
            "principal_b": 141,
            "interest_b": 134.8,
            "net_supply_b": 85.9,
            "gross_borrowing_b": 226.9
          },
          {
            "year": 2036,
            "principal_dom_b": 128.4,
            "principal_fx_b": 0,
            "principal_b": 128.4,
            "interest_b": 138.6,
            "net_supply_b": 87.2,
            "gross_borrowing_b": 215.6
          }
        ]
      },
      "fx": {
        "code": "EUR",
        "symbol": "€",
        "annual_avg": {
          "2019": 0.8934,
          "2020": 0.8768,
          "2021": 0.846,
          "2022": 0.9518,
          "2023": 0.9251,
          "2024": 0.9241,
          "2025": 0.8867,
          "2026": 0.8678,
          "2027": 0.9355
        },
        "ytd_avg": 0.8642,
        "ytd_window": "2026-01..2026-10",
        "spot": 0.9355,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 2490.26,
        "gdp_growth": 1.1,
        "cpi": 2.4,
        "core_cpi": 2.4,
        "unemp": 6.5,
        "policy_rate": 2.75,
        "y10": 3.72,
        "y2": 3.23,
        "fiscal_bal": -2.49,
        "primary_bal": -2.55,
        "rev_gdp": 42.09,
        "exp_gdp": 44.58,
        "debt_gdp": 115.57,
        "interest_rev": 8.3,
        "net_interest_rev": 0.2,
        "gross_interest_gdp": 3.5,
        "ca_gdp": -0.1,
        "reserves_b": 125.6,
        "reer": 94.63,
        "cli": 99.9,
        "cli_mom": 0,
        "pmi": 50.1,
        "ind_prod": 0.8,
        "bci": 99.6,
        "cci": 98.9,
        "credit_gap": -2.6,
        "ppp_world_share": 1.3,
        "net_debt_gdp": 9.3,
        "capb_gdp": -2.16,
        "capb_2025": -1.51,
        "tax_gdp": 33.8,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 20.6,
        "r_eff": -0.05,
        "pb_star": -4.39,
        "fiscal_gap_pp": 1.39,
        "social_gdp": 11.6,
        "defense_gdp": 1.95,
        "infra_gdp": 4.9,
        "defense_src": "NATO 2026",
        "defense_usd_b": 48.6,
        "edu_health_gdp": 15.2,
        "rigid_share_pct": 34,
        "productive_share_pct": 45,
        "cpi_period_tr": "StatCan Kas 2026",
        "cpi_period_en": "StatCan Nov 2026",
        "effective_rate": 2.75,
        "effective_rate_note_tr": "CORRA efektif",
        "effective_rate_note_en": "CORRA effective",
        "funding_spread_bp": 0,
        "cpi_exp_12m": 2.4,
        "cpi_exp_src_tr": "BoC / IMF 2027",
        "cpi_exp_src_en": "BoC / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBCABIS",
        "reer_med5": 100.27,
        "reer_med10": 101,
        "reer_dev5_pct": -5.6,
        "reer_dev10_pct": -6.3,
        "reer_z10": -2.23,
        "reer_pct10": 1,
        "y5": 3.4,
        "y30": 4.15,
        "lt_cpi_exp": 2.05,
        "lt_cpi_src": "BoC / IMF 5Y",
        "g_nom": 3.9,
        "r_eff_minus_g": -3.95,
        "r_10y_minus_g": -0.2,
        "gfn_is_est": true,
        "capb_2024": -1.82,
        "r_eff_gross": 3.03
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
          "local_tr": "Federal AFR FY25-26 kesin: -$39,3 mr CAD (~%1,3 GSYH); eyaletler dahil IMF −%2,3",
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
          "note_tr": "FY25-26 federal açığı yıl sonu düzeltmeleriyle 39,3 milyar CAD düzeyinde kapandı. FY26-27'de ticaret gerilimleri ve eyalet harcamaları genel devlet açığını −%2,5'e taşıyor; net borç brüt borcun çok altında.",
          "note_en": "FY25-26 federal operating deficit closed at C$39.3B. Trade frictions and provincial deficits nudge FY26-27 general government balance to -2.5%, though net debt stays far below gross.",
          "primary_url": "https://www.canada.ca/en/department-finance/services/publications/fiscal-monitor.html",
          "med5_pct": 48.2,
          "dev_vs_med5_pp": 3.6,
          "linear_bias_pp": -1.8,
          "implied_fy_bal_gdp": -2.34,
          "seasonality_note_tr": "Kanada 6A (Nis–Eyl) medyanı %48,2; %51,8 hız mali yıl sonu (Mart) tahakkuklarıyla dengelenir.",
          "seasonality_note_en": "Canada 6M (Apr–Sep) median is 48.2%; 51.8% pace moderates before March year-end.",
          "rev_local_b": 242,
          "exp_local_b": 265,
          "bal_local_b": -23.1,
          "window": [
            "2026-04",
            "2026-09"
          ]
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
        "last_move_tr": "14 Ara 2026: +25 bp → %2,75",
        "last_move_en": "Dec 14, 2026: +25 bps → 2.75%"
      },
      "waffle": {
        "social": 26,
        "health": 21,
        "education": 13,
        "defense": 4,
        "interest": 8,
        "infra": 11,
        "other": 17
      },
      "series": {
        "gdp_usd_b": [
          1743.72,
          1655.68,
          2022.38,
          2200.57,
          2196.59,
          2270.08,
          2321.18,
          2490.26,
          2625.47
        ],
        "gdp_growth": [
          1.9,
          -5.0,
          6.0,
          4.7,
          2.0,
          2.0,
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
          90.11,
          118.06,
          112.61,
          103.54,
          105.07,
          110.02,
          113.58,
          115.57,
          113.39
        ],
        "fiscal_bal": [
          -0.02,
          -10.95,
          -3.06,
          0.62,
          -0.16,
          -2.12,
          -1.67,
          -2.49,
          -2.41
        ],
        "policy_rate": [
          1.75,
          0.25,
          0.25,
          4.25,
          5,
          3.25,
          2.25,
          2.75,
          2.5
        ],
        "ca_gdp": [
          -2.0,
          -2.0,
          0.0,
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
          40.57,
          41.41,
          42.41,
          41.03,
          41.65,
          42.22,
          42.31,
          42.09,
          41.88
        ],
        "exp_gdp": [
          40.59,
          52.36,
          45.47,
          40.41,
          41.81,
          44.34,
          43.97,
          44.58,
          44.29
        ],
        "primary_bal": [
          0.1,
          -10.45,
          -3.7,
          0.21,
          -0.04,
          -2.11,
          -1.9,
          -2.55,
          -2.32
        ],
        "interest_gdp": [
          0.12,
          0.5,
          -0.64,
          -0.41,
          0.12,
          0.01,
          -0.23,
          -0.06,
          0.09
        ],
        "gross_interest_gdp": [
          2.8,
          2.9,
          2.6,
          2.9,
          3.4,
          3.6,
          3.5,
          3.5,
          3.5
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
        "score": 60,
        "tier": "elevated",
        "repricing_12m_pct": 25
      },
      "pm": {
        "investable": true,
        "y10_ccy": "CAD",
        "cds_5y_bp": 40,
        "spread_10y_bp": -134,
        "spread_ref": "UST",
        "real_10y_yield": 1.64,
        "real_policy_rate": 0.34,
        "curve_2y_policy_bp": 48,
        "twin_bal_gdp": -2.6,
        "reserve_ccy": true,
        "import_cover_mo": 1.6,
        "res_st_debt_pct": null,
        "res_st_src": "Rezerv Para / Reserve Currency",
        "hh_debt_gdp": 100,
        "corp_debt_gdp": 117.9,
        "priv_debt_gdp": 217.9,
        "total_econ_debt_gdp": 327.9,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 0.4,
        "regime": "disinfl_slowdown",
        "regime_tr": "Dezenflasyonist Yavaşlama",
        "regime_en": "Disinflationary Slowdown",
        "asset_bias_tr": "Uzun Vade Tahvil (Duration)",
        "asset_bias_en": "Long-Duration Sovereign Bonds",
        "next_election_date": "2029-10-01",
        "next_election_tr": "Eki 2029 (Federal — 2025 yapıldı)",
        "next_election_en": "Oct 2029 (Federal — held 2025)",
        "election_risk_tier": "low",
        "policy_risk_tr": "ABD ticaret/tarife müzakereleri ve %100 GSYH’ye ulaşan hanehalkı mortgage borcunun yenilenme döngüsü başlıca makro riskler.",
        "policy_risk_en": "US trade/tariff renegotiations and mortgage reset wave on 100% GDP household debt are the primary macro watchpoints.",
        "credibility_score": 84,
        "fiscal_sub": 54,
        "external_sub": 70,
        "monetary_sub": 75,
        "growth_priv_sub": 18,
        "pm_score": 56,
        "tags": [
          "duration",
          "defensive"
        ],
        "real_expost_eff": 0.34,
        "real_exante_eff": 0.34,
        "real_expost_headline": 0.34,
        "real_exante_headline": 0.34,
        "real_10y_exante": 1.29,
        "curve": {
          "eff": 2.75,
          "y2": 3.23,
          "y5": 3.4,
          "y10": 3.72,
          "y30": 4.15,
          "s2s10_bp": 49,
          "s10s30_bp": 43,
          "y10_med5": 3.29,
          "y10_z10": 1.27,
          "y10_pct10": 98,
          "y10_hist_src": "FRED IRLTLT01CAM156N",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Dengeli Vade Primi",
          "term_prem_signal_en": "Balanced Term Premium"
        },
        "pub_debt_2024": 110,
        "real_2y_exante": 0.81,
        "real_10y_expost": 1.29,
        "real_10y_lt": 1.64,
        "fiscal_impulse_2025": -0.31,
        "fiscal_impulse_2026": 0.65,
        "mon_chg_2025": -1,
        "mon_chg_2026": 0.5,
        "investor_base": {
          "cb": 16,
          "dom_bank": 18,
          "dom_nonbank": 37,
          "foreign": 29
        },
        "imf_rev": {
          "gr_apr": 1.7,
          "gr_oct": 1.4,
          "fb_apr": -2.1,
          "fb_oct": -2.5,
          "gr_chg": -0.3,
          "fb_chg": -0.4
        },
        "model_cds_bp": 27,
        "cds_diff_bp": 13,
        "cds_signal": "fair",
        "cds_implied_rating": "AA−",
        "cds_implied_score": 18,
        "rating_notch_gap": 3,
        "rating_rv_signal": "cheap",
        "macro_shocks": {
          "energy_net_gdp": 4.4,
          "ca_per_20oil_pp": 0.88,
          "cpi_per_20oil_pp": 0.45,
          "fisc_per_20oil_pp": 0.4,
          "debt_per_10dxy_pp": 0.17,
          "role_tr": "Net Petrol/Gaz İhracatçısı",
          "role_en": "Net Oil/Gas Exporter"
        },
        "positioning": {
          "foreign_cur_pct": 29,
          "foreign_med10_pct": 25,
          "foreign_min10_pct": 20,
          "foreign_max10_pct": 31,
          "diff_vs_med10_pp": 4,
          "pos_z10": 1.2,
          "crowd_key": "crowded",
          "crowd_tr": "Kalabalık (Yüksek Beta)",
          "crowd_en": "Crowded (High Beta)",
          "index_membership": "WGBI %2,0 · Global Agg",
          "index_tier": "DM Core"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 2878.4,
        "wall_2027_b": 608.7,
        "wall_2027_gdp_pct": 24.4,
        "wall_3y_b": 1352.7,
        "wall_3y_debt_pct": 47,
        "wall_10y_b": 2619.3,
        "net_supply_2027_b": 59.8,
        "net_supply_2027_gdp_pct": 2.4,
        "gross_borr_2027_b": 668.5,
        "gross_borr_2027_gdp_pct": 26.8,
        "fx_redemption_2027_b": 9.1,
        "fx_share_pct": 1.5,
        "dom_fin_share_pct": 73.2,
        "ext_fin_share_pct": 26.8,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 6,4 yıl vade, %47 3 yıllık yenileme oranı ve %1,5 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 6.4-yr avg maturity, 47% 3-yr rollover share, and 1.5% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 599.6,
            "principal_fx_b": 9.1,
            "principal_b": 608.7,
            "interest_b": 2.5,
            "net_supply_b": 59.8,
            "gross_borrowing_b": 668.5
          },
          {
            "year": 2028,
            "principal_dom_b": 395.8,
            "principal_fx_b": 6,
            "principal_b": 401.8,
            "interest_b": 2.6,
            "net_supply_b": 60.7,
            "gross_borrowing_b": 462.5
          },
          {
            "year": 2029,
            "principal_dom_b": 337.1,
            "principal_fx_b": 5.1,
            "principal_b": 342.2,
            "interest_b": 2.6,
            "net_supply_b": 61.7,
            "gross_borrowing_b": 403.9
          },
          {
            "year": 2030,
            "principal_dom_b": 283.2,
            "principal_fx_b": 4.3,
            "principal_b": 287.5,
            "interest_b": 2.7,
            "net_supply_b": 62.7,
            "gross_borrowing_b": 350.2
          },
          {
            "year": 2031,
            "principal_dom_b": 237.9,
            "principal_fx_b": 3.6,
            "principal_b": 241.5,
            "interest_b": 2.8,
            "net_supply_b": 63.7,
            "gross_borrowing_b": 305.2
          },
          {
            "year": 2032,
            "principal_dom_b": 199.8,
            "principal_fx_b": 3,
            "principal_b": 202.8,
            "interest_b": 2.9,
            "net_supply_b": 64.7,
            "gross_borrowing_b": 267.5
          },
          {
            "year": 2033,
            "principal_dom_b": 167.9,
            "principal_fx_b": 2.6,
            "principal_b": 170.5,
            "interest_b": 3,
            "net_supply_b": 65.7,
            "gross_borrowing_b": 236.2
          },
          {
            "year": 2034,
            "principal_dom_b": 141,
            "principal_fx_b": 2.1,
            "principal_b": 143.1,
            "interest_b": 3,
            "net_supply_b": 66.8,
            "gross_borrowing_b": 209.9
          },
          {
            "year": 2035,
            "principal_dom_b": 118.4,
            "principal_fx_b": 1.8,
            "principal_b": 120.2,
            "interest_b": 3.1,
            "net_supply_b": 67.8,
            "gross_borrowing_b": 188
          },
          {
            "year": 2036,
            "principal_dom_b": 99.5,
            "principal_fx_b": 1.5,
            "principal_b": 101,
            "interest_b": 3.2,
            "net_supply_b": 68.9,
            "gross_borrowing_b": 169.9
          }
        ]
      },
      "fx": {
        "code": "CAD",
        "symbol": "C$",
        "annual_avg": {
          "2019": 1.3269,
          "2020": 1.3407,
          "2021": 1.2537,
          "2022": 1.3018,
          "2023": 1.3499,
          "2024": 1.3696,
          "2025": 1.3981,
          "2026": 1.3907,
          "2027": 1.4355
        },
        "ytd_avg": 1.3917,
        "ytd_window": "2026-04..2026-09",
        "spot": 1.4355,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 2654.76,
        "gdp_growth": 2.2,
        "cpi": 4.82,
        "core_cpi": 4.5,
        "unemp": 6.2,
        "policy_rate": 13.75,
        "y10": 13.88,
        "y2": 13.35,
        "fiscal_bal": -8.12,
        "primary_bal": -0.34,
        "rev_gdp": 40.55,
        "exp_gdp": 48.66,
        "debt_gdp": 97.01,
        "interest_rev": 20.5,
        "net_interest_rev": 19.3,
        "gross_interest_gdp": 8.3,
        "ca_gdp": -2.4,
        "reserves_b": 358.5,
        "reer": 108.15,
        "cli": 99.7,
        "cli_mom": -0.2,
        "pmi": 50.8,
        "ind_prod": 1.6,
        "bci": 99.4,
        "cci": 99.1,
        "credit_gap": 1.9,
        "ppp_world_share": 2.35,
        "net_debt_gdp": 67.98,
        "capb_gdp": -0.45,
        "capb_2025": -0.44,
        "tax_gdp": 32.4,
        "tax_src": "IMF GFS / Receita Federal",
        "gfn_gdp": 31.8,
        "r_eff": 8.02,
        "pb_star": 1.2,
        "fiscal_gap_pp": -1.81,
        "social_gdp": 18,
        "defense_gdp": 1.1,
        "infra_gdp": 3.9,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 29.2,
        "edu_health_gdp": 11.7,
        "rigid_share_pct": 53,
        "productive_share_pct": 32,
        "cpi_period_tr": "IBGE Kas 2026 (IPCA)",
        "cpi_period_en": "IBGE Nov 2026 (IPCA)",
        "effective_rate": 13.65,
        "effective_rate_note_tr": "Selic Over (CDI) efektif",
        "effective_rate_note_en": "Selic Over (CDI) effective",
        "funding_spread_bp": -10,
        "cpi_exp_12m": 5.32,
        "cpi_exp_src_tr": "BCB Ara 2026 Focus",
        "cpi_exp_src_en": "BCB Dec 2026 Focus",
        "reer_date": "2026-11-01",
        "reer_sid": "RBBRBIS",
        "reer_med5": 112.02,
        "reer_med10": 115.72,
        "reer_dev5_pct": -3.5,
        "reer_dev10_pct": -6.5,
        "reer_z10": -0.55,
        "reer_pct10": 30,
        "y5": 13.79,
        "y30": 14.85,
        "lt_cpi_exp": 4.3,
        "lt_cpi_src": "BCB Focus Uzun Vade",
        "g_nom": 6.7,
        "r_eff_minus_g": 1.32,
        "r_10y_minus_g": 7.2,
        "gfn_is_est": true,
        "capb_2024": -0.85,
        "r_eff_gross": 8.56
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
          "local_tr": "BCB 2025 kesin: Faiz dışı açık -R$55,0 mr (−%0,43), faiz R$1.007,6 mr (%7,91), nominal açık -R$1.062,6 mr (−%8,34)",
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
          "note_tr": "Merkezi hükümet faiz dışı açığı ~R$89,3 mr (−%0,7) patikasında; ancak %14,0 Selic nedeniyle yıllık faiz faturası 1 trilyon realin (~%8 GSYH) üstünde kalarak IMF brüt borcunu %97'ye itiyor.",
          "note_en": "Central primary deficit tracks ~R$89.3B (-0.7% GDP), yet 14.0% Selic keeps annual nominal interest above R$1T (~8% GDP), pushing IMF gross debt toward 97% of GDP.",
          "primary_url": "https://www.bcb.gov.br/en/statistics",
          "med5_pct": 80.5,
          "dev_vs_med5_pp": 8.9,
          "linear_bias_pp": -2.8,
          "implied_fy_bal_gdp": -8.03,
          "seasonality_note_tr": "Brezilya 10A medyanı %80,5; %89,4 hız (+8,9p) yüksek Selic faizi ve 13. maaş/transfer baskısını yansıtır.",
          "seasonality_note_en": "Brazil 10M median is 80.5%; 89.4% pace (+8.9pp) reflects Selic interest & transfer pressure.",
          "rev_local_b": 2190,
          "exp_local_b": 2260,
          "bal_local_b": -918,
          "window": [
            "2026-01",
            "2026-10"
          ]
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
        "last_move_tr": "Selic %13,75 sıkı duruş (Copom)",
        "last_move_en": "Selic held tight at 13.75% (Copom)"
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
          1873.29,
          1476.09,
          1670.65,
          1951.85,
          2191.14,
          2185.82,
          2279.92,
          2654.76,
          2796.14
        ],
        "gdp_growth": [
          1.2,
          -3.3,
          4.8,
          3.0,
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
          5.0,
          4.4,
          4.1
        ],
        "debt_gdp": [
          87.12,
          96.01,
          88.93,
          83.94,
          84.0,
          87.03,
          93.33,
          97.01,
          99.29
        ],
        "fiscal_bal": [
          -4.86,
          -11.64,
          -2.63,
          -3.96,
          -7.71,
          -6.3,
          -7.43,
          -8.12,
          -7.67
        ],
        "policy_rate": [
          4.5,
          2,
          9.25,
          13.75,
          11.75,
          12.25,
          15,
          13.75,
          12.5
        ],
        "ca_gdp": [
          -3.4,
          -1.6,
          -2.4,
          -2.1,
          -1.2,
          -3.0,
          -2.9,
          -2.4,
          -2.0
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
          38.18,
          34.54,
          37.74,
          39.48,
          37.6,
          39.36,
          39.51,
          40.55,
          40.42
        ],
        "exp_gdp": [
          43.04,
          46.18,
          40.37,
          43.45,
          45.31,
          45.66,
          46.93,
          48.66,
          48.09
        ],
        "primary_bal": [
          -0.08,
          -7.5,
          2.01,
          1.3,
          -2.17,
          -0.34,
          -0.13,
          -0.34,
          -0.14
        ],
        "interest_gdp": [
          4.78,
          4.14,
          4.64,
          5.26,
          5.54,
          5.96,
          7.3,
          7.78,
          7.53
        ],
        "gross_interest_gdp": [
          5.4,
          4.7,
          5.2,
          6,
          6.3,
          6.9,
          7.9,
          8.3,
          8.1
        ]
      },
      "notes": {
        "tr": "%9,7'lik reel politika faizi G20'nin en sıkı duruşlarından biri. Faiz dışı denge sıfıra yakın olsa da yüksek faiz faturası (GSYH'nin %7,7'si) toplam açığı −%8,1'de ve borcu %97'de tutuyor.",
        "en": "A 9.7% ex-post real Selic rate is among the tightest in the G20. Near-balanced primary accounts are overwhelmed by a massive interest bill (~7.7% of GDP), keeping debt rising toward 97%."
      },
      "stress": {
        "rollover_3y_pct": 73,
        "rate_shock_100bp_3y": 0.71,
        "fx_shock_20pct": 0.81,
        "score": 74,
        "tier": "high",
        "repricing_12m_pct": 54
      },
      "pm": {
        "investable": true,
        "y10_ccy": "BRL",
        "cds_5y_bp": 145,
        "spread_10y_bp": 882,
        "spread_ref": "UST",
        "real_10y_yield": 9.19,
        "real_policy_rate": 8.42,
        "curve_2y_policy_bp": -30,
        "twin_bal_gdp": -10.5,
        "reserve_ccy": false,
        "import_cover_mo": 8.4,
        "res_st_debt_pct": 391,
        "res_st_src": "World Bank WDI (2024)",
        "hh_debt_gdp": 36.4,
        "corp_debt_gdp": 57.1,
        "priv_debt_gdp": 93.5,
        "total_econ_debt_gdp": 180.5,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 1.82,
        "regime": "stagflation",
        "regime_tr": "Stagflasyon / Sıkılaşma Baskısı",
        "regime_en": "Stagflation / Tightening Pressure",
        "asset_bias_tr": "Defansif, Nakit & Yüksek Carry",
        "asset_bias_en": "Defensive, Cash & High Carry",
        "next_election_date": "2027-01-01",
        "next_election_tr": "Oca 2027 Yeni Dönem (Seçim Eki 2026’da yapıldı)",
        "next_election_en": "Jan 2027 Inauguration (Oct 2026 Vote Held)",
        "election_risk_tier": "high",
        "policy_risk_tr": "Ekim 2026 seçimleri sonrası Ocak 2027’de göreve başlayan yeni dönem mali çıpasının (Arcabouço Fiscal) revize edilip edilmeyeceği BRL ve DI eğrisi için ana katalizör.",
        "policy_risk_en": "Post-Oct 2026 election inauguration (Jan 2027): credibility of the new fiscal anchor (Arcabouço) is the main catalyst for BRL & DI rates.",
        "credibility_score": 52,
        "fiscal_sub": 29,
        "external_sub": 42,
        "monetary_sub": 95,
        "growth_priv_sub": 48,
        "pm_score": 53,
        "tags": [
          "carry",
          "watch"
        ],
        "real_expost_eff": 8.42,
        "real_exante_eff": 7.91,
        "real_expost_headline": 8.52,
        "real_exante_headline": 8,
        "real_10y_exante": 8.13,
        "curve": {
          "eff": 13.65,
          "y2": 13.35,
          "y5": 13.79,
          "y10": 13.88,
          "y30": 14.85,
          "s2s10_bp": 53,
          "s10s30_bp": 97,
          "y10_med5": 12.1,
          "y10_z10": 1.73,
          "y10_pct10": 94,
          "y10_hist_src": "Ulusal Hazine / 10Y Referans",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 87,
        "real_2y_exante": 7.62,
        "real_10y_expost": 8.64,
        "real_10y_lt": 9.19,
        "fiscal_impulse_2025": -0.41,
        "fiscal_impulse_2026": 0.01,
        "mon_chg_2025": 2.75,
        "mon_chg_2026": -1.35,
        "investor_base": {
          "cb": 18,
          "dom_bank": 29,
          "dom_nonbank": 43,
          "foreign": 10
        },
        "imf_rev": {
          "gr_apr": 2.2,
          "gr_oct": 2,
          "fb_apr": -7.4,
          "fb_oct": -8.1,
          "gr_chg": -0.2,
          "fb_chg": -0.7
        },
        "model_cds_bp": 121,
        "cds_diff_bp": 24,
        "cds_signal": "cheap",
        "cds_implied_rating": "BBB−",
        "cds_implied_score": 12,
        "rating_notch_gap": -2,
        "rating_rv_signal": "rich",
        "macro_shocks": {
          "energy_net_gdp": 2.9,
          "ca_per_20oil_pp": 0.58,
          "cpi_per_20oil_pp": 0.55,
          "fisc_per_20oil_pp": 0.3,
          "debt_per_10dxy_pp": 0.41,
          "role_tr": "Net Petrol & Emtia İhr.",
          "role_en": "Net Oil & Comm. Exp."
        },
        "positioning": {
          "foreign_cur_pct": 10,
          "foreign_med10_pct": 11.5,
          "foreign_min10_pct": 8.5,
          "foreign_max10_pct": 18.8,
          "diff_vs_med10_pp": -1.5,
          "pos_z10": -0.55,
          "crowd_key": "balanced",
          "crowd_tr": "Dengeli Pozisyon",
          "crowd_en": "Balanced",
          "index_membership": "GBI-EM %8,8 · EMBI %3,2",
          "index_tier": "EM Core"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 2575.3,
        "wall_2027_b": 445,
        "wall_2027_gdp_pct": 16.8,
        "wall_3y_b": 1115,
        "wall_3y_debt_pct": 43.3,
        "wall_10y_b": 2034,
        "net_supply_2027_b": 204.4,
        "net_supply_2027_gdp_pct": 7.7,
        "gross_borr_2027_b": 649.4,
        "gross_borr_2027_gdp_pct": 24.5,
        "fx_redemption_2027_b": 18.7,
        "fx_share_pct": 4.2,
        "dom_fin_share_pct": 90.2,
        "ext_fin_share_pct": 9.8,
        "source_type": "official_schedule",
        "source_tr": "Brezilya Tesouro Nacional PAF & RMD Ek 3.4 İtfa Profili",
        "source_en": "Brazil Tesouro Nacional PAF & RMD Annex 3.4 Maturity Profile",
        "note_tr": "4,1 yıllık kısa ortalama vade ve %46–52 Selic-endeksli (LFT) payı nedeniyle 2027–2029 döneminde borcun %43'ü yeniden fiyatlanıp çevrilecek; Hazine'nin 6–8 aylık likidite tamponu (colchão de liquidez) kısa vadeli kalkan sağlıyor.",
        "note_en": "Short 4.1-yr maturity and 46–52% Selic-linked LFT share put ~43% of debt into 2027–2029 refinancing; Tesouro's 6–8 month cash liquidity buffer (colchão de liquidez) cushions near-term volatility.",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 426.3,
            "principal_fx_b": 18.7,
            "principal_b": 445,
            "interest_b": 201.8,
            "net_supply_b": 204.4,
            "gross_borrowing_b": 649.4
          },
          {
            "year": 2028,
            "principal_dom_b": 356.4,
            "principal_fx_b": 15.6,
            "principal_b": 372,
            "interest_b": 207.5,
            "net_supply_b": 207.7,
            "gross_borrowing_b": 579.7
          },
          {
            "year": 2029,
            "principal_dom_b": 285.5,
            "principal_fx_b": 12.5,
            "principal_b": 298,
            "interest_b": 213.3,
            "net_supply_b": 211,
            "gross_borrowing_b": 509
          },
          {
            "year": 2030,
            "principal_dom_b": 226.1,
            "principal_fx_b": 9.9,
            "principal_b": 236,
            "interest_b": 219.2,
            "net_supply_b": 214.4,
            "gross_borrowing_b": 450.4
          },
          {
            "year": 2031,
            "principal_dom_b": 177.2,
            "principal_fx_b": 7.8,
            "principal_b": 185,
            "interest_b": 225.4,
            "net_supply_b": 217.8,
            "gross_borrowing_b": 402.8
          },
          {
            "year": 2032,
            "principal_dom_b": 141.8,
            "principal_fx_b": 6.2,
            "principal_b": 148,
            "interest_b": 231.7,
            "net_supply_b": 221.3,
            "gross_borrowing_b": 369.3
          },
          {
            "year": 2033,
            "principal_dom_b": 113,
            "principal_fx_b": 5,
            "principal_b": 118,
            "interest_b": 238.2,
            "net_supply_b": 224.8,
            "gross_borrowing_b": 342.8
          },
          {
            "year": 2034,
            "principal_dom_b": 90.1,
            "principal_fx_b": 3.9,
            "principal_b": 94,
            "interest_b": 244.8,
            "net_supply_b": 228.4,
            "gross_borrowing_b": 322.4
          },
          {
            "year": 2035,
            "principal_dom_b": 72.8,
            "principal_fx_b": 3.2,
            "principal_b": 76,
            "interest_b": 251.7,
            "net_supply_b": 232,
            "gross_borrowing_b": 308
          },
          {
            "year": 2036,
            "principal_dom_b": 59.4,
            "principal_fx_b": 2.6,
            "principal_b": 62,
            "interest_b": 258.7,
            "net_supply_b": 235.7,
            "gross_borrowing_b": 297.7
          }
        ]
      },
      "fx": {
        "code": "BRL",
        "symbol": "R$",
        "annual_avg": {
          "2019": 3.9441,
          "2020": 5.1539,
          "2021": 5.3947,
          "2022": 5.167,
          "2023": 4.9963,
          "2024": 5.3867,
          "2025": 5.5896,
          "2026": 5.1924,
          "2027": 5.6769
        },
        "ytd_avg": 5.145,
        "ytd_window": "2026-01..2026-10",
        "spot": 5.6769,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 2245.85,
        "gdp_growth": 3.3,
        "cpi": 2.7,
        "core_cpi": 2.1,
        "unemp": 2.8,
        "policy_rate": 3.25,
        "y10": 3.68,
        "y2": 3.62,
        "fiscal_bal": -1.3,
        "primary_bal": -1.04,
        "rev_gdp": 34.16,
        "exp_gdp": 35.46,
        "debt_gdp": 47.29,
        "interest_rev": 3.5,
        "net_interest_rev": 0.9,
        "gross_interest_gdp": 1.2,
        "ca_gdp": 18.8,
        "reserves_b": 436.6,
        "reer": 95.09,
        "cli": 101.2,
        "cli_mom": 0.5,
        "pmi": 52.9,
        "ind_prod": 5.8,
        "bci": 101.3,
        "cci": 100.5,
        "credit_gap": 0.8,
        "ppp_world_share": 1.62,
        "net_debt_gdp": 6.96,
        "capb_gdp": -1.3,
        "capb_2025": -1.73,
        "tax_gdp": 26.2,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 5,
        "r_eff": 0.55,
        "pb_star": -2.47,
        "fiscal_gap_pp": 1.47,
        "social_gdp": 9.9,
        "defense_gdp": 2.6,
        "infra_gdp": 5.3,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 58.4,
        "edu_health_gdp": 11.4,
        "rigid_share_pct": 31,
        "productive_share_pct": 47,
        "cpi_period_tr": "KOSTAT Kas 2026",
        "cpi_period_en": "KOSTAT Nov 2026",
        "effective_rate": 3.25,
        "effective_rate_note_tr": "BoK Baz / KOFR",
        "effective_rate_note_en": "BoK Base / KOFR",
        "funding_spread_bp": 0,
        "cpi_exp_12m": 2.3,
        "cpi_exp_src_tr": "BoK / IMF 2027",
        "cpi_exp_src_en": "BoK / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBKRBIS",
        "reer_med5": 94.68,
        "reer_med10": 98.31,
        "reer_dev5_pct": 0.4,
        "reer_dev10_pct": -3.3,
        "reer_z10": -0.52,
        "reer_pct10": 29,
        "y5": 3.57,
        "y30": 3.94,
        "lt_cpi_exp": 2,
        "lt_cpi_src": "BoK / IMF 5Y",
        "g_nom": 6.1,
        "r_eff_minus_g": -5.55,
        "r_10y_minus_g": -2.4,
        "gfn_is_est": true,
        "capb_2024": -2.39,
        "r_eff_gross": 2.54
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
          "local_tr": "Yönetilen mali açık planı 73,9 tr KRW; güçlü yarı iletken kurumlar vergisiyle IMF konsolide −%1,4",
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
          "primary_url": "https://english.moef.go.kr/",
          "med5_pct": 81.5,
          "dev_vs_med5_pp": -33.3,
          "linear_bias_pp": -1.8,
          "implied_fy_bal_gdp": -1.3,
          "seasonality_note_tr": "Güney Kore 10A medyanı %81,5; yarı iletken vergi patlamasıyla net açık hedefin çok altında (%48,2).",
          "seasonality_note_en": "Korea 10M median is 81.5%; semiconductor tax windfall kept deficit execution at just 48.2%.",
          "rev_local_b": 514000,
          "exp_local_b": 528000,
          "bal_local_b": -14200,
          "window": [
            "2026-01",
            "2026-10"
          ]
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
        "last_move_tr": "Kas 2026: +25 bp artışla %3,25 (yılın 3. artışı)",
        "last_move_en": "Nov 2026: +25 bps hike to 3.25% (3rd hike)"
      },
      "waffle": {
        "social": 28,
        "health": 17,
        "education": 15,
        "defense": 9,
        "interest": 3,
        "infra": 15,
        "other": 13
      },
      "series": {
        "gdp_usd_b": [
          1751.05,
          1744.45,
          1943.89,
          1802.76,
          1843.95,
          1880.78,
          1881.75,
          2245.85,
          2539.46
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
          39.73,
          45.92,
          47.95,
          49.7,
          50.56,
          49.56,
          52.42,
          47.29,
          46.23
        ],
        "fiscal_bal": [
          0.8,
          -2.54,
          -0.29,
          0.05,
          -1.22,
          -2.63,
          -2.33,
          -1.3,
          1.35
        ],
        "policy_rate": [
          1.25,
          0.5,
          1,
          3.25,
          3.5,
          3,
          2.5,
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
          32.12,
          32.34,
          34.42,
          36.18,
          33.92,
          32.01,
          33.61,
          34.16,
          37.05
        ],
        "exp_gdp": [
          31.32,
          34.89,
          34.71,
          36.13,
          35.14,
          34.64,
          35.94,
          35.46,
          35.7
        ],
        "primary_bal": [
          0.95,
          -2.31,
          -0.08,
          0.36,
          -1.02,
          -2.33,
          -2.03,
          -1.04,
          1.62
        ],
        "interest_gdp": [
          0.15,
          0.23,
          0.21,
          0.31,
          0.2,
          0.3,
          0.3,
          0.26,
          0.27
        ],
        "gross_interest_gdp": [
          0.9,
          0.9,
          0.9,
          1,
          1.1,
          1.2,
          1.2,
          1.2,
          1.2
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
        "score": 12,
        "tier": "low",
        "repricing_12m_pct": 15
      },
      "pm": {
        "investable": true,
        "y10_ccy": "KRW",
        "cds_5y_bp": 23,
        "spread_10y_bp": -138,
        "spread_ref": "UST",
        "real_10y_yield": 1.65,
        "real_policy_rate": 0.54,
        "curve_2y_policy_bp": 37,
        "twin_bal_gdp": 17.5,
        "reserve_ccy": false,
        "import_cover_mo": 6.5,
        "res_st_debt_pct": 286,
        "res_st_src": "BoK 2025",
        "hh_debt_gdp": 90.1,
        "corp_debt_gdp": 110.5,
        "priv_debt_gdp": 200.6,
        "total_econ_debt_gdp": 250.2,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 0.7,
        "regime": "goldilocks",
        "regime_tr": "Goldilocks (Dengeli Genişleme)",
        "regime_en": "Goldilocks (Balanced Growth)",
        "asset_bias_tr": "Hisse & Kurumsal Kredi",
        "asset_bias_en": "Equities & Corp. Credit",
        "next_election_date": "2028-04-12",
        "next_election_tr": "Nis 2028 (Ulusal Meclis · Cumh. 2030)",
        "next_election_en": "Apr 2028 (Legislative · Pres. 2030)",
        "election_risk_tier": "low",
        "policy_risk_tr": "Kamu maliyesi sağlam ancak %90,1 hanehalkı borcu ve proje finansmanı (PF) riski BoK faiz indirim hızını sınırlıyor; WGBI tahvil endeks girişleri destekleyici.",
        "policy_risk_en": "Strong sovereign balance sheet, but 90.1% household debt & property PF risks constrain BoK easing; WGBI index inclusion supports KTB flows.",
        "credibility_score": 97,
        "fiscal_sub": 88,
        "external_sub": 79,
        "monetary_sub": 75,
        "growth_priv_sub": 46,
        "pm_score": 74,
        "tags": [
          "defensive"
        ],
        "real_expost_eff": 0.54,
        "real_exante_eff": 0.93,
        "real_expost_headline": 0.54,
        "real_exante_headline": 0.93,
        "real_10y_exante": 1.35,
        "curve": {
          "eff": 3.25,
          "y2": 3.62,
          "y5": 3.57,
          "y10": 3.68,
          "y30": 3.94,
          "s2s10_bp": 6,
          "s10s30_bp": 26,
          "y10_med5": 3.39,
          "y10_z10": 1.19,
          "y10_pct10": 96,
          "y10_hist_src": "FRED IRLTLT01KRM156N",
          "curve_regime": "flat",
          "curve_regime_tr": "Düz Eğri (Geçiş)",
          "curve_regime_en": "Flat Curve (Transition)",
          "term_prem_signal_tr": "Dengeli Vade Primi",
          "term_prem_signal_en": "Balanced Term Premium"
        },
        "pub_debt_2024": 49.6,
        "real_2y_exante": 1.29,
        "real_10y_expost": 0.95,
        "real_10y_lt": 1.65,
        "fiscal_impulse_2025": -0.66,
        "fiscal_impulse_2026": -0.43,
        "mon_chg_2025": -0.5,
        "mon_chg_2026": 0.75,
        "investor_base": {
          "cb": 5,
          "dom_bank": 23,
          "dom_nonbank": 51,
          "foreign": 21
        },
        "imf_rev": {
          "gr_apr": 2.2,
          "gr_oct": 3.3,
          "fb_apr": -1.6,
          "fb_oct": -1.3,
          "gr_chg": 1.1,
          "fb_chg": 0.3
        },
        "model_cds_bp": 24,
        "cds_diff_bp": -1,
        "cds_signal": "fair",
        "cds_implied_rating": "AA+",
        "cds_implied_score": 20,
        "rating_notch_gap": -1,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": -5.8,
          "ca_per_20oil_pp": -1.16,
          "cpi_per_20oil_pp": 0.7,
          "fisc_per_20oil_pp": -0.2,
          "debt_per_10dxy_pp": 0.05,
          "role_tr": "G20'nin En Yüksek Enerji İth.",
          "role_en": "Highest G20 Energy Imp."
        },
        "positioning": {
          "foreign_cur_pct": 21,
          "foreign_med10_pct": 18,
          "foreign_min10_pct": 11,
          "foreign_max10_pct": 23,
          "diff_vs_med10_pp": 3,
          "pos_z10": 0.9,
          "crowd_key": "crowded",
          "crowd_tr": "Kalabalık (Yüksek Beta)",
          "crowd_en": "Crowded (High Beta)",
          "index_membership": "WGBI %2,2 (2026 Dahil Edildi!)",
          "index_tier": "WGBI Inflow"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 1062.4,
        "wall_2027_b": 88,
        "wall_2027_gdp_pct": 3.9,
        "wall_3y_b": 244.3,
        "wall_3y_debt_pct": 23,
        "wall_10y_b": 610.1,
        "net_supply_2027_b": -31.4,
        "net_supply_2027_gdp_pct": -1.4,
        "gross_borr_2027_b": 88,
        "gross_borr_2027_gdp_pct": 3.9,
        "fx_redemption_2027_b": 1,
        "fx_share_pct": 1.1,
        "dom_fin_share_pct": 78.6,
        "ext_fin_share_pct": 21.4,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 12,8 yıl vade, %23 3 yıllık yenileme oranı ve %1,1 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 12.8-yr avg maturity, 23% 3-yr rollover share, and 1.1% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 87,
            "principal_fx_b": 1,
            "principal_b": 88,
            "interest_b": 4.5,
            "net_supply_b": -31.4,
            "gross_borrowing_b": 88
          },
          {
            "year": 2028,
            "principal_dom_b": 83.5,
            "principal_fx_b": 0.9,
            "principal_b": 84.4,
            "interest_b": 4.6,
            "net_supply_b": -31.9,
            "gross_borrowing_b": 84.4
          },
          {
            "year": 2029,
            "principal_dom_b": 71.1,
            "principal_fx_b": 0.8,
            "principal_b": 71.9,
            "interest_b": 4.8,
            "net_supply_b": -32.5,
            "gross_borrowing_b": 71.9
          },
          {
            "year": 2030,
            "principal_dom_b": 65.5,
            "principal_fx_b": 0.7,
            "principal_b": 66.2,
            "interest_b": 4.9,
            "net_supply_b": -33,
            "gross_borrowing_b": 66.2
          },
          {
            "year": 2031,
            "principal_dom_b": 60.2,
            "principal_fx_b": 0.7,
            "principal_b": 60.9,
            "interest_b": 5,
            "net_supply_b": -33.5,
            "gross_borrowing_b": 60.9
          },
          {
            "year": 2032,
            "principal_dom_b": 55.4,
            "principal_fx_b": 0.6,
            "principal_b": 56,
            "interest_b": 5.2,
            "net_supply_b": -34,
            "gross_borrowing_b": 56
          },
          {
            "year": 2033,
            "principal_dom_b": 51,
            "principal_fx_b": 0.6,
            "principal_b": 51.6,
            "interest_b": 5.3,
            "net_supply_b": -34.6,
            "gross_borrowing_b": 51.6
          },
          {
            "year": 2034,
            "principal_dom_b": 46.9,
            "principal_fx_b": 0.5,
            "principal_b": 47.4,
            "interest_b": 5.5,
            "net_supply_b": -35.1,
            "gross_borrowing_b": 47.4
          },
          {
            "year": 2035,
            "principal_dom_b": 43.1,
            "principal_fx_b": 0.5,
            "principal_b": 43.6,
            "interest_b": 5.6,
            "net_supply_b": -35.7,
            "gross_borrowing_b": 43.6
          },
          {
            "year": 2036,
            "principal_dom_b": 39.7,
            "principal_fx_b": 0.4,
            "principal_b": 40.1,
            "interest_b": 5.8,
            "net_supply_b": -36.3,
            "gross_borrowing_b": 40.1
          }
        ]
      },
      "fx": {
        "code": "KRW",
        "symbol": "₩",
        "annual_avg": {
          "2019": 1166.2775,
          "2020": 1179.3572,
          "2021": 1145.5054,
          "2022": 1292.9822,
          "2023": 1306.8512,
          "2024": 1363.5283,
          "2025": 1421.5225,
          "2026": 1438.8792,
          "2027": 1338.8775
        },
        "ytd_avg": 1448.7484,
        "ytd_window": "2026-01..2026-10",
        "spot": 1338.8775,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 2176.24,
        "gdp_growth": 1.5,
        "cpi": 3.88,
        "core_cpi": 3.9,
        "unemp": 2.8,
        "policy_rate": 6.25,
        "y10": 9.22,
        "y2": 7.8,
        "fiscal_bal": -4.23,
        "primary_bal": 1.67,
        "rev_gdp": 24.89,
        "exp_gdp": 29.12,
        "debt_gdp": 62.09,
        "interest_rev": 23.7,
        "net_interest_rev": 23.7,
        "gross_interest_gdp": 5.9,
        "ca_gdp": -0.3,
        "reserves_b": 256.2,
        "reer": 130.8,
        "cli": 99.2,
        "cli_mom": -0.4,
        "pmi": 49.4,
        "ind_prod": -0.4,
        "bci": 98.9,
        "cci": 99.8,
        "credit_gap": -0.8,
        "ppp_world_share": 1.6,
        "net_debt_gdp": 53.63,
        "capb_gdp": 1.78,
        "capb_2025": 1.37,
        "tax_gdp": 19,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 11.9,
        "r_eff": 9.5,
        "pb_star": 2.42,
        "fiscal_gap_pp": -0.75,
        "social_gdp": 7.6,
        "defense_gdp": 0.7,
        "infra_gdp": 4.4,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 15.2,
        "edu_health_gdp": 7.9,
        "rigid_share_pct": 40,
        "productive_share_pct": 42,
        "cpi_period_tr": "INEGI Kas 2026",
        "cpi_period_en": "INEGI Nov 2026",
        "effective_rate": 6.4,
        "effective_rate_note_tr": "TIIE Fondeo efektif",
        "effective_rate_note_en": "TIIE Fondeo effective",
        "funding_spread_bp": 15,
        "cpi_exp_12m": 3.6,
        "cpi_exp_src_tr": "Banxico / IMF 2027",
        "cpi_exp_src_en": "Banxico / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBMXBIS",
        "reer_med5": 130.39,
        "reer_med10": 110.22,
        "reer_dev5_pct": 0.3,
        "reer_dev10_pct": 18.7,
        "reer_z10": 0.97,
        "reer_pct10": 76,
        "y5": 8.9,
        "y30": 9.6,
        "lt_cpi_exp": 3.5,
        "lt_cpi_src": "Banxico Uzun Vade",
        "g_nom": 5.4,
        "r_eff_minus_g": 4.1,
        "r_10y_minus_g": 3.8,
        "gfn_is_est": true,
        "capb_2024": 0.09,
        "r_eff_gross": 9.5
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
          "local_tr": "SHCP 2025 kesin: RFSP açığı ~1,1 tr MXN (−%4,3–4,4 GSYH), seçim sonrası daralma",
          "local_en": "SHCP 2025 actual: PSBR deficit ~MXN 1.1T (-4.3–4.4% GDP), post-election tightening"
        },
        "y2026_budget": -4.1,
        "y2026_est": -4.2,
        "y2027_budget": -3.9,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Ekim 2026 (SHCP 10 Ay)",
          "period_en": "Jan–Oct 2026 (SHCP 10M)",
          "rev_local": "6,99 tr MXN",
          "exp_local": "7,94 tr MXN",
          "bal_local": "−950 mr MXN",
          "exec_pct": 77.9,
          "pace_ref_pct": 83.3,
          "source_tr": "Meksika Maliye Bakanlığı (SHCP)",
          "source_en": "Ministry of Finance & Public Credit (SHCP)",
          "note_tr": "SHCP 10 aylık (Comunicado 97) gerçekleşmesinde gelirler 6,99 tr MXN (KDV reel +%14,0; petrol −%15,8), net harcama 7,94 tr MXN (PEF 2026'nın %77,9'u; programın 558 mr MXN altında) oldu. Bütçe açığı 950 mr MXN (RFSP 977 mr MXN), faiz dışı fazla +81 mr MXN ile konsolidasyon patikasına uyumlu.",
          "note_en": "SHCP 10M (Comunicado 97) revenues reached MXN 6.99T (VAT +14.0% real; oil −15.8%) against MXN 7.94T net outlays (77.9% of PEF 2026; MXN 558B below schedule). Budget deficit of MXN 950B (RFSP MXN 977B) and MXN +81B primary surplus stay aligned with consolidation.",
          "primary_url": "https://www.finanzaspublicas.hacienda.gob.mx/",
          "med5_pct": 81.2,
          "dev_vs_med5_pp": -3.3,
          "linear_bias_pp": -2.1,
          "implied_fy_bal_gdp": -4.1,
          "seasonality_note_tr": "Meksika SHCP 10A (Oca–Eki) medyanı %81,2; %77,9 gerçekleşme hızı programdan 558 mr MXN daha sıkı harcama disiplinini gösteriyor.",
          "seasonality_note_en": "Mexico SHCP 10M median is 81.2%; 77.9% execution reflects MXN 558B under-budget spending discipline.",
          "rev_local_b": 6990,
          "exp_local_b": 7940,
          "bal_local_b": -950,
          "window": [
            "2026-01",
            "2026-10"
          ]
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
        "last_move_tr": "Kas 2026: −25 bp → %6,25 · 17 Ara Banxico",
        "last_move_en": "Nov 2026: −25 bps → 6.25% · Dec 17 Banxico"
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
          1304.11,
          1121.07,
          1316.57,
          1466.93,
          1794.67,
          1834.64,
          1835.04,
          2176.24,
          2314.52
        ],
        "gdp_growth": [
          -0.4,
          -8.4,
          6.0,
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
          51.87,
          58.46,
          56.69,
          53.8,
          52.75,
          59.0,
          61.67,
          62.09,
          62.9
        ],
        "fiscal_bal": [
          -2.27,
          -4.29,
          -3.75,
          -4.32,
          -4.3,
          -5.76,
          -4.86,
          -4.23,
          -3.85
        ],
        "policy_rate": [
          7.25,
          4.25,
          5.5,
          10.5,
          11.25,
          10,
          7,
          6.25,
          5.75
        ],
        "ca_gdp": [
          -0.3,
          2.4,
          -0.3,
          -1.0,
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
          23.0,
          23.49,
          22.94,
          24.19,
          24.28,
          24.93,
          24.98,
          24.89,
          24.98
        ],
        "exp_gdp": [
          25.26,
          27.78,
          26.68,
          28.51,
          28.58,
          30.69,
          29.84,
          29.12,
          28.84
        ],
        "primary_bal": [
          2.14,
          0.1,
          0.59,
          0.73,
          1.5,
          0.17,
          1.24,
          1.67,
          1.78
        ],
        "interest_gdp": [
          4.41,
          4.39,
          4.34,
          5.05,
          5.8,
          5.93,
          6.1,
          5.9,
          5.63
        ],
        "gross_interest_gdp": [
          4.5,
          4.5,
          4.5,
          5.1,
          5.8,
          6,
          6.1,
          5.9,
          5.7
        ]
      },
      "notes": {
        "tr": "ABD ile ticaret/tarife belirsizlikleri imalat PMI'ını 50'nin hafif altına (49,4) ve CLI ivmesini negatife çekti. Mali konsolidasyon süreciyle açık −%5,9'dan −%4,2'ye indiriliyor.",
        "en": "US trade and tariff frictions weighed on manufacturing PMI (49.4) and CLI momentum. Ongoing fiscal consolidation is narrowing the deficit from 2024 highs toward 4.2%."
      },
      "stress": {
        "rollover_3y_pct": 37,
        "rate_shock_100bp_3y": 0.23,
        "fx_shock_20pct": 2.21,
        "score": 41,
        "tier": "moderate",
        "repricing_12m_pct": 28
      },
      "pm": {
        "investable": true,
        "y10_ccy": "MXN",
        "cds_5y_bp": 100,
        "spread_10y_bp": 416,
        "spread_ref": "UST",
        "real_10y_yield": 5.53,
        "real_policy_rate": 2.43,
        "curve_2y_policy_bp": 140,
        "twin_bal_gdp": -4.5,
        "reserve_ccy": false,
        "import_cover_mo": 3.7,
        "res_st_debt_pct": 379,
        "res_st_src": "World Bank WDI (2024)",
        "hh_debt_gdp": 16.7,
        "corp_debt_gdp": 22.3,
        "priv_debt_gdp": 39,
        "total_econ_debt_gdp": 98,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 0.88,
        "regime": "disinfl_slowdown",
        "regime_tr": "Dezenflasyonist Yavaşlama",
        "regime_en": "Disinflationary Slowdown",
        "asset_bias_tr": "Uzun Vade Tahvil (Duration)",
        "asset_bias_en": "Long-Duration Sovereign Bonds",
        "next_election_date": "2027-06-06",
        "next_election_tr": "Haz 2027 (Ara Seçimler & USMCA Gözden Geçirme)",
        "next_election_en": "Jun 2027 (Midterms & USMCA Review)",
        "election_risk_tier": "high",
        "policy_risk_tr": "2026–2027 USMCA ticaret anlaşması gözden geçirmesi, Pemex bütçe transferleri ve Haziran 2027 ara seçimleri MXN ve MBono risk primini belirliyor.",
        "policy_risk_en": "USMCA trade review, Pemex fiscal support, and Jun 2027 midterms are the primary drivers of MXN & MBono risk premia.",
        "credibility_score": 74,
        "fiscal_sub": 67,
        "external_sub": 49,
        "monetary_sub": 91,
        "growth_priv_sub": 49,
        "pm_score": 65,
        "tags": [
          "carry",
          "duration",
          "watch"
        ],
        "real_expost_eff": 2.43,
        "real_exante_eff": 2.7,
        "real_expost_headline": 2.28,
        "real_exante_headline": 2.56,
        "real_10y_exante": 5.42,
        "curve": {
          "eff": 6.4,
          "y2": 7.8,
          "y5": 8.9,
          "y10": 9.22,
          "y30": 9.6,
          "s2s10_bp": 142,
          "s10s30_bp": 38,
          "y10_med5": 9.14,
          "y10_z10": 0.78,
          "y10_pct10": 76,
          "y10_hist_src": "FRED IRLTLT01MXM156N",
          "curve_regime": "steep",
          "curve_regime_tr": "Dik Eğri (Yüksek Vade Primi)",
          "curve_regime_en": "Steep Curve (High Term Prem.)",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 59,
        "real_2y_exante": 4.05,
        "real_10y_expost": 5.14,
        "real_10y_lt": 5.53,
        "fiscal_impulse_2025": -1.28,
        "fiscal_impulse_2026": -0.41,
        "mon_chg_2025": -3,
        "mon_chg_2026": -0.6,
        "investor_base": {
          "cb": 4,
          "dom_bank": 19,
          "dom_nonbank": 61,
          "foreign": 16
        },
        "imf_rev": {
          "gr_apr": 1.5,
          "gr_oct": 1.3,
          "fb_apr": -3.9,
          "fb_oct": -4.2,
          "gr_chg": -0.2,
          "fb_chg": -0.3
        },
        "model_cds_bp": 83,
        "cds_diff_bp": 17,
        "cds_signal": "fair",
        "cds_implied_rating": "BBB+",
        "cds_implied_score": 14,
        "rating_notch_gap": -1,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": -0.5,
          "ca_per_20oil_pp": -0.1,
          "cpi_per_20oil_pp": 0.5,
          "fisc_per_20oil_pp": 0.2,
          "debt_per_10dxy_pp": 1.1,
          "role_tr": "Ham Petrol İhr. / Rafine İth.",
          "role_en": "Crude Exp. / Fuel Imp."
        },
        "positioning": {
          "foreign_cur_pct": 16,
          "foreign_med10_pct": 26,
          "foreign_min10_pct": 14,
          "foreign_max10_pct": 38,
          "diff_vs_med10_pp": -10,
          "pos_z10": -1.15,
          "crowd_key": "underowned",
          "crowd_tr": "Tarihsel Dipte (Giriş Alanı)",
          "crowd_en": "Underowned (Inflow Room)",
          "index_membership": "WGBI %0,8 · GBI-EM %10,0",
          "index_tier": "EM Underowned"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 1351.3,
        "wall_2027_b": 205,
        "wall_2027_gdp_pct": 9.4,
        "wall_3y_b": 500,
        "wall_3y_debt_pct": 37,
        "wall_10y_b": 1088.6,
        "net_supply_2027_b": 84.9,
        "net_supply_2027_gdp_pct": 3.9,
        "gross_borr_2027_b": 289.9,
        "gross_borr_2027_gdp_pct": 13.3,
        "fx_redemption_2027_b": 36.5,
        "fx_share_pct": 17.8,
        "dom_fin_share_pct": 80.5,
        "ext_fin_share_pct": 19.5,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 8,1 yıl vade, %37 3 yıllık yenileme oranı ve %17,8 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 8.1-yr avg maturity, 37% 3-yr rollover share, and 17.8% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 168.5,
            "principal_fx_b": 36.5,
            "principal_b": 205,
            "interest_b": 124,
            "net_supply_b": 84.9,
            "gross_borrowing_b": 289.9
          },
          {
            "year": 2028,
            "principal_dom_b": 130.9,
            "principal_fx_b": 28.4,
            "principal_b": 159.3,
            "interest_b": 127.5,
            "net_supply_b": 86.2,
            "gross_borrowing_b": 245.5
          },
          {
            "year": 2029,
            "principal_dom_b": 111.5,
            "principal_fx_b": 24.2,
            "principal_b": 135.7,
            "interest_b": 131,
            "net_supply_b": 87.6,
            "gross_borrowing_b": 223.3
          },
          {
            "year": 2030,
            "principal_dom_b": 98.2,
            "principal_fx_b": 21.3,
            "principal_b": 119.5,
            "interest_b": 134.7,
            "net_supply_b": 89,
            "gross_borrowing_b": 208.5
          },
          {
            "year": 2031,
            "principal_dom_b": 86.4,
            "principal_fx_b": 18.7,
            "principal_b": 105.1,
            "interest_b": 138.5,
            "net_supply_b": 90.4,
            "gross_borrowing_b": 195.5
          },
          {
            "year": 2032,
            "principal_dom_b": 76,
            "principal_fx_b": 16.5,
            "principal_b": 92.5,
            "interest_b": 142.4,
            "net_supply_b": 91.9,
            "gross_borrowing_b": 184.4
          },
          {
            "year": 2033,
            "principal_dom_b": 66.9,
            "principal_fx_b": 14.5,
            "principal_b": 81.4,
            "interest_b": 146.3,
            "net_supply_b": 93.3,
            "gross_borrowing_b": 174.7
          },
          {
            "year": 2034,
            "principal_dom_b": 58.9,
            "principal_fx_b": 12.7,
            "principal_b": 71.6,
            "interest_b": 150.4,
            "net_supply_b": 94.8,
            "gross_borrowing_b": 166.4
          },
          {
            "year": 2035,
            "principal_dom_b": 51.8,
            "principal_fx_b": 11.2,
            "principal_b": 63,
            "interest_b": 154.7,
            "net_supply_b": 96.3,
            "gross_borrowing_b": 159.3
          },
          {
            "year": 2036,
            "principal_dom_b": 45.6,
            "principal_fx_b": 9.9,
            "principal_b": 55.5,
            "interest_b": 159,
            "net_supply_b": 97.9,
            "gross_borrowing_b": 153.4
          }
        ]
      },
      "fx": {
        "code": "MXN",
        "symbol": "MX$",
        "annual_avg": {
          "2019": 19.2575,
          "2020": 21.4849,
          "2021": 20.2862,
          "2022": 20.1136,
          "2023": 17.746,
          "2024": 18.3254,
          "2025": 19.2128,
          "2026": 17.6258,
          "2027": 20.0315
        },
        "ytd_avg": 17.4977,
        "ytd_window": "2026-01..2026-10",
        "spot": 20.0315,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 2110.66,
        "gdp_growth": 1.9,
        "cpi": 4.9,
        "core_cpi": 3.2,
        "unemp": 4.4,
        "policy_rate": 4.85,
        "y10": 4.82,
        "y2": 4.58,
        "fiscal_bal": -3.2,
        "primary_bal": -2.17,
        "rev_gdp": 36.56,
        "exp_gdp": 39.76,
        "debt_gdp": 52.63,
        "interest_rev": 5.2,
        "net_interest_rev": 2.7,
        "gross_interest_gdp": 1.9,
        "ca_gdp": -3.1,
        "reserves_b": 72.6,
        "reer": 112.85,
        "cli": 100.2,
        "cli_mom": 0.1,
        "pmi": 51.5,
        "ind_prod": 1.7,
        "bci": 100.1,
        "cci": 98.7,
        "credit_gap": -1.1,
        "ppp_world_share": 0.94,
        "net_debt_gdp": 34.01,
        "capb_gdp": -2.25,
        "capb_2025": -2.04,
        "tax_gdp": 29.1,
        "tax_src": "OECD Revenue Statistics 2026",
        "gfn_gdp": 11.1,
        "r_eff": 1.96,
        "pb_star": -1.96,
        "fiscal_gap_pp": -0.23,
        "social_gdp": 11.1,
        "defense_gdp": 2.05,
        "infra_gdp": 5.2,
        "defense_src": "AU Defence Budget 2026",
        "defense_usd_b": 43.3,
        "edu_health_gdp": 13.9,
        "rigid_share_pct": 33,
        "productive_share_pct": 48,
        "cpi_period_tr": "ABS Eki 2026 (Aylık)",
        "cpi_period_en": "ABS Oct 2026 (Monthly)",
        "effective_rate": 4.82,
        "effective_rate_note_tr": "RBA Cash Rate efektif",
        "effective_rate_note_en": "RBA Cash Rate effective",
        "funding_spread_bp": -3,
        "cpi_exp_12m": 3.1,
        "cpi_exp_src_tr": "RBA / IMF 2027",
        "cpi_exp_src_en": "RBA / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBAUBIS",
        "reer_med5": 107.47,
        "reer_med10": 106.74,
        "reer_dev5_pct": 5,
        "reer_dev10_pct": 5.7,
        "reer_z10": 1.38,
        "reer_pct10": 92,
        "y5": 4.49,
        "y30": 5,
        "lt_cpi_exp": 2.5,
        "lt_cpi_src": "RBA / IMF 5Y",
        "g_nom": 5.9,
        "r_eff_minus_g": -3.94,
        "r_10y_minus_g": -1.1,
        "gfn_is_est": true,
        "capb_2024": -1.39,
        "r_eff_gross": 3.61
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
          "local_tr": "Federal FBO FY25-26 kesin: -A$22,3 mr (−%0,8 GSYH); eyaletler dahil IMF −%2,3",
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
          "note_tr": "Federal nakit açığı FY25-26'da A$22,3 mr (−%0,8 GSYH) ile ara dönem tahminlerinden iyi gerçekleşti; ancak eyalet altyapı açıkları genel devlet açığını −%3,0'a çıkarıyor.",
          "note_en": "Federal underlying cash deficit beat mid-year projections at -A$22.3B (-0.8% GDP), though state infrastructure deficits keep general government balance near -3.0%.",
          "primary_url": "https://budget.gov.au/",
          "med5_pct": 100,
          "dev_vs_med5_pp": -15.5,
          "linear_bias_pp": 0,
          "implied_fy_bal_gdp": -3.2,
          "seasonality_note_tr": "FY2025–26 tamamlandı (Tem 25–Haz 26); tam yıl kesinleşme %100 referansı.",
          "seasonality_note_en": "FY2025–26 complete (Jul 25–Jun 26); 100% final year benchmark.",
          "rev_local_b": 692,
          "exp_local_b": 714,
          "bal_local_b": -22.3,
          "window": [
            "2025-07",
            "2026-06"
          ]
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
        "last_move_tr": "Kas +25 bp → %4,85 kısıtlayıcı duruş",
        "last_move_en": "Nov +25 bps → 4.85% restrictive stance"
      },
      "waffle": {
        "social": 28,
        "health": 20,
        "education": 15,
        "defense": 6,
        "interest": 5,
        "infra": 13,
        "other": 13
      },
      "series": {
        "gdp_usd_b": [
          1392.0,
          1366.59,
          1660.11,
          1731.29,
          1748.1,
          1799.01,
          1840.76,
          2110.66,
          2217.44
        ],
        "gdp_growth": [
          2.0,
          -2.0,
          5.4,
          4.2,
          2.1,
          1.0,
          2.0,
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
          46.53,
          56.91,
          55.37,
          50.04,
          49.42,
          50.94,
          51.91,
          52.63,
          53.21
        ],
        "fiscal_bal": [
          -4.37,
          -8.7,
          -6.35,
          -2.21,
          -1.29,
          -2.1,
          -2.89,
          -3.2,
          -2.98
        ],
        "policy_rate": [
          0.75,
          0.1,
          0.1,
          3.1,
          4.35,
          4.35,
          3.6,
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
          34.36,
          35.61,
          35.31,
          35.22,
          36.16,
          36.7,
          36.67,
          36.56,
          36.28
        ],
        "exp_gdp": [
          38.74,
          44.31,
          41.66,
          37.43,
          37.45,
          38.8,
          39.56,
          39.76,
          39.26
        ],
        "primary_bal": [
          -3.55,
          -7.8,
          -5.5,
          -1.47,
          -0.56,
          -1.27,
          -1.94,
          -2.17,
          -1.86
        ],
        "interest_gdp": [
          0.82,
          0.9,
          0.85,
          0.74,
          0.73,
          0.83,
          0.95,
          1.03,
          1.12
        ],
        "gross_interest_gdp": [
          1.4,
          1.5,
          1.4,
          1.5,
          1.6,
          1.7,
          1.8,
          1.9,
          2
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
        "score": 26,
        "tier": "low",
        "repricing_12m_pct": 18
      },
      "pm": {
        "investable": true,
        "y10_ccy": "AUD",
        "cds_5y_bp": 16,
        "spread_10y_bp": -24,
        "spread_ref": "UST",
        "real_10y_yield": 2.26,
        "real_policy_rate": -0.08,
        "curve_2y_policy_bp": -24,
        "twin_bal_gdp": -6.3,
        "reserve_ccy": true,
        "import_cover_mo": 1.6,
        "res_st_debt_pct": null,
        "res_st_src": "Rezerv Para / Reserve Currency",
        "hh_debt_gdp": 112.1,
        "corp_debt_gdp": 60.8,
        "priv_debt_gdp": 172.9,
        "total_econ_debt_gdp": 223.8,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 2.4,
        "regime": "reflation",
        "regime_tr": "Reflasyon / Isınma",
        "regime_en": "Reflation / Overheating",
        "asset_bias_tr": "Kısa Vade, Reel Carry & Emtia",
        "asset_bias_en": "Short Duration, Carry & Commodities",
        "next_election_date": "2028-05-01",
        "next_election_tr": "May 2028 (Federal Seçim — 2025 yapıldı)",
        "next_election_en": "May 2028 (Federal Election — held 2025)",
        "election_risk_tier": "low",
        "policy_risk_tr": "AAA kredi notu ve düşük kamu borcu güçlü kalkan; ancak G20’nin en yüksek hanehalkı borcu (%112,1) ve Çin demir cevheri talebi RBA patikasını hassaslaştırıyor.",
        "policy_risk_en": "AAA sovereign cushion with low public debt, though G20-high household leverage (112.1%) and China commodity demand keep RBA sensitive.",
        "credibility_score": 79,
        "fiscal_sub": 74,
        "external_sub": 70,
        "monetary_sub": 73,
        "growth_priv_sub": 35,
        "pm_score": 65,
        "tags": [
          "defensive",
          "watch"
        ],
        "real_expost_eff": -0.08,
        "real_exante_eff": 1.67,
        "real_expost_headline": -0.05,
        "real_exante_headline": 1.7,
        "real_10y_exante": 1.67,
        "curve": {
          "eff": 4.82,
          "y2": 4.58,
          "y5": 4.49,
          "y10": 4.82,
          "y30": 5,
          "s2s10_bp": 24,
          "s10s30_bp": 18,
          "y10_med5": 4.23,
          "y10_z10": 1.31,
          "y10_pct10": 99,
          "y10_hist_src": "FRED IRLTLT01AUM156N",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Dengeli Vade Primi",
          "term_prem_signal_en": "Balanced Term Premium"
        },
        "pub_debt_2024": 50.9,
        "real_2y_exante": 1.44,
        "real_10y_expost": -0.08,
        "real_10y_lt": 2.26,
        "fiscal_impulse_2025": 0.65,
        "fiscal_impulse_2026": 0.21,
        "mon_chg_2025": -0.75,
        "mon_chg_2026": 1.22,
        "investor_base": {
          "cb": 22,
          "dom_bank": 15,
          "dom_nonbank": 17,
          "foreign": 46
        },
        "imf_rev": {
          "gr_apr": 2.1,
          "gr_oct": 1.9,
          "fb_apr": -2.8,
          "fb_oct": -3.2,
          "gr_chg": -0.2,
          "fb_chg": -0.4
        },
        "model_cds_bp": 25,
        "cds_diff_bp": -9,
        "cds_signal": "fair",
        "cds_implied_rating": "AAA",
        "cds_implied_score": 21,
        "rating_notch_gap": 0,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": 6.8,
          "ca_per_20oil_pp": 1.36,
          "cpi_per_20oil_pp": 0.35,
          "fisc_per_20oil_pp": 0.55,
          "debt_per_10dxy_pp": 0,
          "role_tr": "LNG & Kömür İhracatçısı",
          "role_en": "LNG & Coal Exporter"
        },
        "positioning": {
          "foreign_cur_pct": 46,
          "foreign_med10_pct": 49,
          "foreign_min10_pct": 42,
          "foreign_max10_pct": 58,
          "diff_vs_med10_pp": -3,
          "pos_z10": -0.6,
          "crowd_key": "crowded",
          "crowd_tr": "Kalabalık (Yüksek Beta)",
          "crowd_en": "Crowded (High Beta)",
          "index_membership": "WGBI %1,6 · ACGB",
          "index_tier": "DM High Foreign"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 1110.4,
        "wall_2027_b": 196.6,
        "wall_2027_gdp_pct": 9.3,
        "wall_3y_b": 479.5,
        "wall_3y_debt_pct": 43.2,
        "wall_10y_b": 1043.8,
        "net_supply_2027_b": 63.3,
        "net_supply_2027_gdp_pct": 3,
        "gross_borr_2027_b": 259.9,
        "gross_borr_2027_gdp_pct": 12.3,
        "fx_redemption_2027_b": 0,
        "fx_share_pct": 0,
        "dom_fin_share_pct": 51.8,
        "ext_fin_share_pct": 48.2,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 6,7 yıl vade, %45 3 yıllık yenileme oranı ve %0 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 6.7-yr avg maturity, 45% 3-yr rollover share, and 0% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 196.6,
            "principal_fx_b": 0,
            "principal_b": 196.6,
            "interest_b": 23.2,
            "net_supply_b": 63.3,
            "gross_borrowing_b": 259.9
          },
          {
            "year": 2028,
            "principal_dom_b": 152.8,
            "principal_fx_b": 0,
            "principal_b": 152.8,
            "interest_b": 23.8,
            "net_supply_b": 64.3,
            "gross_borrowing_b": 217.1
          },
          {
            "year": 2029,
            "principal_dom_b": 130.1,
            "principal_fx_b": 0,
            "principal_b": 130.1,
            "interest_b": 24.5,
            "net_supply_b": 65.4,
            "gross_borrowing_b": 195.5
          },
          {
            "year": 2030,
            "principal_dom_b": 114.5,
            "principal_fx_b": 0,
            "principal_b": 114.5,
            "interest_b": 25.2,
            "net_supply_b": 66.4,
            "gross_borrowing_b": 180.9
          },
          {
            "year": 2031,
            "principal_dom_b": 100.8,
            "principal_fx_b": 0,
            "principal_b": 100.8,
            "interest_b": 25.9,
            "net_supply_b": 67.5,
            "gross_borrowing_b": 168.3
          },
          {
            "year": 2032,
            "principal_dom_b": 88.7,
            "principal_fx_b": 0,
            "principal_b": 88.7,
            "interest_b": 26.6,
            "net_supply_b": 68.5,
            "gross_borrowing_b": 157.2
          },
          {
            "year": 2033,
            "principal_dom_b": 78,
            "principal_fx_b": 0,
            "principal_b": 78,
            "interest_b": 27.4,
            "net_supply_b": 69.6,
            "gross_borrowing_b": 147.6
          },
          {
            "year": 2034,
            "principal_dom_b": 68.7,
            "principal_fx_b": 0,
            "principal_b": 68.7,
            "interest_b": 28.1,
            "net_supply_b": 70.7,
            "gross_borrowing_b": 139.4
          },
          {
            "year": 2035,
            "principal_dom_b": 60.4,
            "principal_fx_b": 0,
            "principal_b": 60.4,
            "interest_b": 28.9,
            "net_supply_b": 71.9,
            "gross_borrowing_b": 132.3
          },
          {
            "year": 2036,
            "principal_dom_b": 53.2,
            "principal_fx_b": 0,
            "principal_b": 53.2,
            "interest_b": 29.7,
            "net_supply_b": 73,
            "gross_borrowing_b": 126.2
          }
        ]
      },
      "fx": {
        "code": "AUD",
        "symbol": "A$",
        "annual_avg": {
          "2019": 1.4393,
          "2020": 1.4519,
          "2021": 1.3324,
          "2022": 1.4428,
          "2023": 1.5066,
          "2024": 1.5153,
          "2025": 1.5515,
          "2026": 1.4269,
          "2027": 1.5396
        },
        "ytd_avg": 1.4751,
        "ytd_window": "2025-07..2026-06",
        "spot": 1.5396,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 2861.16,
        "gdp_growth": 0.9,
        "cpi": 7.26,
        "core_cpi": 6.4,
        "unemp": 2.2,
        "policy_rate": 14,
        "y10": 17.31,
        "y2": 15.03,
        "fiscal_bal": -3.17,
        "primary_bal": -2.1,
        "rev_gdp": 36.07,
        "exp_gdp": 39.25,
        "debt_gdp": 19.31,
        "interest_rev": 4.2,
        "net_interest_rev": 3,
        "gross_interest_gdp": 1.5,
        "ca_gdp": 3.8,
        "reserves_b": 608.4,
        "reer": 122.69,
        "cli": 98.8,
        "cli_mom": -0.5,
        "pmi": 49.1,
        "ind_prod": 0.4,
        "bci": 98.4,
        "cci": 98.8,
        "credit_gap": 3.4,
        "ppp_world_share": 3.36,
        "net_debt_gdp": 11.7,
        "capb_gdp": -2.22,
        "capb_2025": -4.32,
        "tax_gdp": 28.4,
        "tax_src": "IMF GFS / MinFin",
        "gfn_gdp": 6.4,
        "r_eff": 5.54,
        "pb_star": -0.28,
        "fiscal_gap_pp": -2.02,
        "social_gdp": 12.2,
        "defense_gdp": 7.1,
        "infra_gdp": 5.1,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 203.1,
        "edu_health_gdp": 7.5,
        "rigid_share_pct": 35,
        "productive_share_pct": 32,
        "cpi_period_tr": "Rosstat Kas 2026",
        "cpi_period_en": "Rosstat Nov 2026",
        "effective_rate": 14,
        "effective_rate_note_tr": "CBR Key / RUONIA",
        "effective_rate_note_en": "CBR Key / RUONIA",
        "funding_spread_bp": 0,
        "cpi_exp_12m": 4.8,
        "cpi_exp_src_tr": "CBR / IMF 2027",
        "cpi_exp_src_en": "CBR / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBRUBIS",
        "reer_med5": 114.84,
        "reer_med10": 108.17,
        "reer_dev5_pct": 6.8,
        "reer_dev10_pct": 13.4,
        "reer_z10": 0.95,
        "reer_pct10": 88,
        "y5": 16.68,
        "y30": 17.74,
        "lt_cpi_exp": 4.5,
        "lt_cpi_src": "CBR / IMF 5Y",
        "g_nom": 7.1,
        "r_eff_minus_g": -1.56,
        "r_10y_minus_g": 10.2,
        "gfn_is_est": true,
        "capb_2024": -2.43,
        "r_eff_gross": 7.77,
        "net_debt_basis": "imf_cash_net",
        "net_debt_assets_gdp": 7.61,
        "net_debt_period": "2025",
        "net_debt_src": "IMF GFS_BS (F2_A_SP)",
        "net_debt_note_tr": "Nakit-net kamu borcu: IMF FM brüt borç (%19,3) eksi IMF GFS genel devlet nakit ve mevduat varlıkları (NWF likit hesaplar dahil, 2025: %7,61).",
        "net_debt_note_en": "Cash-net public debt: IMF FM gross debt (19.3%) minus IMF GFS general government currency & deposit assets incl. liquid NWF (2025: 7.61%)."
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
          "local_tr": "MinFin 2025 kesin: Federal açık ~−%2,6 GSYH (~3,8 tr RUB); savunma harcamaları %21 payda",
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
          "note_tr": "2026 başlangıç bütçe yasası 3,79 tr RUB (−%1,6 GSYH) açık planladı; ancak Ocak–Kasım açığı 4,72 tr RUB'a (−%2,0 GSYH) ulaşarak ilk hedefi aştı. Yıl sonu beklentisi ~−%2,8.",
          "note_en": "Initial 2026 law targeted RUB 3.79T (-1.6% GDP), yet Jan–Nov actuals already reached RUB 4.72T (-2.0% GDP), pushing full-year official guidance toward -2.8%.",
          "primary_url": "https://minfin.gov.ru/en/",
          "med5_pct": 86.4,
          "dev_vs_med5_pp": 38.1,
          "linear_bias_pp": -5.3,
          "implied_fy_bal_gdp": -2.62,
          "seasonality_note_tr": "Rusya MinFin 11A medyanı %86,4 (Aralık savunma avansları yüksek); %124,5 fiilî açık hedefi sert aştı.",
          "seasonality_note_en": "Russia MinFin 11M median is 86.4%; 124.5% actual deficit pace marks heavy war-spending overshoot.",
          "rev_local_b": 35200,
          "exp_local_b": 39900,
          "bal_local_b": -4720,
          "window": [
            "2026-01",
            "2026-11"
          ]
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
        "last_move_tr": "18 Ara 2026: %14,00 sabit",
        "last_move_en": "Dec 18, 2026: held at 14.00%"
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
          1695.72,
          1488.12,
          1828.93,
          2296.41,
          2034.68,
          2185.85,
          2572.32,
          2861.16,
          2675.03
        ],
        "gdp_growth": [
          2.2,
          -2.7,
          5.9,
          -1.4,
          4.1,
          4.9,
          1.0,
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
          13.75,
          19.16,
          16.53,
          15.13,
          15.19,
          14.76,
          16.59,
          19.31,
          22.19
        ],
        "fiscal_bal": [
          1.93,
          -3.99,
          0.78,
          -1.34,
          -2.24,
          -1.59,
          -3.87,
          -3.17,
          -3.2
        ],
        "policy_rate": [
          6.25,
          4.25,
          8.5,
          7.5,
          16,
          21,
          16,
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
          35.68,
          35.16,
          35.72,
          33.8,
          33.9,
          35.06,
          35.27,
          36.07,
          35.63
        ],
        "exp_gdp": [
          33.75,
          39.15,
          34.94,
          35.15,
          36.14,
          36.66,
          39.14,
          39.25,
          38.83
        ],
        "primary_bal": [
          2.2,
          -3.84,
          1.11,
          -0.99,
          -1.98,
          -1.49,
          -3.65,
          -2.1,
          -2.41
        ],
        "interest_gdp": [
          0.27,
          0.15,
          0.33,
          0.35,
          0.26,
          0.1,
          0.22,
          1.07,
          0.79
        ],
        "gross_interest_gdp": [
          0.8,
          0.9,
          0.9,
          1,
          1.1,
          1.2,
          1.4,
          1.5,
          1.4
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
        "score": 16,
        "tier": "low",
        "repricing_12m_pct": 42
      },
      "pm": {
        "investable": false,
        "y10_ccy": "RUB",
        "cds_5y_bp": null,
        "spread_10y_bp": null,
        "spread_ref": "NR",
        "real_10y_yield": 12.26,
        "real_policy_rate": 6.28,
        "curve_2y_policy_bp": 103,
        "twin_bal_gdp": 0.6,
        "reserve_ccy": false,
        "import_cover_mo": 16.8,
        "res_st_debt_pct": 887,
        "res_st_src": "WB 2022 (Kısmen Dondurulmuş / Immobilized)",
        "hh_debt_gdp": 22.1,
        "corp_debt_gdp": 76.3,
        "priv_debt_gdp": 98.4,
        "total_econ_debt_gdp": 113.2,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 3.26,
        "regime": "stagflation",
        "regime_tr": "Stagflasyon / Sıkılaşma Baskısı",
        "regime_en": "Stagflation / Tightening Pressure",
        "asset_bias_tr": "Defansif, Nakit & Yüksek Carry",
        "asset_bias_en": "Defensive, Cash & High Carry",
        "next_election_date": "2026-09-20",
        "next_election_tr": "Eyl 2026 Duma yapıldı · Cumh. 2030",
        "next_election_en": "Sep 2026 Duma held · Pres. 2030",
        "election_risk_tier": "high",
        "policy_risk_tr": "Yaptırımlar, dondurulmuş döviz rezervleri ve GSYH’nin %6,1’ini aşan savunma harcamaları nedeniyle küresel portföy yatırımcıları için erişim dışı (NR).",
        "policy_risk_en": "Sanctions, immobilized FX reserves, and >6.1% GDP defense outlays keep sovereign debt uninvestable (NR) for international portfolios.",
        "credibility_score": 34,
        "fiscal_sub": 76,
        "external_sub": 36,
        "monetary_sub": 91,
        "growth_priv_sub": 32,
        "pm_score": 31,
        "tags": [
          "watch"
        ],
        "real_expost_eff": 6.28,
        "real_exante_eff": 8.78,
        "real_expost_headline": 6.28,
        "real_exante_headline": 8.78,
        "real_10y_exante": 11.94,
        "curve": {
          "eff": 14,
          "y2": 15.03,
          "y5": 16.68,
          "y10": 17.31,
          "y30": 17.74,
          "s2s10_bp": 228,
          "s10s30_bp": 43,
          "y10_med5": 11.4,
          "y10_z10": 2.08,
          "y10_pct10": 96,
          "y10_hist_src": "Ulusal Hazine / 10Y Referans",
          "curve_regime": "steep",
          "curve_regime_tr": "Dik Eğri (Yüksek Vade Primi)",
          "curve_regime_en": "Steep Curve (High Term Prem.)",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 14.8,
        "real_2y_exante": 9.76,
        "real_10y_expost": 9.37,
        "real_10y_lt": 12.26,
        "fiscal_impulse_2025": 1.89,
        "fiscal_impulse_2026": -2.1,
        "mon_chg_2025": -5,
        "mon_chg_2026": -2,
        "investor_base": {
          "cb": 10,
          "dom_bank": 68,
          "dom_nonbank": 19,
          "foreign": 3
        },
        "imf_rev": {
          "gr_apr": 1.5,
          "gr_oct": 1.2,
          "fb_apr": -2.4,
          "fb_oct": -3.2,
          "gr_chg": -0.3,
          "fb_chg": -0.8
        },
        "model_cds_bp": null,
        "cds_diff_bp": null,
        "cds_signal": "nr",
        "cds_implied_rating": "NR",
        "cds_implied_score": null,
        "rating_notch_gap": null,
        "rating_rv_signal": "nr",
        "macro_shocks": {
          "energy_net_gdp": 11.2,
          "ca_per_20oil_pp": 2.24,
          "cpi_per_20oil_pp": 0.25,
          "fisc_per_20oil_pp": 1.45,
          "debt_per_10dxy_pp": 0.28,
          "role_tr": "Net Enerji İhracatçısı",
          "role_en": "Net Energy Exporter"
        },
        "positioning": {
          "foreign_cur_pct": 3,
          "foreign_med10_pct": 22,
          "foreign_min10_pct": 3,
          "foreign_max10_pct": 34,
          "diff_vs_med10_pp": -19,
          "pos_z10": -2.5,
          "crowd_key": "excluded",
          "crowd_tr": "Endeks Dışı",
          "crowd_en": "Excluded",
          "index_membership": "Endeks Dışı (2022 Çıkarıldı)",
          "index_tier": "Excluded (NR)"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 552.2,
        "wall_2027_b": 120.6,
        "wall_2027_gdp_pct": 4.2,
        "wall_3y_b": 268,
        "wall_3y_debt_pct": 48.5,
        "wall_10y_b": 519.1,
        "net_supply_2027_b": 91.6,
        "net_supply_2027_gdp_pct": 3.2,
        "gross_borr_2027_b": 212.2,
        "gross_borr_2027_gdp_pct": 7.4,
        "fx_redemption_2027_b": 17.5,
        "fx_share_pct": 14.5,
        "dom_fin_share_pct": 87.1,
        "ext_fin_share_pct": 12.9,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 6,1 yıl vade, %49 3 yıllık yenileme oranı ve %14,5 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 6.1-yr avg maturity, 49% 3-yr rollover share, and 14.5% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 103.1,
            "principal_fx_b": 17.5,
            "principal_b": 120.6,
            "interest_b": 22.9,
            "net_supply_b": 91.6,
            "gross_borrowing_b": 212.2
          },
          {
            "year": 2028,
            "principal_dom_b": 68.1,
            "principal_fx_b": 11.5,
            "principal_b": 79.6,
            "interest_b": 23.5,
            "net_supply_b": 93,
            "gross_borrowing_b": 172.6
          },
          {
            "year": 2029,
            "principal_dom_b": 58,
            "principal_fx_b": 9.8,
            "principal_b": 67.8,
            "interest_b": 24.2,
            "net_supply_b": 94.5,
            "gross_borrowing_b": 162.3
          },
          {
            "year": 2030,
            "principal_dom_b": 48.7,
            "principal_fx_b": 8.3,
            "principal_b": 57,
            "interest_b": 24.9,
            "net_supply_b": 96,
            "gross_borrowing_b": 153
          },
          {
            "year": 2031,
            "principal_dom_b": 40.9,
            "principal_fx_b": 6.9,
            "principal_b": 47.8,
            "interest_b": 25.6,
            "net_supply_b": 97.5,
            "gross_borrowing_b": 145.3
          },
          {
            "year": 2032,
            "principal_dom_b": 34.4,
            "principal_fx_b": 5.8,
            "principal_b": 40.2,
            "interest_b": 26.3,
            "net_supply_b": 99.1,
            "gross_borrowing_b": 139.3
          },
          {
            "year": 2033,
            "principal_dom_b": 28.9,
            "principal_fx_b": 4.9,
            "principal_b": 33.8,
            "interest_b": 27,
            "net_supply_b": 100.7,
            "gross_borrowing_b": 134.5
          },
          {
            "year": 2034,
            "principal_dom_b": 24.3,
            "principal_fx_b": 4.1,
            "principal_b": 28.4,
            "interest_b": 27.8,
            "net_supply_b": 102.3,
            "gross_borrowing_b": 130.7
          },
          {
            "year": 2035,
            "principal_dom_b": 20.4,
            "principal_fx_b": 3.5,
            "principal_b": 23.9,
            "interest_b": 28.6,
            "net_supply_b": 103.9,
            "gross_borrowing_b": 127.8
          },
          {
            "year": 2036,
            "principal_dom_b": 17.1,
            "principal_fx_b": 2.9,
            "principal_b": 20,
            "interest_b": 29.4,
            "net_supply_b": 105.6,
            "gross_borrowing_b": 125.6
          }
        ]
      },
      "fx": {
        "code": "RUB",
        "symbol": "₽",
        "annual_avg": {
          "2019": 64.718,
          "2020": 72.3414,
          "2021": 73.6798,
          "2022": 68.7164,
          "2023": 85.8116,
          "2024": 92.6567,
          "2025": 83.2203,
          "2026": 79.0254,
          "2027": 83.4818
        },
        "ytd_avg": 79.0254,
        "ytd_window": "2026-01..2026-11",
        "spot": 83.4818,
        "spot_date": "2026-12-15",
        "spot_source": "BIS"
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
        "gdp_usd_b": 1817.99,
        "gdp_growth": 2.7,
        "cpi": 30.08,
        "core_cpi": 28.9,
        "unemp": 8.2,
        "policy_rate": 36,
        "y10": 34.61,
        "y2": 38.8,
        "fiscal_bal": -3.14,
        "primary_bal": -0.42,
        "rev_gdp": 29.46,
        "exp_gdp": 32.59,
        "debt_gdp": 22.45,
        "interest_rev": 11.5,
        "ca_gdp": -2.9,
        "reserves_b": 144.3,
        "reer": 110.42,
        "cli": 98.9,
        "cli_mom": -0.3,
        "pmi": 48.2,
        "ind_prod": -1.1,
        "bci": 98.6,
        "cci": 97.4,
        "credit_gap": -3.5,
        "ppp_world_share": 1.79,
        "net_debt_gdp": 18.32,
        "capb_gdp": -0.24,
        "capb_2025": -0.26,
        "tax_gdp": 24.5,
        "tax_src": "OECD Revenue Statistics 2026 (+1,2p)",
        "gfn_gdp": 8.7,
        "r_eff": 12.12,
        "pb_star": -3.76,
        "fiscal_gap_pp": 2.06,
        "social_gdp": 8.5,
        "defense_gdp": 2.85,
        "infra_gdp": 3.6,
        "defense_src": "NATO 2026",
        "defense_usd_b": 51.8,
        "edu_health_gdp": 9.1,
        "rigid_share_pct": 40,
        "productive_share_pct": 39,
        "cpi_period_tr": "TÜİK Kas 2026",
        "cpi_period_en": "TurkStat Nov 2026",
        "effective_rate": 39,
        "effective_rate_note_tr": "TCMB AOFM / Gecelik Üst Bant (1H Repo %36,00)",
        "effective_rate_note_en": "CBRT AOFM / O/N Lending Ceiling (1W Repo 36.00%)",
        "funding_spread_bp": 300,
        "cpi_exp_12m": 24.11,
        "cpi_exp_src_tr": "TCMB Ara 2026 PKA (12A)",
        "cpi_exp_src_en": "CBRT Dec 2026 Survey (12M)",
        "reserves_prev_b": 140.25,
        "reserves_date_tr": "11 Ara 2026 (TCMB Haftalık)",
        "reserves_date_en": "Dec 11, 2026 (CBRT Weekly)",
        "hmb_eu_debt_gdp": 22.3,
        "interest_tax": 20.5,
        "reer_date": "2026-11-01",
        "reer_sid": "RBTRBIS",
        "reer_med5": 95.51,
        "reer_med10": 102.35,
        "reer_dev5_pct": 15.6,
        "reer_dev10_pct": 7.9,
        "reer_z10": 0.55,
        "reer_pct10": 73,
        "reer_tcmb_nov26": 107.34,
        "y5": 36.4,
        "y30": null,
        "lt_cpi_exp": 15,
        "lt_cpi_src": "TCMB 5Y PKA / OVP Orta Vade",
        "g_nom": 34.7,
        "r_eff_minus_g": -22.58,
        "r_10y_minus_g": -0.1,
        "gfn_is_est": true,
        "capb_2024": -3.25,
        "gross_interest_gdp": 3.4,
        "r_eff_gross": 15.14,
        "interest_rev_central": 17.7,
        "hmb_ytd": {
          "period_tr": "Oca–Kas 2026",
          "period_en": "Jan–Nov 2026",
          "revenue_bn": 15174.28,
          "tax_bn": 13117.24,
          "interest_bn": 2684.76,
          "source": "HMB Muhasebat · kamu-hesabi/data/hmb-aylik.json"
        },
        "hmb_net_debt_gdp": 13.8,
        "hmb_net_debt_period": "2026-Q2"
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
          "local_tr": "HMB 2025 kesin: 14,64 tr TL gider, 12,84 tr TL gelir, -1,80 tr TL açık (deprem hariç −%2,2)",
          "local_en": "HMB 2025 actual: TRY 14.64T outlays, TRY 12.84T revenue, -TRY 1.80T deficit"
        },
        "y2026_budget": -3.5,
        "y2026_est": -3.1,
        "y2027_budget": -3.5,
        "ytd": {
          "status": "ytd",
          "period_tr": "Ocak–Kasım 2026 Kesin (HMB 11 Ay)",
          "period_en": "Jan–Nov 2026 Actual (HMB 11M)",
          "rev_local": "15,17 tr TL",
          "exp_local": "17,35 tr TL",
          "bal_local": "-2,18 tr TL",
          "exec_pct": 91.4,
          "pace_ref_pct": 91.7,
          "source_tr": "T.C. Hazine ve Maliye Bakanlığı (Muhasebat) · Kamu Hesabı",
          "source_en": "Ministry of Treasury and Finance (HMB) · Kamu Hesabı",
          "note_tr": "İlk 11 ayda harcama 17,35 tr TL (18,98 tr başlangıç ödeneğinin %91,4'ü), gelir 15,17 tr TL, faiz dışı denge +507,0 mr TL, faiz gideri 2,68 tr TL (%97,9; verginin %20,5'i). Kasım ayı +143,7 mr TL fazla verdi; 7600 s. 2027 Bütçe Kanunu 21 Ara'da TBMM'de kabul edildi (27,31 tr gider, 23,44 tr gelir, −%3,5 GSYH açık). TCMB brüt rezerv $144,30 mr (11 Ara).",
          "note_en": "11M outlays hit TRY 17.35T (91.4% of TRY 18.98T budget), revenue TRY 15.17T, primary balance +TRY 507.0B, interest TRY 2.68T (97.9% of allocation; 20.5% of tax receipts). Nov posted a +TRY 143.7B surplus; Law 7600 FY2027 Budget passed Parliament on Dec 21 (TRY 27.31T outlays, 23.44T rev, -3.5% GDP deficit). CBRT gross reserves $144.30B (Dec 11).",
          "primary_url": "https://mfgyatirim.github.io/kamu-hesabi/",
          "med5_pct": 84.1,
          "dev_vs_med5_pp": 7.3,
          "linear_bias_pp": -7.6,
          "implied_fy_bal_gdp": -3.15,
          "seasonality_note_tr": "HMB 2021–2025 11A medyanı %84,1 (deprem hariç 2022/2025 normal yıllar %87,5); düz 11/12 (%91,7) Aralık harcama yığılmasını gizler.",
          "seasonality_note_en": "HMB 2021–2025 11M median is 84.1% (87.5% ex-quake normal years); naive 11/12 (91.7%) masks Dec surge.",
          "rev_local_b": 15174.3,
          "exp_local_b": 17352,
          "bal_local_b": -2177.7,
          "window": [
            "2026-01",
            "2026-11"
          ]
        },
        "y2025_dev_pp": 0.3,
        "y2026_dev_pp": 0.4,
        "imf_2027_gen_bal": -3.9
      },
      "sovereign": {
        "sp": "BB-",
        "moodys": "Ba3",
        "fitch": "BB-",
        "outlook": "Stable",
        "rating_score": 9,
        "avg_maturity_yr": 4,
        "foreign_held_pct": 24.5,
        "fx_debt_pct": 49.9,
        "fiscal_rule_tr": "OVP 2026–2028 (Deprem Azalımı + Dezenflasyon)",
        "fiscal_rule_en": "MTP 2026–2028 (Quake Tapering + Disinflation)",
        "dom_maturity_yr": 2.5,
        "ext_maturity_yr": 6.4,
        "avg_maturity_label": "2026 Kasım",
        "debt_stock_label": "2026 Kasım",
        "debt_stock_tl_b": 16651
      },
      "monetary": {
        "cpi_target": 5,
        "last_move_tr": "10 Ara 2026: 1H repo %36,00 sabit · Fiilî efektif fonlama (AOFM/O/N) %39,00",
        "last_move_en": "Dec 10, 2026: 1W repo 36.00% · Effective funding (AOFM/O/N) at 39.00%"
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
          775.22,
          730.35,
          827.67,
          924.75,
          1153.3,
          1360.95,
          1602.87,
          1817.99,
          1950.78
        ],
        "gdp_growth": [
          1.3,
          1.8,
          11.8,
          5.4,
          5.0,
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
          31.19,
          38.3,
          38.91,
          29.43,
          28.25,
          23.56,
          23.66,
          22.45,
          22.64
        ],
        "fiscal_bal": [
          -5.22,
          -5.0,
          -3.44,
          -1.43,
          -5.59,
          -5.03,
          -2.76,
          -3.14,
          -3.92
        ],
        "policy_rate": [
          12,
          17,
          14,
          9,
          42.5,
          47.5,
          38,
          36,
          26
        ],
        "ca_gdp": [
          1.9,
          -4.2,
          -0.9,
          -5.0,
          -3.6,
          -1.0,
          -1.9,
          -2.9,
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
          30.14,
          29.41,
          27.56,
          25.68,
          27.5,
          28.31,
          29.52,
          29.46,
          29.77
        ],
        "exp_gdp": [
          35.36,
          34.41,
          31.0,
          27.11,
          33.09,
          33.34,
          32.28,
          32.59,
          33.69
        ],
        "primary_bal": [
          -3.46,
          -3.23,
          -1.67,
          -0.29,
          -3.89,
          -3.06,
          -0.15,
          -0.42,
          -0.84
        ],
        "interest_gdp": [
          1.76,
          1.77,
          1.77,
          1.14,
          1.7,
          1.97,
          2.61,
          2.72,
          3.08
        ],
        "gross_interest_gdp": [
          2.3,
          2.7,
          2.5,
          2.1,
          2.6,
          2.9,
          3.3,
          3.4,
          3.6
        ]
      },
      "notes": {
        "tr": "HMB 11 aylık gerçekleşme (Oca–Kas): 17,35 tr TL harcama, 15,17 tr TL gelir, −2,18 tr TL açık (Kasım +143,7 mr TL fazla; faiz dışı +507,0 mr TL); faiz 2,68 tr TL, merkezi bütçede faiz/gelir %17,7 (faiz/vergi %20,5), genel devlette %11,5. 7600 s. 2027 Bütçe Kanunu 21 Ara'da TBMM'de kabul edildi (27,31 tr gider, 23,44 tr gelir, −3,87 tr / −%3,5 GSYH açık). 30 Kas HMB borç stoku 16,65 tr TL, ortalama vade 4,0y (iç 2,5y / dış 6,4y), döviz payı %49,9; kamu net borcu %13,8 (HMB 2026 Ç2; IMF net %18,3, brüt %22,5). TCMB 11 Ara brüt rezerv $144,30 mr; kalan vadeli dış borca oran %69,1 (Eyl eşzamanlı). BIS geniş REER 110,42.",
        "en": "HMB 11M actuals (Jan–Nov): TRY 17.35T outlays, 15.17T revenue, −2.18T deficit (Nov +TRY 143.7B surplus; primary +507.0B); interest 2.68T, central budget int/rev 17.7% (int/tax 20.5%), general government 11.5%. Law 7600 FY2027 Budget passed Parliament on Dec 21 (TRY 27.31T outlays, 23.44T rev, −3.87T / −3.5% GDP deficit). Nov 30 HMB debt stock TRY 16.65T, avg maturity 4.0y (dom 2.5y / ext 6.4y), FX share 49.9%; HMB net debt 13.8% (2026 Q2; IMF net 18.3%, gross 22.5%). CBRT Dec 11 gross reserves $144.30B; reserves/remaining-mat ST debt 69.1% (Sep). BIS Broad REER 110.42."
      },
      "stress": {
        "rollover_3y_pct": 75,
        "rate_shock_100bp_3y": 0.17,
        "fx_shock_20pct": 2.25,
        "score": 35,
        "tier": "moderate",
        "repricing_12m_pct": 67.7
      },
      "pm": {
        "investable": true,
        "y10_ccy": "TRY",
        "cds_5y_bp": 282,
        "spread_10y_bp": 2955,
        "spread_ref": "UST",
        "real_10y_yield": 17.05,
        "real_policy_rate": 6.86,
        "curve_2y_policy_bp": -20,
        "twin_bal_gdp": -6.0,
        "reserve_ccy": false,
        "import_cover_mo": 5.1,
        "res_st_debt_pct": 69.1,
        "res_st_src": "TCMB Eyl 2026 (Kalan Vade · Guidotti-Greenspan)",
        "hh_debt_gdp": 9.7,
        "corp_debt_gdp": 38.5,
        "priv_debt_gdp": 48.2,
        "total_econ_debt_gdp": 71.8,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 25.08,
        "regime": "stagflation",
        "regime_tr": "Stagflasyon / Sıkılaşma Baskısı",
        "regime_en": "Stagflation / Tightening Pressure",
        "asset_bias_tr": "Defansif, Nakit & Yüksek Carry",
        "asset_bias_en": "Defensive, Cash & High Carry",
        "next_election_date": "2028-05-14",
        "next_election_tr": "May 2028 (Cumhurbaşkanlığı & TBMM)",
        "next_election_en": "May 2028 (Presidential & Parliament)",
        "election_risk_tier": "low",
        "policy_risk_tr": "2028’e kadar seçimsiz takvim dezenflasyon programı için güçlü pencere sunuyor; kamu+özel toplam borç (%71,8 — 2024-Q4 eş dönem) G20’nin en düşük seviyesinde. Asgari ücret/mali uyum hızı ana izleme başlığı.",
        "policy_risk_en": "Election-free runway through May 2028 supports disinflation policy; total economy debt (71.8% GDP — 2024-Q4 same-period) is the lowest in the G20.",
        "credibility_score": 88,
        "fiscal_sub": 85,
        "external_sub": 24,
        "monetary_sub": 50,
        "growth_priv_sub": 53,
        "pm_score": 55,
        "tags": [
          "carry",
          "watch"
        ],
        "real_expost_eff": 6.86,
        "real_exante_eff": 12,
        "real_expost_headline": 4.55,
        "real_exante_headline": 9.58,
        "real_10y_exante": 8.46,
        "curve": {
          "eff": 39,
          "y2": 38.8,
          "y5": 36.4,
          "y10": 34.61,
          "y30": null,
          "s2s10_bp": -419,
          "s10s30_bp": null,
          "y10_med5": 24.5,
          "y10_z10": 1.52,
          "y10_pct10": 89,
          "y10_hist_src": "Ulusal Hazine / 10Y Referans",
          "curve_regime": "inverted",
          "curve_regime_tr": "Ters Eğri (Sıkı Para)",
          "curve_regime_en": "Inverted (Tight Policy)",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 23.6,
        "real_2y_exante": 11.84,
        "real_10y_expost": 3.48,
        "real_10y_lt": 17.05,
        "fiscal_impulse_2025": -2.99,
        "fiscal_impulse_2026": -0.02,
        "mon_chg_2025": -9.5,
        "mon_chg_2026": 1,
        "investor_base": {
          "cb": 11,
          "dom_bank": 56,
          "dom_nonbank": 24,
          "foreign": 9
        },
        "imf_rev": {
          "gr_apr": 2.9,
          "gr_oct": 2.7,
          "fb_apr": -3.5,
          "fb_oct": -3.1,
          "gr_chg": -0.2,
          "fb_chg": 0.4
        },
        "model_cds_bp": 299,
        "cds_diff_bp": -17,
        "cds_signal": "fair",
        "cds_implied_rating": "BB−",
        "cds_implied_score": 9,
        "rating_notch_gap": 0,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": -4.1,
          "ca_per_20oil_pp": -0.82,
          "cpi_per_20oil_pp": 1.35,
          "fisc_per_20oil_pp": -0.55,
          "debt_per_10dxy_pp": 1.13,
          "role_tr": "Yüksek Enerji İth. & Sübv.",
          "role_en": "High Energy Imp. & Sub."
        },
        "positioning": {
          "foreign_cur_pct": 9,
          "foreign_med10_pct": 14,
          "foreign_min10_pct": 0.8,
          "foreign_max10_pct": 23.2,
          "diff_vs_med10_pp": -5,
          "pos_z10": -0.78,
          "crowd_key": "underowned",
          "crowd_tr": "Tarihsel Dipte (Giriş Alanı)",
          "crowd_en": "Underowned (Inflow Room)",
          "index_membership": "GBI-EM %1,8 · EMBI %4,4 (HMB DİBS %6,4)",
          "index_tier": "EM Underowned"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 409.1,
        "wall_2027_b": 70.8,
        "wall_2027_gdp_pct": 3.9,
        "wall_3y_b": 171.3,
        "wall_3y_debt_pct": 41.9,
        "wall_10y_b": 339.4,
        "net_supply_2027_b": 63.6,
        "net_supply_2027_gdp_pct": 3.5,
        "gross_borr_2027_b": 134.4,
        "gross_borr_2027_gdp_pct": 7.4,
        "fx_redemption_2027_b": 12.7,
        "fx_share_pct": 49.9,
        "dom_fin_share_pct": 54,
        "ext_fin_share_pct": 46,
        "source_type": "official_schedule",
        "source_tr": "HMB 1 Kas 2026 Borç Ödeme Projeksiyonu & 2027 Finansman Programı",
        "source_en": "Türkiye HMB Nov 1, 2026 Debt Redemption Projection & 2027 Financing Plan",
        "note_tr": "2027 resmî programında 7,92 tr TL toplam borç servisi (3,95 tr anapara + 3,97 tr faiz); iç borç çevirme hedefi %100, Eurobond ihracı $13 mr. 2030'da dış borç anapara itfası $15,66 mr ile yerel zirve yapıyor.",
        "note_en": "2027 Financing Plan schedules TRY 7.92T total service (TRY 3.95T principal + TRY 3.97T interest; 100% domestic rollover, $13B Eurobond target). External principal peaks locally at $15.66B in 2030.",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 58.1,
            "principal_fx_b": 12.7,
            "principal_b": 70.8,
            "interest_b": 69.9,
            "net_supply_b": 63.6,
            "gross_borrowing_b": 134.4,
            "local": {
              "currency": "TRY",
              "principal_dom_b": 3255.9,
              "principal_fx_b": 692.7,
              "interest_b": 3973.3
            }
          },
          {
            "year": 2028,
            "principal_dom_b": 46.3,
            "principal_fx_b": 11.1,
            "principal_b": 57.4,
            "interest_b": 55.8,
            "net_supply_b": 64.6,
            "gross_borrowing_b": 122
          },
          {
            "year": 2029,
            "principal_dom_b": 32.5,
            "principal_fx_b": 10.6,
            "principal_b": 43.1,
            "interest_b": 49.2,
            "net_supply_b": 65.7,
            "gross_borrowing_b": 108.8
          },
          {
            "year": 2030,
            "principal_dom_b": 22,
            "principal_fx_b": 15.7,
            "principal_b": 37.7,
            "interest_b": 46.5,
            "net_supply_b": 66.7,
            "gross_borrowing_b": 104.4
          },
          {
            "year": 2031,
            "principal_dom_b": 17.5,
            "principal_fx_b": 13.4,
            "principal_b": 30.9,
            "interest_b": 44,
            "net_supply_b": 67.8,
            "gross_borrowing_b": 98.7
          },
          {
            "year": 2032,
            "principal_dom_b": 13.8,
            "principal_fx_b": 12.2,
            "principal_b": 26,
            "interest_b": 42.2,
            "net_supply_b": 68.9,
            "gross_borrowing_b": 94.9
          },
          {
            "year": 2033,
            "principal_dom_b": 11.2,
            "principal_fx_b": 11.5,
            "principal_b": 22.7,
            "interest_b": 40.5,
            "net_supply_b": 70,
            "gross_borrowing_b": 92.7
          },
          {
            "year": 2034,
            "principal_dom_b": 9.2,
            "principal_fx_b": 10.4,
            "principal_b": 19.6,
            "interest_b": 39,
            "net_supply_b": 71.1,
            "gross_borrowing_b": 90.7
          },
          {
            "year": 2035,
            "principal_dom_b": 7.6,
            "principal_fx_b": 9.2,
            "principal_b": 16.8,
            "interest_b": 37.8,
            "net_supply_b": 72.2,
            "gross_borrowing_b": 89
          },
          {
            "year": 2036,
            "principal_dom_b": 6.2,
            "principal_fx_b": 8.2,
            "principal_b": 14.4,
            "interest_b": 36.5,
            "net_supply_b": 73.4,
            "gross_borrowing_b": 87.8
          }
        ],
        "local_fx": {
          "currency": "TRY",
          "rate": 56.0519,
          "label_tr": "OVP 2027 kuru",
          "label_en": "MTP 2027 FX"
        }
      },
      "fx": {
        "code": "TRY",
        "symbol": "₺",
        "annual_avg": {
          "2019": 5.6806,
          "2020": 7.0321,
          "2021": 8.9233,
          "2022": 16.6119,
          "2023": 23.8197,
          "2024": 32.87,
          "2025": 39.57,
          "2026": 46.4762,
          "2027": 51.467
        },
        "ytd_avg": 46.4762,
        "ytd_window": "2026-01..2026-11",
        "spot": 51.467,
        "spot_date": "2026-12-22",
        "spot_source": "TCMB"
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
        "gdp_usd_b": 1479.95,
        "gdp_growth": 5.1,
        "cpi": 3.01,
        "core_cpi": 2.7,
        "unemp": 4.7,
        "policy_rate": 6.25,
        "y10": 7.98,
        "y2": 7.45,
        "fiscal_bal": -2.9,
        "primary_bal": -0.64,
        "rev_gdp": 13.96,
        "exp_gdp": 16.86,
        "debt_gdp": 41.7,
        "interest_rev": 16.4,
        "net_interest_rev": 16.4,
        "gross_interest_gdp": 2.3,
        "ca_gdp": -1.6,
        "reserves_b": 156.5,
        "reer": 86.13,
        "cli": 100.6,
        "cli_mom": 0.2,
        "pmi": 51.8,
        "ind_prod": 4.3,
        "bci": 100.7,
        "cci": 101.1,
        "credit_gap": -0.4,
        "ppp_world_share": 2.44,
        "net_debt_gdp": 39.54,
        "capb_gdp": -0.63,
        "capb_2025": -0.73,
        "tax_gdp": 10.6,
        "tax_src": "IMF GFS / Kemenkeu",
        "gfn_gdp": 8.1,
        "r_eff": 5.42,
        "pb_star": -1.22,
        "fiscal_gap_pp": 0.54,
        "social_gdp": 2.7,
        "defense_gdp": 0.8,
        "infra_gdp": 3.4,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 11.8,
        "edu_health_gdp": 4.7,
        "rigid_share_pct": 30,
        "productive_share_pct": 48,
        "cpi_period_tr": "BPS Kas 2026",
        "cpi_period_en": "BPS Nov 2026",
        "effective_rate": 6.25,
        "effective_rate_note_tr": "BI-Rate / IndONIA",
        "effective_rate_note_en": "BI-Rate / IndONIA",
        "funding_spread_bp": 0,
        "cpi_exp_12m": 2.8,
        "cpi_exp_src_tr": "BI / IMF 2027",
        "cpi_exp_src_en": "BI / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBIDBIS",
        "reer_med5": 99.19,
        "reer_med10": 99.47,
        "reer_dev5_pct": -13.2,
        "reer_dev10_pct": -13.4,
        "reer_z10": -3.02,
        "reer_pct10": 1,
        "y5": 7.72,
        "y30": 8.2,
        "lt_cpi_exp": 2.8,
        "lt_cpi_src": "BI / IMF 5Y",
        "g_nom": 8.6,
        "r_eff_minus_g": -3.18,
        "r_10y_minus_g": -0.6,
        "gfn_is_est": true,
        "capb_2024": -0.03,
        "r_eff_gross": 5.52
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
          "local_tr": "APBN 2025 kesin: Açık ~610 tr IDR (−%2,6 GSYH), %3 yasal sınır içinde",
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
          "note_tr": "Kasım 2026 itibarıyla APBN açığı 464,7 tr IDR (−%1,8 GSYH). Aralık ödemeleriyle yıl sonu beklentisi 598–600 tr IDR (−%2,85 GSYH) ile %3 yasal tavanının altında kalıyor.",
          "note_en": "APBN deficit through November reached IDR 464.7T (-1.8% GDP). Year-end disbursements are projected to lift the full-year deficit to IDR 598–600T (-2.85% GDP), below the 3% legal cap.",
          "primary_url": "https://www.kemenkeu.go.id/en/home",
          "med5_pct": 82.5,
          "dev_vs_med5_pp": -5,
          "linear_bias_pp": -9.2,
          "implied_fy_bal_gdp": -2.54,
          "seasonality_note_tr": "Endonezya APBN 11A medyanı %82,5; %77,5 fiilî hız (−5,0p) sıkı bütçe disiplini sinyali veriyor.",
          "seasonality_note_en": "Indonesia APBN 11M median is 82.5%; 77.5% pace (−5.0pp) signals tight fiscal discipline.",
          "rev_local_b": 2510000,
          "exp_local_b": 2975000,
          "bal_local_b": -464700,
          "window": [
            "2026-01",
            "2026-11"
          ]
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
        "last_move_tr": "16 Ara 2026: +25 bp → %6,25",
        "last_move_en": "Dec 16, 2026: +25 bps → 6.25%"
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
          1119.1,
          1059.06,
          1186.51,
          1319.1,
          1371.17,
          1396.3,
          1445.64,
          1479.95,
          1608.97
        ],
        "gdp_growth": [
          5.0,
          -2.1,
          3.7,
          5.3,
          5.0,
          5.0,
          5.1,
          5.1,
          5.1
        ],
        "cpi": [
          2.8,
          2.0,
          1.6,
          4.1,
          3.7,
          2.3,
          1.9,
          3.3,
          2.8
        ],
        "debt_gdp": [
          30.56,
          39.75,
          41.14,
          40.14,
          39.6,
          40.16,
          40.88,
          41.7,
          41.55
        ],
        "fiscal_bal": [
          -2.09,
          -6.07,
          -4.4,
          -2.31,
          -1.64,
          -2.28,
          -2.92,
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
          4.75,
          6.25,
          5.5
        ],
        "ca_gdp": [
          -2.7,
          -0.4,
          0.3,
          1.0,
          -0.1,
          -0.6,
          -0.1,
          -1.6,
          -1.0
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
          14.27,
          12.35,
          13.72,
          14.95,
          15.0,
          14.58,
          13.28,
          13.96,
          13.83
        ],
        "exp_gdp": [
          16.36,
          18.43,
          18.12,
          17.26,
          16.64,
          16.87,
          16.19,
          16.86,
          16.73
        ],
        "primary_bal": [
          -0.35,
          -4.04,
          -2.38,
          -0.33,
          0.46,
          -0.08,
          -0.76,
          -0.64,
          -0.59
        ],
        "interest_gdp": [
          1.74,
          2.03,
          2.02,
          1.98,
          2.1,
          2.2,
          2.16,
          2.26,
          2.31
        ],
        "gross_interest_gdp": [
          1.9,
          2.2,
          2.1,
          2.1,
          2.2,
          2.2,
          2.2,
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
        "score": 34,
        "tier": "moderate",
        "repricing_12m_pct": 16
      },
      "pm": {
        "investable": true,
        "y10_ccy": "IDR",
        "cds_5y_bp": 109,
        "spread_10y_bp": 292,
        "spread_ref": "UST",
        "real_10y_yield": 5.04,
        "real_policy_rate": 3.15,
        "curve_2y_policy_bp": 120,
        "twin_bal_gdp": -4.5,
        "reserve_ccy": false,
        "import_cover_mo": 5.5,
        "res_st_debt_pct": 239,
        "res_st_src": "World Bank WDI (2024)",
        "hh_debt_gdp": 16.2,
        "corp_debt_gdp": 23.6,
        "priv_debt_gdp": 39.8,
        "total_econ_debt_gdp": 80,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 0.51,
        "regime": "goldilocks",
        "regime_tr": "Goldilocks (Dengeli Genişleme)",
        "regime_en": "Goldilocks (Balanced Growth)",
        "asset_bias_tr": "Hisse & Kurumsal Kredi",
        "asset_bias_en": "Equities & Corp. Credit",
        "next_election_date": "2029-02-14",
        "next_election_tr": "Şub 2029 (Genel Seçim — 2024 yapıldı)",
        "next_election_en": "Feb 2029 (General Election — held 2024)",
        "election_risk_tier": "low",
        "policy_risk_tr": "Yasal %3,0 bütçe açığı tavanına bağlılık (2026T −%2,9) IndoGB ve IDR için temel çıpa; sosyal program harcamalarının %3 sınırını zorlayıp zorlamayacağı izleniyor.",
        "policy_risk_en": "Statutory 3.0% deficit cap (2026E −2.9%) anchors IndoGBs and IDR; markets closely watch social spending outlays against the cap.",
        "credibility_score": 76,
        "fiscal_sub": 79,
        "external_sub": 44,
        "monetary_sub": 92,
        "growth_priv_sub": 83,
        "pm_score": 74,
        "tags": [
          "carry",
          "duration"
        ],
        "real_expost_eff": 3.15,
        "real_exante_eff": 3.36,
        "real_expost_headline": 3.15,
        "real_exante_headline": 3.36,
        "real_10y_exante": 5.04,
        "curve": {
          "eff": 6.25,
          "y2": 7.45,
          "y5": 7.72,
          "y10": 7.98,
          "y30": 8.2,
          "s2s10_bp": 53,
          "s10s30_bp": 22,
          "y10_med5": 6.85,
          "y10_z10": 1.19,
          "y10_pct10": 87,
          "y10_hist_src": "Ulusal Hazine / 10Y Referans",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Dengeli Vade Primi",
          "term_prem_signal_en": "Balanced Term Premium"
        },
        "pub_debt_2024": 40.2,
        "real_2y_exante": 4.52,
        "real_10y_expost": 4.82,
        "real_10y_lt": 5.04,
        "fiscal_impulse_2025": 0.7,
        "fiscal_impulse_2026": -0.1,
        "mon_chg_2025": -1.25,
        "mon_chg_2026": 1.5,
        "investor_base": {
          "cb": 21,
          "dom_bank": 24,
          "dom_nonbank": 40,
          "foreign": 15
        },
        "imf_rev": {
          "gr_apr": 5.1,
          "gr_oct": 5,
          "fb_apr": -2.7,
          "fb_oct": -2.9,
          "gr_chg": -0.1,
          "fb_chg": -0.2
        },
        "model_cds_bp": 71,
        "cds_diff_bp": 38,
        "cds_signal": "cheap",
        "cds_implied_rating": "BBB+",
        "cds_implied_score": 14,
        "rating_notch_gap": -1,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": 2.4,
          "ca_per_20oil_pp": 0.48,
          "cpi_per_20oil_pp": 0.45,
          "fisc_per_20oil_pp": -0.35,
          "debt_per_10dxy_pp": 1.19,
          "role_tr": "Kömür İhr. / Akaryakıt Sübv.",
          "role_en": "Coal Exp. / Fuel Subsidy"
        },
        "positioning": {
          "foreign_cur_pct": 15,
          "foreign_med10_pct": 28,
          "foreign_min10_pct": 13.8,
          "foreign_max10_pct": 39,
          "diff_vs_med10_pp": -13,
          "pos_z10": -1.45,
          "crowd_key": "underowned",
          "crowd_tr": "Tarihsel Dipte (Giriş Alanı)",
          "crowd_en": "Underowned (Inflow Room)",
          "index_membership": "GBI-EM %10,0 · EMBI %4,3",
          "index_tier": "EM Underowned"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 617.2,
        "wall_2027_b": 96.2,
        "wall_2027_gdp_pct": 6.5,
        "wall_3y_b": 234.6,
        "wall_3y_debt_pct": 38,
        "wall_10y_b": 510.6,
        "net_supply_2027_b": 42.9,
        "net_supply_2027_gdp_pct": 2.9,
        "gross_borr_2027_b": 139.1,
        "gross_borr_2027_gdp_pct": 9.4,
        "fx_redemption_2027_b": 27.3,
        "fx_share_pct": 28.4,
        "dom_fin_share_pct": 73.6,
        "ext_fin_share_pct": 26.4,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 8 yıl vade, %38 3 yıllık yenileme oranı ve %28,4 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 8-yr avg maturity, 38% 3-yr rollover share, and 28.4% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 68.9,
            "principal_fx_b": 27.3,
            "principal_b": 96.2,
            "interest_b": 34,
            "net_supply_b": 42.9,
            "gross_borrowing_b": 139.1
          },
          {
            "year": 2028,
            "principal_dom_b": 53.5,
            "principal_fx_b": 21.2,
            "principal_b": 74.7,
            "interest_b": 35,
            "net_supply_b": 43.6,
            "gross_borrowing_b": 118.3
          },
          {
            "year": 2029,
            "principal_dom_b": 45.6,
            "principal_fx_b": 18.1,
            "principal_b": 63.7,
            "interest_b": 35.9,
            "net_supply_b": 44.3,
            "gross_borrowing_b": 108
          },
          {
            "year": 2030,
            "principal_dom_b": 40.1,
            "principal_fx_b": 15.9,
            "principal_b": 56,
            "interest_b": 36.9,
            "net_supply_b": 45,
            "gross_borrowing_b": 101
          },
          {
            "year": 2031,
            "principal_dom_b": 35.3,
            "principal_fx_b": 14,
            "principal_b": 49.3,
            "interest_b": 38,
            "net_supply_b": 45.7,
            "gross_borrowing_b": 95
          },
          {
            "year": 2032,
            "principal_dom_b": 31.1,
            "principal_fx_b": 12.3,
            "principal_b": 43.4,
            "interest_b": 39,
            "net_supply_b": 46.5,
            "gross_borrowing_b": 89.9
          },
          {
            "year": 2033,
            "principal_dom_b": 27.3,
            "principal_fx_b": 10.8,
            "principal_b": 38.1,
            "interest_b": 40.1,
            "net_supply_b": 47.2,
            "gross_borrowing_b": 85.3
          },
          {
            "year": 2034,
            "principal_dom_b": 24.1,
            "principal_fx_b": 9.5,
            "principal_b": 33.6,
            "interest_b": 41.3,
            "net_supply_b": 47.9,
            "gross_borrowing_b": 81.5
          },
          {
            "year": 2035,
            "principal_dom_b": 21.2,
            "principal_fx_b": 8.4,
            "principal_b": 29.6,
            "interest_b": 42.4,
            "net_supply_b": 48.7,
            "gross_borrowing_b": 78.3
          },
          {
            "year": 2036,
            "principal_dom_b": 18.6,
            "principal_fx_b": 7.4,
            "principal_b": 26,
            "interest_b": 43.6,
            "net_supply_b": 49.5,
            "gross_borrowing_b": 75.5
          }
        ]
      },
      "fx": {
        "code": "IDR",
        "symbol": "Rp",
        "annual_avg": {
          "2019": 14145.227,
          "2020": 14562.6434,
          "2021": 14306.9861,
          "2022": 14853.9149,
          "2023": 15243.6885,
          "2024": 15854.8534,
          "2025": 16478.4401,
          "2026": 17546.7091,
          "2027": 18430.449
        },
        "ytd_avg": 17546.7091,
        "ytd_window": "2026-01..2026-11",
        "spot": 18430.449,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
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
        "gdp_usd_b": 1343.35,
        "gdp_growth": -3.3,
        "cpi": 1.7,
        "core_cpi": 2.1,
        "unemp": 3.2,
        "policy_rate": 4.75,
        "y10": 5.35,
        "y2": 4.65,
        "fiscal_bal": -6.48,
        "primary_bal": -5.94,
        "rev_gdp": 21.79,
        "exp_gdp": 28.27,
        "debt_gdp": 35.44,
        "interest_rev": 4.1,
        "net_interest_rev": 2.8,
        "gross_interest_gdp": 0.9,
        "ca_gdp": -3.5,
        "reserves_b": 505.2,
        "reer": 99.75,
        "cli": 99.4,
        "cli_mom": -0.2,
        "pmi": 53.2,
        "ind_prod": -1.8,
        "bci": 100.5,
        "cci": 100.2,
        "credit_gap": 3.8,
        "ppp_world_share": 1.22,
        "net_debt_gdp": 27.86,
        "capb_gdp": -22.91,
        "capb_2025": -23.59,
        "tax_gdp": 9.4,
        "tax_src": "IMF GFS / Saudi MoF (Petrol dışı vergi)",
        "gfn_gdp": 10.5,
        "r_eff": 1.52,
        "pb_star": 1.09,
        "fiscal_gap_pp": -7.12,
        "social_gdp": 4,
        "defense_gdp": 6.3,
        "infra_gdp": 4.8,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 84.6,
        "edu_health_gdp": 9.6,
        "rigid_share_pct": 18,
        "productive_share_pct": 51,
        "cpi_period_tr": "GASTAT Kas 2026",
        "cpi_period_en": "GASTAT Nov 2026",
        "effective_rate": 4.25,
        "effective_rate_note_tr": "SAMA Ters Repo Tabanı (Repo %4,75)",
        "effective_rate_note_en": "SAMA Reverse Repo Floor (Repo 4.75%)",
        "funding_spread_bp": -50,
        "cpi_exp_12m": 2.2,
        "cpi_exp_src_tr": "IMF WEO 2027",
        "cpi_exp_src_en": "IMF WEO 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBSABIS",
        "reer_med5": 101.55,
        "reer_med10": 100.22,
        "reer_dev5_pct": -1.8,
        "reer_dev10_pct": -0.5,
        "reer_z10": -0.21,
        "reer_pct10": 46,
        "y5": 5.05,
        "y30": 5.95,
        "lt_cpi_exp": 2,
        "lt_cpi_src": "IMF 5Y Ort.",
        "g_nom": -1.5,
        "r_eff_minus_g": 3.02,
        "r_10y_minus_g": 6.9,
        "gfn_is_est": true,
        "capb_2024": -24.61,
        "r_eff_gross": 2.54,
        "capb_basis": "non_oil_gdp",
        "capb_src": "IMF MCDREO (GGXOFBXO_GDPXO)",
        "capb_note_tr": "IMF MCDREO resmî petrol dışı mali denge (% petrol dışı GSYH; petrol ihracatçılarında standart çıktı açığı CAPB yerine kullanılır).",
        "capb_note_en": "IMF MCDREO official non-oil fiscal balance (% of non-oil GDP; standard structural stance metric for oil exporters)."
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
          "local_tr": "MoF 2025 kesin: Açık -SAR 276,6 mr (−%5,3 GSYH), başlangıç planının 2 katından fazla",
          "local_en": "MoF 2025 actual: Deficit widened to -SAR 276.6B (-5.3% GDP), more than double initial plan"
        },
        "y2026_budget": -3.3,
        "y2026_est": -4.9,
        "y2027_budget": -3.6,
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
          "note_tr": "2026 başlangıç bütçesi SAR 165,4 mr açık öngördü; ancak Vizyon 2030 yatırımları ve düşük petrol geliriyle yıl sonu beklentisi SAR 244,3 mr'a (~$65,3 mr, −%6,0 GSYH) yükseldi.",
          "note_en": "Initial 2026 budget targeted SAR 165.4B deficit, but Vision 2030 capex and softer oil receipts pushed full-year Ministry guidance to SAR 244.3B (~$65.3B, -6.0% GDP).",
          "primary_url": "https://www.mof.gov.sa/en/budget/Pages/default.aspx",
          "med5_pct": 74.5,
          "dev_vs_med5_pp": 43.4,
          "linear_bias_pp": -0.5,
          "implied_fy_bal_gdp": -5.11,
          "seasonality_note_tr": "Suudi Arabistan 9A medyanı %74,5; %117,9 açık hızı petrol geliri düşüşü ve giga-proje harcamasıyla sert taştı.",
          "seasonality_note_en": "Saudi 9M median is 74.5%; 117.9% deficit pace signals large overshoot on lower oil & capex.",
          "rev_local_b": 894,
          "exp_local_b": 1089,
          "bal_local_b": -195,
          "window": [
            "2026-01",
            "2026-09"
          ]
        },
        "y2025_dev_pp": -3.5,
        "y2026_dev_pp": -1.6,
        "scope_note_tr": "Ulusal Merkezi Bütçe (MoF: −%3,3 → −%4,9, sapma −1,6p) · IMF Genel Devlet: −%6,5",
        "scope_note_en": "National Central Budget (MoF: −3.3% → −4.9%, dev −1.6pp) · IMF Gen. Govt: −6.5%",
        "imf_2026_gen_bal": -6.5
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
        "last_move_tr": "9 Ara 2026: Fed uyumlu +25 bp → Repo %4,75 (Ters %4,25)",
        "last_move_en": "Dec 9, 2026: +25 bps mirroring Fed → Repo 4.75%"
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
          888.89,
          767.3,
          982.66,
          1239.08,
          1218.59,
          1254.14,
          1273.56,
          1343.35,
          1427.69
        ],
        "gdp_growth": [
          1.7,
          -3.8,
          6.5,
          12.0,
          0.5,
          2.6,
          4.6,
          -3.3,
          7.9
        ],
        "cpi": [
          -2.0,
          3.2,
          3.1,
          2.5,
          2.5,
          1.5,
          2.0,
          1.9,
          2.2
        ],
        "debt_gdp": [
          20.34,
          29.66,
          25.45,
          21.31,
          22.98,
          25.85,
          31.81,
          35.44,
          37.31
        ],
        "fiscal_bal": [
          -3.96,
          -10.22,
          -1.99,
          2.24,
          -1.77,
          -2.46,
          -5.8,
          -6.48,
          -3.97
        ],
        "policy_rate": [
          2.25,
          1,
          1,
          5,
          6,
          5,
          4.25,
          4.75,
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
          27.81,
          27.17,
          26.2,
          27.51,
          26.53,
          26.77,
          23.27,
          21.79,
          23.54
        ],
        "exp_gdp": [
          31.77,
          37.39,
          28.19,
          25.27,
          28.3,
          29.23,
          29.07,
          28.27,
          27.51
        ],
        "primary_bal": [
          -3.99,
          -11.94,
          -1.79,
          2.12,
          -1.78,
          -2.37,
          -5.58,
          -5.94,
          -3.26
        ],
        "interest_gdp": [
          -0.03,
          -1.72,
          0.2,
          -0.12,
          -0.01,
          0.09,
          0.22,
          0.54,
          0.71
        ],
        "gross_interest_gdp": [
          0.7,
          0.9,
          0.8,
          0.7,
          0.8,
          0.8,
          0.9,
          0.9,
          1
        ]
      },
      "notes": {
        "tr": "USD kur çıpası nedeniyle SAMA faizi Fed ile paralel hareket ediyor. Vizyon 2030 yatırımları petrol-dışı PMI'ı güçlü (53,2) tutarken petrol üretim/fiyat oynaklığı mali açığı (−%6,5) genişletti.",
        "en": "USD currency peg ties SAMA rates closely to the Fed. Vision 2030 capex keeps non-oil PMI buoyant (53.2), while oil output dynamics widened the fiscal deficit to -6.5% of GDP."
      },
      "stress": {
        "rollover_3y_pct": 34,
        "rate_shock_100bp_3y": 0.12,
        "fx_shock_20pct": 2.94,
        "score": 38,
        "tier": "moderate",
        "repricing_12m_pct": 19
      },
      "pm": {
        "investable": true,
        "y10_ccy": "SAR",
        "cds_5y_bp": 74,
        "spread_10y_bp": 29,
        "spread_ref": "UST",
        "real_10y_yield": 3.28,
        "real_policy_rate": 2.51,
        "curve_2y_policy_bp": 40,
        "twin_bal_gdp": -10.0,
        "reserve_ccy": false,
        "import_cover_mo": 15.6,
        "res_st_debt_pct": 580,
        "res_st_src": "SAMA 2025",
        "hh_debt_gdp": 35.3,
        "corp_debt_gdp": 46.6,
        "priv_debt_gdp": 81.9,
        "total_econ_debt_gdp": 107.8,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": -0.3,
        "regime": "disinfl_slowdown",
        "regime_tr": "Dezenflasyonist Yavaşlama",
        "regime_en": "Disinflationary Slowdown",
        "asset_bias_tr": "Uzun Vade Tahvil (Duration)",
        "asset_bias_en": "Long-Duration Sovereign Bonds",
        "next_election_date": null,
        "next_election_tr": "Seçim döngüsü yok · Vizyon 2030 / Petrol",
        "next_election_en": "No electoral cycle · Vision 2030 / Oil",
        "election_risk_tier": "low",
        "policy_risk_tr": "Siyasi süreklilik ve 15,6 aylık ithalat karşılığı dev rezerv tamponu; ana hassasiyet mali başabaş petrol fiyatı (~$90+) ve Vizyon 2030 Eurobond ihraç temposu.",
        "policy_risk_en": "Policy continuity & massive 15.6-month reserve buffer; primary sensitivity is fiscal breakeven oil price & Vision 2030 Eurobond supply.",
        "credibility_score": 19,
        "fiscal_sub": 58,
        "external_sub": 56,
        "monetary_sub": 85,
        "growth_priv_sub": 37,
        "pm_score": 60,
        "tags": [
          "duration",
          "watch"
        ],
        "real_expost_eff": 2.51,
        "real_exante_eff": 2.01,
        "real_expost_headline": 3,
        "real_exante_headline": 2.5,
        "real_10y_exante": 3.08,
        "curve": {
          "eff": 4.25,
          "y2": 4.65,
          "y5": 5.05,
          "y10": 5.35,
          "y30": 5.95,
          "s2s10_bp": 70,
          "s10s30_bp": 60,
          "y10_med5": 4.6,
          "y10_z10": 1.41,
          "y10_pct10": 88,
          "y10_hist_src": "Ulusal Hazine / 10Y Referans",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Dengeli Vade Primi",
          "term_prem_signal_en": "Balanced Term Premium"
        },
        "pub_debt_2024": 25.9,
        "real_2y_exante": 2.4,
        "real_10y_expost": 3.59,
        "real_10y_lt": 3.28,
        "fiscal_impulse_2025": -1.02,
        "fiscal_impulse_2026": -0.68,
        "mon_chg_2025": -0.75,
        "mon_chg_2026": 0,
        "investor_base": {
          "cb": 8,
          "dom_bank": 42,
          "dom_nonbank": 22,
          "foreign": 28
        },
        "imf_rev": {
          "gr_apr": 4.1,
          "gr_oct": 3.8,
          "fb_apr": -5.4,
          "fb_oct": -6.5,
          "gr_chg": -0.3,
          "fb_chg": -1.1
        },
        "model_cds_bp": 65,
        "cds_diff_bp": 9,
        "cds_signal": "fair",
        "cds_implied_rating": "A",
        "cds_implied_score": 16,
        "rating_notch_gap": 1,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": 18.5,
          "ca_per_20oil_pp": 3.7,
          "cpi_per_20oil_pp": 0.15,
          "fisc_per_20oil_pp": 3.1,
          "debt_per_10dxy_pp": 1.47,
          "role_tr": "Net Petrol İhracatçısı",
          "role_en": "Net Oil Exporter"
        },
        "positioning": {
          "foreign_cur_pct": 28,
          "foreign_med10_pct": 24,
          "foreign_min10_pct": 10,
          "foreign_max10_pct": 34,
          "diff_vs_med10_pp": 4,
          "pos_z10": 1.05,
          "crowd_key": "crowded",
          "crowd_tr": "Kalabalık (Yüksek Beta)",
          "crowd_en": "Crowded (High Beta)",
          "index_membership": "EMBI %4,9 · WGBI İzleme",
          "index_tier": "EM Hard Ccy"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 475.4,
        "wall_2027_b": 66.3,
        "wall_2027_gdp_pct": 4.9,
        "wall_3y_b": 161.7,
        "wall_3y_debt_pct": 34,
        "wall_10y_b": 351.9,
        "net_supply_2027_b": 48.3,
        "net_supply_2027_gdp_pct": 3.6,
        "gross_borr_2027_b": 114.6,
        "gross_borr_2027_gdp_pct": 8.5,
        "fx_redemption_2027_b": 27.5,
        "fx_share_pct": 41.5,
        "dom_fin_share_pct": 54.7,
        "ext_fin_share_pct": 45.3,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 8,9 yıl vade, %34 3 yıllık yenileme oranı ve %41,5 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 8.9-yr avg maturity, 34% 3-yr rollover share, and 41.5% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 38.8,
            "principal_fx_b": 27.5,
            "principal_b": 66.3,
            "interest_b": 9.4,
            "net_supply_b": 48.3,
            "gross_borrowing_b": 114.6
          },
          {
            "year": 2028,
            "principal_dom_b": 30.1,
            "principal_fx_b": 21.4,
            "principal_b": 51.5,
            "interest_b": 9.7,
            "net_supply_b": 49.1,
            "gross_borrowing_b": 100.6
          },
          {
            "year": 2029,
            "principal_dom_b": 25.7,
            "principal_fx_b": 18.2,
            "principal_b": 43.9,
            "interest_b": 9.9,
            "net_supply_b": 49.9,
            "gross_borrowing_b": 93.8
          },
          {
            "year": 2030,
            "principal_dom_b": 22.6,
            "principal_fx_b": 16,
            "principal_b": 38.6,
            "interest_b": 10.2,
            "net_supply_b": 50.7,
            "gross_borrowing_b": 89.3
          },
          {
            "year": 2031,
            "principal_dom_b": 19.9,
            "principal_fx_b": 14.1,
            "principal_b": 34,
            "interest_b": 10.5,
            "net_supply_b": 51.5,
            "gross_borrowing_b": 85.5
          },
          {
            "year": 2032,
            "principal_dom_b": 17.5,
            "principal_fx_b": 12.4,
            "principal_b": 29.9,
            "interest_b": 10.8,
            "net_supply_b": 52.3,
            "gross_borrowing_b": 82.2
          },
          {
            "year": 2033,
            "principal_dom_b": 15.4,
            "principal_fx_b": 10.9,
            "principal_b": 26.3,
            "interest_b": 11.1,
            "net_supply_b": 53.2,
            "gross_borrowing_b": 79.5
          },
          {
            "year": 2034,
            "principal_dom_b": 13.5,
            "principal_fx_b": 9.6,
            "principal_b": 23.1,
            "interest_b": 11.4,
            "net_supply_b": 54,
            "gross_borrowing_b": 77.1
          },
          {
            "year": 2035,
            "principal_dom_b": 11.9,
            "principal_fx_b": 8.5,
            "principal_b": 20.4,
            "interest_b": 11.7,
            "net_supply_b": 54.9,
            "gross_borrowing_b": 75.3
          },
          {
            "year": 2036,
            "principal_dom_b": 10.5,
            "principal_fx_b": 7.4,
            "principal_b": 17.9,
            "interest_b": 12.1,
            "net_supply_b": 55.7,
            "gross_borrowing_b": 73.6
          }
        ]
      },
      "fx": {
        "code": "SAR",
        "symbol": "SAR",
        "annual_avg": {
          "2019": 3.75,
          "2020": 3.75,
          "2021": 3.75,
          "2022": 3.75,
          "2023": 3.75,
          "2024": 3.75,
          "2025": 3.75,
          "2026": 3.75,
          "2027": 3.75
        },
        "ytd_avg": 3.75,
        "ytd_window": "2026-01..2026-09",
        "spot": 3.75,
        "spot_date": "2026-12-22",
        "spot_source": "SAMA Sabit Kur"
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
        "gdp_usd_b": 768.21,
        "gdp_growth": 2.1,
        "cpi": 31.9,
        "core_cpi": 26.8,
        "unemp": 7.6,
        "policy_rate": 29,
        "y10": 11.2,
        "y2": 10.4,
        "fiscal_bal": 0.41,
        "primary_bal": 1.66,
        "rev_gdp": 30.87,
        "exp_gdp": 30.46,
        "debt_gdp": 69.35,
        "interest_rev": 7.1,
        "net_interest_rev": 4.2,
        "gross_interest_gdp": 2.2,
        "ca_gdp": 0.6,
        "reserves_b": 41,
        "reer": 150.33,
        "cli": 100.4,
        "cli_mom": 0.6,
        "pmi": 50.6,
        "ind_prod": 3.4,
        "bci": 100.3,
        "cci": 99.5,
        "credit_gap": -4.8,
        "ppp_world_share": 0.7,
        "net_debt_gdp": 65.21,
        "capb_gdp": 2.41,
        "capb_2025": 1.97,
        "tax_gdp": 27.6,
        "tax_src": "IMF GFS / OECD LAC",
        "gfn_gdp": 10.8,
        "r_eff": 1.8,
        "pb_star": -17.17,
        "fiscal_gap_pp": 18.95,
        "social_gdp": 12.8,
        "defense_gdp": 0.65,
        "infra_gdp": 3,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 5,
        "edu_health_gdp": 8.2,
        "rigid_share_pct": 49,
        "productive_share_pct": 37,
        "cpi_period_tr": "INDEC Kas 2026",
        "cpi_period_en": "INDEC Nov 2026",
        "effective_rate": 31.5,
        "effective_rate_note_tr": "LECAP / Piyasa Gecelik (BCRA %29,00)",
        "effective_rate_note_en": "LECAP / Market O/N (BCRA 29.00%)",
        "funding_spread_bp": 250,
        "cpi_exp_12m": 21.2,
        "cpi_exp_src_tr": "BCRA Ara 2026 REM (12A)",
        "cpi_exp_src_en": "BCRA Dec 2026 REM (12M)",
        "reer_date": "2026-11-01",
        "reer_sid": "RBARBIS",
        "reer_med5": 132.31,
        "reer_med10": 126.65,
        "reer_dev5_pct": 13.6,
        "reer_dev10_pct": 18.7,
        "reer_z10": 1.58,
        "reer_pct10": 98,
        "y5": 10.85,
        "y30": null,
        "lt_cpi_exp": 2.2,
        "lt_cpi_src": "USD Eurobond · US T10YIE",
        "g_nom": 35.3,
        "r_eff_minus_g": -33.5,
        "r_10y_minus_g": -24.1,
        "gfn_is_est": true,
        "capb_2024": 3.49,
        "r_eff_gross": 3.17,
        "net_debt_basis": "imf_cash_net",
        "net_debt_assets_gdp": 4.14,
        "net_debt_period": "2026-10",
        "net_debt_src": "IMF MFS_DC / WEO",
        "net_debt_note_tr": "Nakit-net kamu borcu: IMF FM brüt borç (%69,3) eksi merkez bankası ve mevduat bankalarındaki kamu mevduatları (IMF MFS_DC 2026-10: %4,14 GSYH).",
        "net_debt_note_en": "Cash-net public debt: IMF FM gross debt (69.3%) minus central government deposits in depository corporations (IMF MFS_DC 2026-10: 4.14% GDP)."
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
          "primary_url": "https://www.argentina.gob.ar/economia",
          "med5_pct": 81,
          "dev_vs_med5_pp": 28,
          "linear_bias_pp": -2.3,
          "implied_fy_bal_gdp": 0.27,
          "seasonality_note_tr": "Arjantin 10A medyanı %81,0; %109,0 fazla hızı (+28p) sıkı mali çıpayla hedefin üstünde fazla üretildiğini gösterir.",
          "seasonality_note_en": "Argentina 10M median is 81.0%; 109.0% surplus execution (+28pp) beats primary surplus target.",
          "rev_local_b": 118400,
          "exp_local_b": 112600,
          "bal_local_b": 5800,
          "window": [
            "2026-01",
            "2026-10"
          ]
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
        "last_move_tr": "BCRA referans politika faizi %29,00",
        "last_move_en": "BCRA benchmark policy rate at 29.00%"
      },
      "waffle": {
        "social": 42,
        "health": 14,
        "education": 13,
        "defense": 3,
        "interest": 7,
        "infra": 10,
        "other": 11
      },
      "series": {
        "gdp_usd_b": [
          446.76,
          385.22,
          486.04,
          633.52,
          654.08,
          637.74,
          683.59,
          768.21,
          762.29
        ],
        "gdp_growth": [
          -2.0,
          -9.9,
          10.4,
          6.0,
          -1.9,
          -1.4,
          4.5,
          2.1,
          3.5
        ],
        "cpi": [
          53.5,
          42.0,
          48.4,
          72.4,
          133.5,
          219.9,
          41.9,
          32.5,
          21.2
        ],
        "debt_gdp": [
          89.84,
          103.82,
          81.04,
          84.3,
          153.37,
          84.59,
          80.06,
          69.35,
          70.42
        ],
        "fiscal_bal": [
          -4.44,
          -8.67,
          -4.33,
          -3.84,
          -5.28,
          0.46,
          -0.16,
          0.41,
          0.75
        ],
        "policy_rate": [
          55,
          38,
          38,
          75,
          100,
          32,
          29,
          29,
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
          33.68,
          33.81,
          33.55,
          33.81,
          32.06,
          31.45,
          30.98,
          30.87,
          31.29
        ],
        "exp_gdp": [
          38.13,
          42.48,
          37.88,
          37.64,
          37.34,
          30.99,
          31.13,
          30.46,
          30.54
        ],
        "primary_bal": [
          -0.41,
          -6.24,
          -2.53,
          -1.73,
          -2.77,
          2.17,
          1.32,
          1.66,
          2.1
        ],
        "interest_gdp": [
          4.03,
          2.43,
          1.8,
          2.11,
          2.51,
          1.71,
          1.48,
          1.25,
          1.35
        ],
        "gross_interest_gdp": [
          4.4,
          2.9,
          2.2,
          2.6,
          3.1,
          2.4,
          2.3,
          2.2,
          2.1
        ]
      },
      "notes": {
        "tr": "G20 içinde 2026'da genel devlet bütçe fazlası (+%0,4) veren tek ekonomi. Sert dezenflasyon (%220'den %28,5'e) ve +%2,1 faiz dışı fazla borç/GSYH oranını hızla düşürüyor. (10Y getiri: yeniden yapılandırılmış USD tahvil referansı.)",
        "en": "The only G20 economy running an overall fiscal surplus (+0.4% of GDP) in 2026. Rapid disinflation and a +2.1% primary surplus drive steep deleveraging. (10Y yield reflects restructured USD sovereign benchmark.)"
      },
      "stress": {
        "rollover_3y_pct": 62,
        "rate_shock_100bp_3y": 0.43,
        "fx_shock_20pct": 10.19,
        "score": 96,
        "tier": "high",
        "repricing_12m_pct": 62
      },
      "pm": {
        "investable": true,
        "y10_ccy": "USD",
        "cds_5y_bp": 535,
        "spread_10y_bp": 614,
        "spread_ref": "UST",
        "real_10y_yield": 8.81,
        "real_policy_rate": -0.3,
        "curve_2y_policy_bp": null,
        "twin_bal_gdp": 1.0,
        "reserve_ccy": false,
        "import_cover_mo": 4,
        "res_st_debt_pct": 61,
        "res_st_src": "World Bank WDI (2024)",
        "hh_debt_gdp": 4.7,
        "corp_debt_gdp": 18.7,
        "priv_debt_gdp": 23.4,
        "total_econ_debt_gdp": 108,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 13.9,
        "regime": "reflation",
        "regime_tr": "Reflasyon / Isınma",
        "regime_en": "Reflation / Overheating",
        "asset_bias_tr": "Kısa Vade, Reel Carry & Emtia",
        "asset_bias_en": "Short Duration, Carry & Commodities",
        "next_election_date": "2027-10-24",
        "next_election_tr": "24 Eki 2027 (Başkanlık & Kongre)",
        "next_election_en": "Oct 24, 2027 (Presidential & Congress)",
        "election_risk_tier": "high",
        "policy_risk_tr": "Sıfır bütçe açığı politikası CDS’i sert daralttı; ancak Ekim 2027 seçimleri, sermaye kontrollerinin tam kalkışı ve düşük net rezerv/kısa vadeli borç oranı yüksek beta yaratıyor.",
        "policy_risk_en": "Zero-deficit fiscal shock compressed CDS dramatically; Oct 2027 elections, FX control liberalization & tight net reserves keep beta high.",
        "credibility_score": 83,
        "fiscal_sub": 80,
        "external_sub": 31,
        "monetary_sub": 61,
        "growth_priv_sub": 62,
        "pm_score": 59,
        "tags": [
          "carry",
          "watch"
        ],
        "real_expost_eff": -0.3,
        "real_exante_eff": 8.5,
        "real_expost_headline": -2.2,
        "real_exante_headline": 6.44,
        "real_10y_exante": 8.17,
        "curve": {
          "eff": 31.5,
          "y2": 10.4,
          "y5": 10.85,
          "y10": 11.2,
          "y30": null,
          "s2s10_bp": 80,
          "s10s30_bp": null,
          "y10_med5": 16.5,
          "y10_z10": -0.69,
          "y10_pct10": 28,
          "y10_hist_src": "Ulusal Hazine / 10Y Referans",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Dengeli Vade Primi",
          "term_prem_signal_en": "Balanced Term Premium"
        },
        "pub_debt_2024": 84.6,
        "real_2y_exante": 7.39,
        "real_10y_expost": 7.23,
        "real_10y_lt": 8.81,
        "fiscal_impulse_2025": 1.52,
        "fiscal_impulse_2026": -0.44,
        "mon_chg_2025": -3,
        "mon_chg_2026": 2.5,
        "investor_base": {
          "cb": 28,
          "dom_bank": 24,
          "dom_nonbank": 14,
          "foreign": 34
        },
        "imf_rev": {
          "gr_apr": 4.2,
          "gr_oct": 4.5,
          "fb_apr": 0.1,
          "fb_oct": 0.4,
          "gr_chg": 0.3,
          "fb_chg": 0.3
        },
        "model_cds_bp": 516,
        "cds_diff_bp": 19,
        "cds_signal": "fair",
        "cds_implied_rating": "B−",
        "cds_implied_score": 6,
        "rating_notch_gap": -1,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": 0.7,
          "ca_per_20oil_pp": 0.14,
          "cpi_per_20oil_pp": 0.65,
          "fisc_per_20oil_pp": 0.15,
          "debt_per_10dxy_pp": 5.09,
          "role_tr": "Vaca Muerta Net İhracatçı",
          "role_en": "Vaca Muerta Net Exp."
        },
        "positioning": {
          "foreign_cur_pct": 34,
          "foreign_med10_pct": 36,
          "foreign_min10_pct": 22,
          "foreign_max10_pct": 48,
          "diff_vs_med10_pp": -2,
          "pos_z10": -0.6,
          "crowd_key": "balanced",
          "crowd_tr": "Dengeli Pozisyon",
          "crowd_en": "Balanced",
          "index_membership": "EMBI %2,4 (Eurobond)",
          "index_tier": "EM Frontier"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 532.2,
        "wall_2027_b": 116.3,
        "wall_2027_gdp_pct": 15.1,
        "wall_3y_b": 258.3,
        "wall_3y_debt_pct": 48.5,
        "wall_10y_b": 500.3,
        "net_supply_2027_b": -6.1,
        "net_supply_2027_gdp_pct": -0.8,
        "gross_borr_2027_b": 116.3,
        "gross_borr_2027_gdp_pct": 15.1,
        "fx_redemption_2027_b": 85.5,
        "fx_share_pct": 73.5,
        "dom_fin_share_pct": 27,
        "ext_fin_share_pct": 73,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 6,4 yıl vade, %62 3 yıllık yenileme oranı ve %73,5 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 6.4-yr avg maturity, 62% 3-yr rollover share, and 73.5% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 30.8,
            "principal_fx_b": 85.5,
            "principal_b": 116.3,
            "interest_b": 10,
            "net_supply_b": -6.1,
            "gross_borrowing_b": 116.3
          },
          {
            "year": 2028,
            "principal_dom_b": 20.3,
            "principal_fx_b": 56.4,
            "principal_b": 76.7,
            "interest_b": 10.3,
            "net_supply_b": -6.2,
            "gross_borrowing_b": 76.7
          },
          {
            "year": 2029,
            "principal_dom_b": 17.3,
            "principal_fx_b": 48,
            "principal_b": 65.3,
            "interest_b": 10.6,
            "net_supply_b": -6.3,
            "gross_borrowing_b": 65.3
          },
          {
            "year": 2030,
            "principal_dom_b": 14.6,
            "principal_fx_b": 40.4,
            "principal_b": 55,
            "interest_b": 10.9,
            "net_supply_b": -6.4,
            "gross_borrowing_b": 55
          },
          {
            "year": 2031,
            "principal_dom_b": 12.2,
            "principal_fx_b": 33.9,
            "principal_b": 46.1,
            "interest_b": 11.2,
            "net_supply_b": -6.5,
            "gross_borrowing_b": 46.1
          },
          {
            "year": 2032,
            "principal_dom_b": 10.3,
            "principal_fx_b": 28.5,
            "principal_b": 38.8,
            "interest_b": 11.5,
            "net_supply_b": -6.6,
            "gross_borrowing_b": 38.8
          },
          {
            "year": 2033,
            "principal_dom_b": 8.6,
            "principal_fx_b": 23.9,
            "principal_b": 32.5,
            "interest_b": 11.8,
            "net_supply_b": -6.8,
            "gross_borrowing_b": 32.5
          },
          {
            "year": 2034,
            "principal_dom_b": 7.2,
            "principal_fx_b": 20.1,
            "principal_b": 27.3,
            "interest_b": 12.1,
            "net_supply_b": -6.9,
            "gross_borrowing_b": 27.3
          },
          {
            "year": 2035,
            "principal_dom_b": 6.1,
            "principal_fx_b": 16.9,
            "principal_b": 23,
            "interest_b": 12.5,
            "net_supply_b": -7,
            "gross_borrowing_b": 23
          },
          {
            "year": 2036,
            "principal_dom_b": 5.1,
            "principal_fx_b": 14.2,
            "principal_b": 19.3,
            "interest_b": 12.8,
            "net_supply_b": -7.1,
            "gross_borrowing_b": 19.3
          }
        ]
      },
      "fx": {
        "code": "ARS",
        "symbol": "AR$",
        "annual_avg": {
          "2019": 48.1628,
          "2020": 70.364,
          "2021": 95.1615,
          "2022": 130.8089,
          "2023": 295.2123,
          "2024": 916.2543,
          "2025": 1244.2597,
          "2026": 1461.5522,
          "2027": 1619.0835
        },
        "ytd_avg": 1451.0166,
        "ytd_window": "2026-01..2026-10",
        "spot": 1619.0835,
        "spot_date": "2026-12-04",
        "spot_source": "BIS"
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
        "gdp_usd_b": 489.08,
        "gdp_growth": 1,
        "cpi": 5.4,
        "core_cpi": 4.3,
        "unemp": 33.2,
        "policy_rate": 7.25,
        "y10": 8.66,
        "y2": 7.9,
        "fiscal_bal": -4.38,
        "primary_bal": 1.05,
        "rev_gdp": 28.76,
        "exp_gdp": 33.13,
        "debt_gdp": 78.04,
        "interest_rev": 19.4,
        "net_interest_rev": 19.1,
        "gross_interest_gdp": 5.6,
        "ca_gdp": -0.7,
        "reserves_b": 76,
        "reer": 111.19,
        "cli": 99.5,
        "cli_mom": 0.1,
        "pmi": 49.7,
        "ind_prod": 0.6,
        "bci": 99.2,
        "cci": 98.4,
        "credit_gap": -2.2,
        "ppp_world_share": 0.48,
        "net_debt_gdp": 76,
        "capb_gdp": 1.12,
        "capb_2025": -0.1,
        "tax_gdp": 25.8,
        "tax_src": "IMF GFS / SARS National Treasury",
        "gfn_gdp": 11.8,
        "r_eff": 6.96,
        "pb_star": 1.16,
        "fiscal_gap_pp": -0.1,
        "social_gdp": 7,
        "defense_gdp": 0.75,
        "infra_gdp": 3.6,
        "defense_src": "SIPRI 2025/26",
        "defense_usd_b": 3.7,
        "edu_health_gdp": 11.3,
        "rigid_share_pct": 38,
        "productive_share_pct": 45,
        "cpi_period_tr": "StatsSA Kas 2026",
        "cpi_period_en": "StatsSA Nov 2026",
        "effective_rate": 7.25,
        "effective_rate_note_tr": "SARB Repo / ZARONIA",
        "effective_rate_note_en": "SARB Repo / ZARONIA",
        "funding_spread_bp": 0,
        "cpi_exp_12m": 3.9,
        "cpi_exp_src_tr": "SARB / IMF 2027",
        "cpi_exp_src_en": "SARB / IMF 2027",
        "reer_date": "2026-11-01",
        "reer_sid": "RBZABIS",
        "reer_med5": 103.6,
        "reer_med10": 107.88,
        "reer_dev5_pct": 7.3,
        "reer_dev10_pct": 3.1,
        "reer_z10": 0.62,
        "reer_pct10": 68,
        "y5": 8.25,
        "y30": 9.85,
        "lt_cpi_exp": 4.2,
        "lt_cpi_src": "SARB / IMF 5Y",
        "g_nom": 5.4,
        "r_eff_minus_g": 1.56,
        "r_10y_minus_g": 3.3,
        "gfn_is_est": true,
        "capb_2024": -0.53,
        "r_eff_gross": 7.18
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
          "local_tr": "National Treasury FY25-26: Gelir aşımıyla ana açık hedeften R12,4 mr iyi; konsolide −%4,5",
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
          "note_tr": "Faiz dışı fazla (+%1,0) büyüse de vergi gelirlerinin %19,2'si borç faizine gidiyor. FY26-27 konsolide açığı −%4,0–4,2 patikasında; kredi notunda pozitif ivme (S&P BB+).",
          "note_en": "Despite a growing +1.0% primary surplus, debt service absorbs 19.2% of revenue. FY26-27 consolidated deficit narrows toward -4.0–4.2%, supporting positive sovereign rating momentum.",
          "primary_url": "https://www.treasury.gov.za/",
          "med5_pct": 57.2,
          "dev_vs_med5_pp": 3.2,
          "linear_bias_pp": -1.1,
          "implied_fy_bal_gdp": -4.29,
          "seasonality_note_tr": "Güney Afrika 7A (Nis–Eki) medyanı %57,2; %60,4 gerçekleşme Eskom/faiz kaynaklı hafif yukarı sapma gösteriyor.",
          "seasonality_note_en": "South Africa 7M median is 57.2%; 60.4% pace reflects modest Eskom & debt-service drift.",
          "rev_local_b": 1020,
          "exp_local_b": 1240,
          "bal_local_b": -218,
          "window": [
            "2026-04",
            "2026-10"
          ]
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
        "last_move_tr": "Kas 2026: 4–3 oyla %7,25 sabit (SARB)",
        "last_move_en": "Nov 2026: Held at 7.25% in 4–3 split vote"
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
          389.25,
          337.88,
          419.88,
          407.43,
          381.33,
          401.08,
          427.14,
          489.08,
          517.58
        ],
        "gdp_growth": [
          0.3,
          -6.2,
          4.9,
          2.1,
          0.8,
          0.5,
          1.1,
          1.0,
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
          68.93,
          68.82,
          70.71,
          73.22,
          75.96,
          78.44,
          78.04,
          78.13
        ],
        "fiscal_bal": [
          -5.07,
          -9.62,
          -5.54,
          -4.25,
          -5.6,
          -5.67,
          -5.57,
          -4.38,
          -3.85
        ],
        "policy_rate": [
          6.5,
          3.5,
          3.75,
          7,
          8.25,
          7.75,
          6.75,
          7.25,
          7.5
        ],
        "ca_gdp": [
          -2.6,
          2.0,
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
          26.32,
          24.99,
          27.11,
          27.64,
          26.91,
          27.3,
          28.55,
          28.76,
          28.78
        ],
        "exp_gdp": [
          31.39,
          34.62,
          32.65,
          31.89,
          32.51,
          32.97,
          34.12,
          33.13,
          32.63
        ],
        "primary_bal": [
          -1.51,
          -5.54,
          -1.33,
          0.25,
          -0.69,
          -0.5,
          -0.16,
          1.05,
          1.46
        ],
        "interest_gdp": [
          3.56,
          4.08,
          4.21,
          4.5,
          4.91,
          5.17,
          5.41,
          5.43,
          5.31
        ],
        "gross_interest_gdp": [
          3.7,
          4.2,
          4.3,
          4.7,
          5,
          5.3,
          5.5,
          5.6,
          5.5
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
        "score": 37,
        "tier": "moderate",
        "repricing_12m_pct": 19
      },
      "pm": {
        "investable": true,
        "y10_ccy": "ZAR",
        "cds_5y_bp": 140,
        "spread_10y_bp": 360,
        "spread_ref": "UST",
        "real_10y_yield": 4.28,
        "real_policy_rate": 1.76,
        "curve_2y_policy_bp": 65,
        "twin_bal_gdp": -5.1,
        "reserve_ccy": false,
        "import_cover_mo": 6.2,
        "res_st_debt_pct": 140,
        "res_st_src": "World Bank WDI (2024)",
        "hh_debt_gdp": 33.7,
        "corp_debt_gdp": 33.1,
        "priv_debt_gdp": 66.8,
        "total_econ_debt_gdp": 142.8,
        "credit_period": "2024-Q4 (BIS Özel + IMF 2024 Kamu — Eş Dönem)",
        "cpi_target_gap": 0.9,
        "regime": "disinfl_slowdown",
        "regime_tr": "Dezenflasyonist Yavaşlama",
        "regime_en": "Disinflationary Slowdown",
        "asset_bias_tr": "Uzun Vade Tahvil (Duration)",
        "asset_bias_en": "Long-Duration Sovereign Bonds",
        "next_election_date": "2029-05-01",
        "next_election_tr": "May 2029 (Genel Seçim · GNU Koalisyon)",
        "next_election_en": "May 2029 (General Election · GNU)",
        "election_risk_tier": "medium",
        "policy_risk_tr": "Ulusal Birlik Hükümeti (GNU) reformları ve enerji/lojistik iyileşmesi SAGB getirilerini destekledi; ancak koalisyon içi bütçe uzlaşısı ve yüksek faiz/gelir oranı izleniyor.",
        "policy_risk_en": "GNU coalition reforms & grid/logistics progress rallied SAGBs; coalition budget cohesion and high interest-to-revenue remain key watchpoints.",
        "credibility_score": 65,
        "fiscal_sub": 61,
        "external_sub": 37,
        "monetary_sub": 89,
        "growth_priv_sub": 43,
        "pm_score": 58,
        "tags": [
          "carry",
          "duration",
          "watch"
        ],
        "real_expost_eff": 1.76,
        "real_exante_eff": 3.22,
        "real_expost_headline": 1.76,
        "real_exante_headline": 3.22,
        "real_10y_exante": 4.58,
        "curve": {
          "eff": 7.25,
          "y2": 7.9,
          "y5": 8.25,
          "y10": 8.66,
          "y30": 9.85,
          "s2s10_bp": 76,
          "s10s30_bp": 119,
          "y10_med5": 10.7,
          "y10_z10": -1.11,
          "y10_pct10": 18,
          "y10_hist_src": "FRED IRLTLT01ZAM156N",
          "curve_regime": "normal",
          "curve_regime_tr": "Normal Pozitif Eğim",
          "curve_regime_en": "Normal Positive Slope",
          "term_prem_signal_tr": "Yüksek Vade Primi / Uzun Vade Cazip",
          "term_prem_signal_en": "Elevated Term Premium / Long-End Value"
        },
        "pub_debt_2024": 76,
        "real_2y_exante": 3.85,
        "real_10y_expost": 3.09,
        "real_10y_lt": 4.28,
        "fiscal_impulse_2025": -0.43,
        "fiscal_impulse_2026": -1.22,
        "mon_chg_2025": -1,
        "mon_chg_2026": 0.5,
        "investor_base": {
          "cb": 3,
          "dom_bank": 22,
          "dom_nonbank": 50,
          "foreign": 25
        },
        "imf_rev": {
          "gr_apr": 1.4,
          "gr_oct": 1.3,
          "fb_apr": -4.1,
          "fb_oct": -4.4,
          "gr_chg": -0.1,
          "fb_chg": -0.3
        },
        "model_cds_bp": 106,
        "cds_diff_bp": 34,
        "cds_signal": "cheap",
        "cds_implied_rating": "BBB−",
        "cds_implied_score": 12,
        "rating_notch_gap": -1,
        "rating_rv_signal": "fair",
        "macro_shocks": {
          "energy_net_gdp": -2.1,
          "ca_per_20oil_pp": -0.42,
          "cpi_per_20oil_pp": 0.85,
          "fisc_per_20oil_pp": -0.15,
          "debt_per_10dxy_pp": 0.84,
          "role_tr": "Petrol İth. / Altın İhr.",
          "role_en": "Oil Imp. / Gold Exp."
        },
        "positioning": {
          "foreign_cur_pct": 25,
          "foreign_med10_pct": 31,
          "foreign_min10_pct": 23.5,
          "foreign_max10_pct": 42,
          "diff_vs_med10_pp": -6,
          "pos_z10": -1.1,
          "crowd_key": "underowned",
          "crowd_tr": "Tarihsel Dipte (Giriş Alanı)",
          "crowd_en": "Underowned (Inflow Room)",
          "index_membership": "GBI-EM %7,8 · EMBI %2,8",
          "index_tier": "EM Underowned"
        }
      },
      "maturity_wall": {
        "debt_usd_b": 381.4,
        "wall_2027_b": 38.5,
        "wall_2027_gdp_pct": 7.9,
        "wall_3y_b": 106.8,
        "wall_3y_debt_pct": 28,
        "wall_10y_b": 266.5,
        "net_supply_2027_b": 19.1,
        "net_supply_2027_gdp_pct": 3.9,
        "gross_borr_2027_b": 57.6,
        "gross_borr_2027_gdp_pct": 11.8,
        "fx_redemption_2027_b": 4.2,
        "fx_share_pct": 10.8,
        "dom_fin_share_pct": 74.9,
        "ext_fin_share_pct": 25.1,
        "source_type": "oecd_imf_profile",
        "source_tr": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profil Modeli",
        "source_en": "OECD Sovereign Borrowing Outlook 2026 & IMF FM Profile Model",
        "note_tr": "Ortalama 10,6 yıl vade, %28 3 yıllık yenileme oranı ve %10,8 döviz borç payı üzerinden kalibre edilmiş 10 yıllık itfa profili (model).",
        "note_en": "10-year maturity wall calibrated from 10.6-yr avg maturity, 28% 3-yr rollover share, and 10.8% FX debt share (profile model).",
        "schedule": [
          {
            "year": 2027,
            "principal_dom_b": 34.3,
            "principal_fx_b": 4.2,
            "principal_b": 38.5,
            "interest_b": 26.4,
            "net_supply_b": 19.1,
            "gross_borrowing_b": 57.6
          },
          {
            "year": 2028,
            "principal_dom_b": 32.9,
            "principal_fx_b": 4,
            "principal_b": 36.9,
            "interest_b": 27.1,
            "net_supply_b": 19.4,
            "gross_borrowing_b": 56.3
          },
          {
            "year": 2029,
            "principal_dom_b": 28,
            "principal_fx_b": 3.4,
            "principal_b": 31.4,
            "interest_b": 27.9,
            "net_supply_b": 19.7,
            "gross_borrowing_b": 51.1
          },
          {
            "year": 2030,
            "principal_dom_b": 25.8,
            "principal_fx_b": 3.1,
            "principal_b": 28.9,
            "interest_b": 28.7,
            "net_supply_b": 20,
            "gross_borrowing_b": 48.9
          },
          {
            "year": 2031,
            "principal_dom_b": 23.7,
            "principal_fx_b": 2.9,
            "principal_b": 26.6,
            "interest_b": 29.5,
            "net_supply_b": 20.3,
            "gross_borrowing_b": 46.9
          },
          {
            "year": 2032,
            "principal_dom_b": 21.8,
            "principal_fx_b": 2.6,
            "principal_b": 24.4,
            "interest_b": 30.3,
            "net_supply_b": 20.6,
            "gross_borrowing_b": 45
          },
          {
            "year": 2033,
            "principal_dom_b": 20.1,
            "principal_fx_b": 2.4,
            "principal_b": 22.5,
            "interest_b": 31.2,
            "net_supply_b": 21,
            "gross_borrowing_b": 43.5
          },
          {
            "year": 2034,
            "principal_dom_b": 18.5,
            "principal_fx_b": 2.2,
            "principal_b": 20.7,
            "interest_b": 32,
            "net_supply_b": 21.3,
            "gross_borrowing_b": 42
          },
          {
            "year": 2035,
            "principal_dom_b": 17,
            "principal_fx_b": 2.1,
            "principal_b": 19.1,
            "interest_b": 32.9,
            "net_supply_b": 21.6,
            "gross_borrowing_b": 40.7
          },
          {
            "year": 2036,
            "principal_dom_b": 15.6,
            "principal_fx_b": 1.9,
            "principal_b": 17.5,
            "interest_b": 33.8,
            "net_supply_b": 22,
            "gross_borrowing_b": 39.5
          }
        ]
      },
      "fx": {
        "code": "ZAR",
        "symbol": "R",
        "annual_avg": {
          "2019": 14.4535,
          "2020": 16.445,
          "2021": 14.7863,
          "2022": 16.386,
          "2023": 18.4577,
          "2024": 18.3229,
          "2025": 17.8782,
          "2026": 16.4382,
          "2027": 17.8659
        },
        "ytd_avg": 16.4,
        "ytd_window": "2026-04..2026-10",
        "spot": 17.8659,
        "spot_date": "2026-12-22",
        "spot_source": "ECB"
      }
    }
  ],
  "cds_model": {
    "n": 25,
    "r2": 0.885,
    "adj_r2": 0.847,
    "formula_tr": "ln(5Y CDS) = β0 + β1·Borç + β2·Cari + β3·ln(1+TÜFE) + β4·DövizBorç + β5·RezervPara + β6·BütçeDengesi",
    "formula_en": "ln(5Y CDS) = β0 + β1·Debt + β2·CA + β3·ln(1+CPI) + β4·FXDebt + β5·ReserveCcy + β6·FiscalBal",
    "betas": {
      "intercept": 2.65,
      "debt_100": 0.863,
      "ca_10": -0.397,
      "ln_cpi": 0.65,
      "fx_debt_100": 0.993,
      "reserve_ccy": -1.183,
      "fbal_10": -0.037
    },
    "rows": [
      {
        "code": "USA",
        "name": {
          "tr": "ABD",
          "en": "United States"
        },
        "isG20": true,
        "sp": "AA+",
        "market_cds": 33,
        "model_cds": 43,
        "diff_bp": -10,
        "diff_pct": -23.3,
        "signal": "fair"
      },
      {
        "code": "CHN",
        "name": {
          "tr": "Çin",
          "en": "China"
        },
        "isG20": true,
        "sp": "A+",
        "market_cds": 35,
        "model_cds": 42,
        "diff_bp": -7,
        "diff_pct": -16.7,
        "signal": "fair"
      },
      {
        "code": "EUN",
        "name": {
          "tr": "Avrupa Birliği",
          "en": "European Union"
        },
        "isG20": true,
        "sp": "AA+",
        "market_cds": 26,
        "model_cds": 24,
        "diff_bp": 2,
        "diff_pct": 8.3,
        "signal": "fair"
      },
      {
        "code": "DEU",
        "name": {
          "tr": "Almanya",
          "en": "Germany"
        },
        "isG20": true,
        "sp": "AAA",
        "market_cds": 13,
        "model_cds": 15,
        "diff_bp": -2,
        "diff_pct": -13.3,
        "signal": "fair"
      },
      {
        "code": "JPN",
        "name": {
          "tr": "Japonya",
          "en": "Japan"
        },
        "isG20": true,
        "sp": "A+",
        "market_cds": 31,
        "model_cds": 44,
        "diff_bp": -13,
        "diff_pct": -29.5,
        "signal": "fair"
      },
      {
        "code": "IND",
        "name": {
          "tr": "Hindistan",
          "en": "India"
        },
        "isG20": true,
        "sp": "BBB",
        "market_cds": 88,
        "model_cds": 119,
        "diff_bp": -31,
        "diff_pct": -26.1,
        "signal": "rich"
      },
      {
        "code": "GBR",
        "name": {
          "tr": "Birleşik Krallık",
          "en": "United Kingdom"
        },
        "isG20": true,
        "sp": "AA",
        "market_cds": 24,
        "model_cds": 33,
        "diff_bp": -9,
        "diff_pct": -27.3,
        "signal": "fair"
      },
      {
        "code": "FRA",
        "name": {
          "tr": "Fransa",
          "en": "France"
        },
        "isG20": true,
        "sp": "A+",
        "market_cds": 76,
        "model_cds": 32,
        "diff_bp": 44,
        "diff_pct": 137.5,
        "signal": "cheap"
      },
      {
        "code": "ITA",
        "name": {
          "tr": "İtalya",
          "en": "Italy"
        },
        "isG20": true,
        "sp": "BBB+",
        "market_cds": 57,
        "model_cds": 48,
        "diff_bp": 9,
        "diff_pct": 18.8,
        "signal": "fair"
      },
      {
        "code": "CAN",
        "name": {
          "tr": "Kanada",
          "en": "Canada"
        },
        "isG20": true,
        "sp": "AAA",
        "market_cds": 40,
        "model_cds": 27,
        "diff_bp": 13,
        "diff_pct": 48.1,
        "signal": "fair"
      },
      {
        "code": "BRA",
        "name": {
          "tr": "Brezilya",
          "en": "Brazil"
        },
        "isG20": true,
        "sp": "BB",
        "market_cds": 145,
        "model_cds": 121,
        "diff_bp": 24,
        "diff_pct": 19.8,
        "signal": "cheap"
      },
      {
        "code": "KOR",
        "name": {
          "tr": "Güney Kore",
          "en": "South Korea"
        },
        "isG20": true,
        "sp": "AA",
        "market_cds": 23,
        "model_cds": 24,
        "diff_bp": -1,
        "diff_pct": -4.2,
        "signal": "fair"
      },
      {
        "code": "MEX",
        "name": {
          "tr": "Meksika",
          "en": "Mexico"
        },
        "isG20": true,
        "sp": "BBB",
        "market_cds": 100,
        "model_cds": 83,
        "diff_bp": 17,
        "diff_pct": 20.5,
        "signal": "fair"
      },
      {
        "code": "AUS",
        "name": {
          "tr": "Avustralya",
          "en": "Australia"
        },
        "isG20": true,
        "sp": "AAA",
        "market_cds": 16,
        "model_cds": 25,
        "diff_bp": -9,
        "diff_pct": -36,
        "signal": "fair"
      },
      {
        "code": "TUR",
        "name": {
          "tr": "Türkiye",
          "en": "Türkiye"
        },
        "isG20": true,
        "sp": "BB-",
        "market_cds": 282,
        "model_cds": 299,
        "diff_bp": -17,
        "diff_pct": -5.7,
        "signal": "fair"
      },
      {
        "code": "IDN",
        "name": {
          "tr": "Endonezya",
          "en": "Indonesia"
        },
        "isG20": true,
        "sp": "BBB",
        "market_cds": 109,
        "model_cds": 71,
        "diff_bp": 38,
        "diff_pct": 53.5,
        "signal": "cheap"
      },
      {
        "code": "SAU",
        "name": {
          "tr": "Suudi Arabistan",
          "en": "Saudi Arabia"
        },
        "isG20": true,
        "sp": "A",
        "market_cds": 74,
        "model_cds": 65,
        "diff_bp": 9,
        "diff_pct": 13.8,
        "signal": "fair"
      },
      {
        "code": "ARG",
        "name": {
          "tr": "Arjantin",
          "en": "Argentina"
        },
        "isG20": true,
        "sp": "CCC+",
        "market_cds": 535,
        "model_cds": 516,
        "diff_bp": 19,
        "diff_pct": 3.7,
        "signal": "fair"
      },
      {
        "code": "ZAF",
        "name": {
          "tr": "Güney Afrika",
          "en": "South Africa"
        },
        "isG20": true,
        "sp": "BB+",
        "market_cds": 140,
        "model_cds": 106,
        "diff_bp": 34,
        "diff_pct": 32.1,
        "signal": "cheap"
      },
      {
        "code": "POL",
        "name": {
          "tr": "Polonya",
          "en": "Poland"
        },
        "isG20": false,
        "sp": "A−",
        "market_cds": 151,
        "model_cds": 108,
        "diff_bp": 43,
        "diff_pct": 39.8,
        "signal": "cheap"
      },
      {
        "code": "HUN",
        "name": {
          "tr": "Macaristan",
          "en": "Hungary"
        },
        "isG20": false,
        "sp": "BBB−",
        "market_cds": 86,
        "model_cds": 115,
        "diff_bp": -29,
        "diff_pct": -25.2,
        "signal": "rich"
      },
      {
        "code": "COL",
        "name": {
          "tr": "Kolombiya",
          "en": "Colombia"
        },
        "isG20": false,
        "sp": "BB+",
        "market_cds": 149,
        "model_cds": 126,
        "diff_bp": 23,
        "diff_pct": 18.3,
        "signal": "cheap"
      },
      {
        "code": "CHL",
        "name": {
          "tr": "Şili",
          "en": "Chile"
        },
        "isG20": false,
        "sp": "A",
        "market_cds": 67,
        "model_cds": 85,
        "diff_bp": -18,
        "diff_pct": -21.2,
        "signal": "fair"
      },
      {
        "code": "PHL",
        "name": {
          "tr": "Filipinler",
          "en": "Philippines"
        },
        "isG20": false,
        "sp": "BBB+",
        "market_cds": 57,
        "model_cds": 101,
        "diff_bp": -44,
        "diff_pct": -43.6,
        "signal": "rich"
      },
      {
        "code": "EGY",
        "name": {
          "tr": "Mısır",
          "en": "Egypt"
        },
        "isG20": false,
        "sp": "B−",
        "market_cds": 364,
        "model_cds": 380,
        "diff_bp": -16,
        "diff_pct": -4.2,
        "signal": "fair"
      }
    ]
  },
  "em_peers": [
    {
      "code": "POL",
      "name": {
        "tr": "Polonya",
        "en": "Poland"
      },
      "sp": "A−",
      "rating_score": 16,
      "cds_5y_bp": 151,
      "policy_rate": 3.75,
      "effective_rate": 3.75,
      "cpi": 3.4,
      "cpi_exp_12m": 3.8,
      "real_exante": -0.05,
      "real_expost": 0.34,
      "y2": 5.2,
      "y10": 6.04,
      "debt_gdp": 66.6,
      "fiscal_bal": -7.2,
      "ca_gdp": -1.9,
      "twin_bal_gdp": -9.1,
      "gdp_growth": 3.4,
      "fx_debt_pct": 24,
      "import_cover_mo": 6.2,
      "res_st_debt_pct": 240,
      "reer": 121.95,
      "reer_z10": 1.1,
      "reer_dev5_pct": 0,
      "groups": [
        "ceemea",
        "credit"
      ],
      "source": "IMF WEO/FM (Eki 2026) · FRED/BIS REER · WGB CDS",
      "cds_implied_rating": "BBB−",
      "rating_notch_gap": 4,
      "cpi_period": "2026-10"
    },
    {
      "code": "HUN",
      "name": {
        "tr": "Macaristan",
        "en": "Hungary"
      },
      "sp": "BBB−",
      "rating_score": 13,
      "cds_5y_bp": 86,
      "policy_rate": 5.5,
      "effective_rate": 5.5,
      "cpi": 2,
      "cpi_exp_12m": 3.7,
      "real_exante": 1.74,
      "real_expost": 3.43,
      "y2": 5.1,
      "y10": 5.31,
      "debt_gdp": 78.7,
      "fiscal_bal": -7.3,
      "ca_gdp": -0.5,
      "twin_bal_gdp": -7.8,
      "gdp_growth": 1.9,
      "fx_debt_pct": 29,
      "import_cover_mo": 3.8,
      "res_st_debt_pct": 135,
      "reer": 118.08,
      "reer_z10": 1.81,
      "reer_dev5_pct": 7.4,
      "groups": [
        "ceemea",
        "credit"
      ],
      "source": "IMF WEO/FM (Eki 2026) · FRED/BIS REER · WGB CDS",
      "cds_implied_rating": "A−",
      "rating_notch_gap": -2,
      "cpi_period": "2026-10"
    },
    {
      "code": "ROU",
      "name": {
        "tr": "Romanya",
        "en": "Romania"
      },
      "sp": "BBB−",
      "rating_score": 13,
      "cds_5y_bp": null,
      "policy_rate": 6.5,
      "effective_rate": 6.5,
      "cpi": 6.9,
      "cpi_exp_12m": 4.5,
      "real_exante": 1.91,
      "real_expost": -0.37,
      "y2": 6.4,
      "y10": 7.16,
      "debt_gdp": 62.6,
      "fiscal_bal": -6.2,
      "ca_gdp": -7,
      "twin_bal_gdp": -13.2,
      "gdp_growth": -0.5,
      "fx_debt_pct": 52,
      "import_cover_mo": 5.4,
      "res_st_debt_pct": 165,
      "reer": 116.48,
      "reer_z10": 1.35,
      "reer_dev5_pct": 3.3,
      "groups": [
        "ceemea"
      ],
      "source": "IMF WEO/FM (Eki 2026) · FRED/BIS REER · WGB CDS",
      "cds_implied_rating": "NR",
      "rating_notch_gap": null,
      "cpi_period": "2026-10"
    },
    {
      "code": "COL",
      "name": {
        "tr": "Kolombiya",
        "en": "Colombia"
      },
      "sp": "BB+",
      "rating_score": 11,
      "cds_5y_bp": 149,
      "policy_rate": 12.25,
      "effective_rate": 12.25,
      "cpi": 6.3,
      "cpi_exp_12m": 4.1,
      "real_exante": 7.83,
      "real_expost": 5.6,
      "y2": 11.4,
      "y10": 13.19,
      "debt_gdp": 59.5,
      "fiscal_bal": -6.8,
      "ca_gdp": -2.6,
      "twin_bal_gdp": -9.4,
      "gdp_growth": 2.2,
      "fx_debt_pct": 36,
      "import_cover_mo": 9.1,
      "res_st_debt_pct": 290,
      "reer": 145.15,
      "reer_z10": 3.09,
      "reer_dev5_pct": 33,
      "groups": [
        "carry",
        "credit"
      ],
      "source": "IMF WEO/FM (Eki 2026) · FRED/BIS REER · WGB CDS",
      "cds_implied_rating": "BBB−",
      "rating_notch_gap": -1,
      "cpi_period": "2026-10"
    },
    {
      "code": "CHL",
      "name": {
        "tr": "Şili",
        "en": "Chile"
      },
      "sp": "A",
      "rating_score": 17,
      "cds_5y_bp": 67,
      "policy_rate": 4.5,
      "effective_rate": 4.5,
      "cpi": 4.5,
      "cpi_exp_12m": 3.2,
      "real_exante": 1.26,
      "real_expost": 0,
      "y2": 5.3,
      "y10": 6.06,
      "debt_gdp": 42.8,
      "fiscal_bal": -2,
      "ca_gdp": -0.3,
      "twin_bal_gdp": -2.3,
      "gdp_growth": 0.6,
      "fx_debt_pct": 35,
      "import_cover_mo": 5.2,
      "res_st_debt_pct": 148,
      "reer": 96.3,
      "reer_z10": -1.44,
      "reer_dev5_pct": -5,
      "groups": [
        "credit"
      ],
      "source": "IMF WEO/FM (Eki 2026) · FRED/BIS REER · WGB CDS",
      "cds_implied_rating": "A",
      "rating_notch_gap": 1,
      "cpi_period": "2026-10"
    },
    {
      "code": "PHL",
      "name": {
        "tr": "Filipinler",
        "en": "Philippines"
      },
      "sp": "BBB+",
      "rating_score": 15,
      "cds_5y_bp": 57,
      "policy_rate": 5.5,
      "effective_rate": 5.5,
      "cpi": 7.8,
      "cpi_exp_12m": 3,
      "real_exante": 2.43,
      "real_expost": -2.13,
      "y2": 5.75,
      "y10": 6.18,
      "debt_gdp": 60.5,
      "fiscal_bal": -4.2,
      "ca_gdp": -4.8,
      "twin_bal_gdp": -9,
      "gdp_growth": 3.4,
      "fx_debt_pct": 32,
      "import_cover_mo": 7.8,
      "res_st_debt_pct": 410,
      "reer": 95.43,
      "reer_z10": -0.56,
      "reer_dev5_pct": -4.7,
      "groups": [
        "energy_imp"
      ],
      "source": "IMF WEO/FM (Eki 2026) · FRED/BIS REER · WGB CDS",
      "cds_implied_rating": "A+",
      "rating_notch_gap": -2,
      "cpi_period": "2026-10"
    },
    {
      "code": "EGY",
      "name": {
        "tr": "Mısır",
        "en": "Egypt"
      },
      "sp": "B−",
      "rating_score": 6,
      "cds_5y_bp": 364,
      "policy_rate": 21,
      "effective_rate": 21.25,
      "cpi": 16.8,
      "cpi_exp_12m": 13.5,
      "real_exante": 6.83,
      "real_expost": 3.81,
      "y2": 22.8,
      "y10": 21.4,
      "debt_gdp": 84,
      "fiscal_bal": -11.4,
      "ca_gdp": -4.4,
      "twin_bal_gdp": -15.8,
      "gdp_growth": 5.1,
      "fx_debt_pct": 48,
      "import_cover_mo": 5.8,
      "res_st_debt_pct": 112,
      "reer": 100,
      "reer_z10": 0,
      "reer_dev5_pct": 0,
      "groups": [
        "carry",
        "fragile",
        "energy_imp"
      ],
      "source": "IMF WEO/FM (Eki 2026) · FRED/BIS REER · WGB CDS",
      "cds_implied_rating": "B",
      "rating_notch_gap": -1
    }
  ],
  "cds_implied": {
    "scale_note_tr": "Pozitif kademe (+): Piyasa CDS'i resmî kredi notundan daha düşük not fiyatlıyor (Primli / Ucuz). Negatif kademe (−): Piyasa resmî nottan daha sıkı/iyi not fiyatlıyor (Pahalı / Sıkı).",
    "scale_note_en": "Positive notches (+): Market CDS implies a lower rating than official S&P (Wide / Cheap). Negative notches (−): Market trades tighter than official rating (Tight / Rich).",
    "rows": [
      {
        "code": "POL",
        "name": {
          "tr": "Polonya",
          "en": "Poland"
        },
        "isG20": false,
        "official_sp": "A−",
        "official_moodys": "—",
        "official_score": 16,
        "cds_5y_bp": 151,
        "implied_rating": "BBB−",
        "implied_score": 12,
        "notch_gap": 4,
        "signal": "cheap"
      },
      {
        "code": "CAN",
        "name": {
          "tr": "Kanada",
          "en": "Canada"
        },
        "isG20": true,
        "official_sp": "AAA",
        "official_moodys": "Aaa",
        "official_score": 21,
        "cds_5y_bp": 40,
        "implied_rating": "AA−",
        "implied_score": 18,
        "notch_gap": 3,
        "signal": "cheap"
      },
      {
        "code": "FRA",
        "name": {
          "tr": "Fransa",
          "en": "France"
        },
        "isG20": true,
        "official_sp": "A+",
        "official_moodys": "Aa3",
        "official_score": 17,
        "cds_5y_bp": 76,
        "implied_rating": "A−",
        "implied_score": 15,
        "notch_gap": 2,
        "signal": "cheap"
      },
      {
        "code": "SAU",
        "name": {
          "tr": "Suudi Arabistan",
          "en": "Saudi Arabia"
        },
        "isG20": true,
        "official_sp": "A",
        "official_moodys": "A1",
        "official_score": 17,
        "cds_5y_bp": 74,
        "implied_rating": "A",
        "implied_score": 16,
        "notch_gap": 1,
        "signal": "fair"
      },
      {
        "code": "CHL",
        "name": {
          "tr": "Şili",
          "en": "Chile"
        },
        "isG20": false,
        "official_sp": "A",
        "official_moodys": "—",
        "official_score": 17,
        "cds_5y_bp": 67,
        "implied_rating": "A",
        "implied_score": 16,
        "notch_gap": 1,
        "signal": "fair"
      },
      {
        "code": "USA",
        "name": {
          "tr": "ABD",
          "en": "United States"
        },
        "isG20": true,
        "official_sp": "AA+",
        "official_moodys": "Aa1",
        "official_score": 20,
        "cds_5y_bp": 33,
        "implied_rating": "AA",
        "implied_score": 19,
        "notch_gap": 1,
        "signal": "fair"
      },
      {
        "code": "EUN",
        "name": {
          "tr": "Avrupa Birliği",
          "en": "European Union"
        },
        "isG20": true,
        "official_sp": "AA+",
        "official_moodys": "Aaa",
        "official_score": 21,
        "cds_5y_bp": 26,
        "implied_rating": "AA+",
        "implied_score": 20,
        "notch_gap": 1,
        "signal": "fair"
      },
      {
        "code": "TUR",
        "name": {
          "tr": "Türkiye",
          "en": "Türkiye"
        },
        "isG20": true,
        "official_sp": "BB-",
        "official_moodys": "Ba3",
        "official_score": 9,
        "cds_5y_bp": 282,
        "implied_rating": "BB−",
        "implied_score": 9,
        "notch_gap": 0,
        "signal": "fair"
      },
      {
        "code": "AUS",
        "name": {
          "tr": "Avustralya",
          "en": "Australia"
        },
        "isG20": true,
        "official_sp": "AAA",
        "official_moodys": "Aaa",
        "official_score": 21,
        "cds_5y_bp": 16,
        "implied_rating": "AAA",
        "implied_score": 21,
        "notch_gap": 0,
        "signal": "fair"
      },
      {
        "code": "DEU",
        "name": {
          "tr": "Almanya",
          "en": "Germany"
        },
        "isG20": true,
        "official_sp": "AAA",
        "official_moodys": "Aaa",
        "official_score": 21,
        "cds_5y_bp": 13,
        "implied_rating": "AAA",
        "implied_score": 21,
        "notch_gap": 0,
        "signal": "fair"
      },
      {
        "code": "ARG",
        "name": {
          "tr": "Arjantin",
          "en": "Argentina"
        },
        "isG20": true,
        "official_sp": "CCC+",
        "official_moodys": "Caa3",
        "official_score": 5,
        "cds_5y_bp": 535,
        "implied_rating": "B−",
        "implied_score": 6,
        "notch_gap": -1,
        "signal": "fair"
      },
      {
        "code": "EGY",
        "name": {
          "tr": "Mısır",
          "en": "Egypt"
        },
        "isG20": false,
        "official_sp": "B−",
        "official_moodys": "—",
        "official_score": 6,
        "cds_5y_bp": 364,
        "implied_rating": "B",
        "implied_score": 7,
        "notch_gap": -1,
        "signal": "fair"
      },
      {
        "code": "COL",
        "name": {
          "tr": "Kolombiya",
          "en": "Colombia"
        },
        "isG20": false,
        "official_sp": "BB+",
        "official_moodys": "—",
        "official_score": 11,
        "cds_5y_bp": 149,
        "implied_rating": "BBB−",
        "implied_score": 12,
        "notch_gap": -1,
        "signal": "fair"
      },
      {
        "code": "ZAF",
        "name": {
          "tr": "Güney Afrika",
          "en": "South Africa"
        },
        "isG20": true,
        "official_sp": "BB+",
        "official_moodys": "Ba2",
        "official_score": 11,
        "cds_5y_bp": 140,
        "implied_rating": "BBB−",
        "implied_score": 12,
        "notch_gap": -1,
        "signal": "fair"
      },
      {
        "code": "IDN",
        "name": {
          "tr": "Endonezya",
          "en": "Indonesia"
        },
        "isG20": true,
        "official_sp": "BBB",
        "official_moodys": "Baa2",
        "official_score": 13,
        "cds_5y_bp": 109,
        "implied_rating": "BBB+",
        "implied_score": 14,
        "notch_gap": -1,
        "signal": "fair"
      },
      {
        "code": "MEX",
        "name": {
          "tr": "Meksika",
          "en": "Mexico"
        },
        "isG20": true,
        "official_sp": "BBB",
        "official_moodys": "Baa2",
        "official_score": 13,
        "cds_5y_bp": 100,
        "implied_rating": "BBB+",
        "implied_score": 14,
        "notch_gap": -1,
        "signal": "fair"
      },
      {
        "code": "GBR",
        "name": {
          "tr": "Birleşik Krallık",
          "en": "United Kingdom"
        },
        "isG20": true,
        "official_sp": "AA",
        "official_moodys": "Aa3",
        "official_score": 19,
        "cds_5y_bp": 24,
        "implied_rating": "AA+",
        "implied_score": 20,
        "notch_gap": -1,
        "signal": "fair"
      },
      {
        "code": "KOR",
        "name": {
          "tr": "Güney Kore",
          "en": "South Korea"
        },
        "isG20": true,
        "official_sp": "AA",
        "official_moodys": "Aa2",
        "official_score": 19,
        "cds_5y_bp": 23,
        "implied_rating": "AA+",
        "implied_score": 20,
        "notch_gap": -1,
        "signal": "fair"
      },
      {
        "code": "BRA",
        "name": {
          "tr": "Brezilya",
          "en": "Brazil"
        },
        "isG20": true,
        "official_sp": "BB",
        "official_moodys": "Ba2",
        "official_score": 10,
        "cds_5y_bp": 145,
        "implied_rating": "BBB−",
        "implied_score": 12,
        "notch_gap": -2,
        "signal": "rich"
      },
      {
        "code": "IND",
        "name": {
          "tr": "Hindistan",
          "en": "India"
        },
        "isG20": true,
        "official_sp": "BBB",
        "official_moodys": "Baa3",
        "official_score": 13,
        "cds_5y_bp": 88,
        "implied_rating": "A−",
        "implied_score": 15,
        "notch_gap": -2,
        "signal": "rich"
      },
      {
        "code": "HUN",
        "name": {
          "tr": "Macaristan",
          "en": "Hungary"
        },
        "isG20": false,
        "official_sp": "BBB−",
        "official_moodys": "—",
        "official_score": 13,
        "cds_5y_bp": 86,
        "implied_rating": "A−",
        "implied_score": 15,
        "notch_gap": -2,
        "signal": "rich"
      },
      {
        "code": "PHL",
        "name": {
          "tr": "Filipinler",
          "en": "Philippines"
        },
        "isG20": false,
        "official_sp": "BBB+",
        "official_moodys": "—",
        "official_score": 15,
        "cds_5y_bp": 57,
        "implied_rating": "A+",
        "implied_score": 17,
        "notch_gap": -2,
        "signal": "rich"
      },
      {
        "code": "CHN",
        "name": {
          "tr": "Çin",
          "en": "China"
        },
        "isG20": true,
        "official_sp": "A+",
        "official_moodys": "A1",
        "official_score": 17,
        "cds_5y_bp": 35,
        "implied_rating": "AA",
        "implied_score": 19,
        "notch_gap": -2,
        "signal": "rich"
      },
      {
        "code": "JPN",
        "name": {
          "tr": "Japonya",
          "en": "Japan"
        },
        "isG20": true,
        "official_sp": "A+",
        "official_moodys": "A1",
        "official_score": 17,
        "cds_5y_bp": 31,
        "implied_rating": "AA",
        "implied_score": 19,
        "notch_gap": -2,
        "signal": "rich"
      },
      {
        "code": "ITA",
        "name": {
          "tr": "İtalya",
          "en": "Italy"
        },
        "isG20": true,
        "official_sp": "BBB+",
        "official_moodys": "Baa2",
        "official_score": 14,
        "cds_5y_bp": 57,
        "implied_rating": "A+",
        "implied_score": 17,
        "notch_gap": -3,
        "signal": "rich"
      }
    ]
  },
  "g4_liquidity": {
    "as_of_tr": "Fed 30 Ara 2026 · ECB 25 Ara 2026 · BoJ Kas 2026 · Brent 29 Ara 2026 · PBoC elle girilir",
    "as_of_en": "Fed Dec 30, 2026 · ECB Dec 25, 2026 · BoJ Nov 2026 · Brent Dec 29, 2026 · PBoC entered by hand",
    "latest": {
      "period": "2026-Q4",
      "date": "2026-12-30",
      "fed": 6.75,
      "ecb": 6.37,
      "boj": 3.88,
      "pboc": 7.62,
      "total": 24.62,
      "brent": 88.1,
      "dxy_broad": 125.4,
      "yoy_usd_t": -0.46,
      "yoy_pct": -1.8
    },
    "peak": {
      "period": "2021-Q4",
      "total": 30.95
    },
    "vs_peak_usd_t": -6.33,
    "vs_peak_pct": -20.5,
    "yoy_by_cb": {
      "fed": 0.11,
      "ecb": -0.86,
      "boj": -0.44,
      "pboc": 0.73
    },
    "regime_tr": "Ilımlı Daralma (ECB & BoJ QT vs PBoC Genişlemesi · Fed Yatay)",
    "regime_en": "Mild Tightening (ECB & BoJ QT vs PBoC Expansion · Fed Flat)",
    "em_signal_tr": "G4 bilançosu 2025 sonuna göre −$0,46 tr (−%1,8) değişti: Fed +$0,11 tr, ECB −$0,86 tr, BoJ −$0,44 tr, PBoC +$0,73 tr. Toplamdaki daralma EM tahvil akımları için hafif olumsuz.",
    "em_signal_en": "G4 balance sheets changed by −$0.46T (−1.8%) versus end-2025: Fed +$0.11T, ECB −$0.86T, BoJ −$0.44T, PBoC +$0.73T. The overall contraction is a mild headwind for EM bond flows.",
    "brent_live": 88.1,
    "dxy_broad_live": 125.4,
    "series": [
      {
        "period": "2019-Q4",
        "date": "2019-12-31",
        "fed": 4.17,
        "ecb": 5.27,
        "boj": 5.27,
        "pboc": 5.33,
        "total": 20.04,
        "brent": 67.8,
        "dxy_broad": 114.7,
        "yoy_usd_t": null,
        "yoy_pct": null
      },
      {
        "period": "2020-Q2",
        "date": "2020-06-30",
        "fed": 7.08,
        "ecb": 7.01,
        "boj": 6.02,
        "pboc": 5.18,
        "total": 25.29,
        "brent": 41.6,
        "dxy_broad": 120.5,
        "yoy_usd_t": null,
        "yoy_pct": null
      },
      {
        "period": "2020-Q4",
        "date": "2020-12-31",
        "fed": 7.36,
        "ecb": 8.58,
        "boj": 6.81,
        "pboc": 5.94,
        "total": 28.69,
        "brent": 51.2,
        "dxy_broad": 111.3,
        "yoy_usd_t": 8.65,
        "yoy_pct": 43.2
      },
      {
        "period": "2021-Q2",
        "date": "2021-06-30",
        "fed": 8.08,
        "ecb": 9.33,
        "boj": 6.46,
        "pboc": 6.03,
        "total": 29.9,
        "brent": 76.9,
        "dxy_broad": 112.6,
        "yoy_usd_t": 4.61,
        "yoy_pct": 18.2
      },
      {
        "period": "2021-Q4",
        "date": "2021-12-31",
        "fed": 8.76,
        "ecb": 9.7,
        "boj": 6.28,
        "pboc": 6.21,
        "total": 30.95,
        "brent": 77.2,
        "dxy_broad": 115.3,
        "yoy_usd_t": 2.26,
        "yoy_pct": 7.9
      },
      {
        "period": "2022-Q2",
        "date": "2022-06-30",
        "fed": 8.91,
        "ecb": 9.25,
        "boj": 5.4,
        "pboc": 5.92,
        "total": 29.48,
        "brent": 119.8,
        "dxy_broad": 121,
        "yoy_usd_t": -0.42,
        "yoy_pct": -1.4
      },
      {
        "period": "2022-Q4",
        "date": "2022-12-31",
        "fed": 8.55,
        "ecb": 8.51,
        "boj": 5.34,
        "pboc": 6,
        "total": 28.4,
        "brent": 82.8,
        "dxy_broad": 121.4,
        "yoy_usd_t": -2.55,
        "yoy_pct": -8.2
      },
      {
        "period": "2023-Q2",
        "date": "2023-06-30",
        "fed": 8.34,
        "ecb": 7.88,
        "boj": 5.07,
        "pboc": 5.7,
        "total": 26.99,
        "brent": 74.5,
        "dxy_broad": 119.4,
        "yoy_usd_t": -2.49,
        "yoy_pct": -8.4
      },
      {
        "period": "2023-Q4",
        "date": "2023-12-31",
        "fed": 7.71,
        "ecb": 7.67,
        "boj": 5.32,
        "pboc": 6.44,
        "total": 27.14,
        "brent": 77.7,
        "dxy_broad": 118.4,
        "yoy_usd_t": -1.26,
        "yoy_pct": -4.4
      },
      {
        "period": "2024-Q2",
        "date": "2024-06-30",
        "fed": 7.23,
        "ecb": 6.99,
        "boj": 4.68,
        "pboc": 5.93,
        "total": 24.83,
        "brent": 87.3,
        "dxy_broad": 124.2,
        "yoy_usd_t": -2.16,
        "yoy_pct": -8
      },
      {
        "period": "2024-Q4",
        "date": "2024-12-31",
        "fed": 6.89,
        "ecb": 6.58,
        "boj": 4.75,
        "pboc": 6.03,
        "total": 24.25,
        "brent": 74.6,
        "dxy_broad": 129.3,
        "yoy_usd_t": -2.89,
        "yoy_pct": -10.6
      },
      {
        "period": "2025-Q2",
        "date": "2025-06-30",
        "fed": 6.66,
        "ecb": 7.34,
        "boj": 4.98,
        "pboc": 6.37,
        "total": 25.35,
        "brent": 68.2,
        "dxy_broad": 119.4,
        "yoy_usd_t": 0.52,
        "yoy_pct": 2.1
      },
      {
        "period": "2025-Q4",
        "date": "2025-12-31",
        "fed": 6.64,
        "ecb": 7.23,
        "boj": 4.32,
        "pboc": 6.89,
        "total": 25.08,
        "brent": 61.4,
        "dxy_broad": 119.7,
        "yoy_usd_t": 0.83,
        "yoy_pct": 3.4
      },
      {
        "period": "2026-Q2",
        "date": "2026-06-30",
        "fed": 6.74,
        "ecb": 6.98,
        "boj": 3.93,
        "pboc": 7.4,
        "total": 25.05,
        "brent": 70.5,
        "dxy_broad": 120.9,
        "yoy_usd_t": -0.3,
        "yoy_pct": -1.2
      },
      {
        "period": "2026-Q4",
        "date": "2026-12-30",
        "fed": 6.75,
        "ecb": 6.37,
        "boj": 3.88,
        "pboc": 7.62,
        "total": 24.62,
        "brent": 88.1,
        "dxy_broad": 125.4,
        "yoy_usd_t": -0.46,
        "yoy_pct": -1.8
      }
    ]
  },
  "seasonality": {
    "period_tr": "2026 Ocak–Kasım (11 Ay) Gerçekleşme vs 2021–2025 (5 Yıllık) Aynı Ay Medyanı",
    "period_en": "2026 Jan–Nov (11M) Realization vs 2021–2025 (5-Year) Same-Period Median",
    "tur_summary": {
      "gdp_2026_bn": 85346,
      "implied_rev_bn": 16822.9,
      "implied_exp_raw_bn": 20632.6,
      "implied_bal_raw_bn": -3809.7,
      "implied_bal_raw_gdp": -4.46,
      "implied_exp_norm_bn": 19830.9,
      "implied_bal_norm_bn": -3008,
      "implied_bal_norm_gdp": -3.52,
      "ovp_2026_bal_gdp": -3.1,
      "kamu_hesabi_model_bal_gdp": -3.16,
      "months": 11,
      "period_short_tr": "Oca–Kas 26",
      "period_short_en": "11M 2026",
      "linear_pct": 91.7,
      "actual_exp_pct": 91.4,
      "raw_med5_pct": 84.1,
      "norm_med5_pct": 87.5
    },
    "tur_items": [
      {
        "key": "tax",
        "name_tr": "Vergi Gelirleri",
        "name_en": "Tax Revenue",
        "side": "rev",
        "actual_10m_bn": 13117.2,
        "budget_2026_bn": 13833.1,
        "years_21_25": [
          90.4,
          91,
          90.2,
          90.3,
          90.5
        ],
        "med5_pct": 90.4,
        "note_tr": "Kasım 3. geçici kurumlar tahsilatı (426,3 mr TL) ile 11A vergi %94,8'e sıçradı; 5Y medyana göre +4,4p önde.",
        "note_en": "Nov Q3 provisional CIT (TRY 426.3B) lifted 11M tax realization to 94.8% (+4.4pp ahead of 5Y median).",
        "actual_exec_pct": 94.8,
        "linear_pct": 91.7,
        "dev_vs_med5_pp": 4.4,
        "implied_fy_bn": 14510.2,
        "actual_ytd_bn": 13117.2
      },
      {
        "key": "rev",
        "name_tr": "Toplam Bütçe Geliri",
        "name_en": "Total Budget Revenue",
        "side": "rev",
        "actual_10m_bn": 15174.3,
        "budget_2026_bn": 16266.1,
        "years_21_25": [
          90.7,
          91,
          89.5,
          89.9,
          90.2
        ],
        "med5_pct": 90.2,
        "note_tr": "Kasım'da 1.768,2 mr TL rekor tahsilatla 11A gelir 15,17 tr TL (%93,3); mevsimsellik 16,82 tr TL yıl sonu geliri ima ediyor.",
        "note_en": "Record Nov receipts (TRY 1,768.2B) took 11M revenue to TRY 15.17T (93.3%), implying TRY 16.82T full-year revenue.",
        "actual_exec_pct": 93.3,
        "linear_pct": 91.7,
        "dev_vs_med5_pp": 3.1,
        "implied_fy_bn": 16822.9,
        "actual_ytd_bn": 15174.3
      },
      {
        "key": "pers",
        "name_tr": "Personel Giderleri",
        "name_en": "Personnel Expenditure",
        "side": "exp",
        "actual_10m_bn": 4732.9,
        "budget_2026_bn": 4907.3,
        "years_21_25": [
          93.2,
          92.2,
          92.9,
          93.5,
          93.5
        ],
        "med5_pct": 93.2,
        "note_tr": "15 Aralık maaşının yarısı Ocak'a devrettiği için 11A personel medyanı %93,2; 2026 11A %96,4 ile ödenek sınırına dayandı.",
        "note_en": "Half of Dec 15 payroll carries into Jan (5Y 11M median 93.2%); 2026 hit 96.4%, nearing annual allocation.",
        "actual_exec_pct": 96.4,
        "linear_pct": 91.7,
        "dev_vs_med5_pp": 3.2,
        "implied_fy_bn": 5078.2,
        "actual_ytd_bn": 4732.9
      },
      {
        "key": "interest",
        "name_tr": "Faiz Giderleri",
        "name_en": "Interest Expenditure",
        "side": "exp",
        "actual_10m_bn": 2684.8,
        "budget_2026_bn": 2741.7,
        "years_21_25": [
          95,
          94.1,
          93.7,
          94.1,
          94.3
        ],
        "med5_pct": 94.1,
        "note_tr": "Kasım faizi 132,3 mr TL ile sakin kalsa da 11A toplam 2,68 tr TL (%97,9); 5Y medyanın (%94,1) +3,8p üzerinde.",
        "note_en": "Despite a calm Nov (TRY 132.3B), 11M interest reached TRY 2.68T (97.9% of budget), +3.8pp above 5Y median.",
        "actual_exec_pct": 97.9,
        "linear_pct": 91.7,
        "dev_vs_med5_pp": 3.8,
        "implied_fy_bn": 2853.1,
        "actual_ytd_bn": 2684.8
      },
      {
        "key": "curr_tr",
        "name_tr": "Cari Transferler",
        "name_en": "Current Transfers",
        "side": "exp",
        "actual_10m_bn": 6191.7,
        "budget_2026_bn": 6870.8,
        "years_21_25": [
          83.8,
          89.7,
          86.9,
          88.9,
          88.4
        ],
        "med5_pct": 88.4,
        "note_tr": "SGK açık kapatma ve BOTAŞ/EÜAŞ görev zararları Aralık'ta yoğunlaşır; 11A medyan %88,4, gerçekleşme %90,1.",
        "note_en": "Social security & BOTAŞ/EÜAŞ duty-loss transfers surge in Dec; 11M median is 88.4% vs 90.1% actual.",
        "actual_exec_pct": 90.1,
        "linear_pct": 91.7,
        "dev_vs_med5_pp": 1.7,
        "implied_fy_bn": 7004.2,
        "actual_ytd_bn": 6191.7
      },
      {
        "key": "capex",
        "name_tr": "Sermaye Giderleri (Yatırım)",
        "name_en": "Capital Expenditure (Capex)",
        "side": "exp",
        "actual_10m_bn": 1181.4,
        "budget_2026_bn": 1312.3,
        "years_21_25": [
          69.2,
          64.1,
          66.7,
          76.8,
          75
        ],
        "med5_pct": 69.2,
        "note_tr": "En sert mevsimsellik! Müteahhit hakedişleri Aralık'a yığıldığı için 11A medyan sadece %69,2; 2026'da %90,0 ile +20,8p önde.",
        "note_en": "Steepest seasonality: Dec contractor billing keeps 11M median at 69.2%, while 2026 hit 90.0% (+20.8pp).",
        "actual_exec_pct": 90,
        "linear_pct": 91.7,
        "dev_vs_med5_pp": 20.8,
        "implied_fy_bn": 1707.2,
        "actual_ytd_bn": 1181.4
      },
      {
        "key": "exp_tot",
        "name_tr": "Toplam Bütçe Gideri",
        "name_en": "Total Budget Expenditure",
        "side": "exp",
        "actual_10m_bn": 17352,
        "budget_2026_bn": 18978.8,
        "years_21_25": [
          82.2,
          87.3,
          78.8,
          84.1,
          87.7
        ],
        "med5_pct": 84.1,
        "normal_ex_quake_pct": 87.5,
        "note_tr": "Ham 5Y 11A medyanı (2023–24 deprem Aralıkları dahil) %84,1; normal yıllar (2022/2025) %87,5. Düz 11/12 (%91,7) Aralık yükünü gizler!",
        "note_en": "Raw 5Y 11M median (incl. 2023–24 quake Decembers) is 84.1%; normal years (2022/2025) 87.5%. Naive 11/12 (91.7%) hides Dec surge!",
        "actual_exec_pct": 91.4,
        "linear_pct": 91.7,
        "dev_vs_med5_pp": 7.3,
        "implied_fy_bn": 20632.6,
        "actual_ytd_bn": 17352
      }
    ]
  }
};
