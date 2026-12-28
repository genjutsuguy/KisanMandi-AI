from __future__ import annotations

import os
from contextlib import asynccontextmanager
from datetime import date
from pathlib import Path
from typing import List

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .calculators import (
    TRANSPORT_MODES,
    classify_slot,
    compute_mandi_net,
    evaluate_storage,
)
from .database import (
    create_booking_atomic,
    delete_booking_by_id,
    get_all_crops,
    get_all_mandis,
    get_all_storages,
    get_connection,
    get_slots_with_counts,
    get_upcoming_dates,
    init_db,
    list_bookings,
)
from .schemas import (
    BookingCreate,
    BookingOut,
    CompareResponse,
    ConfigResponse,
    CropOut,
    HealthResponse,
    MandiCompareItem,
    SlotsResponse,
    SlotStatusItem,
    StorageEvalRequest,
    StorageEvalResponse,
    StorageOut,
)

FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="KisanMandi AI API",
    version="1.0.0",
    lifespan=lifespan,
)

if os.environ.get("VERCEL"):
    init_db()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    conn = get_connection()
    try:
        conn.execute("SELECT 1").fetchone()
        return HealthResponse(status="ok", region="Patna, Bihar (Demo)", database="connected")
    finally:
        conn.close()


@app.get("/api/config", response_model=ConfigResponse)
def get_config() -> ConfigResponse:
    conn = get_connection()
    try:
        return ConfigResponse(
            region_en="Demo · Patna Region",
            region_hi="डेमो · पटना क्षेत्र",
            crops=[CropOut(**c) for c in get_all_crops(conn)],
            mandis=get_all_mandis(conn),
            storages=[StorageOut(**s) for s in get_all_storages(conn)],
            transport_modes=list(TRANSPORT_MODES.values()),
            dates=get_upcoming_dates(),
        )
    finally:
        conn.close()


@app.get("/api/compare", response_model=CompareResponse)
def compare_mandis(
    crop_id: str = Query(..., min_length=1),
    qty: float = Query(..., gt=0, le=2000),
    transport: str = Query("own_tractor"),
) -> CompareResponse:
    if transport not in TRANSPORT_MODES:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid transport mode '{transport}'. Choose from: {', '.join(TRANSPORT_MODES.keys())}.",
        )

    conn = get_connection()
    try:
        crop_row = conn.execute("SELECT * FROM crops WHERE id = ?", (crop_id,)).fetchone()
        if not crop_row:
            raise HTTPException(status_code=404, detail=f"Crop '{crop_id}' not found.")

        crop = CropOut(
            id=crop_row["id"],
            name_en=crop_row["name_en"],
            name_hi=crop_row["name_hi"],
            emoji=crop_row["emoji"],
            base_price_qtl=crop_row["base_price_qtl"],
            perishable=bool(crop_row["perishable"]),
            max_safe_days=crop_row["max_safe_days"],
            monthly_shrinkage_pct=crop_row["monthly_shrinkage_pct"],
        )

        mandis = get_all_mandis(conn)
        today_str = date.today().isoformat()
        items: List[MandiCompareItem] = []

        for m in mandis:
            price_row = conn.execute(
                "SELECT modal_price_qtl FROM mandi_crop_prices WHERE mandi_id = ? AND crop_id = ?",
                (m["id"], crop_id),
            ).fetchone()
            modal_price = price_row["modal_price_qtl"] if price_row else crop.base_price_qtl

            gross, freight, fees, net = compute_mandi_net(
                modal_price_qtl=modal_price,
                qty_qtl=qty,
                distance_km=m["distance_km"],
                mandi_fee_pct=m["mandi_fee_pct"],
                commission_pct=m["commission_pct"],
                unloading_per_qtl=m["unloading_per_qtl"],
                transport=transport,
            )

            # Use morning peak/overall slot average for mandi crowd status
            slots = get_slots_with_counts(conn, m["id"], today_str)
            total_booked = sum(s["booked"] for s in slots)
            total_cap = sum(s["capacity"] for s in slots)
            occ_pct, crowd_status, est_wait = classify_slot(total_booked, total_cap)

            items.append(
                MandiCompareItem(
                    mandi_id=m["id"],
                    name_en=m["name_en"],
                    name_hi=m["name_hi"],
                    distance_km=m["distance_km"],
                    modal_price_qtl=modal_price,
                    gross_revenue=gross,
                    freight_cost=freight,
                    mandi_fees=fees,
                    net_take_home=net,
                    crowd_status=crowd_status,
                    occupancy_pct=occ_pct,
                    est_wait_min=est_wait,
                )
            )

        sorted_by_net = sorted(items, key=lambda x: x.net_take_home, reverse=True)
        best_mandi = sorted_by_net[0]
        quietest_mandi = min(items, key=lambda x: (x.occupancy_pct, x.distance_km))
        nearest_mandi = min(items, key=lambda x: x.distance_km)
        savings_vs_nearest = round(best_mandi.net_take_home - nearest_mandi.net_take_home, 2)

        return CompareResponse(
            crop=crop,
            qty_qtl=qty,
            transport=transport,
            best_mandi=best_mandi,
            quietest_mandi=quietest_mandi,
            nearest_mandi=nearest_mandi,
            savings_vs_nearest=savings_vs_nearest,
            mandis=sorted_by_net,
        )
    finally:
        conn.close()


