#!/usr/bin/env python3
"""Rebuild tools/bitcoin-200-week-moving-average/data/weekly.json.

Free, keyless source: Blockchain.com Charts API "market-price" (daily average USD
price across major exchanges, history from 2010-08-18). Weekly price = the daily
value on each Sunday (00:00 UTC). The newest daily value is kept separately as
"latest" so the page can show a current-week reading.
If the feed lags, bridge recent days with the mean of Coinbase and Kraken
UTC daily opens. Rebuild from the primary history on every run.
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

def bridge(day, last, today):
    if last >= today - dt.timedelta(days=1):
        return last
    if (today - last).days > 280:
        sys.exit("primary source has fallen outside the exchange overlap")
    coinbase = opens(fetch("https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=86400"), 3)
    kraken = opens(fetch("https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval=1440")["result"]["XXBTZUSD"], 1)
    end = min(max(coinbase), max(kraken), today)
    while last < end:
        last += dt.timedelta(days=1)
        a, b = coinbase[last], kraken[last]
        if max(a, b) / min(a, b) > 1.02:
            sys.exit("exchange opens disagree by more than 2% on " + str(last))
        day[last] = (a + b) / 2
    return last

vals = fetch(URL)["values"]
day = {dt.datetime.fromtimestamp(v["x"], dt.timezone.utc).date(): price(v["y"]) for v in vals if v["y"] and v["y"] > 0}
days = sorted(day)
first, last = days[0], days[-1]
today = dt.datetime.now(dt.timezone.utc).date()
if last > today: sys.exit("unexpected future price")
primary_end = last
last = bridge(day, last, today)
if OUT.exists() and last.isoformat() < json.loads(OUT.read_text())["updated"]:
    sys.exit("refusing to move history backwards")
if (today - last).days > 3: sys.exit("stale source data: newest day is %s" % last)
if first != dt.date(2010, 8, 18): sys.exit("unexpected first day %s" % first)
d = first
while d <= last:
    if d not in day: sys.exit("missing day %s" % d)
    d += dt.timedelta(days=1)
sunday = first + dt.timedelta(days=(6 - first.weekday()) % 7)
weekly = []
while sunday <= last:
    weekly.append(round(day[sunday], 2)); sunday += dt.timedelta(days=7)
if len(weekly) < 800 or min(weekly) <= 0: sys.exit("too few weeks")
out = {
 "source": "Blockchain.com Charts API, market-price (daily average USD price across major exchanges)",
 "sourceUrl": "https://www.blockchain.com/explorer/charts/market-price",
 "firstWeek": (first + dt.timedelta(days=(6 - first.weekday()) % 7)).isoformat(),
 "weekly": weekly,
 "latest": {"date": last.isoformat(), "price": round(day[last], 2)},
 "updated": last.isoformat(),
}
if primary_end < last:
    out["source"] += " with provisional Coinbase and Kraken UTC opens"
    out["provisionalFrom"] = (primary_end + dt.timedelta(days=1)).isoformat()
new = json.dumps(out, separators=(",", ":")) + "\n"
if OUT.exists() and OUT.read_text() == new: print("no change"); sys.exit(0)
OUT.write_text(new); print("wrote", len(weekly), "weeks through", last)
