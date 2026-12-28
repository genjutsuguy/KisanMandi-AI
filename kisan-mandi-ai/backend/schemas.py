from __future__ import annotations

from typing import List, Literal, Optional
from pydantic import BaseModel, Field, field_validator


class HealthResponse(BaseModel):
    status: str
    region: str
    database: str


class CropOut(BaseModel):
    id: str
    name_en: str
    name_hi: str
    emoji: str
    base_price_qtl: float
    perishable: bool
    max_safe_days: int
    monthly_shrinkage_pct: float


class MandiOut(BaseModel):
    id: str
    name_en: str
    name_hi: str
    distance_km: float
    mandi_fee_pct: float
    commission_pct: float
    unloading_per_qtl: float
    gate_lanes: int


class StorageOut(BaseModel):
    id: str
    name_en: str
    name_hi: str
    distance_km: float
    rent_per_qtl_month: float
    wdra_registered: bool


class TransportModeOut(BaseModel):
    id: str
    name_en: str
    name_hi: str


class DateOptionOut(BaseModel):
    date: str
    label_en: str
    label_hi: str
    day_offset: int


class ConfigResponse(BaseModel):
    region_en: str
    region_hi: str
    crops: List[CropOut]
    mandis: List[MandiOut]
    storages: List[StorageOut]
    transport_modes: List[TransportModeOut]
    dates: List[DateOptionOut]


class MandiCompareItem(BaseModel):
    mandi_id: str
    name_en: str
    name_hi: str
    distance_km: float
    modal_price_qtl: float
    gross_revenue: float
    freight_cost: float
    mandi_fees: float
    net_take_home: float
    crowd_status: Literal["low", "moderate", "glut_risk"]
    occupancy_pct: int
    est_wait_min: int


class CompareResponse(BaseModel):
    crop: CropOut
    qty_qtl: float
    transport: str
    best_mandi: MandiCompareItem
    quietest_mandi: MandiCompareItem
    nearest_mandi: MandiCompareItem
    savings_vs_nearest: float
    mandis: List[MandiCompareItem]


class SlotStatusItem(BaseModel):
    slot_id: str
    label_en: str
    label_hi: str
    booked: int
    capacity: int
    remaining: int
    occupancy_pct: int
    status: Literal["low", "moderate", "glut_risk"]
    est_wait_min: int


class SlotsResponse(BaseModel):
    mandi_id: str
    mandi_name_en: str
    mandi_name_hi: str
    arrival_date: str
    glut_warning: bool
    recommended_slot_id: Optional[str] = None
    recommended_slot_label_en: Optional[str] = None
    recommended_slot_label_hi: Optional[str] = None
    slots: List[SlotStatusItem]


class BookingCreate(BaseModel):
    mandi_id: str
    crop_id: str
    qty_qtl: float = Field(..., gt=0, le=2000)
    arrival_date: str
    slot_id: str
    farmer_name: str
    phone: str
    vehicle_no: Optional[str] = ""

    @field_validator("farmer_name")
    @classmethod
    def validate_farmer_name(cls, v: str) -> str:
        cleaned = v.strip()
        if len(cleaned) < 2:
            raise ValueError("Farmer name must be at least 2 characters.")
        return cleaned

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: str) -> str:
        digits = "".join(ch for ch in v if ch.isdigit())
        if len(digits) != 10:
            raise ValueError("Mobile number must be exactly 10 digits.")
        return digits

    @field_validator("vehicle_no")
    @classmethod
    def validate_vehicle_no(cls, v: Optional[str]) -> str:
        if not v:
            return ""
        return v.strip().upper()[:20]


class BookingOut(BaseModel):
    booking_id: str
    mandi_id: str
    mandi_name_en: str
    mandi_name_hi: str
    crop_id: str
    crop_name_en: str
    crop_name_hi: str
    crop_emoji: str
    qty_qtl: float
    arrival_date: str
    slot_id: str
    slot_label_en: str
    slot_label_hi: str
    farmer_name: str
    phone: str
    vehicle_no: str
    gate_lane: str
    est_wait_min: int
    created_at: str
    user_id: Optional[str] = None
    status: str = "booked"
    checked_in_at: Optional[str] = None


class StorageEvalRequest(BaseModel):
    crop_id: str
    qty_qtl: float = Field(..., gt=0, le=2000)
    holding_days: int = Field(..., ge=5, le=180)
    expected_price_change_pct: float = Field(..., ge=-50.0, le=100.0)
    storage_id: str
    rent_override_per_qtl_month: Optional[float] = Field(default=None, ge=0, le=500)


class StorageEvalResponse(BaseModel):
    crop: CropOut
    storage: StorageOut
    qty_qtl: float
    holding_days: int
    expected_price_change_pct: float
    rent_per_qtl_month: float
    sell_today_price_qtl: float
    sell_today_gross: float
    sell_today_fees: float
    sell_today_net: float
    future_price_qtl: float
    shrinkage_pct: float
    effective_qty_qtl: float
    storage_rent_total: float
    future_gross: float
    future_fees: float
    hold_net: float
    net_difference: float
    break_even_price_qtl: float
    break_even_jump_pct: float
    verdict: Literal["hold", "sell_today"]
    verdict_reason: Literal["higher_net", "lower_net", "perishable_risk"]
    enwr_eligible: bool


class GateCheckinRequest(BaseModel):
    booking_id: str = Field(..., min_length=3, max_length=32)
    operator_pin: str = Field(..., min_length=1, max_length=32)


class GateCheckinResponse(BaseModel):
    status: str
    message: str
    booking: BookingOut


class GateQueueResponse(BaseModel):
    mandi_id: str
    arrival_date: str
    total_booked: int
    checked_in: int
    waiting: int
    recent_checkins: List[BookingOut]
    waiting_passes: List[BookingOut]