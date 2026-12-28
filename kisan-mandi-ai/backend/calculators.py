from __future__ import annotations

from typing import Dict, Tuple

TRANSPORT_MODES: Dict[str, Dict[str, str]] = {
    "own_tractor": {
        "id": "own_tractor",
        "name_en": "Own Tractor",
        "name_hi": "अपना ट्रैक्टर",
    },
    "shared_tempo": {
        "id": "shared_tempo",
        "name_en": "Shared Tempo",
        "name_hi": "साझा टेम्पो",
    },
    "hired_truck": {
        "id": "hired_truck",
        "name_en": "Hired Truck",
        "name_hi": "किराये का ट्रक",
    },
}

STANDARD_MARKET_FEE_RATE = 0.025
STANDARD_UNLOADING_PER_QTL = 10.0


def compute_freight(distance_km: float, qty_qtl: float, transport: str) -> float:
    """Compute transport cost in INR based on distance, quantity, and mode."""
    if transport == "own_tractor":
        cost = 120.0 + (distance_km * 14.0)
    elif transport == "shared_tempo":
        cost = 180.0 + (distance_km * 1.35 * qty_qtl)
    elif transport == "hired_truck":
        cost = 450.0 + (distance_km * 24.0) + (qty_qtl * 8.0)
    else:
        raise ValueError(f"Unsupported transport mode: {transport}")
    return round(cost, 2)


def compute_mandi_net(
    modal_price_qtl: float,
    qty_qtl: float,
    distance_km: float,
    mandi_fee_pct: float,
    commission_pct: float,
    unloading_per_qtl: float,
    transport: str,
) -> Tuple[float, float, float, float]:
    """Return (gross_revenue, freight_cost, mandi_fees, net_take_home) in INR."""
    gross_revenue = round(modal_price_qtl * qty_qtl, 2)
    freight_cost = compute_freight(distance_km, qty_qtl, transport)
    pct_fees = gross_revenue * ((mandi_fee_pct + commission_pct) / 100.0)
    unloading_fees = qty_qtl * unloading_per_qtl
    mandi_fees = round(pct_fees + unloading_fees, 2)
    net_take_home = round(gross_revenue - freight_cost - mandi_fees, 2)
    return gross_revenue, freight_cost, mandi_fees, net_take_home


def classify_slot(booked: int, capacity: int) -> Tuple[int, str, int]:
    """Classify slot congestion and estimate wait time in minutes."""
    if capacity <= 0:
        return 100, "glut_risk", 90
    occupancy_pct = min(100, round((booked / capacity) * 100))
    if occupancy_pct >= 75:
        status = "glut_risk"
        est_wait_min = 45 + (occupancy_pct - 75) * 2
    elif occupancy_pct >= 50:
        status = "moderate"
        est_wait_min = 20 + (occupancy_pct - 50)
    else:
        status = "low"
        est_wait_min = 8 + round(occupancy_pct * 0.2)
    return occupancy_pct, status, est_wait_min


def evaluate_storage(
    sell_today_price_qtl: float,
    qty_qtl: float,
    holding_days: int,
    expected_price_change_pct: float,
    rent_per_qtl_month: float,
    monthly_shrinkage_pct: float,
    perishable: bool,
    max_safe_days: int,
) -> Dict[str, float | str]:
    """Evaluate Sell Today vs. Hold in Storage and compute break-even metrics."""
    sell_today_gross = round(sell_today_price_qtl * qty_qtl, 2)
    sell_today_fees = round(
        (sell_today_gross * STANDARD_MARKET_FEE_RATE) + (qty_qtl * STANDARD_UNLOADING_PER_QTL),
        2,
    )
    sell_today_net = round(sell_today_gross - sell_today_fees, 2)

    holding_months = holding_days / 30.0
    shrinkage_pct = round(min(40.0, monthly_shrinkage_pct * holding_months), 2)
    effective_qty_qtl = round(qty_qtl * (1.0 - (shrinkage_pct / 100.0)), 2)
    storage_rent_total = round(rent_per_qtl_month * qty_qtl * holding_months, 2)

    future_price_qtl = round(
        sell_today_price_qtl * (1.0 + (expected_price_change_pct / 100.0)),
        2,
    )
    future_gross = round(future_price_qtl * effective_qty_qtl, 2)
    future_fees = round(
        (future_gross * STANDARD_MARKET_FEE_RATE) + (effective_qty_qtl * STANDARD_UNLOADING_PER_QTL),
        2,
    )
    hold_net = round(future_gross - future_fees - storage_rent_total, 2)
    net_difference = round(hold_net - sell_today_net, 2)

    # Break-even future price per qtl where hold_net == sell_today_net
    # future_price * effective_qty * (1 - fee_rate) - effective_qty * unloading - rent = sell_today_net
    denom = effective_qty_qtl * (1.0 - STANDARD_MARKET_FEE_RATE)
    if denom > 0:
        required_net_before_pct_fee = (
            sell_today_net + storage_rent_total + (effective_qty_qtl * STANDARD_UNLOADING_PER_QTL)
        )
        break_even_price_qtl = round(required_net_before_pct_fee / denom, 2)
    else:
        break_even_price_qtl = sell_today_price_qtl

    if sell_today_price_qtl > 0:
        break_even_jump_pct = round(((break_even_price_qtl / sell_today_price_qtl) - 1.0) * 100.0, 1)
    else:
        break_even_jump_pct = 0.0

    if perishable and holding_days > max_safe_days:
        verdict = "sell_today"
        verdict_reason = "perishable_risk"
    elif net_difference > 0:
        verdict = "hold"
        verdict_reason = "higher_net"
    else:
        verdict = "sell_today"
        verdict_reason = "lower_net"

    return {
        "sell_today_price_qtl": round(sell_today_price_qtl, 2),
        "sell_today_gross": sell_today_gross,
        "sell_today_fees": sell_today_fees,
        "sell_today_net": sell_today_net,
        "future_price_qtl": future_price_qtl,
        "shrinkage_pct": shrinkage_pct,
        "effective_qty_qtl": effective_qty_qtl,
        "storage_rent_total": storage_rent_total,
        "future_gross": future_gross,
        "future_fees": future_fees,
        "hold_net": hold_net,
        "net_difference": net_difference,
        "break_even_price_qtl": break_even_price_qtl,
        "break_even_jump_pct": break_even_jump_pct,
        "verdict": verdict,
        "verdict_reason": verdict_reason,
    }
