from api.extensions import db
from sqlalchemy import ForeignKey, Integer, String, DateTime

from sqlalchemy.orm import Mapped, mapped_column, relationship


class Session(db.Model):
    id = mapped_column(Integer, primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("user.id"), nullable=False)
    token: Mapped[str] = mapped_column(String(255), unique=True, nullable=False)

    created_at: Mapped[DateTime] = mapped_column(DateTime, nullable=False)
    expires_at: Mapped[DateTime] = mapped_column(DateTime, nullable=False)
    user: Mapped["User"] = relationship(back_populates="session")
