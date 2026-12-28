from __future__ import annotations

import os
from contextlib import asynccontextmanager
from datetime import date
from pathlib import Path
from typing import List, Optional

from fastapi import Depends, FastAPI, HTTPException, Query, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from .auth import get_optional_user
from .calculators import (
    TRANSPORT_MODES,
    classify_slot,
    compute_mandi_net,
    evaluate_storage,
)
from .database import (
    checkin_booking,
    create_booking_atomic,
    db_engine_label,
    delete_booking_by_id,
    get_all_crops,
    get_all_mandi_occupancy_totals,
    get_all_mandis,
    get_all_storages,
    get_connection,
    get_crop_by_id,
    get_gate_queue,
    get_mandi_by_id,
    get_mandi_crop_price,
    get_slots_with_counts,
    get_storage_by_id,
    get_upcoming_dates,
    init_db,
    list_bookings,
    release_connection,
)
from .schemas import (
    BookingCreate,
    BookingOut,
    CompareResponse,
    ConfigResponse,
    CropOut,
    GateCheckinRequest,
    GateCheckinResponse,
    GateQueueResponse,
    HealthResponse,
    MandiCompareItem,
    SlotsResponse,
    SlotStatusItem,
    StorageEvalRequest,
    StorageEvalResponse,
    StorageOut,
)

FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"
REQUIRE_AUTH = os.environ.get("REQUIRE_AUTH", "false").lower() == "true"
OPERATOR_PIN = os.environ.get("OPERATOR_PIN", "1234")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="KisanMandi AI API",
    version="1.2.2",
    lifespan=lifespan,
)

if os.environ.get("VERCEL"):
    try:
        init_db()
    except Exception as exc:
        print(f"[init_db warning] {exc}")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def add_static_cache_headers(request: Request, call_next):
    response = await call_next(request)
    path = request.url.path
    if path.startswith("/assets/") or path.endswith((".jpg", ".png", ".svg")):
        response.headers["Cache-Control"] = "public, max-age=86400"
    elif path.endswith((".css", ".js")):
        response.headers["Cache-Control"] = "no-cache"
    return response


@app.get("/api/health", response_model=HealthResponse)
def health_check() -> HealthResponse:
    return HealthResponse(
        status="ok",
        region="Patna, Bihar (Demo)",
        database=db_engine_label(),
    )


@app.get("/gate")
def gate_scanner_page():
    gate_file = FRONTEND_DIR / "gate.html"
    if not gate_file.exists():
        raise HTTPException(status_code=404, detail="Gate scanner page not found.")
    return FileResponse(str(gate_file))


@app.get("/api/config", response_model=ConfigResponse)
def get_config(response: Response) -> ConfigResponse:
    response.headers["Cache-Control"] = "public, max-age=300"
    conn = get_connection()
    had_error = False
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
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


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
    had_error = False
    try:
        crop_row = get_crop_by_id(conn, crop_id)
        if not crop_row:
            raise HTTPException(status_code=404, detail=f"Crop '{crop_id}' not found.")

        crop = CropOut(**crop_row)
        mandis = get_all_mandis(conn)
        today_str = date.today().isoformat()
        occ_totals = get_all_mandi_occupancy_totals(conn, today_str)
        items: List[MandiCompareItem] = []

        for m in mandis:
            modal_price = get_mandi_crop_price(conn, m["id"], crop_id, crop.base_price_qtl)
            gross, freight, fees, net = compute_mandi_net(
                modal_price_qtl=modal_price,
                qty_qtl=qty,
                distance_km=float(m["distance_km"]),
                mandi_fee_pct=float(m["mandi_fee_pct"]),
                commission_pct=float(m["commission_pct"]),
                unloading_per_qtl=float(m["unloading_per_qtl"]),
                transport=transport,
            )
            total_booked, total_cap = occ_totals.get(m["id"], (0, 82))
            occ_pct, crowd_status, est_wait = classify_slot(total_booked, total_cap)

            items.append(
                MandiCompareItem(
                    mandi_id=m["id"],
                    name_en=m["name_en"],
                    name_hi=m["name_hi"],
                    distance_km=float(m["distance_km"]),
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
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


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
    had_error = False
    try:
        mandi = get_mandi_by_id(conn, mandi_id)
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
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


@app.post("/api/bookings", response_model=BookingOut, status_code=201)
def create_booking(
    payload: BookingCreate,
    user_id: Optional[str] = Depends(get_optional_user),
) -> BookingOut:
    if REQUIRE_AUTH and not user_id:
        raise HTTPException(status_code=401, detail="Please sign in to book a slot.")

    try:
        date.fromisoformat(payload.arrival_date)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="Invalid arrival_date format. Use YYYY-MM-DD.") from exc

    conn = get_connection()
    had_error = False
    try:
        mandi = get_mandi_by_id(conn, payload.mandi_id)
        if not mandi:
            raise HTTPException(status_code=404, detail=f"Mandi '{payload.mandi_id}' not found.")

        crop = get_crop_by_id(conn, payload.crop_id)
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
            gate_lanes=int(mandi["gate_lanes"]),
            user_id=user_id,
        )
        if booking is None:
            raise HTTPException(
                status_code=409,
                detail="Selected time slot is full. Please choose a quieter slot.",
            )
        return BookingOut(**booking)
    except HTTPException:
        raise
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


