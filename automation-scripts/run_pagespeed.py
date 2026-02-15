from __future__ import annotations

import argparse
import json
import os
import time
from threading import Lock
from urllib.parse import urlparse
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional, Set, Tuple

import requests
from dotenv import load_dotenv

from lib.config import RunConfig
from lib.http_utils import StatusCheck, check_url_status
from lib.logging_utils import get_logger
from lib.manifest import load_manifest, save_manifest
from lib.psi import PsiResult, run_pagespeed
from lib.sitemap import fetch_sitemap
from lib.storage import build_result_path, write_result
from lib.summary import SummaryTracker
from lib.url_utils import (
    extract_domain,
    has_denied_extension,
    normalize_url,
    should_skip_path_prefix,
)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Run PageSpeed Insights for sitemaps.")
    parser.add_argument("--sitemaps", nargs="*", help="Override sitemap URLs")
    parser.add_argument("--out-dir", default=None)
    parser.add_argument("--max-urls-total", type=int, default=None)
    parser.add_argument("--max-urls-per-domain", type=int, default=None)
    parser.add_argument("--status-workers", type=int, default=None)
    parser.add_argument("--psi-workers", type=int, default=None)
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--verbose", action="store_true")
    parser.add_argument("--period", default=None, help="Override period (YYYY-MM)")
    return parser.parse_args()


def load_config(args: argparse.Namespace) -> RunConfig:
    if not os.environ.get("CI"):
        load_dotenv(".env.local")
    config = RunConfig.from_env(os.environ)
    config.apply_overrides(
        sitemaps=args.sitemaps,
        out_dir=args.out_dir,
        max_urls_total=args.max_urls_total,
        max_urls_per_domain=args.max_urls_per_domain,
        status_workers=args.status_workers,
        psi_workers=args.psi_workers,
        force=args.force,
        dry_run=args.dry_run,
        verbose=args.verbose,
    )
    return config


def crawl_sitemaps(
    sitemap_urls: Iterable[str],
    session: requests.Session,
    timeout: int,
    max_sitemaps_per_domain: Optional[int],
    logger,
) -> Tuple[Set[str], List[str]]:
    queue = list(sitemap_urls)
    seen_sitemaps: Set[str] = set()
    urls: Set[str] = set()
    errors: List[str] = []
    sitemaps_per_domain: Dict[str, int] = {}

    while queue:
        sitemap = queue.pop(0)
        if sitemap in seen_sitemaps:
            continue
        seen_sitemaps.add(sitemap)
        domain = extract_domain(sitemap) or "unknown"
        sitemaps_per_domain.setdefault(domain, 0)
        if max_sitemaps_per_domain is not None:
            if sitemaps_per_domain[domain] >= max_sitemaps_per_domain:
                logger.info(
                    "Skipping sitemap due to per-domain limit",
                    extra={"sitemap": sitemap, "domain": domain},
                )
                continue
        sitemaps_per_domain[domain] += 1
        try:
            child_sitemaps, page_urls, tag = fetch_sitemap(
                sitemap, session, timeout
            )
            logger.info(
                "Fetched sitemap",
                extra={
                    "sitemap": sitemap,
                    "tag": tag,
                    "sitemapsFound": len(child_sitemaps),
                    "urlsFound": len(page_urls),
                },
            )
            queue.extend(child_sitemaps)
            urls.update(page_urls)
        except Exception as exc:
            errors.append(f"{sitemap}: {exc}")
            logger.warning("Failed to fetch sitemap", extra={"sitemap": sitemap, "error": str(exc)})

    return urls, errors


def apply_budget(
    urls: List[str],
    max_total: int,
    max_per_domain: int,
) -> List[str]:
    selected: List[str] = []
    counts: Dict[str, int] = {}
    for url in urls:
        if len(selected) >= max_total:
            break
        domain = extract_domain(url) or "unknown"
        counts.setdefault(domain, 0)
        if counts[domain] >= max_per_domain:
            continue
        counts[domain] += 1
        selected.append(url)
    return selected


