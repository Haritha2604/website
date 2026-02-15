from __future__ import annotations

import hashlib
import re
from typing import Iterable, Optional, Tuple
from urllib.parse import parse_qsl, urlencode, urlparse, urlunparse


TRACKING_PREFIXES = ("utm_",)
TRACKING_KEYS = {
    "gclid",
    "fbclid",
    "msclkid",
    "yclid",
    "igshid",
    "mc_cid",
    "mc_eid",
}


def normalize_url(url: str) -> Optional[str]:
    try:
        parsed = urlparse(url.strip())
    except Exception:
        return None
    if parsed.scheme not in ("http", "https"):
        return None

    hostname = (parsed.hostname or "").lower()
    if not hostname:
        return None

    netloc = hostname
    if parsed.port and parsed.port not in (80, 443):
        netloc = f"{hostname}:{parsed.port}"

    path = parsed.path or "/"
    if path != "/" and path.endswith("/"):
        path = path.rstrip("/")

    query_pairs = []
    for key, value in parse_qsl(parsed.query, keep_blank_values=True):
        lower_key = key.lower()
        if lower_key in TRACKING_KEYS:
            continue
        if any(lower_key.startswith(prefix) for prefix in TRACKING_PREFIXES):
            continue
        query_pairs.append((key, value))

    query_pairs.sort()
    query = urlencode(query_pairs, doseq=True)

    normalized = urlunparse((parsed.scheme, netloc, path, "", query, ""))
    return normalized


def extract_domain(url: str) -> Optional[str]:
    try:
        parsed = urlparse(url)
    except Exception:
        return None
    return parsed.hostname.lower() if parsed.hostname else None


def has_denied_extension(url: str, deny_extensions: Iterable[str]) -> bool:
    parsed = urlparse(url)
    path = parsed.path.lower()
    return any(path.endswith(ext) for ext in deny_extensions)


def should_skip_path_prefix(url: str, prefixes: Iterable[str]) -> bool:
    parsed = urlparse(url)
    path = parsed.path or "/"
    for prefix in prefixes:
        if not prefix:
            continue
        if path.startswith(prefix):
            return True
    return False


_slug_re = re.compile(r"[^a-z0-9]+")


def slugify_path(path: str, max_length: int = 60) -> str:
    cleaned = _slug_re.sub("-", path.lower()).strip("-")
    if not cleaned:
        cleaned = "root"
    if len(cleaned) > max_length:
        cleaned = cleaned[:max_length].rstrip("-")
    return cleaned


def stable_filename(url: str) -> Tuple[str, str]:
    parsed = urlparse(url)
    slug = slugify_path(parsed.path)
    digest = hashlib.sha256(url.encode("utf-8")).hexdigest()[:12]
    return f"{slug}-{digest}.json", slug
