from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, EmailStr, Field


class HandoverBase(BaseModel):
    customer_name: str = Field(min_length=1, max_length=255)
    contact_person: str = Field(min_length=1, max_length=255)
    phone: str | None = None
    email: EmailStr | None = None
    region: str | None = None

    ps_engineer: str | None = None
    sales_person: str | None = None
    ps_reviewer: str | None = None
    support_ticket: str | None = None
    support_reviewer: str | None = None

    product: str | None = None
    sub_product: str | None = None
    platform: str | None = None
    solution: str | None = None

    document_path: str | None = None
    remarks: str | None = None


class HandoverCreate(HandoverBase):
    pass


class HandoverUpdate(BaseModel):
    customer_name: str | None = None
    contact_person: str | None = None
    phone: str | None = None
    email: EmailStr | None = None
    region: str | None = None

    ps_engineer: str | None = None
    sales_person: str | None = None
    ps_reviewer: str | None = None
    support_ticket: str | None = None
    support_reviewer: str | None = None

    product: str | None = None
    sub_product: str | None = None
    platform: str | None = None
    solution: str | None = None

    document_path: str | None = None
    remarks: str | None = None


class HandoverOut(HandoverBase):
    id: int
    created_by: int | None
    created_at: datetime

    model_config = {"from_attributes": True}