@app.get("/api/slots", response_model=SlotsResponse)
def get_mandi_slots(
    mandi_id: str = Query(..., min_length=1),
    date_str: str = Query(..., alias="date", min_length=10, max_length=10),
) -> SlotsResponse:
    try:
        date.fromisoformat(date_str)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="Invalid date format. Use YYYY-MM-DD.") from exc

    conn = get_connection()
    try:
        mandi = conn.execute("SELECT * FROM mandis WHERE id = ?", (mandi_id,)).fetchone()
        if not mandi:
            raise HTTPException(status_code=404, detail=f"Mandi '{mandi_id}' not found.")

        raw_slots = get_slots_with_counts(conn, mandi_id, date_str)
        slot_items: List[SlotStatusItem] = []
        any_glut = False
        for s in raw_slots:
            occ_pct, status, est_wait = classify_slot(s["booked"], s["capacity"])
            if status == "glut_risk":
                any_glut = True
            slot_items.append(
                SlotStatusItem(
                    slot_id=s["slot_id"],
                    label_en=s["label_en"],
                    label_hi=s["label_hi"],
                    booked=s["booked"],
                    capacity=s["capacity"],
                    remaining=s["remaining"],
                    occupancy_pct=occ_pct,
                    status=status,
                    est_wait_min=est_wait,
                )
            )

        quietest = min(slot_items, key=lambda x: x.occupancy_pct)
        return SlotsResponse(
            mandi_id=mandi["id"],
            mandi_name_en=mandi["name_en"],
            mandi_name_hi=mandi["name_hi"],
            arrival_date=date_str,
            glut_warning=any_glut,
            recommended_slot_id=quietest.slot_id,
            recommended_slot_label_en=quietest.label_en,
            recommended_slot_label_hi=quietest.label_hi,
            slots=slot_items,
        )
    finally:
        conn.close()


@app.post("/api/bookings", response_model=BookingOut, status_code=201)
def create_booking(payload: BookingCreate) -> BookingOut:
    try:
        date.fromisoformat(payload.arrival_date)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="Invalid arrival_date format. Use YYYY-MM-DD.") from exc

    conn = get_connection()
    try:
        mandi = conn.execute("SELECT * FROM mandis WHERE id = ?", (payload.mandi_id,)).fetchone()
        if not mandi:
            raise HTTPException(status_code=404, detail=f"Mandi '{payload.mandi_id}' not found.")

        crop = conn.execute("SELECT id FROM crops WHERE id = ?", (payload.crop_id,)).fetchone()
        if not crop:
            raise HTTPException(status_code=404, detail=f"Crop '{payload.crop_id}' not found.")

        slots = get_slots_with_counts(conn, payload.mandi_id, payload.arrival_date)
        target_slot = next((s for s in slots if s["slot_id"] == payload.slot_id), None)
        if not target_slot:
            raise HTTPException(status_code=404, detail=f"Slot '{payload.slot_id}' not found.")

        _, _, est_wait = classify_slot(target_slot["booked"], target_slot["capacity"])

        booking = create_booking_atomic(
            conn=conn,
            mandi_id=payload.mandi_id,
            crop_id=payload.crop_id,
            qty_qtl=payload.qty_qtl,
            arrival_date=payload.arrival_date,
            slot_id=payload.slot_id,
            farmer_name=payload.farmer_name,
            phone=payload.phone,
            vehicle_no=payload.vehicle_no or "",
            est_wait_min=est_wait,
            gate_lanes=mandi["gate_lanes"],
        )
        if booking is None:
            raise HTTPException(
                status_code=409,
                detail="Selected time slot is full. Please choose a quieter slot.",
            )
        return BookingOut(**booking)
    finally:
        conn.close()


