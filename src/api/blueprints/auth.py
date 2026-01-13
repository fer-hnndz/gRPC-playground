from flask import Blueprint, request, abort, jsonify
import os
from api.models.user import User
from helpers import hash_password, verify_password
from api.extensions import db
from sqlalchemy import select
import json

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

    user = User.query.filter_by(username=username).first()

    if not user:
        return abort(401, description="Invalid username or password.")

    if not verify_password({"key": user.password_hash, "salt": user.salt}, password):
        return abort(401, description="Invalid username or password.")

    return jsonify(user.to_dict()), 200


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
