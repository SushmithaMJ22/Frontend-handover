from __future__ import annotations

from sqlalchemy.orm import Session

from app.models.user_model import User
from app.utils.security import verify_password


def authenticate_user(db: Session, email: str, password: str) -> User | None:
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return None
    if not verify_password(password, user.password):
        return None
    return user

