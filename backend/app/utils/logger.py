from __future__ import annotations

import logging
import os
from logging.handlers import RotatingFileHandler


def _ensure_dir(path: str) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)


def configure_logging(base_dir: str) -> tuple[logging.Logger, logging.Logger]:
    """
    Returns (audit_logger, system_logger).
    - audit.log: security/audit events (create/update/delete)
    - system.log: errors, warnings, crashes, failed logins, etc.
    """
    audit_path = os.path.join(base_dir, "logs", "audit.log")
    system_path = os.path.join(base_dir, "logs", "system.log")

    _ensure_dir(audit_path)
    _ensure_dir(system_path)

    fmt = logging.Formatter(
        fmt="%(asctime)s %(levelname)s %(name)s %(message)s",
        datefmt="%Y-%m-%dT%H:%M:%S%z",
    )

    audit_logger = logging.getLogger("audit")
    audit_logger.setLevel(logging.INFO)
    audit_logger.propagate = False

    system_logger = logging.getLogger("system")
    system_logger.setLevel(logging.INFO)
    system_logger.propagate = False

    if not audit_logger.handlers:
        h = RotatingFileHandler(audit_path, maxBytes=2_000_000, backupCount=5, encoding="utf-8")
        h.setFormatter(fmt)
        audit_logger.addHandler(h)

    if not system_logger.handlers:
        h = RotatingFileHandler(system_path, maxBytes=5_000_000, backupCount=5, encoding="utf-8")
        h.setFormatter(fmt)
        system_logger.addHandler(h)

        console = logging.StreamHandler()
        console.setFormatter(fmt)
        system_logger.addHandler(console)

    return audit_logger, system_logger

