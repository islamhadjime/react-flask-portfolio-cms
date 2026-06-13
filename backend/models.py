import json
from datetime import datetime, timezone

from flask_login import UserMixin
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import check_password_hash, generate_password_hash

db = SQLAlchemy()


class AdminUser(UserMixin, db.Model):
    __tablename__ = "admin_users"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)

    def set_password(self, password: str) -> None:
        self.password_hash = generate_password_hash(password)

    def check_password(self, password: str) -> bool:
        return check_password_hash(self.password_hash, password)


class Project(db.Model):
    __tablename__ = "projects"

    id = db.Column(db.String(80), primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    description_en = db.Column(db.Text, nullable=False)
    long_description = db.Column(db.Text, nullable=False)
    long_description_ru = db.Column(db.Text, nullable=False)
    image = db.Column(db.String(500), nullable=False)
    technologies = db.Column(db.Text, nullable=False, default="[]")
    demo_url = db.Column(db.String(500))
    github_url = db.Column(db.String(500))
    sort_order = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def tech_list(self) -> list[str]:
        return json.loads(self.technologies or "[]")

    def to_api(self) -> dict:
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "descriptionEn": self.description_en,
            "longDescription": self.long_description,
            "longDescriptionRu": self.long_description_ru,
            "image": self.image,
            "technologies": self.tech_list(),
            "demoUrl": self.demo_url,
            "githubUrl": self.github_url,
        }


class News(db.Model):
    __tablename__ = "news"

    id = db.Column(db.Integer, primary_key=True)
    title_ru = db.Column(db.String(200), nullable=False)
    title_en = db.Column(db.String(200), nullable=False)
    excerpt_ru = db.Column(db.Text, nullable=False)
    excerpt_en = db.Column(db.Text, nullable=False)
    content_ru = db.Column(db.Text, nullable=False)
    content_en = db.Column(db.Text, nullable=False)
    image = db.Column(db.String(500))
    published = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_api(self) -> dict:
        return {
            "id": self.id,
            "titleRu": self.title_ru,
            "titleEn": self.title_en,
            "excerptRu": self.excerpt_ru,
            "excerptEn": self.excerpt_en,
            "contentRu": self.content_ru,
            "contentEn": self.content_en,
            "image": self.image,
            "published": self.published,
            "createdAt": self.created_at.isoformat() if self.created_at else None,
        }


class Service(db.Model):
    __tablename__ = "services"

    id = db.Column(db.Integer, primary_key=True)
    title_ru = db.Column(db.String(200), nullable=False)
    title_en = db.Column(db.String(200), nullable=False)
    description_ru = db.Column(db.Text, nullable=False)
    description_en = db.Column(db.Text, nullable=False)
    icon = db.Column(db.String(50), nullable=False, default="Globe")
    gradient = db.Column(
        db.String(100),
        nullable=False,
        default="from-cyan-500/20 to-blue-500/20",
    )
    sort_order = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_api(self) -> dict:
        return {
            "id": self.id,
            "titleRu": self.title_ru,
            "titleEn": self.title_en,
            "descriptionRu": self.description_ru,
            "descriptionEn": self.description_en,
            "icon": self.icon,
            "gradient": self.gradient,
            "sortOrder": self.sort_order,
        }


class HeroStat(db.Model):
    __tablename__ = "hero_stats"

    id = db.Column(db.Integer, primary_key=True)
    value = db.Column(db.String(50), nullable=False)
    label_ru = db.Column(db.String(100), nullable=False)
    label_en = db.Column(db.String(100), nullable=False)
    sort_order = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_api(self) -> dict:
        return {
            "id": self.id,
            "value": self.value,
            "labelRu": self.label_ru,
            "labelEn": self.label_en,
            "sortOrder": self.sort_order,
        }


class Application(db.Model):
    __tablename__ = "applications"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(255), nullable=False)
    message = db.Column(db.Text, nullable=False)
    is_read = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_api(self) -> dict:
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "message": self.message,
            "isRead": self.is_read,
            "createdAt": self.created_at.isoformat() if self.created_at else None,
        }


class SiteSettings(db.Model):
    __tablename__ = "site_settings"

    id = db.Column(db.Integer, primary_key=True)
    logo_url = db.Column(db.String(500))
    logo_text = db.Column(db.String(100), default="Digital Studio")
    telegram_url = db.Column(db.String(500), default="https://t.me/digitalstudio")
    telegram_handle = db.Column(db.String(100), default="@digitalstudio")
    github_url = db.Column(db.String(500), default="https://github.com")
    footer_text_ru = db.Column(db.String(300), default="Digital Studio. Все права защищены.")
    footer_text_en = db.Column(db.String(300), default="Digital Studio. All rights reserved.")
    translations_json = db.Column(db.Text, nullable=False, default="{}")

    def get_translations(self) -> dict:
        return json.loads(self.translations_json or "{}")

    def set_translations(self, data: dict) -> None:
        self.translations_json = json.dumps(data, ensure_ascii=False)

    def to_api(self) -> dict:
        return {
            "logoUrl": self.logo_url,
            "logoText": self.logo_text,
            "telegramUrl": self.telegram_url,
            "telegramHandle": self.telegram_handle,
            "githubUrl": self.github_url,
            "footerTextRu": self.footer_text_ru,
            "footerTextEn": self.footer_text_en,
            "translations": self.get_translations(),
        }
