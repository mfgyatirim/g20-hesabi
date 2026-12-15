#!/usr/bin/env python3
"""
G20 Makro & Kamu Hesabı — Resmî Açık API Veri Güncelleme Boru Hattı
===================================================================
Sıfır üçüncü parti bağımlılık (yalnızca Python standart kütüphanesi: urllib, json).
"""

from __future__ import annotations

import datetime as dt
import json
import math
import pathlib
import sys
import urllib.error
import urllib.request
from typing import Any

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
JSON_PATH = DATA_DIR / "g20_data.json"
JS_PATH = DATA_DIR / "g20_data.js"

IMF_CODE_MAP = {
    "USA": "USA", "CHN": "CHN", "EUN": "EURO", "DEU": "DEU", "JPN": "JPN",
    "IND": "IND", "GBR": "GBR", "FRA": "FRA", "ITA": "ITA", "CAN": "CAN",
    "BRA": "BRA", "KOR": "KOR", "MEX": "MEX", "AUS": "AUS", "RUS": "RUS",
    "TUR": "TUR", "IDN": "IDN", "SAU": "SAU", "ARG": "ARG", "ZAF": "ZAF",
}

WB_CODE_MAP = {**IMF_CODE_MAP, "EUN": "EUU"}

# AB satırında nominal GSYH AB-27 toplamıdır (IMF WEO "EU"). Fiscal Monitor göstergeleri
# DataMapper'da AB-27 için yok; bu yüzden oranlar Euro Bölgesi ("EURO") kodunda kalır.
IMF_CODE_OVERRIDES = {"NGDPD": {"EUN": "EU"}, "PPPSH": {"EUN": "EU"}}

# latest içindeki bu alanlar ulusal istatistik kurumlarının aylık verisidir. IMF yıllık
# ortalaması yalnızca series dizisine yazılır, latest değerinin üstüne yazılmaz.
LATEST_NATIONAL_FIELDS = {"cpi"}

IMF_INDICATORS = {
    "NGDPD": "gdp_usd_b",
    "NGDP_RPCH": "gdp_growth",
    "PCPIPCH": "cpi",
    "LUR": "unemp",
    "GGR_G01_GDP_PT": "rev_gdp",
    "G_X_G01_GDP_PT": "exp_gdp",
    "GGXCNL_G01_GDP_PT": "fiscal_bal",
    "GGXONLB_G01_GDP_PT": "primary_bal",
    "G_XWDG_G01_GDP_PT": "debt_gdp",
    "GGXWDN_G01_GDP_PT": "net_debt_gdp",
    "GGCBP_G01_PGDP_PT": "capb_gdp",
    "BCA_NGDPD": "ca_gdp",
    "PPPSH": "ppp_world_share",
}

# Bunlardan biri değişince türetilmiş faiz/borç oranları yeniden hesaplanır.
FISCAL_IDENTITY_FIELDS = ("fiscal_bal", "primary_bal", "debt_gdp", "rev_gdp")

TIMEOUT_SEC = 20


def fetch_json(url: str) -> dict[str, Any] | list[Any] | None:
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "G20-Makro-Kamu-Hesabi/1.0 (+https://github.com)"},
    )
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT_SEC) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        print(f"  [UYARI] {url} okunamadı: {exc}", file=sys.stderr)
        return None


def load_existing_dataset() -> dict[str, Any]:
    if JSON_PATH.exists():
        return json.loads(JSON_PATH.read_text(encoding="utf-8"))
    if JS_PATH.exists():
        raw = JS_PATH.read_text(encoding="utf-8")
        marker = "window.G20_DATA ="
        idx = raw.find(marker)
        if idx != -1:
            payload = raw[idx + len(marker):].strip().rstrip(";").strip()
            return json.loads(payload)
    raise FileNotFoundError("Mevcut g20_data.json veya g20_data.js bulunamadı.")


