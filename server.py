from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import re
import ssl
import urllib.request


ACROP_URL = "https://acrop.app/mandi"

REAL_SNAPSHOT = [
    {"crop": "Carrot", "price": 4766, "change": 11.3, "direction": "up"},
    {"crop": "French Beans", "price": 7014, "change": 11.2, "direction": "up"},
    {"crop": "Chilly Capsicum", "price": 3397, "change": 10.7, "direction": "up"},
    {"crop": "Jowar", "price": 3351, "change": 10.4, "direction": "up"},
    {"crop": "Marigold", "price": 21656, "change": 9.4, "direction": "up"},
    {"crop": "Methi Seeds", "price": 6557, "change": 8.9, "direction": "down"},
    {"crop": "Orange", "price": 10797, "change": 8.6, "direction": "down"},
    {"crop": "Water Melon", "price": 1342, "change": 8.1, "direction": "up"},
]


class FarmConnectHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.startswith("/api/mandi-prices"):
            if "text/html" in self.headers.get("Accept", ""):
                self.send_response(302)
                self.send_header("Location", "/#buy")
                self.end_headers()
                return

            self.send_json(load_mandi_prices())
            return

        super().do_GET()

    def send_json(self, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def load_mandi_prices():
    try:
        request = urllib.request.Request(
            ACROP_URL,
            headers={"User-Agent": "FarmConnect local prototype"},
        )
        context = ssl._create_unverified_context()
        with urllib.request.urlopen(request, timeout=10, context=context) as response:
            html = response.read().decode("utf-8", errors="ignore")

        records = parse_top_movers(html)
        if records:
            return {
                "status": "live",
                "source": "ACROP mandi page, sourced from Agmarknet/Data.gov.in",
                "sourceUrl": ACROP_URL,
                "updated": parse_updated(html),
                "records": records,
            }
    except Exception as error:
        return {
            "status": "snapshot",
            "source": "ACROP mandi page snapshot captured May 27, 2026",
            "sourceUrl": ACROP_URL,
            "updated": "Snapshot from page visible on May 27, 2026",
            "error": str(error),
            "records": enrich_records(REAL_SNAPSHOT),
        }

    return {
        "status": "snapshot",
        "source": "ACROP mandi page snapshot captured May 27, 2026",
        "sourceUrl": ACROP_URL,
        "updated": "Snapshot from page visible on May 27, 2026",
        "records": enrich_records(REAL_SNAPSHOT),
    }


def parse_top_movers(html):
    html = html.replace("<!-- -->", "")
    card_pattern = re.compile(r'<a class="flex h-full.*?</a>', re.DOTALL)
    records = []

    for card in card_pattern.findall(html):
        crop_match = re.search(r'<p[^>]*>([^<]+)</p>', card)
        price_match = re.search(r"₹\s*([\d,]+)", card)
        change_match = re.search(r"([▲▼])\s*([\d.]+)\s*%", card)

        if not (crop_match and price_match and change_match):
            continue

        crop = crop_match.group(1)
        price = price_match.group(1)
        arrow = change_match.group(1)
        change = change_match.group(2)
        records.append(
            {
                "crop": crop.strip(),
                "price": int(price.replace(",", "")),
                "change": float(change),
                "direction": "up" if arrow == "▲" else "down",
            }
        )

        if len(records) == 8:
            break

    return enrich_records(records)


def enrich_records(records):
    enriched = []
    for record in records:
        item = dict(record)
        item["unit"] = "quintal"
        item["priceLabel"] = f"₹{item['price']:,}/q"
        item["type"] = infer_type(item["crop"])
        item["source"] = "Agmarknet/Data.gov.in via ACROP"
        item["market"] = "India APMC top mover"
        enriched.append(item)
    return enriched


def infer_type(crop):
    crop_lower = crop.lower()
    if any(word in crop_lower for word in ["jowar", "methi seeds"]):
        return "grain"
    if any(word in crop_lower for word in ["orange", "water melon"]):
        return "fruit"
    return "vegetable"


def parse_updated(html):
    match = re.search(r"Updated ([^<]+?) · 4170 APMCs", html)
    if match:
        return f"Updated {match.group(1).strip()}"
    return "Updated daily from Agmarknet"


if __name__ == "__main__":
    server = ThreadingHTTPServer(("localhost", 4173), FarmConnectHandler)
    print("Serving FarmConnect on http://localhost:4173")
    server.serve_forever()
