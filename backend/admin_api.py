import json

from flask import Blueprint, jsonify, request
from flask_login import current_user, login_required, login_user, logout_user

from api import slugify
from models import AdminUser, Application, HeroStat, News, Project, Service, SiteSettings, db
from seed_data import DEFAULT_TRANSLATIONS
from utils import get_settings, save_upload

admin_api_bp = Blueprint("admin_api", __name__, url_prefix="/api/admin")


def _parse_json_field(value, fallback=None):
    if value is None:
        return fallback
    if isinstance(value, (list, dict)):
        return value
    try:
        return json.loads(value)
    except (json.JSONDecodeError, TypeError):
        return fallback


@admin_api_bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    username = (data.get("username") or "").strip()
    password = data.get("password") or ""
    user = AdminUser.query.filter_by(username=username).first()
    if not user or not user.check_password(password):
        return jsonify({"error": "Invalid credentials"}), 401
    login_user(user)
    return jsonify({"ok": True, "username": user.username})


@admin_api_bp.post("/logout")
@login_required
def logout():
    logout_user()
    return jsonify({"ok": True})


@admin_api_bp.get("/me")
def me():
    if not current_user.is_authenticated:
        return jsonify({"authenticated": False}), 401
    return jsonify({"authenticated": True, "username": current_user.username})


@admin_api_bp.get("/summary")
@login_required
def dashboard_summary():
    return jsonify({
        "projectsCount": Project.query.count(),
        "newsCount": News.query.count(),
        "servicesCount": Service.query.count(),
        "statsCount": HeroStat.query.count(),
        "applicationsCount": Application.query.count(),
        "unreadApplicationsCount": Application.query.filter_by(is_read=False).count(),
    })


@admin_api_bp.get("/projects")
@login_required
def list_projects():
    items = Project.query.order_by(Project.sort_order, Project.created_at.desc()).all()
    return jsonify([p.to_api() for p in items])


@admin_api_bp.post("/projects")
@login_required
def create_project():
    data = request.get_json(silent=True) or {}
    title = (data.get("title") or "").strip()
    if not title:
        return jsonify({"error": "Title is required"}), 400

    pid = slugify(data.get("id") or title)
    if Project.query.get(pid):
        pid = f"{pid}-{uuid_suffix()}"

    project = Project(id=pid)
    _apply_project_data(project, data)
    db.session.add(project)
    db.session.commit()
    return jsonify(project.to_api()), 201


@admin_api_bp.put("/projects/<project_id>")
@login_required
def update_project(project_id):
    project = Project.query.get_or_404(project_id)
    data = request.get_json(silent=True) or {}
    _apply_project_data(project, data)
    db.session.commit()
    return jsonify(project.to_api())


@admin_api_bp.delete("/projects/<project_id>")
@login_required
def delete_project(project_id):
    project = Project.query.get_or_404(project_id)
    db.session.delete(project)
    db.session.commit()
    return jsonify({"ok": True})


@admin_api_bp.post("/projects/<project_id>/image")
@login_required
def upload_project_image(project_id):
    project = Project.query.get_or_404(project_id)
    uploaded = save_upload(request.files.get("image"))
    if not uploaded:
        return jsonify({"error": "Invalid image file"}), 400
    project.image = uploaded
    db.session.commit()
    return jsonify(project.to_api())


@admin_api_bp.get("/news")
@login_required
def list_news():
    items = News.query.order_by(News.created_at.desc()).all()
    return jsonify([n.to_api() for n in items])


@admin_api_bp.post("/news")
@login_required
def create_news():
    data = request.get_json(silent=True) or {}
    item = News()
    _apply_news_data(item, data)
    db.session.add(item)
    db.session.commit()
    return jsonify(item.to_api()), 201


@admin_api_bp.put("/news/<int:news_id>")
@login_required
def update_news(news_id):
    item = News.query.get_or_404(news_id)
    data = request.get_json(silent=True) or {}
    _apply_news_data(item, data)
    db.session.commit()
    return jsonify(item.to_api())


@admin_api_bp.delete("/news/<int:news_id>")
@login_required
def delete_news(news_id):
    item = News.query.get_or_404(news_id)
    db.session.delete(item)
    db.session.commit()
    return jsonify({"ok": True})