@app.get("/api/bookings", response_model=List[BookingOut])
def get_bookings(
    user_id: Optional[str] = Depends(get_optional_user),
) -> List[BookingOut]:
    if REQUIRE_AUTH and not user_id:
        raise HTTPException(status_code=401, detail="Please sign in to view your passes.")

    conn = get_connection()
    had_error = False
    try:
        rows = list_bookings(conn, user_id=user_id)
        return [BookingOut(**r) for r in rows]
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


@app.delete("/api/bookings/{booking_id}")
def cancel_booking(
    booking_id: str,
    user_id: Optional[str] = Depends(get_optional_user),
) -> dict:
    if REQUIRE_AUTH and not user_id:
        raise HTTPException(status_code=401, detail="Please sign in to cancel a pass.")

    conn = get_connection()
    had_error = False
    try:
        result = delete_booking_by_id(conn, booking_id, user_id=user_id)
        if result == "not_found":
            raise HTTPException(status_code=404, detail=f"Booking '{booking_id}' not found.")
        if result == "forbidden":
            raise HTTPException(status_code=403, detail="You can only cancel your own gate pass.")
        return {"status": "cancelled", "booking_id": booking_id}
    except HTTPException:
        raise
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


@app.post("/api/gate/checkin", response_model=GateCheckinResponse)
def gate_checkin(payload: GateCheckinRequest) -> GateCheckinResponse:
    if payload.operator_pin.strip() != OPERATOR_PIN:
        raise HTTPException(status_code=403, detail="Invalid operator PIN.")

    conn = get_connection()
    had_error = False
    try:
        state, booking = checkin_booking(conn, payload.booking_id)
        if state == "not_found":
            raise HTTPException(
                status_code=404,
                detail=f"Gate pass '{payload.booking_id.strip().upper()}' not found.",
            )
        if state == "already_checked_in":
            raise HTTPException(
                status_code=409,
                detail=f"Pass already checked in at {booking['checked_in_at']}.",
            )
        if state == "cancelled":
            raise HTTPException(
                status_code=409,
                detail="This gate pass was cancelled and cannot enter.",
            )
        return GateCheckinResponse(
            status="checked_in",
            message="Verified! Tractor cleared to proceed to assigned gate lane.",
            booking=BookingOut(**booking),
        )
    except HTTPException:
        raise
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


@app.get("/api/gate/queue", response_model=GateQueueResponse)
def gate_queue(
    mandi_id: str = Query(..., min_length=1),
    date_str: str = Query(..., alias="date", min_length=10, max_length=10),
) -> GateQueueResponse:
    try:
        date.fromisoformat(date_str)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail="Invalid date format. Use YYYY-MM-DD.") from exc

    conn = get_connection()
    had_error = False
    try:
        data = get_gate_queue(conn, mandi_id, date_str)
        return GateQueueResponse(
            mandi_id=data["mandi_id"],
            arrival_date=data["arrival_date"],
            total_booked=data["total_booked"],
            checked_in=data["checked_in"],
            waiting=data["waiting"],
            recent_checkins=[BookingOut(**r) for r in data["recent_checkins"]],
            waiting_passes=[BookingOut(**r) for r in data["waiting_passes"]],
        )
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


@app.post("/api/storage-eval", response_model=StorageEvalResponse)
def storage_evaluation(payload: StorageEvalRequest) -> StorageEvalResponse:
    conn = get_connection()
    had_error = False
    try:
        crop_row = get_crop_by_id(conn, payload.crop_id)
        if not crop_row:
            raise HTTPException(status_code=404, detail=f"Crop '{payload.crop_id}' not found.")

        storage_row = get_storage_by_id(conn, payload.storage_id)
        if not storage_row:
            raise HTTPException(status_code=404, detail=f"Storage '{payload.storage_id}' not found.")

        crop = CropOut(**crop_row)
        storage = StorageOut(**storage_row)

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
    except HTTPException:
        raise
    except Exception:
        had_error = True
        raise
    finally:
        release_connection(conn, had_error=had_error)


if FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=str(FRONTEND_DIR), html=True), name="frontend")