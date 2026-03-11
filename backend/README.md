# Project Handover Management System (Backend)

## Stack
- FastAPI
- PostgreSQL
- SQLAlchemy ORM
- JWT Auth (bcrypt password hashing)

## Setup

Create a virtualenv, then install deps:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Create a Postgres database (example):
- DB: `handover_db`

Set environment variables (recommended) in `backend/.env`:

```env
DATABASE_URL=postgresql+psycopg2://postgres:postgres@localhost:5432/handover_db
JWT_SECRET_KEY=change-me
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
CORS_ORIGINS=http://localhost:5173,http://localhost:5174
BACKUP_ENABLED=true
BACKUP_INTERVAL_HOURS=24
BACKUP_DIR=backups
PG_DUMP_PATH=pg_dump
```

Run the API:

```bash
uvicorn app.main:app --reload --port 8000
```

## Endpoints
- `POST /login`
- `POST /users` (superadmin only)
- `GET /users` (superadmin only)
- `POST /handover` (admin/superadmin)
- `GET /handover` (user/admin/superadmin) + filtering `?customer=&product=&region=`
- `GET /handover/{id}` (user/admin/superadmin)
- `PUT /handover/{id}` (admin/superadmin)
- `DELETE /handover/{id}` (admin/superadmin)
- `GET /handover/export?format=csv|xlsx`
- `GET /reports/last7days` (admin/superadmin)
- `GET /reports/last30days` (admin/superadmin)
- `GET /reports/qtd` (admin/superadmin)
- `GET /reports/ytd` (admin/superadmin)

## Logging
- Audit log: `backend/logs/audit.log` (create/update/delete actions)
- System log: `backend/logs/system.log` (errors, failed logins, etc.)

