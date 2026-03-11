from __future__ import annotations

from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.handover_model import Handover
from app.routers.deps import CurrentUser, require_roles


router = APIRouter(prefix="/reports", tags=["reports"])


def _count_since(db: Session, since: datetime) -> int:
    return (
        db.query(func.count(Handover.id))
        .filter(Handover.created_at >= since)
        .scalar()
        or 0
    )


@router.get("/last7days")
def last_7_days(
    db: Session = Depends(get_db),
    _: CurrentUser = Depends(require_roles(["superadmin", "admin"])),
):
    since = datetime.now(timezone.utc) - timedelta(days=7)
    return {"range": "last7days", "total_handovers": _count_since(db, since)}


@router.get("/last30days")
def last_30_days(
    db: Session = Depends(get_db),
    _: CurrentUser = Depends(require_roles(["superadmin", "admin"])),
):
    since = datetime.now(timezone.utc) - timedelta(days=30)
    return {"range": "last30days", "total_handovers": _count_since(db, since)}


@router.get("/qtd")
def quarter_to_date(
    db: Session = Depends(get_db),
    _: CurrentUser = Depends(require_roles(["superadmin", "admin"])),
):
    now = datetime.now(timezone.utc)
    quarter = (now.month - 1) // 3 + 1
    quarter_start_month = (quarter - 1) * 3 + 1
    since = datetime(now.year, quarter_start_month, 1, tzinfo=timezone.utc)
    return {"range": "qtd", "total_handovers": _count_since(db, since)}


@router.get("/ytd")
def year_to_date(
    db: Session = Depends(get_db),
    _: CurrentUser = Depends(require_roles(["superadmin", "admin"])),
):
    now = datetime.now(timezone.utc)
    since = datetime(now.year, 1, 1, tzinfo=timezone.utc)
    return {"range": "ytd", "total_handovers": _count_since(db, since)}