def filter_urls(
    urls: Iterable[str],
    config: RunConfig,
    manifest: Set[str],
    summary: SummaryTracker,
) -> List[str]:
    filtered: List[str] = []
    for url in urls:
        if not config.force and url in manifest:
            summary.record_skip(url, "already_processed")
            continue
        if has_denied_extension(url, config.deny_extensions):
            summary.record_skip(url, "filtered_extension")
            continue
        if should_skip_path_prefix(url, config.skip_path_prefixes):
            summary.record_skip(url, "filtered_prefix")
            continue
        filtered.append(url)
    return filtered


def check_statuses(
    urls: Iterable[str],
    config: RunConfig,
    logger,
) -> Tuple[List[StatusCheck], List[str]]:
    results: List[StatusCheck] = []
    failures: List[str] = []
    with ThreadPoolExecutor(max_workers=config.status_workers) as executor:
        futures = {
            executor.submit(check_url_status, url, config.request_timeout_seconds): url
            for url in urls
        }
        for future in as_completed(futures):
            url = futures[future]
            try:
                result = future.result()
                results.append(result)
            except Exception as exc:
                failures.append(f"{url}: {exc}")
                logger.warning(
                    "Status check failed",
                    extra={"url": url, "error": str(exc)},
                )
    return results, failures


def extract_metrics(psi_payload: dict) -> Dict[str, Optional[float]]:
    lighthouse = psi_payload.get("lighthouseResult", {})
    categories = lighthouse.get("categories", {})
    audits = lighthouse.get("audits", {})
    scores = {
        "performance": categories.get("performance", {}).get("score"),
        "accessibility": categories.get("accessibility", {}).get("score"),
        "bestPractices": categories.get("best-practices", {}).get("score"),
        "seo": categories.get("seo", {}).get("score"),
    }
    metrics = {
        "lcp": audits.get("largest-contentful-paint", {}).get("numericValue"),
        "cls": audits.get("cumulative-layout-shift", {}).get("numericValue"),
        "inp": audits.get("interaction-to-next-paint", {}).get("numericValue"),
    }
    normalized = {
        "performance": round(scores["performance"] * 100, 1)
        if scores["performance"] is not None
        else None,
        "accessibility": round(scores["accessibility"] * 100, 1)
        if scores["accessibility"] is not None
        else None,
        "bestPractices": round(scores["bestPractices"] * 100, 1)
        if scores["bestPractices"] is not None
        else None,
        "seo": round(scores["seo"] * 100, 1) if scores["seo"] is not None else None,
        "lcp": metrics["lcp"],
        "cls": metrics["cls"],
        "inp": metrics["inp"],
    }
    return normalized


def extract_dashboard_scores(psi_payload: dict) -> Dict[str, Optional[int]]:
    categories = psi_payload.get("lighthouseResult", {}).get("categories", {})
    def _score(value: Optional[float]) -> Optional[int]:
        if value is None:
            return None
        return round(value * 100)

    return {
        "performance": _score(categories.get("performance", {}).get("score")),
        "accessibility": _score(categories.get("accessibility", {}).get("score")),
        "bestPractices": _score(categories.get("best-practices", {}).get("score")),
        "seo": _score(categories.get("seo", {}).get("score")),
    }


def parse_url_fields(value: str) -> Optional[Dict[str, str]]:
    parsed = urlparse(value)
    if not parsed.scheme or not parsed.netloc:
        return None
    path = parsed.path or "/"
    slug = path.lstrip("/") or "root"
    return {
        "url": value,
        "domain": parsed.netloc,
        "path": path,
        "slug": slug,
        "slugKey": slug.replace("/", "-"),
    }


def is_newer(next_value: Optional[str], current_value: Optional[str]) -> bool:
    if not next_value:
        return False
    if not current_value:
        return True
    try:
        return datetime.fromisoformat(next_value) > datetime.fromisoformat(
            current_value
        )
    except Exception:
        return next_value > current_value


