from __future__ import annotations

import csv
from io import BytesIO, StringIO
import logging

from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from fastapi.responses import StreamingResponse
from openpyxl import Workbook
from sqlalchemy.orm import Session

from app.database import get_db
from app.routers.deps import CurrentUser, require_roles
from app.schemas.handover_schema import HandoverCreate, HandoverOut, HandoverUpdate
from app.services.handover_service import (
    create_handover,
    delete_handover,
    get_handover,
    list_handovers,
    update_handover,
)


router = APIRouter(prefix="/handover", tags=["handover"])
audit_logger = logging.getLogger("audit")


@router.post("", response_model=HandoverOut, status_code=status.HTTP_201_CREATED)
def create(
    payload: HandoverCreate,
    db: Session = Depends(get_db),
    user: CurrentUser = Depends(require_roles(["superadmin", "admin"])),
) -> HandoverOut:
    obj = create_handover(db, payload, created_by=user.id)
    audit_logger.info("user_id=%s action=CREATE handover_id=%s", user.id, obj.id)
    return obj


@router.get("", response_model=list[HandoverOut])
def list_all(
    customer: str | None = Query(default=None),
    product: str | None = Query(default=None),
    region: str | None = Query(default=None),
    db: Session = Depends(get_db),
    _: CurrentUser = Depends(require_roles(["superadmin", "admin", "user"])),
) -> list[HandoverOut]:
    return list_handovers(db, customer=customer, product=product, region=region)


@router.get("/{handover_id}", response_model=HandoverOut)
def get_one(
    handover_id: int,
    db: Session = Depends(get_db),
    _: CurrentUser = Depends(require_roles(["superadmin", "admin", "user"])),
) -> HandoverOut:
    obj = get_handover(db, handover_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Not found")
    return obj


@router.put("/{handover_id}", response_model=HandoverOut)
def update_one(
    handover_id: int,
    payload: HandoverUpdate,
    db: Session = Depends(get_db),
    user: CurrentUser = Depends(require_roles(["superadmin", "admin"])),
) -> HandoverOut:
    obj = get_handover(db, handover_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Not found")
    updated = update_handover(db, obj, payload)
    audit_logger.info("user_id=%s action=UPDATE handover_id=%s", user.id, handover_id)
    return updated


@router.delete("/{handover_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_one(
    handover_id: int,
    db: Session = Depends(get_db),
    user: CurrentUser = Depends(require_roles(["superadmin", "admin"])),
) -> Response:
    obj = get_handover(db, handover_id)
    if not obj:
        raise HTTPException(status_code=404, detail="Not found")
    delete_handover(db, obj)
    audit_logger.info("user_id=%s action=DELETE handover_id=%s", user.id, handover_id)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.get("/export")
def export(
    format: str = Query(default="csv", pattern="^(csv|xlsx)$"),
    customer: str | None = Query(default=None),
    product: str | None = Query(default=None),
    region: str | None = Query(default=None),
    db: Session = Depends(get_db),
    _: CurrentUser = Depends(require_roles(["superadmin", "admin", "user"])),
):
    rows = list_handovers(db, customer=customer, product=product, region=region)

    header = [
        "id",
        "customer_name",
        "contact_person",
        "phone",
        "email",
        "region",
        "ps_engineer",
        "sales_person",
        "ps_reviewer",
        "support_ticket",
        "support_reviewer",
        "product",
        "sub_product",
        "platform",
        "solution",
        "document_path",
        "remarks",
        "created_by",
        "created_at",
    ]

    if format == "csv":
        def gen():
            out = StringIO()
            writer = csv.writer(out)
            writer.writerow(header)
            yield out.getvalue().encode("utf-8")
            out.seek(0)
            out.truncate(0)
            for r in rows:
                writer.writerow([getattr(r, c) for c in header])
                yield out.getvalue().encode("utf-8")
                out.seek(0)
                out.truncate(0)

        return StreamingResponse(
            gen(),
            media_type="text/csv",
            headers={"Content-Disposition": "attachment; filename=handovers.csv"},
        )

    wb = Workbook()
    ws = wb.active
    ws.title = "Handovers"
    ws.append(header)
    for r in rows:
        ws.append([getattr(r, c) for c in header])
    bio = BytesIO()
    wb.save(bio)
    bio.seek(0)
    return StreamingResponse(
        bio,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": "attachment; filename=handovers.xlsx"},
    )