def recompute_fiscal_identities(c: dict[str, Any]) -> None:
    """Keep IMF net interest_gdp = primary_bal - fiscal_bal and resync gross interest ratios."""
    series = c.get("series", {})
    pb = series.get("primary_bal", [])
    fb = series.get("fiscal_bal", [])
    if len(pb) == len(fb) and "interest_gdp" in series:
        series["interest_gdp"] = [round(pb[i] - fb[i], 2) for i in range(len(pb))]

    latest = c.get("latest", {})
    debt = latest.get("debt_gdp")
    g_nom = latest.get("g_nom")
    # Recompute net r_eff if 2026 interest_gdp changed
    ig = series.get("interest_gdp", [])
    if len(ig) >= 8 and isinstance(debt, (int, float)) and debt > 0:
        r_eff = round(ig[7] / debt * 100, 2)
        latest["r_eff"] = r_eff
        if isinstance(g_nom, (int, float)):
            latest["r_eff_minus_g"] = round(r_eff - g_nom, 2)
            latest["pb_star"] = round(debt * ((r_eff - g_nom) / 100.0) / (1.0 + g_nom / 100.0), 2)
    # Keep gross r_eff_gross synced if debt_gdp changed while preserving gross_interest_gdp
    gi = latest.get("gross_interest_gdp")
    if isinstance(gi, (int, float)) and isinstance(debt, (int, float)) and debt > 0:
        latest["r_eff_gross"] = round(gi / debt * 100, 2)
    # interest_rev her ülkede genel devlet kapsamıdır: brüt faiz / toplam gelir
    rev = latest.get("rev_gdp")
    if isinstance(gi, (int, float)) and isinstance(rev, (int, float)) and rev > 0:
        latest["interest_rev"] = round(gi / rev * 100, 1)
    # Nakit-net borç (IMF MFS/GFS) kullanan ülkelerde brüt borç değişince net borcu senkron tut
    if latest.get("net_debt_basis") == "imf_cash_net" and isinstance(debt, (int, float)):
        assets = latest.get("net_debt_assets_gdp")
        if isinstance(assets, (int, float)):
            latest["net_debt_gdp"] = round(debt - assets, 2)


def update_from_imf(data: dict[str, Any]) -> int:
    years = data["meta"]["years"]
    override_codes = {code for m in IMF_CODE_OVERRIDES.values() for code in m.values()}
    imf_codes = "/".join(sorted(set(IMF_CODE_MAP.values()) | override_codes))
    updated_points = 0
    touched_fiscal: set[str] = set()

    for imf_id, local_key in IMF_INDICATORS.items():
        url = f"https://www.imf.org/external/datamapper/api/v1/{imf_id}/{imf_codes}"
        print(f"[IMF] Çekiliyor: {imf_id} -> {local_key}")
        payload = fetch_json(url)
        if not isinstance(payload, dict):
            continue
        values_by_country = payload.get("values", {}).get(imf_id, {})
        for c in data["countries"]:
            imf_code = IMF_CODE_OVERRIDES.get(imf_id, {}).get(c["code"], IMF_CODE_MAP[c["code"]])
            series_map = values_by_country.get(imf_code, {})
            if not series_map:
                continue
            if local_key in c["series"]:
                old_arr = c["series"][local_key]
                new_arr = []
                for idx, yr in enumerate(years):
                    v = series_map.get(str(yr))
                    if isinstance(v, (int, float)):
                        rv = round(float(v), 2)
                        new_arr.append(rv)
                        if rv != old_arr[idx]:
                            updated_points += 1
                            if local_key in FISCAL_IDENTITY_FIELDS:
                                touched_fiscal.add(c["code"])
                    else:
                        new_arr.append(old_arr[idx])
                c["series"][local_key] = new_arr
            if local_key in LATEST_NATIONAL_FIELDS:
                continue
            latest_val = series_map.get("2026")
            if latest_val is None:
                latest_val = series_map.get("2025")
            if isinstance(latest_val, (int, float)) and local_key in c["latest"]:
                rl = round(float(latest_val), 2)
                if rl != c["latest"][local_key]:
                    c["latest"][local_key] = rl
                    updated_points += 1
                    if local_key in FISCAL_IDENTITY_FIELDS:
                        touched_fiscal.add(c["code"])

    if touched_fiscal:
        for c in data["countries"]:
            if c["code"] in touched_fiscal:
                recompute_fiscal_identities(c)
    # İkiz açık, bütçe dengesi veya cari denge değişince yeniden hesaplanır (derive_g20.mjs ile aynı formül)
    for c in data["countries"]:
        latest, pm = c["latest"], c.get("pm", {})
        if "twin_bal_gdp" in pm:
            pm["twin_bal_gdp"] = math.floor((latest["fiscal_bal"] + latest["ca_gdp"]) * 10 + 0.5 + 1e-9) / 10
    return updated_points


