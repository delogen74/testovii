# Контент-календарь (Frontend + Django Backend)

## Что реализовано

- Русскоязычный интерфейс Kanban + страница «Создание и согласование».
- Создание поста с выбором аккаунта и слота в календаре.
- Загрузка до **10 медиафайлов** при редактировании/создании и отображение файлов для проверяющего.
- Шаги согласования: черновик → проверка → одобрение директором (admin) → публикация через API.
- Разделы подключений соцсетей (Instagram / Telegram / VKontakte) и статистики.
- Django API + БД для пользователей, соцаккаунтов, постов и медиа.
- Регистрация с отправкой кода подтверждения на e-mail.
- Авторизация через Яндекс ID (OAuth, по коду авторизации).

## Backend: запуск

```bash
cp .env.example .env
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python backend/manage.py makemigrations
python backend/manage.py migrate
python backend/manage.py runserver 0.0.0.0:8000
```

## Frontend: запуск

```bash
python3 -m http.server 4173
```

## Основные API

- `POST /api/auth/register/` — регистрация и отправка кода на e-mail
- `POST /api/auth/verify-email/` — подтверждение кода
- `POST /api/auth/login/` — вход по e-mail/паролю
- `POST /api/auth/yandex-login/` — вход через Яндекс ID
- `GET /api/auth/me/` — текущий пользователь
- `GET/POST /api/content/accounts/` — соцаккаунты
- `GET/POST /api/content/posts/` — посты (в `media` до 10 файлов)
- `POST /api/content/posts/{id}/send_to_review/`
- `POST /api/content/posts/{id}/approve/` (только директор)
- `POST /api/content/posts/{id}/publish/`