@app.get("/api/bookings", response_model=List[BookingOut])
def get_bookings() -> List[BookingOut]:
    conn = get_connection()
    try:
        rows = list_bookings(conn)
        return [BookingOut(**r) for r in rows]
    finally:
        conn.close()


@app.delete("/api/bookings/{booking_id}")
def cancel_booking(booking_id: str) -> dict:
    conn = get_connection()
    try:
        deleted = delete_booking_by_id(conn, booking_id)
        if not deleted:
            raise HTTPException(status_code=404, detail=f"Booking '{booking_id}' not found.")
        return {"status": "cancelled", "booking_id": booking_id}
    finally:
        conn.close()


@app.post("/api/storage-eval", response_model=StorageEvalResponse)
def storage_evaluation(payload: StorageEvalRequest) -> StorageEvalResponse:
    conn = get_connection()
    try:
        crop_row = conn.execute("SELECT * FROM crops WHERE id = ?", (payload.crop_id,)).fetchone()
        if not crop_row:
            raise HTTPException(status_code=404, detail=f"Crop '{payload.crop_id}' not found.")

        storage_row = conn.execute("SELECT * FROM storages WHERE id = ?", (payload.storage_id,)).fetchone()
        if not storage_row:
            raise HTTPException(status_code=404, detail=f"Storage '{payload.storage_id}' not found.")

        crop = CropOut(
            id=crop_row["id"],
            name_en=crop_row["name_en"],
            name_hi=crop_row["name_hi"],
            emoji=crop_row["emoji"],
            base_price_qtl=crop_row["base_price_qtl"],
            perishable=bool(crop_row["perishable"]),
            max_safe_days=crop_row["max_safe_days"],
            monthly_shrinkage_pct=crop_row["monthly_shrinkage_pct"],
        )
        storage = StorageOut(
            id=storage_row["id"],
            name_en=storage_row["name_en"],
            name_hi=storage_row["name_hi"],
            distance_km=storage_row["distance_km"],
            rent_per_qtl_month=storage_row["rent_per_qtl_month"],
            wdra_registered=bool(storage_row["wdra_registered"]),
        )

        rent = (
            payload.rent_override_per_qtl_month
            if payload.rent_override_per_qtl_month is not None
            else storage.rent_per_qtl_month
        )

        eval_result = evaluate_storage(
            sell_today_price_qtl=crop.base_price_qtl,
            qty_qtl=payload.qty_qtl,
            holding_days=payload.holding_days,
            expected_price_change_pct=payload.expected_price_change_pct,
            rent_per_qtl_month=rent,
            monthly_shrinkage_pct=crop.monthly_shrinkage_pct,
            perishable=crop.perishable,
            max_safe_days=crop.max_safe_days,
        )

        return StorageEvalResponse(
            crop=crop,
            storage=storage,
            qty_qtl=payload.qty_qtl,
            holding_days=payload.holding_days,
            expected_price_change_pct=payload.expected_price_change_pct,
            rent_per_qtl_month=rent,
            enwr_eligible=storage.wdra_registered,
            **eval_result,
        )
    finally:
        conn.close()


if FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=str(FRONTEND_DIR), html=True), name="frontend")