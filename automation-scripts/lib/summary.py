from __future__ import annotations

from collections import defaultdict
from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional


@dataclass
class SummaryTracker:
    start_time: str = field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    end_time: Optional[str] = None
    duration_seconds: Optional[float] = None
    discovered_urls: int = 0
    normalized_urls: int = 0
    deduped_urls: int = 0
    selected_urls: int = 0
    skipped: Dict[str, int] = field(default_factory=lambda: defaultdict(int))
    skipped_items: List[Dict[str, Any]] = field(default_factory=list)
    psi_success: Dict[str, int] = field(default_factory=lambda: defaultdict(int))
    psi_failure: Dict[str, int] = field(default_factory=lambda: defaultdict(int))
    psi_failures: List[Dict[str, Any]] = field(default_factory=list)
    metrics: List[Dict[str, Any]] = field(default_factory=list)

    def record_skip(self, url: str, reason: str, status_code: Optional[int] = None) -> None:
        self.skipped[reason] += 1
        item = {"url": url, "reason": reason}
        if status_code is not None:
            item["statusCode"] = status_code
        self.skipped_items.append(item)

    def record_psi_success(self, domain: str, strategy: str) -> None:
        self.psi_success[f"{domain}:{strategy}"] += 1

    def record_psi_failure(self, domain: str, strategy: str, error: str) -> None:
        self.psi_failure[f"{domain}:{strategy}"] += 1
        self.psi_failures.append(
            {"domain": domain, "strategy": strategy, "error": error}
        )

    def record_metrics(self, entry: Dict[str, Any]) -> None:
        self.metrics.append(entry)

    def finalize(self, duration_seconds: float) -> None:
        self.end_time = datetime.now(timezone.utc).isoformat()
        self.duration_seconds = duration_seconds

    def to_dict(self) -> Dict[str, Any]:
        return {
            "startTime": self.start_time,
            "endTime": self.end_time,
            "durationSeconds": self.duration_seconds,
            "counts": {
                "discoveredUrls": self.discovered_urls,
                "normalizedUrls": self.normalized_urls,
                "dedupedUrls": self.deduped_urls,
                "selectedUrls": self.selected_urls,
                "skipped": dict(self.skipped),
                "psiSuccess": dict(self.psi_success),
                "psiFailure": dict(self.psi_failure),
            },
            "skippedUrls": self.skipped_items,
            "psiFailures": self.psi_failures,
            "metrics": self.metrics,
        }
