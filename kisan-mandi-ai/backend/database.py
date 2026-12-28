from __future__ import annotations

import os
import secrets
import sqlite3
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

DB_PATH = (
    Path("/tmp/kisan_mandi.db")
    if os.environ.get("VERCEL")
    else Path(__file__).resolve().parent / "kisan_mandi.db"
)


def get_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False, timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db() -> None:
    conn = get_connection()
    try:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS crops (
                id TEXT PRIMARY KEY,
                name_en TEXT NOT NULL,
                name_hi TEXT NOT NULL,
                emoji TEXT NOT NULL,
                base_price_qtl REAL NOT NULL,
                perishable INTEGER NOT NULL,
                max_safe_days INTEGER NOT NULL,
                monthly_shrinkage_pct REAL NOT NULL
            );

            CREATE TABLE IF NOT EXISTS mandis (
                id TEXT PRIMARY KEY,
                name_en TEXT NOT NULL,
                name_hi TEXT NOT NULL,
                distance_km REAL NOT NULL,
                mandi_fee_pct REAL NOT NULL,
                commission_pct REAL NOT NULL,
                unloading_per_qtl REAL NOT NULL,
                gate_lanes INTEGER NOT NULL
            );

            CREATE TABLE IF NOT EXISTS mandi_crop_prices (
                mandi_id TEXT NOT NULL,
                crop_id TEXT NOT NULL,
                modal_price_qtl REAL NOT NULL,
                PRIMARY KEY (mandi_id, crop_id),
                FOREIGN KEY (mandi_id) REFERENCES mandis(id),
                FOREIGN KEY (crop_id) REFERENCES crops(id)
            );

            CREATE TABLE IF NOT EXISTS storages (
                id TEXT PRIMARY KEY,
                name_en TEXT NOT NULL,
                name_hi TEXT NOT NULL,
                distance_km REAL NOT NULL,
                rent_per_qtl_month REAL NOT NULL,
                wdra_registered INTEGER NOT NULL
            );

            CREATE TABLE IF NOT EXISTS slot_templates (
                id TEXT PRIMARY KEY,
                label_en TEXT NOT NULL,
                label_hi TEXT NOT NULL,
                start_hour INTEGER NOT NULL,
                end_hour INTEGER NOT NULL,
                default_capacity INTEGER NOT NULL
            );

            CREATE TABLE IF NOT EXISTS slot_baseline_loads (
                mandi_id TEXT NOT NULL,
                day_offset INTEGER NOT NULL,
                slot_id TEXT NOT NULL,
                baseline_booked INTEGER NOT NULL,
                PRIMARY KEY (mandi_id, day_offset, slot_id),
                FOREIGN KEY (mandi_id) REFERENCES mandis(id),
                FOREIGN KEY (slot_id) REFERENCES slot_templates(id)
            );

            CREATE TABLE IF NOT EXISTS bookings (
                booking_id TEXT PRIMARY KEY,
                mandi_id TEXT NOT NULL,
                crop_id TEXT NOT NULL,
                qty_qtl REAL NOT NULL,
                arrival_date TEXT NOT NULL,
                slot_id TEXT NOT NULL,
                farmer_name TEXT NOT NULL,
                phone TEXT NOT NULL,
                vehicle_no TEXT NOT NULL DEFAULT '',
                gate_lane TEXT NOT NULL,
                est_wait_min INTEGER NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (mandi_id) REFERENCES mandis(id),
                FOREIGN KEY (crop_id) REFERENCES crops(id),
                FOREIGN KEY (slot_id) REFERENCES slot_templates(id)
            );
            """
        )

        # Seed only if crops table is empty
        existing = conn.execute("SELECT COUNT(*) AS cnt FROM crops").fetchone()["cnt"]
        if existing == 0:
            crops = [
                ("wheat", "Wheat", "गेहूं", "🌾", 2425.0, 0, 180, 0.5),
                ("potato", "Potato", "आलू", "🥔", 1480.0, 0, 120, 1.5),
                ("onion", "Onion", "प्याज", "🧅", 2150.0, 0, 90, 2.0),
                ("tomato", "Tomato", "टमाटर", "🍅", 1950.0, 1, 14, 5.5),
                ("maize", "Maize", "मक्का", "🌽", 2225.0, 0, 150, 0.8),
            ]
            conn.executemany(
                "INSERT INTO crops VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                crops,
            )

            mandis = [
                ("mushallahpur", "Mushallahpur Bazar Samiti", "मुसल्लहपुर बाजार समिति", 4.0, 1.0, 2.0, 12.0, 4),
                ("patna_city", "Patna City Market Yard", "पटना सिटी मंडी यार्ड", 12.0, 1.0, 2.0, 14.0, 4),
                ("hajipur", "Hajipur Mandi", "हाजीपुर मंडी", 21.0, 0.75, 1.5, 10.0, 5),
                ("bihta", "Bihta Mandi", "बिहटा मंडी", 30.0, 0.75, 1.5, 10.0, 4),
            ]
            conn.executemany(
                "INSERT INTO mandis VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                mandis,
            )

            prices = [
                # Wheat
                ("mushallahpur", "wheat", 2380.0),
                ("patna_city", "wheat", 2410.0),
                ("hajipur", "wheat", 2520.0),
                ("bihta", "wheat", 2475.0),
                # Potato
                ("mushallahpur", "potato", 1420.0),
                ("patna_city", "potato", 1460.0),
                ("hajipur", "potato", 1560.0),
                ("bihta", "potato", 1510.0),
                # Onion
                ("mushallahpur", "onion", 2080.0),
                ("patna_city", "onion", 2140.0),
                ("hajipur", "onion", 2260.0),
                ("bihta", "onion", 2210.0),
                # Tomato
                ("mushallahpur", "tomato", 1880.0),
                ("patna_city", "tomato", 1950.0),
                ("hajipur", "tomato", 2060.0),
                ("bihta", "tomato", 1990.0),
                # Maize
                ("mushallahpur", "maize", 2160.0),
                ("patna_city", "maize", 2210.0),
                ("hajipur", "maize", 2310.0),
                ("bihta", "maize", 2280.0),
            ]
            conn.executemany(
                "INSERT INTO mandi_crop_prices VALUES (?, ?, ?)",
                prices,
            )

            storages = [
                ("shalimar", "Shalimar Cold Storage Anisabad", "शालीमार कोल्ड स्टोरेज अनीसाबाद", 4.0, 60.0, 1),
                ("danapur", "Danapur Agri Godown", "दानापुर एग्री गोदाम", 11.0, 32.0, 1),
                ("vaishali", "Vaishali Cold Chain Hub", "वैशाली कोल्ड चेन हब", 20.0, 58.0, 0),
            ]
            conn.executemany(
                "INSERT INTO storages VALUES (?, ?, ?, ?, ?, ?)",
                storages,
            )

            slot_templates = [
                ("slot_05_08", "5:00 AM – 8:00 AM", "सुबह 5:00 – 8:00", 5, 8, 20),
                ("slot_08_11", "8:00 AM – 11:00 AM", "सुबह 8:00 – 11:00", 8, 11, 24),
                ("slot_11_14", "11:00 AM – 2:00 PM", "दोपहर 11:00 – 2:00", 11, 14, 20),
                ("slot_14_17", "2:00 PM – 5:00 PM", "दोपहर 2:00 – 5:00", 14, 17, 18),
            ]
            conn.executemany(
                "INSERT INTO slot_templates VALUES (?, ?, ?, ?, ?, ?)",
                slot_templates,
            )

            # Baseline loads across mandis & 4 days so peak slots show Glut Risk (>=75%)
            # while quieter slots show Low Crowd (<50%)
            baseline_loads = []
            mandi_profiles = {
                "mushallahpur": {"slot_05_08": 11, "slot_08_11": 20, "slot_11_14": 14, "slot_14_17": 6},
                "patna_city": {"slot_05_08": 13, "slot_08_11": 19, "slot_11_14": 12, "slot_14_17": 7},
                "hajipur": {"slot_05_08": 7, "slot_08_11": 14, "slot_11_14": 9, "slot_14_17": 4},
                "bihta": {"slot_05_08": 5, "slot_08_11": 11, "slot_11_14": 7, "slot_14_17": 3},
            }
            for day_offset in range(4):
                for mandi_id, slots_map in mandi_profiles.items():
                    for slot_id, base_cnt in slots_map.items():
                        adjusted = max(2, base_cnt - day_offset)
                        baseline_loads.append((mandi_id, day_offset, slot_id, adjusted))

            conn.executemany(
                "INSERT INTO slot_baseline_loads VALUES (?, ?, ?, ?)",
                baseline_loads,
            )

        conn.commit()
    finally:
        conn.close()


def _day_offset_for_date(arrival_date: str) -> int:
    try:
        target = date.fromisoformat(arrival_date)
        delta = (target - date.today()).days
        return max(0, min(3, delta))
    except ValueError:
        return 0


def get_all_crops(conn: sqlite3.Connection) -> List[Dict[str, Any]]:
    rows = conn.execute("SELECT * FROM crops ORDER BY rowid").fetchall()
    return [
        {
            "id": r["id"],
            "name_en": r["name_en"],
            "name_hi": r["name_hi"],
            "emoji": r["emoji"],
            "base_price_qtl": r["base_price_qtl"],
            "perishable": bool(r["perishable"]),
            "max_safe_days": r["max_safe_days"],
            "monthly_shrinkage_pct": r["monthly_shrinkage_pct"],
        }
        for r in rows
    ]


def get_all_mandis(conn: sqlite3.Connection) -> List[Dict[str, Any]]:
    rows = conn.execute("SELECT * FROM mandis ORDER BY distance_km ASC").fetchall()
    return [dict(r) for r in rows]


def get_all_storages(conn: sqlite3.Connection) -> List[Dict[str, Any]]:
    rows = conn.execute("SELECT * FROM storages ORDER BY distance_km ASC").fetchall()
    return [
        {
            "id": r["id"],
            "name_en": r["name_en"],
            "name_hi": r["name_hi"],
            "distance_km": r["distance_km"],
            "rent_per_qtl_month": r["rent_per_qtl_month"],
            "wdra_registered": bool(r["wdra_registered"]),
        }
        for r in rows
    ]


def get_upcoming_dates() -> List[Dict[str, Any]]:
    today = date.today()
    labels_en = ["Today", "Tomorrow", "In 2 Days", "In 3 Days"]
    labels_hi = ["आज", "कल", "परसों", "3 दिन बाद"]
    result = []
    for i in range(4):
        d = today + timedelta(days=i)
        formatted = d.strftime("%d %b")
        result.append(
            {
                "date": d.isoformat(),
                "label_en": f"{labels_en[i]} ({formatted})",
                "label_hi": f"{labels_hi[i]} ({formatted})",
                "day_offset": i,
            }
        )
    return result


def get_slots_with_counts(
    conn: sqlite3.Connection, mandi_id: str, arrival_date: str
) -> List[Dict[str, Any]]:
    day_offset = _day_offset_for_date(arrival_date)
    templates = conn.execute("SELECT * FROM slot_templates ORDER BY start_hour ASC").fetchall()
    slots = []
    for tpl in templates:
        base_row = conn.execute(
            """
            SELECT baseline_booked FROM slot_baseline_loads
            WHERE mandi_id = ? AND day_offset = ? AND slot_id = ?
            """,
            (mandi_id, day_offset, tpl["id"]),
        ).fetchone()
        baseline_booked = base_row["baseline_booked"] if base_row else 0

        user_booked = conn.execute(
            """
            SELECT COUNT(*) AS cnt FROM bookings
            WHERE mandi_id = ? AND arrival_date = ? AND slot_id = ?
            """,
            (mandi_id, arrival_date, tpl["id"]),
        ).fetchone()["cnt"]

        capacity = tpl["default_capacity"]
        booked = min(capacity, baseline_booked + user_booked)
        remaining = max(0, capacity - booked)
        slots.append(
            {
                "slot_id": tpl["id"],
                "label_en": tpl["label_en"],
                "label_hi": tpl["label_hi"],
                "booked": booked,
                "capacity": capacity,
                "remaining": remaining,
            }
        )
    return slots


def create_booking_atomic(
    conn: sqlite3.Connection,
    mandi_id: str,
    crop_id: str,
    qty_qtl: float,
    arrival_date: str,
    slot_id: str,
    farmer_name: str,
    phone: str,
    vehicle_no: str,
    est_wait_min: int,
    gate_lanes: int,
) -> Optional[Dict[str, Any]]:
    """Atomically verify remaining capacity and insert booking. Returns None if slot is full."""
    day_offset = _day_offset_for_date(arrival_date)
    conn.execute("BEGIN IMMEDIATE")
    try:
        tpl = conn.execute(
            "SELECT default_capacity FROM slot_templates WHERE id = ?",
            (slot_id,),
        ).fetchone()
        if not tpl:
            conn.rollback()
            raise ValueError("Invalid slot_id")

        base_row = conn.execute(
            """
            SELECT baseline_booked FROM slot_baseline_loads
            WHERE mandi_id = ? AND day_offset = ? AND slot_id = ?
            """,
            (mandi_id, day_offset, slot_id),
        ).fetchone()
        baseline_booked = base_row["baseline_booked"] if base_row else 0

        user_booked = conn.execute(
            """
            SELECT COUNT(*) AS cnt FROM bookings
            WHERE mandi_id = ? AND arrival_date = ? AND slot_id = ?
            """,
            (mandi_id, arrival_date, slot_id),
        ).fetchone()["cnt"]

        capacity = tpl["default_capacity"]
        if baseline_booked + user_booked >= capacity:
            conn.rollback()
            return None

        booking_id = f"KM-{secrets.token_hex(3).upper()}"
        lane_num = ((baseline_booked + user_booked) % max(1, gate_lanes)) + 1
        gate_lane = f"Gate {lane_num}"
        created_at = datetime.now(timezone.utc).isoformat(timespec="seconds")

        conn.execute(
            """
            INSERT INTO bookings (
                booking_id, mandi_id, crop_id, qty_qtl, arrival_date, slot_id,
                farmer_name, phone, vehicle_no, gate_lane, est_wait_min, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                booking_id,
                mandi_id,
                crop_id,
                qty_qtl,
                arrival_date,
                slot_id,
                farmer_name,
                phone,
                vehicle_no,
                gate_lane,
                est_wait_min,
                created_at,
            ),
        )
        conn.commit()
        return get_booking_by_id(conn, booking_id)
    except Exception:
        conn.rollback()
        raise