def update_from_world_bank(data: dict[str, Any]) -> int:
    wb_codes = ";".join(sorted(set(WB_CODE_MAP.values())))
    updated = 0
    for wb_ind, target_field, divisor in [
        ("SP.POP.TOTL", "pop_m", 1e6),
        ("FI.RES.TOTL.CD", "reserves_b", 1e9),
    ]:
        url = f"https://api.worldbank.org/v2/country/{wb_codes}/indicator/{wb_ind}?format=json&mrv=2&per_page=100"
        print(f"[WB] Çekiliyor: {wb_ind} -> {target_field}")
        payload = fetch_json(url)
        if not isinstance(payload, list) or len(payload) < 2 or not isinstance(payload[1], list):
            continue
        latest_by_iso: dict[str, float] = {}
        for row in payload[1]:
            iso = row.get("countryiso3code")
            val = row.get("value")
            if iso and isinstance(val, (int, float)) and iso not in latest_by_iso:
                latest_by_iso[iso] = round(float(val) / divisor, 1)
        for c in data["countries"]:
            wb_iso = WB_CODE_MAP[c["code"]]
            if wb_iso in latest_by_iso:
                nv = latest_by_iso[wb_iso]
                if target_field == "pop_m":
                    if nv != c.get("pop_m"):
                        c["pop_m"] = nv
                        updated += 1
                else:
                    # Preserve live weekly/monthly central bank reserve feeds when present
                    if c["latest"].get("reserves_date_en"):
                        continue
                    if nv != c["latest"].get(target_field):
                        c["latest"][target_field] = nv
                        updated += 1
    return updated


def update_from_dbnomics_bis(data: dict[str, Any]) -> int:
    bis_map = {
        "USA": "US", "CHN": "CN", "EUN": "XM", "DEU": "XM", "JPN": "JP",
        "IND": "IN", "GBR": "GB", "FRA": "XM", "ITA": "XM", "CAN": "CA",
        "BRA": "BR", "KOR": "KR", "MEX": "MX", "AUS": "AU", "RUS": "RU",
        "TUR": "TR", "IDN": "ID", "SAU": "SA", "ARG": "AR", "ZAF": "ZA",
    }
    updated = 0
    cache: dict[str, float] = {}
    for code, bis_cc in bis_map.items():
        if bis_cc not in cache:
            url = f"https://api.db.nomics.world/v22/series/BIS/WS_CBPOL/M.{bis_cc}?observations=1&limit=1"
            payload = fetch_json(url)
            if isinstance(payload, dict):
                docs = payload.get("series", {}).get("docs", [])
                if docs:
                    vals = [v for v in docs[0].get("value", []) if isinstance(v, (int, float))]
                    if vals:
                        cache[bis_cc] = round(float(vals[-1]), 2)
        if bis_cc in cache:
            for c in data["countries"]:
                # Only backfill missing policy_rate; live rates are managed by sync_live_g20.mjs
                if c["code"] == code and c["latest"].get("policy_rate") is None:
                    c["latest"]["policy_rate"] = cache[bis_cc]
                    updated += 1
    return updated


def write_outputs(data: dict[str, Any]) -> None:
    # GitHub sunucusu UTC çalışır; gece 00:00–03:00 arasında yanlış gün yazmamak için Türkiye saati
    today = dt.datetime.now(dt.timezone(dt.timedelta(hours=3))).date()
    months_tr = [
        "", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
        "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
    ]
    data["meta"]["updated_at"] = today.isoformat()
    data["meta"]["updated"] = today.isoformat()
    data["meta"]["version"] = f"{today.strftime('%Y.%m.%d')}-v9"
    data["meta"]["updated_label_tr"] = f"{today.day} {months_tr[today.month]} {today.year}"
    data["meta"]["updated_label_en"] = today.strftime("%B %d, %Y")

    json_text = json.dumps(data, ensure_ascii=False, indent=2)
    JSON_PATH.write_text(json_text + "\n", encoding="utf-8")

    js_header = (
        "/* Otomatik üretilmiştir: scripts/fetch_g20_data.py */\n"
        "window.G20_DATA = "
    )
    JS_PATH.write_text(js_header + json_text + ";\n", encoding="utf-8")
    print(f"[TAMAM] Yazıldı: {JSON_PATH.name} ve {JS_PATH.name}")


def main() -> int:
    data = load_existing_dataset()
    imf_n = update_from_imf(data)
    wb_n = update_from_world_bank(data)
    bis_n = update_from_dbnomics_bis(data)
    print(f"Özet -> IMF: {imf_n} nokta | Dünya Bankası: {wb_n} alan | BIS: {bis_n} faiz")
    if imf_n + wb_n + bis_n > 0:
        write_outputs(data)
    else:
        print("[BİLGİ] Yeni değişiklik yok; mevcut veri korundu.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
