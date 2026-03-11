from __future__ import annotations

from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Handover(Base):
    __tablename__ = "handovers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)

    customer_name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    contact_person: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str | None] = mapped_column(String(50), nullable=True)
    email: Mapped[str | None] = mapped_column(String(255), nullable=True)
    region: Mapped[str | None] = mapped_column(String(100), nullable=True, index=True)

    ps_engineer: Mapped[str | None] = mapped_column(String(255), nullable=True)
    sales_person: Mapped[str | None] = mapped_column(String(255), nullable=True)
    ps_reviewer: Mapped[str | None] = mapped_column(String(255), nullable=True)
    support_ticket: Mapped[str | None] = mapped_column(String(100), nullable=True)
    support_reviewer: Mapped[str | None] = mapped_column(String(255), nullable=True)

    product: Mapped[str | None] = mapped_column(String(120), nullable=True, index=True)
    sub_product: Mapped[str | None] = mapped_column(String(120), nullable=True)
    platform: Mapped[str | None] = mapped_column(String(120), nullable=True)
    solution: Mapped[str | None] = mapped_column(String(255), nullable=True)

    document_path: Mapped[str | None] = mapped_column(String(512), nullable=True)
    remarks: Mapped[str | None] = mapped_column(Text, nullable=True)

    created_by: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

