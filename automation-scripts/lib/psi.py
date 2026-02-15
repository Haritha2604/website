from __future__ import annotations

import random
import time
from dataclasses import dataclass
from typing import List, Optional

import requests


PSI_ENDPOINT = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"


@dataclass
class PsiResult:
    ok: bool
    status_code: Optional[int]
    payload: Optional[dict]
    error: Optional[str]
    attempts: int


def run_pagespeed(
    url: str,
    strategy: str,
    categories: List[str],
    api_key: str,
    timeout: int,
    max_retries: int,
    delay_seconds: float,
    delay_jitter_seconds: float,
) -> PsiResult:
    params = {
        "url": url,
        "strategy": strategy,
        "key": api_key,
    }
    for category in categories:
        params.setdefault("category", []).append(category)

    attempts = 0
    while attempts <= max_retries:
        attempts += 1
        try:
            base_delay = delay_seconds + random.uniform(0, delay_jitter_seconds)
            if base_delay > 0:
                time.sleep(base_delay)
            response = requests.get(PSI_ENDPOINT, params=params, timeout=timeout)
            if response.status_code == 200:
                return PsiResult(
                    ok=True,
                    status_code=200,
                    payload=response.json(),
                    error=None,
                    attempts=attempts,
                )
            if response.status_code in (429,) or response.status_code >= 500:
                if attempts <= max_retries:
                    delay = delay_seconds * (2 ** (attempts - 1))
                    delay += random.uniform(0, delay_jitter_seconds)
                    time.sleep(delay)
                    continue
            return PsiResult(
                ok=False,
                status_code=response.status_code,
                payload=None,
                error=response.text[:1000],
                attempts=attempts,
            )
        except requests.RequestException as exc:
            if attempts <= max_retries:
                delay = delay_seconds * (2 ** (attempts - 1))
                delay += random.uniform(0, delay_jitter_seconds)
                time.sleep(delay)
                continue
            return PsiResult(
                ok=False,
                status_code=None,
                payload=None,
                error=str(exc),
                attempts=attempts,
            )

    return PsiResult(
        ok=False,
        status_code=None,
        payload=None,
        error="Max retries exceeded",
        attempts=attempts,
    )
