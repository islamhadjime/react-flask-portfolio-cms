import uuid

from config import ALLOWED_EXTENSIONS, UPLOAD_DIR


def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def save_upload(file) -> str | None:
    if not file or not file.filename or not allowed_file(file.filename):
        return None
    ext = file.filename.rsplit(".", 1)[1].lower()
    filename = f"{uuid.uuid4().hex}.{ext}"
    path = UPLOAD_DIR / filename
    file.save(path)
    return f"/uploads/{filename}"


def get_settings(db_session, SiteSettings, DEFAULT_TRANSLATIONS):
    settings = SiteSettings.query.first()
    if not settings:
        settings = SiteSettings()
        settings.set_translations(DEFAULT_TRANSLATIONS)
        db_session.add(settings)
        db_session.commit()
    return settings
