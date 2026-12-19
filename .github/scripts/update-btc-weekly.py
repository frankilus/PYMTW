#!/usr/bin/env python3
"""Rebuild tools/bitcoin-200-week-moving-average/data/weekly.json.

Free, keyless source: Blockchain.com Charts API "market-price" (daily average USD
price across major exchanges, history from 2010-08-18). Weekly price = the daily
value on each Sunday (00:00 UTC). The newest daily value is kept separately as
"latest" so the page can show a current-week reading.
If the feed lags, bridge recent days with the mean of Coinbase and Kraken
UTC daily opens. Rebuild from the primary history whenever available.
During a download outage, retain validated Sundays and extend using both exchanges.
Exits non-zero (so nothing is committed) if the download looks wrong.
"""
import json, sys, urllib.request, datetime as dt, math, time
from pathlib import Path
URL = "https://api.blockchain.info/charts/market-price?timespan=all&sampled=false&metadata=false&format=json"
OUT = Path(__file__).resolve().parents[2] / "tools/bitcoin-200-week-moving-average/data/weekly.json"
def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "pymtw-btc-200wma-updater (+https://pymtw.com/tools/)"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=22) as response:
                return json.load(response)
        except (OSError, ValueError):
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)

def price(x):
    n = float(x)
    if not math.isfinite(n) or n <= 0:
        raise ValueError("invalid price")
    return n

def opens(rows, column):
    result = {}
    for row in rows:
        if row[0] % 86400:
            raise ValueError("unexpected candle timestamp")
        date = dt.datetime.fromtimestamp(row[0], dt.timezone.utc).date()
        if date in result:
            raise ValueError("duplicate candle")
        result[date] = price(row[column])
    return result

def bridge(day, last, today, *, force=False):
    if last >= today - dt.timedelta(days=0 if force else 1):
        return last
    if (today - last).days > 280:
        sys.exit("primary source has fallen outside the exchange overlap")
    coinbase = opens(fetch("https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=86400"), 3)
    kraken = opens(fetch("https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=1440")["result"]["XXBTZUSD"], 1)
    end = min(max(coinbase), max(kraken), today)
    if force and end <= last:
        sys.exit("exchanges do not extend the saved history")
    while last < end:
        last += dt.timedelta(days=1)
        if last not in coinbase or last not in kraken:
            sys.exit("missing exchange open on " + str(last))
        a, b = coinbase[last], kraken[last]
        if max(a, b) / min(a, b) > 1.02:
            sys.exit("exchange opens disagree by more than 2% on " + str(last))
        day[last] = (a + b) / 2
    return last

FIRST = dt.date(2010, 8, 18)
SUNDAY = dt.date(2010, 8, 22)
DAY = dt.timedelta(days=1)
WEEK = dt.timedelta(days=7)


def saved_history(saved, today):
    if not saved or saved["firstWeek"] != SUNDAY.isoformat():
        sys.exit("no trusted weekly baseline")
    last = dt.date.fromisoformat(saved["updated"])
    weekly = saved["weekly"]
    if (last > today or saved["latest"]["date"] != saved["updated"]
            or len(weekly) != (last - SUNDAY).days // 7 + 1 or len(weekly) < 800):
        sys.exit("invalid saved coverage")
    day = {SUNDAY + i * WEEK: price(v) for i, v in enumerate(weekly)}
    latest = price(saved["latest"]["price"])
    if last in day and day[last] != latest:
        sys.exit("saved Sunday price mismatch")
    day[last] = latest
    primary_end = last
    if "provisionalFrom" in saved:
        primary_end = dt.date.fromisoformat(saved["provisionalFrom"]) - DAY
        if not FIRST <= primary_end < last:
            sys.exit("invalid provisional boundary")
    return day, last, primary_end


def rebuild(today, saved):
    try:
        response = fetch(URL)
    except (OSError, ValueError) as error:
        print(f"::warning::Blockchain.com download failed ({error}). Checking both exchanges against saved history.")
        day, last, primary_end = saved_history(saved, today)
        last = bridge(day, last, today, force=True)
    else:
        day = {}
        for row in response["values"]:
            if row["y"] == 0:
                continue
            date = dt.datetime.fromtimestamp(row["x"], dt.timezone.utc).date()
            if date in day:
                sys.exit("duplicate primary date " + str(date))
            day[date] = price(row["y"])
        if not day or min(day) != FIRST or max(day) > today:
            sys.exit("invalid primary coverage")
        primary_end = max(day)
        if len(day) != (primary_end - FIRST).days + 1:
            sys.exit("missing primary date")
        last = bridge(day, primary_end, today, force=bool(saved and saved["updated"] > primary_end.isoformat()))

    if saved and last.isoformat() < saved["updated"]:
        sys.exit("refusing to move history backwards")
    if (today - last).days > 3:
        sys.exit("stale source data: newest day is %s" % last)
    weekly = [round(day[SUNDAY + i * WEEK], 2) for i in range((last - SUNDAY).days // 7 + 1)]
    if len(weekly) < 800 or min(weekly) <= 0 or round(day[last], 2) <= 0:
        sys.exit("invalid series")
    out = {
        "source": "Blockchain.com Charts API, market-price (daily average USD price across major exchanges)",
        "sourceUrl": "https://www.blockchain.com/explorer/charts/market-price",
        "firstWeek": SUNDAY.isoformat(),
        "weekly": weekly,
        "latest": {"date": last.isoformat(), "price": round(day[last], 2)},
        "updated": last.isoformat(),
    }
    if primary_end < last:
        out["source"] += " with provisional Coinbase and Kraken UTC opens"
        out["provisionalFrom"] = (primary_end + DAY).isoformat()
    return out


if __name__ == "__main__":
    saved = json.loads(OUT.read_text()) if OUT.exists() else None
    out = rebuild(dt.datetime.now(dt.timezone.utc).date(), saved)
    if saved == out:
        print("no change")
    else:
        OUT.write_text(json.dumps(out, separators=(",", ":")) + "\n")
        print("wrote", len(out["weekly"]), "weeks through", out["updated"])
