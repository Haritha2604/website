from __future__ import annotations

from dataclasses import dataclass, field
from typing import Iterable, List, Optional


DEFAULT_SITEMAPS = [
    "https://www.zalaris.com/sitemap.xml",
    "https://www.zalaris.de/sitemap.xml",
    "https://www.zalaris.pl/sitemap.xml",
]


def _split_csv(value: Optional[str]) -> Optional[List[str]]:
    if not value:
        return None
    return [item.strip() for item in value.split(",") if item.strip()]


def _env_bool(value: Optional[str], default: bool) -> bool:
    if value is None:
        return default
    return value.strip().lower() not in {"0", "false", "no", "off"}


def _env_int(value: Optional[str], default: int) -> int:
    if value is None:
        return default
    stripped = value.strip()
    if stripped == "":
        return default
    return int(stripped)


def _env_float(value: Optional[str], default: float) -> float:
    if value is None:
        return default
    stripped = value.strip()
    if stripped == "":
        return default
    return float(stripped)


@dataclass
class RunConfig:
    api_key: str
    sitemaps: List[str] = field(default_factory=lambda: list(DEFAULT_SITEMAPS))
    out_dir: str = "automation-scripts/results"
    max_urls_total: int = 1500
    max_urls_per_domain: int = 1500
    max_sitemaps_per_domain: Optional[int] = 50
    status_workers: int = 20
    psi_workers: int = 4
    request_timeout_seconds: int = 30
    max_retries: int = 5
    psi_delay_seconds: float = 1.0
    psi_delay_jitter_seconds: float = 0.5
    categories: List[str] = field(
        default_factory=lambda: [
            "performance",
            "accessibility",
            "best-practices",
            "seo",
        ]
    )
    strategies: List[str] = field(default_factory=lambda: ["mobile", "desktop"])
    deny_extensions: List[str] = field(
        default_factory=lambda: [
            ".jpg",
            ".jpeg",
            ".png",
            ".webp",
            ".gif",
            ".svg",
            ".ico",
            ".pdf",
            ".zip",
            ".mp4",
            ".mp3",
            ".xml",
            ".json",
            ".txt",
            ".css",
            ".js",
        ]
    )
    skip_path_prefixes: List[str] = field(default_factory=list)
    force: bool = False
    dry_run: bool = False
    verbose: bool = False
    write_results: bool = False

    @staticmethod
    def from_env(env: dict) -> "RunConfig":
        sitemaps = _split_csv(env.get("SITEMAPS"))
        categories = _split_csv(env.get("PSI_CATEGORIES"))
        strategies = _split_csv(env.get("PSI_STRATEGIES"))
        deny_extensions = _split_csv(env.get("DENY_EXTENSIONS"))
        skip_prefixes = _split_csv(env.get("SKIP_PATH_PREFIXES"))
        max_sitemaps = env.get("MAX_SITEMAPS_PER_DOMAIN")

        return RunConfig(
            api_key=env.get("PAGESPEED_API_KEY", "").strip(),
            sitemaps=sitemaps or list(DEFAULT_SITEMAPS),
            out_dir=env.get("OUT_DIR", "automation-scripts/results"),
            max_urls_total=_env_int(env.get("MAX_URLS_TOTAL"), 1500),
            max_urls_per_domain=_env_int(env.get("MAX_URLS_PER_DOMAIN"), 1500),
            max_sitemaps_per_domain=int(max_sitemaps)
            if max_sitemaps not in (None, "", "0", "unlimited")
            else None,
            status_workers=_env_int(env.get("STATUS_WORKERS"), 20),
            psi_workers=_env_int(env.get("PSI_WORKERS"), 4),
            request_timeout_seconds=_env_int(env.get("REQUEST_TIMEOUT_SECONDS"), 30),
            max_retries=_env_int(env.get("MAX_RETRIES"), 5),
            psi_delay_seconds=_env_float(env.get("PSI_DELAY_SECONDS"), 1.0),
            psi_delay_jitter_seconds=_env_float(env.get("PSI_DELAY_JITTER_SECONDS"), 0.5),
            categories=categories
            or [
                "performance",
                "accessibility",
                "best-practices",
                "seo",
            ],
            strategies=strategies or ["mobile", "desktop"],
            deny_extensions=deny_extensions
            or [
                ".jpg",
                ".jpeg",
                ".png",
                ".webp",
                ".gif",
                ".svg",
                ".ico",
                ".pdf",
                ".zip",
                ".mp4",
                ".mp3",
                ".xml",
                ".json",
                ".txt",
                ".css",
                ".js",
            ],
            skip_path_prefixes=skip_prefixes or [],
            write_results=_env_bool(env.get("WRITE_RESULTS"), False),
        )

    def apply_overrides(
        self,
        *,
        sitemaps: Optional[Iterable[str]] = None,
        out_dir: Optional[str] = None,
        max_urls_total: Optional[int] = None,
        max_urls_per_domain: Optional[int] = None,
        max_sitemaps_per_domain: Optional[int] = None,
        status_workers: Optional[int] = None,
        psi_workers: Optional[int] = None,
        force: Optional[bool] = None,
        dry_run: Optional[bool] = None,
        verbose: Optional[bool] = None,
        write_results: Optional[bool] = None,
    ) -> None:
        if sitemaps:
            self.sitemaps = list(sitemaps)
        if out_dir:
            self.out_dir = out_dir
        if max_urls_total is not None:
            self.max_urls_total = max_urls_total
        if max_urls_per_domain is not None:
            self.max_urls_per_domain = max_urls_per_domain
        if max_sitemaps_per_domain is not None:
            self.max_sitemaps_per_domain = max_sitemaps_per_domain
        if status_workers is not None:
            self.status_workers = status_workers
        if psi_workers is not None:
            self.psi_workers = psi_workers
        if force is not None:
            self.force = force
        if dry_run is not None:
            self.dry_run = dry_run
        if verbose is not None:
            self.verbose = verbose
        if write_results is not None:
            self.write_results = write_results
