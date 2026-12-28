from __future__ import annotations

import os
import secrets
import sqlite3
import threading
import time
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

DATABASE_URL = os.environ.get("DATABASE_URL") or os.environ.get("POSTGRES_URL") or ""
IS_POSTGRES = DATABASE_URL.startswith(("postgres://", "postgresql://"))

DB_PATH = (
    Path("/tmp/kisan_mandi.db")
    if os.environ.get("VERCEL")
    else Path(__file__).resolve().parent / "kisan_mandi.db"
)

_LOCK = threading.Lock()
_SHARED_PG_CONN: Any = None
_INIT_DONE = False

# In-memory TTL cache for static reference tables (crops, mandis, storages, prices)
_REF_TTL_SEC = 300.0
_REF_CACHE: Dict[str, Any] = {"ts": 0.0}


def db_engine_label() -> str:
    return "postgres (neon)" if IS_POSTGRES else "sqlite (local)"


def _ph(sql: str) -> str:
    """Convert SQLite `?` placeholders to Postgres `%s` when using Postgres."""
    return sql.replace("?", "%s") if IS_POSTGRES else sql


def get_connection() -> Any:
    """Return a reusable Postgres connection (or fresh SQLite connection)."""
    global _SHARED_PG_CONN
    if IS_POSTGRES:
        import psycopg
        from psycopg.rows import dict_row

        with _LOCK:
            if _SHARED_PG_CONN is not None:
                is_closed = getattr(_SHARED_PG_CONN, "closed", True)
                is_broken = getattr(_SHARED_PG_CONN, "broken", False)
                if not is_closed and not is_broken:
                    return _SHARED_PG_CONN
                try:
                    _SHARED_PG_CONN.close()
                except Exception:
                    pass
                _SHARED_PG_CONN = None

            _SHARED_PG_CONN = psycopg.connect(
                DATABASE_URL,
                row_factory=dict_row,
                connect_timeout=10,
                prepare_threshold=None,
            )
            return _SHARED_PG_CONN

    conn = sqlite3.connect(DB_PATH, check_same_thread=False, timeout=10.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def release_connection(conn: Any, had_error: bool = False) -> None:
    """Keep warm Postgres connection alive; close SQLite or broken connections."""
    global _SHARED_PG_CONN
    if IS_POSTGRES:
        if conn is None:
            return
        try:
            if had_error or getattr(conn, "broken", False):
                conn.rollback()
            else:
                # End any open read transaction cleanly so locks are never held
                conn.commit()
        except Exception:
            with _LOCK:
                try:
                    conn.close()
                except Exception:
                    pass
                if _SHARED_PG_CONN is conn:
                    _SHARED_PG_CONN = None
        return

    try:
        conn.close()
    except Exception:
        pass


def _exec(conn: Any, sql: str, params: tuple = ()) -> Any:
    query = _ph(sql)
    if IS_POSTGRES:
        cur = conn.cursor()
        cur.execute(query, params)
        return cur
    return conn.execute(query, params)


def _exec_many(conn: Any, sql: str, rows: List[tuple]) -> None:
    query = _ph(sql)
    if IS_POSTGRES:
        with conn.cursor() as cur:
            cur.executemany(query, rows)
    else:
        conn.executemany(query, rows)


def _migrate_bookings_columns(conn: Any) -> None:
    """Ensure Upgrade 1/2 columns exist on pre-existing tables."""
    alters_pg = [
        "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS user_id TEXT;",
        "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'booked';",
        "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS checked_in_at TEXT;",
    ]
    alters_sq = [
        "ALTER TABLE bookings ADD COLUMN user_id TEXT;",
        "ALTER TABLE bookings ADD COLUMN status TEXT NOT NULL DEFAULT 'booked';",
        "ALTER TABLE bookings ADD COLUMN checked_in_at TEXT;",
    ]
    if IS_POSTGRES:
        with conn.cursor() as cur:
            for stmt in alters_pg:
                cur.execute(stmt)
    else:
        existing_cols = {
            r["name"] for r in conn.execute("PRAGMA table_info(bookings)").fetchall()
        }
        for stmt, col in zip(alters_sq, ("user_id", "status", "checked_in_at")):
            if col not in existing_cols:
                conn.execute(stmt)


def init_db() -> None:
    global _INIT_DONE
    if _INIT_DONE:
        return

    conn = get_connection()
    had_error = False
    try:
        # Fast-path: if Postgres tables are already created and seeded, skip all DDL
        if IS_POSTGRES:
            try:
                cnt = _exec(conn, "SELECT COUNT(*) AS cnt FROM crops").fetchone()["cnt"]
                if cnt > 0:
                    _INIT_DONE = True
                    return
            except Exception:
                conn.rollback()

        ddl_statements = [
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
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS mandis (
                id TEXT PRIMARY KEY,
                name_en TEXT NOT NULL,
                name_hi TEXT NOT NULL,
                distance_km REAL NOT NULL,
                mandi_fee_pct REAL NOT NULL,
                commission_pct REAL NOT NULL,
                unloading_per_qtl REAL NOT NULL,
                gate_lanes INTEGER NOT NULL
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS mandi_crop_prices (
                mandi_id TEXT NOT NULL,
                crop_id TEXT NOT NULL,
                modal_price_qtl REAL NOT NULL,
                PRIMARY KEY (mandi_id, crop_id),
                FOREIGN KEY (mandi_id) REFERENCES mandis(id),
                FOREIGN KEY (crop_id) REFERENCES crops(id)
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS storages (
                id TEXT PRIMARY KEY,
                name_en TEXT NOT NULL,
                name_hi TEXT NOT NULL,
                distance_km REAL NOT NULL,
                rent_per_qtl_month REAL NOT NULL,
                wdra_registered INTEGER NOT NULL
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS slot_templates (
                id TEXT PRIMARY KEY,
                label_en TEXT NOT NULL,
                label_hi TEXT NOT NULL,
                start_hour INTEGER NOT NULL,
                end_hour INTEGER NOT NULL,
                default_capacity INTEGER NOT NULL
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS slot_baseline_loads (
                mandi_id TEXT NOT NULL,
                day_offset INTEGER NOT NULL,
                slot_id TEXT NOT NULL,
                baseline_booked INTEGER NOT NULL,
                PRIMARY KEY (mandi_id, day_offset, slot_id),
                FOREIGN KEY (mandi_id) REFERENCES mandis(id),
                FOREIGN KEY (slot_id) REFERENCES slot_templates(id)
            )
            """,
            """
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
                user_id TEXT,
                status TEXT NOT NULL DEFAULT 'booked',
                checked_in_at TEXT,
                FOREIGN KEY (mandi_id) REFERENCES mandis(id),
                FOREIGN KEY (crop_id) REFERENCES crops(id),
                FOREIGN KEY (slot_id) REFERENCES slot_templates(id)
            )
            """,
        ]

        for stmt in ddl_statements:
            _exec(conn, stmt)

        _migrate_bookings_columns(conn)

        existing = _exec(conn, "SELECT COUNT(*) AS cnt FROM crops").fetchone()["cnt"]
        if existing == 0:
            crops = [
                ("wheat", "Wheat", "गेहूं", "🌾", 2425.0, 0, 180, 0.5),
                ("potato", "Potato", "आलू", "🥔", 1480.0, 0, 120, 1.5),
                ("onion", "Onion", "प्याज", "🧅", 2150.0, 0, 90, 2.0),
                ("tomato", "Tomato", "टमाटर", "🍅", 1950.0, 1, 14, 5.5),
                ("maize", "Maize", "मक्का", "🌽", 2225.0, 0, 150, 0.8),
            ]
            _exec_many(conn, "INSERT INTO crops VALUES (?, ?, ?, ?, ?, ?, ?, ?)", crops)

            mandis = [
                ("mushallahpur", "Mushallahpur Bazar Samiti", "मुसल्लहपुर बाजार समिति", 4.0, 1.0, 2.0, 12.0, 4),
                ("patna_city", "Patna City Market Yard", "पटना सिटी मंडी यार्ड", 12.0, 1.0, 2.0, 14.0, 4),
                ("hajipur", "Hajipur Mandi", "हाजीपुर मंडी", 21.0, 0.75, 1.5, 10.0, 5),
                ("bihta", "Bihta Mandi", "बिहटा मंडी", 30.0, 0.75, 1.5, 10.0, 4),
            ]
            _exec_many(conn, "INSERT INTO mandis VALUES (?, ?, ?, ?, ?, ?, ?, ?)", mandis)

            prices = [
                ("mushallahpur", "wheat", 2380.0),
                ("patna_city", "wheat", 2410.0),
                ("hajipur", "wheat", 2520.0),
                ("bihta", "wheat", 2475.0),
                ("mushallahpur", "potato", 1420.0),
                ("patna_city", "potato", 1460.0),
                ("hajipur", "potato", 1560.0),
                ("bihta", "potato", 1510.0),
                ("mushallahpur", "onion", 2080.0),
                ("patna_city", "onion", 2140.0),
                ("hajipur", "onion", 2260.0),
                ("bihta", "onion", 2210.0),
                ("mushallahpur", "tomato", 1880.0),
                ("patna_city", "tomato", 1950.0),
                ("hajipur", "tomato", 2060.0),
                ("bihta", "tomato", 1990.0),
                ("mushallahpur", "maize", 2160.0),
                ("patna_city", "maize", 2210.0),
                ("hajipur", "maize", 2310.0),
                ("bihta", "maize", 2280.0),
            ]
            _exec_many(conn, "INSERT INTO mandi_crop_prices VALUES (?, ?, ?)", prices)

            storages = [
                ("shalimar", "Shalimar Cold Storage Anisabad", "शालीमार कोल्ड स्टोरेज अनीसाबाद", 4.0, 60.0, 1),
                ("danapur", "Danapur Agri Godown", "दानापुर एग्री गोदाम", 11.0, 32.0, 1),
                ("vaishali", "Vaishali Cold Chain Hub", "वैशाली कोल्ड चेन हब", 20.0, 58.0, 0),
            ]
            _exec_many(conn, "INSERT INTO storages VALUES (?, ?, ?, ?, ?, ?)", storages)

            slot_templates = [
                ("slot_05_08", "5:00 AM – 8:00 AM", "सुबह 5:00 – 8:00", 5, 8, 20),
                ("slot_08_11", "8:00 AM – 11:00 AM", "सुबह 8:00 – 11:00", 8, 11, 24),
                ("slot_11_14", "11:00 AM – 2:00 PM", "दोपहर 11:00 – 2:00", 11, 14, 20),
                ("slot_14_17", "2:00 PM – 5:00 PM", "दोपहर 2:00 – 5:00", 14, 17, 18),
            ]
            _exec_many(conn, "INSERT INTO slot_templates VALUES (?, ?, ?, ?, ?, ?)", slot_templates)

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

            _exec_many(conn, "INSERT INTO slot_baseline_loads VALUES (?, ?, ?, ?)", baseline_loads)

        conn.commit()
        _INIT_DONE = True
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


def _ensure_ref_cache(conn: Any) -> Dict[str, Any]:
    now = time.monotonic()
    if _REF_CACHE.get("ts", 0.0) > 0 and (now - _REF_CACHE["ts"]) < _REF_TTL_SEC:
        return _REF_CACHE

    order_clause = "ORDER BY id" if IS_POSTGRES else "ORDER BY rowid"
    crop_rows = _exec(conn, f"SELECT * FROM crops {order_clause}").fetchall()
    crops = [
        {
            "id": r["id"],
            "name_en": r["name_en"],
            "name_hi": r["name_hi"],
            "emoji": r["emoji"],
            "base_price_qtl": float(r["base_price_qtl"]),
            "perishable": bool(r["perishable"]),
            "max_safe_days": int(r["max_safe_days"]),
            "monthly_shrinkage_pct": float(r["monthly_shrinkage_pct"]),
        }
        for r in crop_rows
    ]
    mandi_rows = _exec(conn, "SELECT * FROM mandis ORDER BY distance_km ASC").fetchall()
    mandis = [dict(r) for r in mandi_rows]

    storage_rows = _exec(conn, "SELECT * FROM storages ORDER BY distance_km ASC").fetchall()
    storages = [
        {
            "id": r["id"],
            "name_en": r["name_en"],
            "name_hi": r["name_hi"],
            "distance_km": float(r["distance_km"]),
            "rent_per_qtl_month": float(r["rent_per_qtl_month"]),
            "wdra_registered": bool(r["wdra_registered"]),
        }
        for r in storage_rows
    ]

    price_rows = _exec(conn, "SELECT mandi_id, crop_id, modal_price_qtl FROM mandi_crop_prices").fetchall()
    prices = {
        (r["mandi_id"], r["crop_id"]): float(r["modal_price_qtl"])
        for r in price_rows
    }

    _REF_CACHE.clear()
    _REF_CACHE.update(
        {
            "ts": now,
            "crops": crops,
            "crops_by_id": {c["id"]: c for c in crops},
            "mandis": mandis,
            "mandis_by_id": {m["id"]: m for m in mandis},
            "storages": storages,
            "storages_by_id": {s["id"]: s for s in storages},
            "prices": prices,
        }
    )
    return _REF_CACHE


def _day_offset_for_date(arrival_date: str) -> int:
    try:
        target = date.fromisoformat(arrival_date)
        delta = (target - date.today()).days
        return max(0, min(3, delta))
    except ValueError:
        return 0


def get_all_crops(conn: Any) -> List[Dict[str, Any]]:
    return _ensure_ref_cache(conn)["crops"]


def get_all_mandis(conn: Any) -> List[Dict[str, Any]]:
    return _ensure_ref_cache(conn)["mandis"]


def get_all_storages(conn: Any) -> List[Dict[str, Any]]:
    return _ensure_ref_cache(conn)["storages"]


def get_crop_by_id(conn: Any, crop_id: str) -> Optional[Dict[str, Any]]:
    return _ensure_ref_cache(conn)["crops_by_id"].get(crop_id)


def get_mandi_by_id(conn: Any, mandi_id: str) -> Optional[Dict[str, Any]]:
    return _ensure_ref_cache(conn)["mandis_by_id"].get(mandi_id)


def get_storage_by_id(conn: Any, storage_id: str) -> Optional[Dict[str, Any]]:
    return _ensure_ref_cache(conn)["storages_by_id"].get(storage_id)


def get_mandi_crop_price(conn: Any, mandi_id: str, crop_id: str, fallback: float) -> float:
    return _ensure_ref_cache(conn)["prices"].get((mandi_id, crop_id), float(fallback))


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


def get_slots_with_counts(conn: Any, mandi_id: str, arrival_date: str) -> List[Dict[str, Any]]:
    """Fetch all slot occupancies for a mandi & date in ONE single SQL query."""
    day_offset = _day_offset_for_date(arrival_date)
    rows = _exec(
        conn,
        """
        SELECT t.id AS slot_id,
               t.label_en,
               t.label_hi,
               t.default_capacity AS capacity,
               COALESCE(bl.baseline_booked, 0) AS baseline_booked,
               COUNT(b.booking_id) AS user_booked
        FROM slot_templates t
        LEFT JOIN slot_baseline_loads bl
          ON bl.slot_id = t.id AND bl.mandi_id = ? AND bl.day_offset = ?
        LEFT JOIN bookings b
          ON b.slot_id = t.id AND b.mandi_id = ? AND b.arrival_date = ? AND b.status != 'cancelled'
        GROUP BY t.id, t.label_en, t.label_hi, t.default_capacity, t.start_hour, bl.baseline_booked
        ORDER BY t.start_hour ASC
        """,
        (mandi_id, day_offset, mandi_id, arrival_date),
    ).fetchall()

    slots = []
    for r in rows:
        capacity = int(r["capacity"])
        booked = min(capacity, int(r["baseline_booked"]) + int(r["user_booked"]))
        remaining = max(0, capacity - booked)
        slots.append(
            {
                "slot_id": r["slot_id"],
                "label_en": r["label_en"],
                "label_hi": r["label_hi"],
                "booked": booked,
                "capacity": capacity,
                "remaining": remaining,
            }
        )
    return slots


def get_all_mandi_occupancy_totals(conn: Any, arrival_date: str) -> Dict[str, tuple[int, int]]:
    """Return {mandi_id: (total_booked, total_capacity)} for all mandis in ONE query."""
    day_offset = _day_offset_for_date(arrival_date)
    rows = _exec(
        conn,
        """
        SELECT m.id AS mandi_id,
               t.default_capacity AS capacity,
               COALESCE(bl.baseline_booked, 0) AS baseline_booked,
               COUNT(b.booking_id) AS user_booked
        FROM mandis m
        CROSS JOIN slot_templates t
        LEFT JOIN slot_baseline_loads bl
          ON bl.mandi_id = m.id AND bl.slot_id = t.id AND bl.day_offset = ?
        LEFT JOIN bookings b
          ON b.mandi_id = m.id AND b.slot_id = t.id AND b.arrival_date = ? AND b.status != 'cancelled'
        GROUP BY m.id, t.id, t.default_capacity, bl.baseline_booked
        """,
        (day_offset, arrival_date),
    ).fetchall()

    totals: Dict[str, List[int]] = {}
    for r in rows:
        mid = r["mandi_id"]
        cap = int(r["capacity"])
        bk = min(cap, int(r["baseline_booked"]) + int(r["user_booked"]))
        if mid not in totals:
            totals[mid] = [0, 0]
        totals[mid][0] += bk
        totals[mid][1] += cap
    return {k: (v[0], v[1]) for k, v in totals.items()}


def create_booking_atomic(
    conn: Any,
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
    user_id: Optional[str] = None,
) -> Optional[Dict[str, Any]]:
    """Atomically verify remaining capacity and insert booking. Returns None if slot is full."""
    day_offset = _day_offset_for_date(arrival_date)
    if not IS_POSTGRES:
        conn.execute("BEGIN IMMEDIATE")

    try:
        lock_clause = "FOR UPDATE" if IS_POSTGRES else ""
        tpl = _exec(
            conn,
            f"SELECT default_capacity FROM slot_templates WHERE id = ? {lock_clause}",
            (slot_id,),
        ).fetchone()

        if not tpl:
            conn.rollback()
            raise ValueError("Invalid slot_id")

        base_row = _exec(
            conn,
            """
            SELECT baseline_booked FROM slot_baseline_loads
            WHERE mandi_id = ? AND day_offset = ? AND slot_id = ?
            """,
            (mandi_id, day_offset, slot_id),
        ).fetchone()
        baseline_booked = int(base_row["baseline_booked"]) if base_row else 0

        user_booked = int(
            _exec(
                conn,
                """
                SELECT COUNT(*) AS cnt FROM bookings
                WHERE mandi_id = ? AND arrival_date = ? AND slot_id = ?
                  AND status != 'cancelled'
                """,
                (mandi_id, arrival_date, slot_id),
            ).fetchone()["cnt"]
        )

        capacity = int(tpl["default_capacity"])
        if baseline_booked + user_booked >= capacity:
            conn.rollback()
            return None

        booking_id = f"KM-{secrets.token_hex(3).upper()}"
        lane_num = ((baseline_booked + user_booked) % max(1, gate_lanes)) + 1
        gate_lane = f"Gate {lane_num}"
        created_at = datetime.now(timezone.utc).isoformat(timespec="seconds")

        _exec(
            conn,
            """
            INSERT INTO bookings (
                booking_id, mandi_id, crop_id, qty_qtl, arrival_date, slot_id,
                farmer_name, phone, vehicle_no, gate_lane, est_wait_min, created_at,
                user_id, status, checked_in_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'booked', NULL)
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
                user_id,
            ),
        )
        conn.commit()
        return get_booking_by_id(conn, booking_id)
    except Exception:
        conn.rollback()
        raise


def get_booking_by_id(conn: Any, booking_id: str) -> Optional[Dict[str, Any]]:
    row = _exec(
        conn,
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


def list_bookings(conn: Any, user_id: Optional[str] = None) -> List[Dict[str, Any]]:
    if user_id:
        rows = _exec(
            conn,
            """
            SELECT b.*,
                   m.name_en AS mandi_name_en, m.name_hi AS mandi_name_hi,
                   c.name_en AS crop_name_en, c.name_hi AS crop_name_hi, c.emoji AS crop_emoji,
                   s.label_en AS slot_label_en, s.label_hi AS slot_label_hi
            FROM bookings b
            JOIN mandis m ON b.mandi_id = m.id
            JOIN crops c ON b.crop_id = c.id
            JOIN slot_templates s ON b.slot_id = s.id
            WHERE b.user_id = ? AND b.status != 'cancelled'
            ORDER BY b.created_at DESC
            """,
            (user_id,),
        ).fetchall()
    else:
        rows = _exec(
            conn,
            """
            SELECT b.*,
                   m.name_en AS mandi_name_en, m.name_hi AS mandi_name_hi,
                   c.name_en AS crop_name_en, c.name_hi AS crop_name_hi, c.emoji AS crop_emoji,
                   s.label_en AS slot_label_en, s.label_hi AS slot_label_hi
            FROM bookings b
            JOIN mandis m ON b.mandi_id = m.id
            JOIN crops c ON b.crop_id = c.id
            JOIN slot_templates s ON b.slot_id = s.id
            WHERE b.status != 'cancelled'
            ORDER BY b.created_at DESC
            """,
        ).fetchall()
    return [dict(r) for r in rows]


def delete_booking_by_id(
    conn: Any, booking_id: str, user_id: Optional[str] = None
) -> str:
    existing = _exec(
        conn, "SELECT booking_id, user_id FROM bookings WHERE booking_id = ?", (booking_id,)
    ).fetchone()
    if not existing:
        return "not_found"

    owner_id = existing["user_id"]
    if owner_id and user_id and owner_id != user_id:
        return "forbidden"

    _exec(conn, "DELETE FROM bookings WHERE booking_id = ?", (booking_id,))
    conn.commit()
    return "deleted"


def checkin_booking(conn: Any, booking_id: str) -> tuple[str, Optional[Dict[str, Any]]]:
    code = booking_id.strip().upper()
    row = get_booking_by_id(conn, code)
    if not row:
        return "not_found", None
    status = row["status"]
    if status == "checked_in":
        return "already_checked_in", row
    if status == "cancelled":
        return "cancelled", row
    checked_in_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
    _exec(
        conn,
        "UPDATE bookings SET status = 'checked_in', checked_in_at = ? WHERE booking_id = ?",
        (checked_in_at, code),
    )
    conn.commit()
    row["status"] = "checked_in"
    row["checked_in_at"] = checked_in_at
    return "ok", row


def get_gate_queue(conn: Any, mandi_id: str, arrival_date: str) -> Dict[str, Any]:
    rows = _exec(
        conn,
        """
        SELECT b.*,
               m.name_en AS mandi_name_en, m.name_hi AS mandi_name_hi,
               c.name_en AS crop_name_en, c.name_hi AS crop_name_hi, c.emoji AS crop_emoji,
               s.label_en AS slot_label_en, s.label_hi AS slot_label_hi
        FROM bookings b
        JOIN mandis m ON b.mandi_id = m.id
        JOIN crops c ON b.crop_id = c.id
        JOIN slot_templates s ON b.slot_id = s.id
        WHERE b.mandi_id = ? AND b.arrival_date = ? AND b.status != 'cancelled'
        ORDER BY b.created_at DESC
        """,
        (mandi_id, arrival_date),
    ).fetchall()
    all_passes = [dict(r) for r in rows]
    checked = [p for p in all_passes if p["status"] == "checked_in"]
    checked.sort(key=lambda x: x.get("checked_in_at") or "", reverse=True)
    waiting = [p for p in all_passes if p["status"] == "booked"]
    return {
        "mandi_id": mandi_id,
        "arrival_date": arrival_date,
        "total_booked": len(all_passes),
        "checked_in": len(checked),
        "waiting": len(waiting),
        "recent_checkins": checked[:10],
        "waiting_passes": waiting[:20],
    }