def get_booking_by_id(conn: sqlite3.Connection, booking_id: str) -> Optional[Dict[str, Any]]:
    row = conn.execute(
        """
        SELECT b.*,
               m.name_en AS mandi_name_en, m.name_hi AS mandi_name_hi,
               c.name_en AS crop_name_en, c.name_hi AS crop_name_hi, c.emoji AS crop_emoji,
               s.label_en AS slot_label_en, s.label_hi AS slot_label_hi
        FROM bookings b
        JOIN mandis m ON b.mandi_id = m.id
        JOIN crops c ON b.crop_id = c.id
        JOIN slot_templates s ON b.slot_id = s.id
        WHERE b.booking_id = ?
        """,
        (booking_id,),
    ).fetchone()
    return dict(row) if row else None


def list_bookings(conn: sqlite3.Connection) -> List[Dict[str, Any]]:
    rows = conn.execute(
        """
        SELECT b.*,
               m.name_en AS mandi_name_en, m.name_hi AS mandi_name_hi,
               c.name_en AS crop_name_en, c.name_hi AS crop_name_hi, c.emoji AS crop_emoji,
               s.label_en AS slot_label_en, s.label_hi AS slot_label_hi
        FROM bookings b
        JOIN mandis m ON b.mandi_id = m.id
        JOIN crops c ON b.crop_id = c.id
        JOIN slot_templates s ON b.slot_id = s.id
        ORDER BY b.created_at DESC
        """
    ).fetchall()
    return [dict(r) for r in rows]


def delete_booking_by_id(conn: sqlite3.Connection, booking_id: str) -> bool:
    cur = conn.execute("DELETE FROM bookings WHERE booking_id = ?", (booking_id,))
    conn.commit()
    return cur.rowcount > 0