class DashboardSummary:
    def __init__(self, output_path: Path) -> None:
        self.output_path = output_path
        self.entries: Dict[str, Dict[str, Any]] = {}
        self.last_updated: Optional[str] = None
        self._lock = Lock()
        self._load_existing()

    def _load_existing(self) -> None:
        if not self.output_path.exists():
            return
        try:
            data = json.loads(self.output_path.read_text(encoding="utf-8"))
        except Exception:
            return
        entries = data.get("entries")
        if isinstance(entries, list):
            for entry in entries:
                url = entry.get("url") if isinstance(entry, dict) else None
                if url:
                    self.entries[url] = entry
        last_updated = data.get("lastUpdated")
        if isinstance(last_updated, str):
            self.last_updated = last_updated

    def update(
        self,
        url: str,
        domain: str,
        strategy: str,
        run_at: Optional[str],
        scores: Dict[str, Optional[int]],
    ) -> None:
        parsed = parse_url_fields(url)
        if not parsed:
            return
        with self._lock:
            entry = self.entries.get(url)
            if not entry:
                entry = {
                    "url": parsed["url"],
                    "domain": domain,
                    "path": parsed["path"],
                    "slug": parsed["slug"],
                    "slugKey": parsed["slugKey"],
                }
                self.entries[url] = entry

            payload = {**scores, "runAt": run_at}
            key = "mobile" if strategy == "mobile" else "desktop"
            existing_run = entry.get(key, {}).get("runAt")
            if is_newer(run_at, existing_run):
                entry[key] = payload
            if is_newer(run_at, entry.get("latestRunAt")):
                entry["latestRunAt"] = run_at
            if is_newer(run_at, self.last_updated):
                self.last_updated = run_at

    def write(self) -> None:
        self.output_path.parent.mkdir(parents=True, exist_ok=True)
        output = {
            "lastUpdated": self.last_updated,
            "entries": sorted(self.entries.values(), key=lambda item: item["url"]),
        }
        self.output_path.write_text(
            json.dumps(output, ensure_ascii=True, indent=2), encoding="utf-8"
        )


def run_psi_for_url(
    url: str,
    status_check: StatusCheck,
    config: RunConfig,
    run_dir: Path,
    summary: SummaryTracker,
    dashboard_summary: DashboardSummary,
    logger,
) -> None:
    for strategy in config.strategies:
        result: PsiResult = run_pagespeed(
            url=url,
            strategy=strategy,
            categories=config.categories,
            api_key=config.api_key,
            timeout=config.request_timeout_seconds,
            max_retries=config.max_retries,
            delay_seconds=config.psi_delay_seconds,
            delay_jitter_seconds=config.psi_delay_jitter_seconds,
        )
        domain = extract_domain(url) or "unknown"
        if not result.ok or not result.payload:
            summary.record_psi_failure(domain, strategy, result.error or "Unknown error")
            logger.warning(
                "PSI failed",
                extra={
                    "url": url,
                    "strategy": strategy,
                    "status": result.status_code,
                    "error": result.error,
                },
            )
            continue

        response = result.payload
        final_url = (
            response.get("lighthouseResult", {}).get("finalUrl") or response.get("id")
        )
        timestamp = datetime.now(timezone.utc).isoformat()

        if config.write_results:
            payload = {
                "testedUrl": url,
                "finalUrl": final_url,
                "domain": domain,
                "strategy": strategy,
                "timestamp": timestamp,
                "httpStatusChecked": {
                    "statusCode": status_check.status_code,
                    "method": status_check.method,
                    "checkedAt": status_check.checked_at,
                },
                "psiResponse": response,
            }
            path = build_result_path(run_dir, url, strategy)
            write_result(path, payload)

        dashboard_summary.update(
            url=url,
            domain=domain,
            strategy=strategy,
            run_at=timestamp,
            scores=extract_dashboard_scores(response),
        )

        summary.record_psi_success(domain, strategy)
        metrics = extract_metrics(response)
        summary.record_metrics(
            {
                "url": url,
                "domain": domain,
                "strategy": strategy,
                **metrics,
            }
        )
        logger.info(
            "PSI success",
            extra={"url": url, "strategy": strategy},
        )