@admin_api_bp.post("/news/<int:news_id>/image")
@login_required
def upload_news_image(news_id):
    item = News.query.get_or_404(news_id)
    uploaded = save_upload(request.files.get("image"))
    if not uploaded:
        return jsonify({"error": "Invalid image file"}), 400
    item.image = uploaded
    db.session.commit()
    return jsonify(item.to_api())


@admin_api_bp.get("/services")
@login_required
def list_services():
    items = Service.query.order_by(Service.sort_order, Service.created_at).all()
    return jsonify([s.to_api() for s in items])


@admin_api_bp.post("/services")
@login_required
def create_service():
    data = request.get_json(silent=True) or {}
    title_ru = (data.get("titleRu") or "").strip()
    if not title_ru:
        return jsonify({"error": "Title is required"}), 400
    service = Service()
    _apply_service_data(service, data)
    db.session.add(service)
    db.session.commit()
    return jsonify(service.to_api()), 201


@admin_api_bp.put("/services/<int:service_id>")
@login_required
def update_service(service_id):
    service = Service.query.get_or_404(service_id)
    data = request.get_json(silent=True) or {}
    _apply_service_data(service, data)
    db.session.commit()
    return jsonify(service.to_api())


@admin_api_bp.delete("/services/<int:service_id>")
@login_required
def delete_service(service_id):
    service = Service.query.get_or_404(service_id)
    db.session.delete(service)
    db.session.commit()
    return jsonify({"ok": True})


@admin_api_bp.get("/hero-stats")
@login_required
def list_admin_stats():
    items = HeroStat.query.order_by(HeroStat.sort_order, HeroStat.created_at).all()
    return jsonify([s.to_api() for s in items])


@admin_api_bp.post("/hero-stats")
@login_required
def create_stat():
    data = request.get_json(silent=True) or {}
    value = (data.get("value") or "").strip()
    if not value:
        return jsonify({"error": "Value is required"}), 400
    stat = HeroStat()
    _apply_stat_data(stat, data)
    db.session.add(stat)
    db.session.commit()
    return jsonify(stat.to_api()), 201


@admin_api_bp.put("/hero-stats/<int:stat_id>")
@login_required
def update_stat(stat_id):
    stat = HeroStat.query.get_or_404(stat_id)
    data = request.get_json(silent=True) or {}
    _apply_stat_data(stat, data)
    db.session.commit()
    return jsonify(stat.to_api())


@admin_api_bp.delete("/hero-stats/<int:stat_id>")
@login_required
def delete_stat(stat_id):
    stat = HeroStat.query.get_or_404(stat_id)
    db.session.delete(stat)
    db.session.commit()
    return jsonify({"ok": True})


@admin_api_bp.get("/applications")
@login_required
def list_applications():
    items = Application.query.order_by(Application.created_at.desc()).all()
    return jsonify([a.to_api() for a in items])


@admin_api_bp.patch("/applications/<int:app_id>")
@login_required
def update_application(app_id):
    item = Application.query.get_or_404(app_id)
    data = request.get_json(silent=True) or {}
    if "isRead" in data:
        item.is_read = bool(data["isRead"])
    db.session.commit()
    return jsonify(item.to_api())


@admin_api_bp.delete("/applications/<int:app_id>")
@login_required
def delete_application(app_id):
    item = Application.query.get_or_404(app_id)
    db.session.delete(item)
    db.session.commit()
    return jsonify({"ok": True})


@admin_api_bp.get("/settings")
@login_required
def get_admin_settings():
    settings = get_settings(db.session, SiteSettings, DEFAULT_TRANSLATIONS)
    return jsonify(settings.to_api())


@admin_api_bp.put("/settings")
@login_required
def update_settings():
    settings = get_settings(db.session, SiteSettings, DEFAULT_TRANSLATIONS)
    data = request.get_json(silent=True) or {}

    for field, key in [
        ("logo_text", "logoText"),
        ("telegram_url", "telegramUrl"),
        ("telegram_handle", "telegramHandle"),
        ("github_url", "githubUrl"),
        ("footer_text_ru", "footerTextRu"),
        ("footer_text_en", "footerTextEn"),
    ]:
        if key in data:
            setattr(settings, field, (data[key] or "").strip())

    if "logoUrl" in data and data["logoUrl"]:
        settings.logo_url = data["logoUrl"].strip()

    db.session.commit()
    return jsonify(settings.to_api())


