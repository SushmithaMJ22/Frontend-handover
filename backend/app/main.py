from __future__ import annotations

import os
import subprocess
from datetime import datetime
from pathlib import Path

from apscheduler.schedulers.background import BackgroundScheduler
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine, settings
from app.routers import auth_router, handover_router, report_router, user_router
from app.utils.logger import configure_logging


BASE_DIR = Path(__file__).resolve().parents[1]  # backend/


audit_logger, system_logger = configure_logging(str(BASE_DIR))


def init_db() -> None:
    Base.metadata.create_all(bind=engine)


def run_backup() -> None:
    """
    Scheduled every 24h (configurable).
    Uses pg_dump if available. Output stored in backend/backups/.
    """
    if not settings.BACKUP_ENABLED:
        return

    backup_dir = (BASE_DIR / settings.BACKUP_DIR).resolve()
    backup_dir.mkdir(parents=True, exist_ok=True)
    ts = datetime.utcnow().strftime("%Y%m%d_%H%M%S")
    outfile = backup_dir / f"handover_db_{ts}.sql"

    try:
        # Relies on DATABASE_URL or PG* env vars. For production, prefer a dedicated secrets store.
        cmd = [settings.PG_DUMP_PATH, settings.DATABASE_URL, "-f", str(outfile)]
        subprocess.run(cmd, check=True, capture_output=True)
        system_logger.info("backup_success path=%s", outfile)
    except Exception as e:
        system_logger.error("backup_failed error=%s", str(e))


def start_scheduler() -> BackgroundScheduler:
    scheduler = BackgroundScheduler(timezone="UTC")
    scheduler.add_job(run_backup, "interval", hours=settings.BACKUP_INTERVAL_HOURS, id="db_backup")
    scheduler.start()
    return scheduler


app = FastAPI(title="Project Handover Management System API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in settings.CORS_ORIGINS.split(",") if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    init_db()
    start_scheduler()
    system_logger.info("app_started")


app.include_router(auth_router.router)
app.include_router(user_router.router)
app.include_router(handover_router.router)
app.include_router(report_router.router)