def main() -> int:
    args = parse_args()
    config = load_config(args)
    logger = get_logger("pagespeed", verbose=config.verbose)

    if not config.api_key:
        logger.error("Missing PAGESPEED_API_KEY")
        return 1

    now = datetime.now(timezone.utc)
    period = args.period or os.environ.get("PROCESSING_PERIOD") or now.strftime("%Y-%m")
    run_stamp = now.strftime("%Y-%m-%dT%H-%M-%SZ")
    out_dir = Path(config.out_dir)
    period_dir = out_dir / period
    run_dir = period_dir / f"run-{run_stamp}"
    if config.write_results or config.dry_run:
        run_dir.mkdir(parents=True, exist_ok=True)

    summary = SummaryTracker()
    repo_root = Path(__file__).resolve().parents[1]
    dashboard_summary = DashboardSummary(
        repo_root / "public" / "performance-reports.json"
    )
    manifest_dir = (
        period_dir
        if config.write_results
        else repo_root / "automation-scripts" / "manifest" / period
    )
    manifest_dir.mkdir(parents=True, exist_ok=True)

    session = requests.Session()
    discovered_urls, sitemap_errors = crawl_sitemaps(
        config.sitemaps,
        session,
        config.request_timeout_seconds,
        config.max_sitemaps_per_domain,
        logger,
    )
    summary.discovered_urls = len(discovered_urls)

    normalized_urls = []
    for url in discovered_urls:
        normalized = normalize_url(url)
        if not normalized:
            summary.record_skip(url, "invalid_url")
            continue
        normalized_urls.append(normalized)
    summary.normalized_urls = len(normalized_urls)

    deduped_urls = sorted(set(normalized_urls))
    summary.deduped_urls = len(deduped_urls)

    manifest = load_manifest(manifest_dir)

    filtered_urls = filter_urls(deduped_urls, config, manifest, summary)
    limited_urls = apply_budget(
        filtered_urls, config.max_urls_total, config.max_urls_per_domain
    )
    summary.selected_urls = len(limited_urls)

    if not limited_urls:
        logger.info("No URLs to process after filtering")

    status_results, status_errors = check_statuses(limited_urls, config, logger)
    status_by_url = {result.url: result for result in status_results}

    eligible_urls: List[str] = []
    for url in limited_urls:
        status = status_by_url.get(url)
        if not status:
            summary.record_skip(url, "status_check_failed")
            continue
        if status.error:
            summary.record_skip(url, "status_check_error")
            continue
        if not status.ok:
            summary.record_skip(url, "non_200", status.status_code)
            continue
        eligible_urls.append(url)

    if config.dry_run:
        summary.finalize(time.time() - now.timestamp())
        summary_data = summary.to_dict()
        summary_data["sitemapErrors"] = sitemap_errors
        summary_data["statusErrors"] = status_errors
        summary_data["period"] = period
        summary_data["runId"] = run_stamp
        summary_path = run_dir / "summary.json"
        summary_path.write_text(
            json.dumps(summary_data, ensure_ascii=True, indent=2), encoding="utf-8"
        )
        logger.info("Dry run complete", extra={"summary": str(summary_path)})
        return 0

    with ThreadPoolExecutor(max_workers=config.psi_workers) as executor:
        futures = [
            executor.submit(
                run_psi_for_url,
                url,
                status_by_url[url],
                config,
                run_dir,
                summary,
                dashboard_summary,
                logger,
            )
            for url in eligible_urls
        ]
        for future in as_completed(futures):
            future.result()

    dashboard_summary.write()

    summary.finalize(time.time() - now.timestamp())
    summary_data = summary.to_dict()
    summary_data["sitemapErrors"] = sitemap_errors
    summary_data["statusErrors"] = status_errors
    summary_data["period"] = period
    summary_data["runId"] = run_stamp

    if config.write_results:
        summary_path = run_dir / "summary.json"
        summary_path.write_text(
            json.dumps(summary_data, ensure_ascii=True, indent=2), encoding="utf-8"
        )

    save_manifest(manifest_dir, manifest | set(eligible_urls))

    logger.info("Run complete", extra={"summary": str(dashboard_summary.output_path)})
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
