# Digital Studio

Сайт-портфолио цифровой студии **Digital Studio** с 3D-фоном, двуязычным интерфейсом (RU/EN) и админ-панелью на React. Контент управляется через REST API на Flask.

## Превью

**Скриншот**

![Digital Studio — скриншот](public/PHOTO.png)

**Демо (видео)**

<video src="public/video.mp4" autoplay loop muted playsinline width="100%"></video>

> Файлы: `public/PHOTO.png` и `public/video.mp4` (~5 МБ).  
> Исходный `video.gif` (~137 МБ) можно удалить после конвертации — см. `npm run convert:video`.

## Возможности

### Публичный сайт

- Лендинг: Hero, услуги, проекты, новости, контакты
- 3D-сцена на Three.js / React Three Fiber
- Переключение языка (RU / EN)
- Страницы новостей: `/news`, `/news/:id`
- Форма обратной связи с сохранением заявок в базу

### Админ-панель (`/admin`)

| Раздел | Описание |
|--------|----------|
| **Услуги** | CRUD карточек услуг, выбор иконки и градиента |
| **Показатели** | Блок Hero («5+», «50+», «24/7») |
| **Проекты** | Портфолио с описаниями RU/EN, изображениями, ссылками |
| **Новости** | Публикация статей с черновиками |
| **Заявки** | Просмотр заявок с формы контактов |
| **Логотип и контакты** | Логотип, Telegram, GitHub, текст футера |
| **Тексты** | Заголовки секций, Hero, навигация (RU/EN) |

## Стек технологий

| Слой | Технологии |
|------|------------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Состояние / данные | TanStack Query, React Router |
| 3D | Three.js, @react-three/fiber, @react-three/drei |
| Анимации | Framer Motion |
| Backend | Flask, Flask-SQLAlchemy, Flask-Login |
| БД | SQLite (по умолчанию) |

## Архитектура

```
React (Vite :8080)              Flask REST API (:5000)
├── /                  сайт     ├── /api/*          публичное API
├── /news              новости  └── /api/admin/*    админ API (сессия)
├── /admin             админка
└── proxy /api, /uploads ──────────► Flask
```

Flask отдаёт только JSON и загруженные файлы (`/uploads`). UI админки — полностью на React.

## Структура проекта

```
notreen/
├── docker/
│   └── nginx.conf          # Reverse proxy для Docker
├── docker-compose.yml
├── Dockerfile              # Frontend (Vite build + nginx)
├── public/
│   ├── PHOTO.png           # Скриншот для README
│   ├── video.mp4           # Демо-видео для README (~5 МБ)
│   └── robots.txt
├── backend/
│   ├── Dockerfile          # Flask API (gunicorn)
│   ├── app.py              # Точка входа Flask
│   ├── api.py              # Публичное REST API
│   ├── admin_api.py        # Админ REST API
│   ├── models.py           # SQLAlchemy-модели
│   ├── config.py           # Конфигурация
│   ├── seed_data.py        # Начальные данные
│   ├── requirements.txt
│   ├── static/uploads/     # Загруженные файлы
│   └── venv/               # Python-окружение (локально)
├── src/
│   ├── components/         # UI-компоненты сайта
│   ├── pages/              # Страницы (Index, News, admin/*)
│   ├── contexts/           # LanguageContext, AuthContext
│   ├── hooks/              # useSiteData и др.
│   ├── lib/api.ts          # HTTP-клиент к API
│   └── data/               # Fallback-переводы и типы
├── package.json
└── vite.config.ts          # Proxy на Flask в dev-режиме
```

## Требования

- **Node.js** 18+
- **Python** 3.10+
- **npm**

## Установка

### 1. Frontend

```bash
npm install
```

### 2. Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\pip install -r requirements.txt

