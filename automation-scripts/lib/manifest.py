from __future__ import annotations

import json
from pathlib import Path
from typing import Iterable, Set


def load_manifest(period_dir: Path) -> Set[str]:
    manifest_path = period_dir / "manifest.json"
    if not manifest_path.exists():
        return set()
    try:
        data = json.loads(manifest_path.read_text(encoding="utf-8"))
        urls = data.get("urls", [])
        return {str(url) for url in urls}
    except json.JSONDecodeError:
        return set()


def save_manifest(period_dir: Path, urls: Iterable[str]) -> None:
    manifest_path = period_dir / "manifest.json"
    manifest_path.write_text(
        json.dumps({"urls": sorted(set(urls))}, ensure_ascii=True, indent=2),
        encoding="utf-8",
    )
