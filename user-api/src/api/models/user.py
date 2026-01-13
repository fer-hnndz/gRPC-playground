from sqlalchemy import Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from api.extensions import db


class User(db.Model):
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    username: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String, nullable=False)
    salt: Mapped[str] = mapped_column(String, nullable=False)

    session: Mapped["Session"] = relationship(back_populates="user")

    def __repr__(self) -> str:
        return f"<User id={self.id} username={self.username}>"

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "username": self.username,
        }
