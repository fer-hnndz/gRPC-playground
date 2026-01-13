from flask import Blueprint, request, abort, jsonify
import os
from api.models.user import User
from api.models.session import Session
from helpers import hash_password, verify_password
from api.extensions import db
from sqlalchemy import select
from helpers import create_session_token
from datetime import datetime, timedelta
import datetime as dtm

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json

    username = data.get("username")
    password = data.get("password")

    if (not username) or (not password):
        return abort(400, description="Username and password are required.")

    if len(password) != 64:
        return abort(400, description="Password must be a SHA-256 hash.")

    user = db.session.execute(
        select(User).where(User.username == username)
    ).scalar_one_or_none()

    if not user:
        return abort(401, description="Invalid username or password.")

    if not verify_password({"key": user.password_hash, "salt": user.salt}, password):
        return abort(401, description="Invalid username or password.")

    session = user.session if user.session else None

    if not session:
        dt = datetime.now(dtm.timezone.utc)
        token = create_session_token()
        session = Session(
            user_id=user.id,
            token=token,
            created_at=dt,
            expires_at=dt + timedelta(days=1),
        )
        db.session.add(session)
        db.session.commit()

    return (
        jsonify(
            {
                "user": user.to_dict(),
                "token": session.token,
                "expires_at": session.expires_at,
            }
        ),
        200,
    )


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.json

    username = data.get("username")
    password = data.get("password")

    if (not username) or (not password):
        return abort(400, description="Username and password are required.")

    if len(password) != 64:
        return abort(400, description="Password must be a SHA-256 hash.")

    secret = os.environ.get("SECRET_KEY")

    if not secret:
        return abort(500, description="Server configuration error.")

    hashed_password = hash_password(password)

    new_user = User(
        username=username,
        password_hash=hashed_password["key"],
        salt=hashed_password["salt"],
    )

    db.session.add(new_user)
    db.session.commit()

    return jsonify(new_user.to_dict()), 201


@auth_bp.route("/logout", methods=["POST"])
def logout():
    return "Logout Endpoint"


def register_auth_blueprint(app):
    app.register_blueprint(auth_bp, url_prefix="/auth")
