"""Generate fictional daily source events, validate, store in SQLite and export dashboard fixture.

Standard library only. No external database, file input or network access.
"""
from pathlib import Path
import argparse, datetime as dt, json, random, sqlite3

BASE = Path(__file__).resolve().parent
SOURCES = [
    ("MD01", "Product catalog", "Master data"),
    ("MD02", "Supplier register", "Master data"),
    ("PU01", "Purchase orders", "Procurement"),
    ("PU02", "Goods received", "Procurement"),
    ("OP01", "Order intake", "Fulfillment"),
    ("OP02", "Dispatch events", "Fulfillment"),
    ("FI01", "Accounts payable", "Finance"),
    ("FI02", "Accounts receivable", "Finance"),
]
START = dt.date(2026, 6, 1)

def generate():
    rand = random.Random(19543)
    rows = []
    for offset in range(30):
        day = (START + dt.timedelta(days=offset)).isoformat()
        for code, source, domain in SOURCES:
            volume = rand.randint(0, 28) if offset % 7 in (5, 6) else rand.randint(42, 225)
            rejected = rand.randint(0, min(volume, 5))
            duration = rand.randint(8, 80)
            if offset in (12, 20, 26) and code in ("PU02", "OP02"):
                rejected = min(volume, rand.randint(12, 22))
                duration = rand.randint(121, 185)
            rows.append((day, code, source, domain, volume, volume-rejected, rejected, duration))
    return rows

def build(db_path, output):
    rows = generate()
    assert len({(r[0],r[1]) for r in rows}) == len(rows)
    assert all(r[4] == r[5]+r[6] and min(r[4:]) >= 0 for r in rows)
    db = sqlite3.connect(db_path)
    try:
        with db:
            db.execute("""CREATE TABLE IF NOT EXISTS source_snapshot (
                snapshot_date TEXT NOT NULL, source_id TEXT NOT NULL, source_name TEXT NOT NULL,
                domain TEXT NOT NULL, received INTEGER NOT NULL CHECK(received >= 0),
                accepted INTEGER NOT NULL CHECK(accepted >= 0),
                rejected INTEGER NOT NULL CHECK(rejected >= 0),
                runtime_seconds INTEGER NOT NULL CHECK(runtime_seconds >= 0),
                PRIMARY KEY(snapshot_date, source_id), CHECK(received = accepted + rejected))""")
            db.executemany("INSERT OR REPLACE INTO source_snapshot VALUES (?,?,?,?,?,?,?,?)", rows)
        db.row_factory = sqlite3.Row
        result = [dict(r) for r in db.execute(
            "SELECT * FROM source_snapshot WHERE snapshot_date BETWEEN ? AND ? ORDER BY snapshot_date, source_id",
            (START.isoformat(), (START + dt.timedelta(days=29)).isoformat()))]
        assert len(result) == 240
    finally:
        db.close()
    # JSON wrapped in a JS constant to support opening index.html without a local server.
    output.write_text("const DEMO_ROWS = " + json.dumps(result, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(f"Validated {len(result)} fictional source snapshots. Wrote {output.name}.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--db", type=Path, default=BASE/"demo.sqlite")
    parser.add_argument("--output", type=Path, default=BASE/"demo-data.js")
    args = parser.parse_args()
    build(args.db, args.output)
