from __future__ import annotations

import json
from pathlib import Path
from typing import Any, Dict

from .url_utils import extract_domain, stable_filename


def build_result_path(
    base_dir: Path,
    url: str,
    strategy: str,
) -> Path:
    domain = extract_domain(url) or "unknown"
    filename, _ = stable_filename(url)
    return base_dir / domain / strategy / filename


def write_result(path: Path, payload: Dict[str, Any]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=True, indent=2), encoding="utf-8")
