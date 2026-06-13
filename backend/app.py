import json

from flask import Flask, jsonify, send_from_directory
from flask_login import LoginManager

from admin_api import admin_api_bp
from api import api_bp
from config import ADMIN_PASSWORD, ADMIN_USERNAME, DATABASE_URL, SECRET_KEY, UPLOAD_DIR
from models import AdminUser, HeroStat, Project, Service, SiteSettings, db
from seed_data import DEFAULT_HERO_STATS, DEFAULT_PROJECTS, DEFAULT_SERVICES, DEFAULT_TRANSLATIONS


def create_app() -> Flask:
    app = Flask(__name__)
    app.config["SECRET_KEY"] = SECRET_KEY
    app.config["SQLALCHEMY_DATABASE_URI"] = DATABASE_URL
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["MAX_CONTENT_LENGTH"] = 16 * 1024 * 1024
    app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
    app.config["SESSION_COOKIE_HTTPONLY"] = True

    db.init_app(app)

    login_manager = LoginManager()
    login_manager.init_app(app)

    @login_manager.user_loader
    def load_user(user_id):
        return AdminUser.query.get(int(user_id))

    @login_manager.unauthorized_handler
    def unauthorized():
        return jsonify({"error": "Unauthorized"}), 401

    app.register_blueprint(api_bp)
    app.register_blueprint(admin_api_bp)

    @app.get("/uploads/<path:filename>")
    def uploaded_file(filename):
        return send_from_directory(UPLOAD_DIR, filename)

    with app.app_context():
        db.create_all()
        seed_database()

    return app


def seed_database() -> None:
    if not AdminUser.query.filter_by(username=ADMIN_USERNAME).first():
        admin = AdminUser(username=ADMIN_USERNAME)
        admin.set_password(ADMIN_PASSWORD)
        db.session.add(admin)

    if not SiteSettings.query.first():
        settings = SiteSettings()
        settings.set_translations(DEFAULT_TRANSLATIONS)
        db.session.add(settings)

    if HeroStat.query.count() == 0:
        for data in DEFAULT_HERO_STATS:
            db.session.add(HeroStat(
                value=data["value"],
                label_ru=data["label_ru"],
                label_en=data["label_en"],
                sort_order=data.get("sort_order", 0),
            ))

    if Service.query.count() == 0:
        for data in DEFAULT_SERVICES:
            service = Service(
                title_ru=data["title_ru"],
                title_en=data["title_en"],
                description_ru=data["description_ru"],
                description_en=data["description_en"],
                icon=data["icon"],
                gradient=data["gradient"],
                sort_order=data.get("sort_order", 0),
            )
            db.session.add(service)

    if Project.query.count() == 0:
        for data in DEFAULT_PROJECTS:
            project = Project(
                id=data["id"],
                title=data["title"],
                description=data["description"],
                description_en=data["description_en"],
                long_description=data["long_description"],
                long_description_ru=data["long_description_ru"],
                image=data["image"],
                technologies=json.dumps(data["technologies"], ensure_ascii=False),
                demo_url=data.get("demo_url"),
                github_url=data.get("github_url"),
                sort_order=data.get("sort_order", 0),
            )
            db.session.add(project)

    db.session.commit()


if __name__ == "__main__":
    app = create_app()
    app.run(host="0.0.0.0", port=5000, debug=True)
