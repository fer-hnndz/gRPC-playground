from flask import Flask

from api.blueprints.auth import auth_bp
from api.extensions import db
from api.models.user import User
from dotenv import load_dotenv

load_dotenv()


def register_extension(app) -> None:
    db.init_app(app)

    with app.app_context():
        db.create_all()

    return app


def register_blueprints(app) -> None:
    app.register_blueprint(auth_bp, url_prefix="/auth")


def create_app() -> Flask:
    app = Flask(__name__)
    app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///app.db"

    register_extension(app)
    register_blueprints(app)

    return app