@admin_api_bp.post("/settings/logo")
@login_required
def upload_logo():
    settings = get_settings(db.session, SiteSettings, DEFAULT_TRANSLATIONS)
    uploaded = save_upload(request.files.get("logo"))
    if not uploaded:
        return jsonify({"error": "Invalid logo file"}), 400
    settings.logo_url = uploaded
    db.session.commit()
    return jsonify(settings.to_api())


@admin_api_bp.get("/translations")
@login_required
def get_translations():
    settings = get_settings(db.session, SiteSettings, DEFAULT_TRANSLATIONS)
    return jsonify(settings.get_translations())


@admin_api_bp.put("/translations/<lang>/<section>")
@login_required
def update_translation_section(lang, section):
    if lang not in ("ru", "en"):
        return jsonify({"error": "Invalid language"}), 400

    settings = get_settings(db.session, SiteSettings, DEFAULT_TRANSLATIONS)
    translations = settings.get_translations()
    data = request.get_json(silent=True) or {}

    if lang not in translations:
        translations[lang] = DEFAULT_TRANSLATIONS.get(lang, {})

    translations[lang][section] = data.get("content", data)
    settings.set_translations(translations)
    db.session.commit()
    return jsonify(translations)


def _apply_project_data(project: Project, data: dict) -> None:
    if "title" in data:
        project.title = (data["title"] or "").strip()
    if "description" in data:
        project.description = (data["description"] or "").strip()
    if "descriptionEn" in data:
        project.description_en = (data["descriptionEn"] or "").strip()
    if "longDescription" in data:
        project.long_description = (data["longDescription"] or "").strip()
    if "longDescriptionRu" in data:
        project.long_description_ru = (data["longDescriptionRu"] or "").strip()
    if "image" in data and data["image"]:
        project.image = data["image"].strip()
    if "technologies" in data:
        tech = _parse_json_field(data["technologies"], data["technologies"])
        if isinstance(tech, list):
            project.technologies = json.dumps(tech, ensure_ascii=False)
    if "demoUrl" in data:
        project.demo_url = (data["demoUrl"] or "").strip() or None
    if "githubUrl" in data:
        project.github_url = (data["githubUrl"] or "").strip() or None
    if "sortOrder" in data:
        project.sort_order = int(data["sortOrder"] or 0)


def _apply_news_data(item: News, data: dict) -> None:
    for api_key, model_attr in [
        ("titleRu", "title_ru"),
        ("titleEn", "title_en"),
        ("excerptRu", "excerpt_ru"),
        ("excerptEn", "excerpt_en"),
        ("contentRu", "content_ru"),
        ("contentEn", "content_en"),
    ]:
        if api_key in data:
            setattr(item, model_attr, (data[api_key] or "").strip())
    if "image" in data and data["image"]:
        item.image = data["image"].strip()
    if "published" in data:
        item.published = bool(data["published"])


def _apply_service_data(service: Service, data: dict) -> None:
    for api_key, model_attr in [
        ("titleRu", "title_ru"),
        ("titleEn", "title_en"),
        ("descriptionRu", "description_ru"),
        ("descriptionEn", "description_en"),
    ]:
        if api_key in data:
            setattr(service, model_attr, (data[api_key] or "").strip())
    if "icon" in data and data["icon"]:
        service.icon = data["icon"].strip()
    if "gradient" in data and data["gradient"]:
        service.gradient = data["gradient"].strip()
    if "sortOrder" in data:
        service.sort_order = int(data["sortOrder"] or 0)


def _apply_stat_data(stat: HeroStat, data: dict) -> None:
    if "value" in data:
        stat.value = (data["value"] or "").strip()
    if "labelRu" in data:
        stat.label_ru = (data["labelRu"] or "").strip()
    if "labelEn" in data:
        stat.label_en = (data["labelEn"] or "").strip()
    if "sortOrder" in data:
        stat.sort_order = int(data["sortOrder"] or 0)


def uuid_suffix() -> str:
    import uuid
    return uuid.uuid4().hex[:6]
