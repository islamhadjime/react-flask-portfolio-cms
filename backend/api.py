import re
import uuid

from flask import Blueprint, jsonify, request

from models import Application, HeroStat, News, Project, Service, SiteSettings, db

api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.get("/projects")
def list_projects():
    items = Project.query.order_by(Project.sort_order, Project.created_at.desc()).all()
    return jsonify([p.to_api() for p in items])


@api_bp.get("/news")
def list_news():
    query = News.query.filter_by(published=True).order_by(News.created_at.desc())
    return jsonify([n.to_api() for n in query.all()])


@api_bp.get("/news/<int:news_id>")
def get_news(news_id):
    item = News.query.filter_by(id=news_id, published=True).first()
    if not item:
        return jsonify({"error": "Not found"}), 404
    return jsonify(item.to_api())


@api_bp.get("/stats")
def list_stats():
    items = HeroStat.query.order_by(HeroStat.sort_order, HeroStat.created_at).all()
    return jsonify([s.to_api() for s in items])


@api_bp.get("/services")
def list_services():
    items = Service.query.order_by(Service.sort_order, Service.created_at).all()
    return jsonify([s.to_api() for s in items])


@api_bp.get("/settings")
def get_settings():
    settings = SiteSettings.query.first()
    if not settings:
        return jsonify({"translations": {}, "logoUrl": None, "logoText": "Digital Studio"})
    return jsonify(settings.to_api())


@api_bp.post("/contact")
def submit_contact():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    message = (data.get("message") or "").strip()
    if not name or not email or not message:
        return jsonify({"error": "All fields are required"}), 400

    application = Application(name=name, email=email, message=message)
    db.session.add(application)
    db.session.commit()
    return jsonify({"ok": True, "message": "Message received"})


def slugify(value: str) -> str:
    value = value.lower().strip()
    value = re.sub(r"[^\w\s-]", "", value)
    return re.sub(r"[-\s]+", "-", value).strip("-") or uuid.uuid4().hex[:8]