# macOS / Linux
# source venv/bin/activate
# pip install -r requirements.txt
```

При первом запуске Flask автоматически:

- создаст `backend/notreen.db`
- добавит администратора
- заполнит демо-данные (проекты, услуги, показатели, тексты)

## Запуск (разработка)

Нужны **два терминала**:

**Терминал 1 — API:**

```bash
npm run dev:api
```

Flask: [http://localhost:5000](http://localhost:5000)

**Терминал 2 — Frontend:**

```bash
npm run dev
```

Сайт: [http://localhost:8080](http://localhost:8080)

Vite проксирует `/api` и `/uploads` на Flask — для браузера это один origin.

### Админ-панель

- URL: [http://localhost:8080/admin/login](http://localhost:8080/admin/login)
- Логин по умолчанию: `admin` / `admin123`

> В production обязательно смените пароль и `SECRET_KEY`.

## Переменные окружения

| Переменная | По умолчанию | Описание |
|------------|--------------|----------|
| `SECRET_KEY` | dev-значение | Секрет Flask-сессий |
| `ADMIN_USERNAME` | `admin` | Логин администратора |
| `ADMIN_PASSWORD` | `admin123` | Пароль администратора |
| `DATABASE_URL` | `sqlite:///backend/notreen.db` | URL базы данных |

Пример (PowerShell):

```powershell
$env:SECRET_KEY = "your-secret-key"
$env:ADMIN_PASSWORD = "strong-password"
npm run dev:api
```

## API (кратко)

### Публичное

| Метод | URL | Описание |
|-------|-----|----------|
| GET | `/api/projects` | Список проектов |
| GET | `/api/services` | Список услуг |
| GET | `/api/stats` | Показатели Hero |
| GET | `/api/news` | Опубликованные новости |
| GET | `/api/news/:id` | Одна новость |
| GET | `/api/settings` | Настройки и переводы |
| POST | `/api/contact` | Отправка заявки |

### Админ (требуется сессия после `POST /api/admin/login`)

| Метод | URL | Описание |
|-------|-----|----------|
| GET | `/api/admin/summary` | Сводка для дашборда |
| CRUD | `/api/admin/projects` | Проекты |
| CRUD | `/api/admin/services` | Услуги |
| CRUD | `/api/admin/hero-stats` | Показатели Hero |
| CRUD | `/api/admin/news` | Новости |
| GET/PATCH/DELETE | `/api/admin/applications` | Заявки |
| GET/PUT | `/api/admin/settings` | Логотип, контакты |
| PUT | `/api/admin/translations/:lang/:section` | Тексты секций |

## Скрипты npm

| Команда | Описание |
|---------|----------|
| `npm run dev` | Dev-сервер Vite (:8080) |
| `npm run dev:api` | Flask API (:5000) |
| `npm run build` | Production-сборка frontend |
| `npm run preview` | Просмотр production-сборки |
| `npm run lint` | ESLint |
| `npm run test` | Vitest |
| `npm run convert:video` | GIF → MP4 (`public/video.gif` → `public/video.mp4`) |

## Docker

Запуск всего проекта одной командой (frontend + backend + nginx):

```bash
# опционально: скопируйте и настройте переменные
cp .env.example .env

docker compose up -d --build
# или
npm run docker:up
```

- Сайт: [http://localhost:8080](http://localhost:8080)
- Админка: [http://localhost:8080/admin/login](http://localhost:8080/admin/login)
- Логин по умолчанию: `admin` / `admin123`

Nginx раздаёт React-сборку и проксирует `/api` и `/uploads` на Flask.

### Полезные команды

```bash
docker compose down          # остановить
docker compose logs -f       # логи
npm run docker:down
npm run docker:logs
```

### Volumes

| Volume | Содержимое |
|--------|------------|
| `backend-data` | SQLite база (`notreen.db`) |
| `backend-uploads` | Загруженные файлы админки |

### Переменные (`.env`)

| Переменная | Описание |
|------------|----------|
| `SECRET_KEY` | Секрет Flask |
| `ADMIN_USERNAME` | Логин админа |
| `ADMIN_PASSWORD` | Пароль админа |
| `APP_PORT` | Порт сайта на хосте (по умолчанию `8080`) |

> `public/video.gif` (исходник ~137 МБ) можно добавить в `.gitignore` и не коммитить — для README и Docker достаточно `video.mp4`.

## Production

1. Соберите frontend: `npm run build` → папка `dist/`
2. Задайте надёжные `SECRET_KEY`, `ADMIN_PASSWORD`, при необходимости PostgreSQL через `DATABASE_URL`
3. Запустите Flask через gunicorn/waitress за reverse proxy (nginx)
4. Раздавайте `dist/` статикой или отдельным хостингом; `/api` и `/uploads` проксируйте на Flask

## Лицензия

Private project.
