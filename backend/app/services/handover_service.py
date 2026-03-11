from __future__ import annotations

from sqlalchemy.orm import Session

from app.models.handover_model import Handover
from app.schemas.handover_schema import HandoverCreate, HandoverUpdate


def create_handover(db: Session, payload: HandoverCreate, created_by: int | None) -> Handover:
    obj = Handover(**payload.model_dump(), created_by=created_by)
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj


def list_handovers(
    db: Session,
    *,
    customer: str | None,
    product: str | None,
    region: str | None,
) -> list[Handover]:
    q = db.query(Handover)
    if customer:
        q = q.filter(Handover.customer_name.ilike(f"%{customer}%"))
    if product:
        q = q.filter(Handover.product == product)
    if region:
        q = q.filter(Handover.region == region)
    return q.order_by(Handover.id.desc()).all()


def get_handover(db: Session, handover_id: int) -> Handover | None:
    return db.query(Handover).filter(Handover.id == handover_id).first()


def update_handover(db: Session, handover: Handover, payload: HandoverUpdate) -> Handover:
    data = payload.model_dump(exclude_unset=True)
    for k, v in data.items():
        setattr(handover, k, v)
    db.add(handover)
    db.commit()
    db.refresh(handover)
    return handover


def delete_handover(db: Session, handover: Handover) -> None:
    db.delete(handover)
    db.commit()

